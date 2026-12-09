import { useEnter } from './motion'
import { renderLines } from './lines'
import { Slide } from './Slide'

export type TakahashiSlideProps = {
  frame: number
  /**
   * The only copy on the slide. A few words, two or three short lines split
   * with "\n". The type is sized from the longest line so it fills the canvas.
   */
  heading: string
}

/** Width available inside the 1280px standard canvas after the slide padding. */
const CONTENT_WIDTH = 1080
/** Height available inside the 1080px canvas after the slide padding. */
const CONTENT_HEIGHT = 880
const LINE_HEIGHT = 1.12
const MAX_FONT_SIZE = 220
const MIN_FONT_SIZE = 96

/**
 * Width of one line in ems at the 900 weight: full-width characters count 1,
 * capitals and digits about 0.72, other ASCII about 0.58.
 */
function lineWidthEm(line: string) {
  let width = 0
  for (const char of line) {
    if (char.charCodeAt(0) >= 0x2000) width += 1
    else if (/[A-Z0-9]/.test(char)) width += 0.72
    else width += 0.58
  }
  return width
}

function takahashiFontSize(heading: string) {
  const lines = heading.split('\n')
  const widest = Math.max(1, ...lines.map(lineWidthEm))
  const byWidth = CONTENT_WIDTH / widest
  const byHeight = CONTENT_HEIGHT / (lines.length * LINE_HEIGHT)
  return Math.round(Math.max(MIN_FONT_SIZE, Math.min(MAX_FONT_SIZE, byWidth, byHeight)))
}

/**
 * Opening slide in the Takahashi method: a few words, as large as the canvas
 * allows, and nothing else.
 *
 * The first slide of a deck is read in a second. It names the topic in the
 * viewer's own words; the answer, the table and the detail go on the next
 * slide, never on this one.
 */
export function TakahashiSlide({ frame, heading }: TakahashiSlideProps) {
  const enter = useEnter(frame, 0, 36)

  return (
    <Slide tone="paper" grid logo center className="sk-takahashi-slide">
      <h1
        className="sk-takahashi"
        style={{ ...enter, fontSize: `${takahashiFontSize(heading)}px`, lineHeight: LINE_HEIGHT }}
      >
        {renderLines(heading)}
      </h1>
    </Slide>
  )
}
