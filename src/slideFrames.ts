// Kept free of imports: scripts/check-motion.mjs runs this file in plain Node.

/** Closing frames of a slide that already show the change to the next one. */
export const TRANSITION_FRAMES = 24

/** Frame at which the entrance animations of a slide have finished. */
const SETTLED_FRAME = 112

/**
 * The frame, counted from the start of the slide, a reader is left on. A short
 * slide reaches its transition before SETTLED_FRAME, so it rests on the last
 * frame before that; resting later leaves it half replaced by the next slide.
 */
export function settledFrameOf(durationInFrames: number, isLastSlide: boolean): number {
  const ownFrames = isLastSlide ? durationInFrames : durationInFrames - TRANSITION_FRAMES
  return Math.min(SETTLED_FRAME, Math.max(0, ownFrames - 1))
}
