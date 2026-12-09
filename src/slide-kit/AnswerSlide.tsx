import type { ReactNode } from 'react'
import { useEnter } from './motion'
import { SlideHeading } from './SlideHeading'
import { Slide } from './Slide'

export type AnswerSlideProps = {
  frame: number
  /** Small context line, for example the date or the trigger. */
  kicker?: string
  /** The answer to the opening question, in one or two lines. */
  heading: string
  /** The detail behind the answer, usually a ComparisonTable. */
  children?: ReactNode
}

/**
 * The slide right after a TakahashiSlide opening: the answer in a normal-size
 * headline, with the detail under it. Together the two slides do what one
 * crowded opening used to do, and the first one stays readable in a second.
 */
export function AnswerSlide({ frame, kicker, heading, children }: AnswerSlideProps) {
  const detail = useEnter(frame, 16, 28)

  return (
    <Slide tone="paper" grid className="sk-answer-slide">
      <SlideHeading frame={frame} kicker={kicker} heading={heading} />
      {children ? (
        <div className="sk-answer-detail" style={detail}>
          {children}
        </div>
      ) : null}
    </Slide>
  )
}
