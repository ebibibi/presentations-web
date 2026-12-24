// Measures every slide of every published deck in the built site:
//   node scripts/check-deck-layout.mjs [--shots=<dir>] [--json=<file>] [--only=<slug,slug>] [--shard=<i>/<n>] [--base=<url>]
//
// Slides are laid out in canvas pixels and only then scaled to the window, so
// one pass at any window size sees the same line breaks a phone or a 4K screen
// does. Each slide is measured on the frame audience mode stops at: an element
// that enters later than that is one no reader ever sees.
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { chromium } from '@playwright/test'
import { parse } from 'yaml'
import { startStaticSite } from './static-site-server.mjs'

const flag = (name) =>
  process.argv.find((arg) => arg.startsWith(`--${name}=`))?.slice(name.length + 3)
const shots = flag('shots')
const json = flag('json')
// Another server with the same routes, instead of dist/.
const base = flag('base')
const only = flag('only')?.split(',')
const [shard, shards] = (flag('shard') ?? '1/1').split('/').map(Number)
const workers = shards > 1 ? 1 : 4

// Worth a look but often deliberate: the next step of a diagram is dimmed, a
// source line is small, a slide borrows from its bottom padding.
const ADVISORY = new Set(['small', 'low-contrast', 'overflow', 'clipped-box'])

const decks = []
for (const slug of (await readdir('content/decks')).sort()) {
  const meta = parse(await readFile(join('content/decks', slug, 'deck.yaml'), 'utf8'))
  if (meta.status !== 'public' || (only && !only.includes(slug))) continue
  decks.push({ slug, total: meta.slides.length, wide: meta.canvas === 'wide' })
}

// Largest decks first, dealt out so that every shard gets a similar number of slides.
decks.sort((a, b) => b.total - a.total)
const mine = decks.filter((_, position) => position % shards === shard - 1)

const site = base
  ? { baseUrl: base, close: () => {} }
  : await startStaticSite({ port: 5186 + shard, clientId: 'local-deck-layout-check' })
const results = []

try {
  const queue = [...mine]
  await Promise.all(
    Array.from({ length: workers }, async () => {
      const browser = await chromium.launch()
      try {
        for (let deck = queue.shift(); deck; deck = queue.shift()) {
          results.push(...(await measureDeck(browser, deck)))
        }
      } finally {
        await browser.close()
      }
    })
  )
} finally {
  await site.close()
}

results.sort((a, b) => a.slug.localeCompare(b.slug) || a.slide - b.slide)
if (json) await writeFile(json, JSON.stringify(results, null, 1))

// One line per slide and kind: a slide whose copy is too faint has many such runs.
const problems = results.flatMap(({ slug, slide, findings }) =>
  [...new Set(findings.map((finding) => finding.kind))]
    .filter((kind) => !ADVISORY.has(kind))
    .map((kind) => {
      const [first, ...rest] = findings.filter((finding) => finding.kind === kind)
      const more = rest.length ? ` (and ${rest.length} more)` : ''
      return `${slug} #${slide}: ${kind}: ${first.detail}${more}`
    })
)
console.log(`Measured ${results.length} slides in ${mine.length} published decks.`)
for (const kind of ADVISORY) {
  const count = results.filter(({ findings }) => findings.some((finding) => finding.kind === kind)).length
  if (count) console.log(`  ${kind}: ${count} slides (not a failure; --json=<file> lists them)`)
}
if (problems.length) {
  console.error(`Deck layout check found ${problems.length} problem(s):\n  - ${problems.join('\n  - ')}`)
  process.exitCode = 1
}

async function measureDeck(browser, { slug, total, wide }) {
  const context = await browser.newContext({
    locale: 'ja-JP',
    viewport: wide ? { width: 1500, height: 900 } : { width: 1100, height: 900 }
  })
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', (error) => errors.push(`page error: ${error.message}`))
  page.on('console', (message) => {
    // A failed download is reported by the image and response checks.
    if (message.type() === 'error' && !message.text().startsWith('Failed to load resource')) {
      errors.push(`console: ${message.text()}`)
    }
  })
  page.on('response', (response) => {
    if (response.status() >= 400) errors.push(`HTTP ${response.status()}: ${response.url()}`)
  })

  await page.goto(`${site.baseUrl}/decks/${slug}?ambient=manual`)
  await page.locator('.slide-frame .remotion-slide').first().waitFor({ timeout: 30000 })
  await page.waitForFunction(() => Boolean(window.__deckCapture))
  await page.evaluate(() => document.fonts.ready)
  if (shots) await mkdir(join(shots, slug), { recursive: true })

  const measured = []
  for (let index = 0; index < total; index += 1) {
    await page.evaluate(async (slide) => {
      window.__deckCapture.setAmbientFrame(0)
      window.__deckCapture.seek(window.__deckCapture.settledFrames[slide])
      const painted = () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
      await painted()
      const images = [...document.querySelectorAll('.slide-frame img')]
      await Promise.race([
        Promise.all(images.map((image) => image.decode().catch(() => {}))),
        new Promise((done) => setTimeout(done, 8000))
      ])
      await painted()
    }, index)
    const { findings, links, minFont } = await page.evaluate(inspectSlide)
    if (shots) {
      await page.locator('.slide-frame').screenshot({
        path: join(shots, slug, `${String(index + 1).padStart(2, '0')}.jpg`),
        type: 'jpeg',
        quality: 90
      })
    }
    for (const error of errors.splice(0)) findings.push({ kind: 'error', detail: error })
    measured.push({ slug, slide: index + 1, findings, links, minFont })
  }
  await context.close()
  return measured
}

/** Runs in the browser. Everything is reported in canvas pixels. */
function inspectSlide() {
  const frame = document.querySelector('.slide-frame')
  const slide = frame.querySelector('.remotion-slide')
  const findings = []
  if (!slide) return { findings: [{ kind: 'empty', detail: 'no slide rendered' }], links: [], minFont: null }

  if (frame.querySelectorAll('.remotion-slide').length > 1) {
    findings.push({ kind: 'mid-transition', detail: 'rests while changing to the next slide' })
  }

  const box = slide.getBoundingClientRect()
  const scale = box.width / slide.offsetWidth
  const name = (element) => {
    const className = typeof element.className === 'string' ? element.className : ''
    return element.tagName.toLowerCase() + (className ? `.${className.trim().split(/\s+/).join('.')}` : '')
  }

  if (slide.scrollWidth > slide.clientWidth + 1 || slide.scrollHeight > slide.clientHeight + 1) {
    findings.push({
      kind: 'overflow',
      detail: `${slide.scrollWidth}x${slide.scrollHeight} inside ${slide.clientWidth}x${slide.clientHeight}`
    })
  }

  // One entry per run of text: its line boxes, and how visible it is.
  const runs = []
  const walker = document.createTreeWalker(slide, NodeFilter.SHOW_TEXT)
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const text = node.textContent.trim()
    const parent = node.parentElement
    if (!text || parent.closest('style, script, [aria-hidden="true"]')) continue
    const style = getComputedStyle(parent)
    if (style.visibility === 'hidden' || style.display === 'none') continue
    let opacity = 1
    for (let el = parent; el && el !== frame; el = el.parentElement) {
      opacity *= Number(getComputedStyle(el).opacity)
    }
    const range = document.createRange()
    range.selectNodeContents(node)
    const fontSize = parseFloat(style.fontSize)
    const lines = [...range.getClientRects()]
      .filter((rect) => rect.width > 0 && rect.height > 0)
      .map((rect) => {
        // A line box is taller than its glyphs; judge the glyphs.
        const middle = (rect.top + rect.bottom) / 2
        const half = Math.min(rect.height, fontSize * scale * 0.86) / 2
        return { left: rect.left, right: rect.right, top: middle - half, bottom: middle + half }
      })
    if (lines.length) runs.push({ text, parent, style, opacity, lines, fontSize })
  }

  const short = (text) => JSON.stringify(text.slice(0, 40))

  for (const run of runs) {
    if (run.opacity < 0.05) {
      // A diagram drawn as SVG hides the steps it has not reached yet.
      if (!run.parent.closest('svg')) findings.push({ kind: 'never-shown', detail: `${short(run.text)} in ${name(run.parent)}` })
      continue
    }

    // Text cut off by the slide or by any clipping ancestor inside it.
    for (let el = run.parent; el; el = el.parentElement) {
      const clip = getComputedStyle(el)
      if (el === slide || clip.overflowX !== 'visible' || clip.overflowY !== 'visible') {
        const edge = el.getBoundingClientRect()
        const cut = Math.max(
          ...run.lines.map((line) =>
            Math.max(edge.left - line.left, line.right - edge.right, edge.top - line.top, line.bottom - edge.bottom)
          )
        ) / scale
        if (cut > 2) {
          findings.push({ kind: 'clipped', detail: `${short(run.text)} passes ${name(el)} by ${Math.round(cut)}px` })
          break
        }
      }
      if (el === slide) break
    }

    const contrast = contrastOf(run)
    // Struck-through copy is faded on purpose, and a bold keyword carries less contrast well.
    const plain = Number(run.style.fontWeight) < 700 && !run.parent.closest('del, s') && run.style.textDecorationLine !== 'line-through'
    if (contrast !== null && contrast < 3 && plain && run.opacity > 0.99 && run.parent.closest('p')) {
      findings.push({
        kind: 'unreadable',
        detail: `body copy ${short(run.text)} ${contrast.toFixed(2)}:1 in ${name(run.parent)}`
      })
    }
    const large = run.fontSize >= 24 || (run.fontSize >= 18.66 && Number(run.style.fontWeight) >= 700)
    if (contrast !== null && contrast < (large ? 3 : 4.5)) {
      findings.push({
        kind: 'low-contrast',
        detail: `${short(run.text)} ${contrast.toFixed(2)}:1 at ${run.fontSize}px in ${name(run.parent)}`,
        contrast
      })
    }
    if (run.fontSize < 16) {
      findings.push({ kind: 'small', detail: `${short(run.text)} ${run.fontSize}px in ${name(run.parent)}`, size: run.fontSize })
    }
  }

  const visible = runs.filter((run) => run.opacity >= 0.05)
  for (let a = 0; a < visible.length; a += 1) {
    for (let b = a + 1; b < visible.length; b += 1) {
      const deepest = Math.max(
        ...visible[a].lines.flatMap((one) =>
          visible[b].lines.map((two) =>
            Math.min(
              Math.min(one.right, two.right) - Math.max(one.left, two.left),
              Math.min(one.bottom, two.bottom) - Math.max(one.top, two.top)
            )
          )
        )
      ) / scale
      if (deepest > 3) {
        findings.push({
          kind: 'overlap',
          detail: `${short(visible[a].text)} and ${short(visible[b].text)} by ${Math.round(deepest)}px`
        })
      }
    }
  }

  // A Takahashi line is one centred statement; a box too narrow for it shifts it right.
  for (const line of slide.querySelectorAll('.sk-takahashi .sk-line')) {
    const range = document.createRange()
    range.selectNodeContents(line)
    const text = range.getBoundingClientRect()
    const shift = Math.round(((text.left + text.right) / 2 - (box.left + box.right) / 2) / scale)
    if (text.width > 0 && Math.abs(shift) > 4) {
      findings.push({ kind: 'off-centre', detail: `${short(line.textContent)} sits ${shift}px off the middle` })
    }
  }

  // Boxes that spill out of the slide even though their text happens to fit.
  for (const el of slide.querySelectorAll('*')) {
    if (el.closest('svg') && el.tagName !== 'svg') continue
    if (el.scrollWidth > el.clientWidth + 2 && el.clientWidth > 0 && getComputedStyle(el).overflowX === 'hidden') {
      findings.push({ kind: 'clipped-box', detail: `${name(el)} ${el.scrollWidth} in ${el.clientWidth}px wide` })
    }
    if (el.scrollHeight > el.clientHeight + 2 && el.clientHeight > 0 && getComputedStyle(el).overflowY === 'hidden') {
      findings.push({ kind: 'clipped-box', detail: `${name(el)} ${el.scrollHeight} in ${el.clientHeight}px tall` })
    }
  }

  for (const image of frame.querySelectorAll('img')) {
    if (!image.complete || image.naturalWidth === 0) {
      findings.push({ kind: 'broken-image', detail: image.currentSrc || image.src })
    }
  }

  return {
    findings,
    links: [...new Set([...document.querySelectorAll('.stage-shell a[href], .deck-outro a[href]')].map((a) => a.href))],
    minFont: runs.length ? Math.min(...runs.map((run) => run.fontSize)) : null
  }

  /**
   * Contrast against whatever is painted behind the text. A gradient has no
   * single colour, so the text is judged against the stop that suits it best:
   * failing there means it is unreadable over the whole gradient.
   */
  function contrastOf({ parent, style, opacity }) {
    const front = rgba(style.webkitTextFillColor || style.color)
    if (!front || style.backgroundClip === 'text' || front[3] === 0) return null
    const layers = []
    for (let el = parent; el; el = el.parentElement) {
      const own = getComputedStyle(el)
      if (own.backgroundImage.includes('url(')) return null
      const stops = (own.backgroundImage.match(/rgba?\([^)]+\)/g) ?? []).map(rgba)
      if (stops.length) layers.push(stops)
      const color = rgba(own.backgroundColor)
      if (color && color[3] > 0) layers.push([color])
      if (color && color[3] >= 1) break
      if (stops.length && stops.every((stop) => stop[3] >= 1)) break
    }
    let backs = [[255, 255, 255, 1]]
    for (const stops of layers.reverse()) {
      backs = backs.flatMap((under) => stops.map((stop) => mix(stop, under))).slice(0, 64)
    }
    return Math.max(
      ...backs.map((back) => {
        const seen = mix([...front.slice(0, 3), front[3] * opacity], back)
        const [light, dark] = [luminance(seen), luminance(back)].sort((x, y) => y - x)
        return (light + 0.05) / (dark + 0.05)
      })
    )
  }

  function rgba(value) {
    const parts = value.match(/^rgba?\(([^)]+)\)$/)?.[1].split(/[\s,/]+/).filter(Boolean).map(Number)
    return parts ? [parts[0], parts[1], parts[2], parts[3] ?? 1] : null
  }

  function mix(over, under) {
    return [0, 1, 2].map((i) => over[i] * over[3] + under[i] * (1 - over[3])).concat(1)
  }

  function luminance(color) {
    const [r, g, b] = color.slice(0, 3).map((channel) => {
      const c = channel / 255
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
    })
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
  }
}
