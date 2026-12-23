import assert from 'node:assert/strict'
import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'

// `src/styles.css` styles the bare elements of every slide, and main.tsx loads it
// after the kit. A kit rule for the same element therefore needs a higher
// specificity: at equal or lower specificity its declaration is never applied, and
// the stylesheet describes a slide nobody sees (issue #205).
const kitDir = join('src', 'slide-kit')
const BASE_SELECTORS = { p: '.remotion-slide p', h1: '.remotion-slide h1', kicker: '.slide-kicker' }

const base = parseRules(await readFile(join('src', 'styles.css'), 'utf8'))
const kit = parseRules(await readFile(join(kitDir, 'slide-kit.css'), 'utf8'))
const elements = await classElements()
const dead = []

for (const { selector, properties } of kit) {
  const element = targetOf(selector, elements)
  if (!element) continue

  const baseRule = base.find((rule) => rule.selector === BASE_SELECTORS[element])
  assert.ok(baseRule, `${BASE_SELECTORS[element]} is missing from src/styles.css`)
  if (compare(specificity(selector), specificity(baseRule.selector)) > 0) continue

  for (const property of properties) {
    if (baseRule.properties.includes(property)) {
      dead.push(`${selector} { ${property} } loses to ${baseRule.selector}`)
    }
  }
}

assert.deepEqual(dead, [], 'These slide kit declarations are never applied')
console.log('Slide kit CSS check passed.')

function parseRules(css) {
  return [...css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{([^{}]*)\}/g)].flatMap(
    ([, selectors, body]) => {
      const properties = [...body.matchAll(/(?:^|;)\s*([\w-]+)\s*:/g)].map(([, name]) =>
        name.replace(/^(margin|padding)-.+$/, '$1')
      )
      return selectors.split(',').map((selector) => ({
        selector: selector.trim().replace(/\s+/g, ' '),
        properties
      }))
    }
  )
}

/** Which base-styled element each kit class sits on, read from the components. */
async function classElements() {
  const elements = new Map()

  for (const file of (await readdir(kitDir)).filter((name) => name.endsWith('.tsx'))) {
    const source = await readFile(join(kitDir, file), 'utf8')
    for (const [, tag, names] of source.matchAll(/<(\w+)[^>]*?className="([^"]+)"/g)) {
      const classes = names.split(/\s+/)
      const element = classes.includes('slide-kicker') ? 'kicker' : tag
      if (!(element in BASE_SELECTORS)) continue
      for (const name of classes) if (name.startsWith('sk-')) elements.set(name, element)
    }
  }

  assert.ok(elements.has('sk-kicker') && elements.has('sk-lead'), 'kit components were not read')
  return elements
}

function targetOf(selector, elements) {
  const last = selector.split(' ').at(-1)
  if (last === 'p' || last === 'h1') return last
  return elements.get(last.match(/^\.([\w-]+)$/)?.[1])
}

function specificity(selector) {
  const classes = selector.match(/\.[\w-]+|\[[^\]]+\]|(?<!:):(?!:)[\w-]+/g)?.length ?? 0
  const tags = selector.match(/(?:^|[\s>+~])[a-z][\w-]*/g)?.length ?? 0
  return [classes, tags]
}

function compare(a, b) {
  return a[0] - b[0] || a[1] - b[1]
}
