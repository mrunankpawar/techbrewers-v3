import type { Easing } from 'framer-motion';

/**
 * Shared motion tokens for the hand-drawn micro-interactions.
 *
 * Springs are tuned by damping ratio rather than by feel per component:
 * `pop` overshoots a little (things being tossed out), `settle` barely
 * overshoots (things coming to rest), `tuck` never overshoots (things going
 * away should not bounce on their way out).
 */
export const spring = {
  pop: { type: 'spring', stiffness: 380, damping: 22, mass: 0.9 },
  settle: { type: 'spring', stiffness: 240, damping: 24, mass: 1 },
  tuck: { type: 'spring', stiffness: 460, damping: 42, mass: 0.9 },
} as const;

type Bezier = [number, number, number, number];

/** Strong ease-out for entrances and anything reacting to the cursor */
export const easeOut: Bezier = [0.23, 1, 0.32, 1];
/** Ease-in for launches: slow start, committed exit */
export const easeIn: Bezier = [0.55, 0, 0.75, 0.2];
/** Symmetric curve for on-screen movement between two resting points */
export const easeInOut: Bezier = [0.65, 0, 0.35, 1];

/** Overshoot curve for things that "pop" within a keyframe sequence */
export const popOut: Bezier = [0.34, 1.4, 0.64, 1];

/**
 * The sparkle twinkle all three "Why TechThrusters" illustrations share:
 * draws in small, flares a quarter-turn, settles. A 4-point star looks the
 * same after 90°, so it never has to spin back.
 */
export const twinkle = {
  keyframes: { scale: [1, 0.3, 1.38, 1], rotate: [0, 0, 90, 90] },
  timing: { duration: 1.6, times: [0, 0.23, 0.56, 1], ease: ['easeIn', popOut, 'easeOut'] as Easing[] },
};

/**
 * Hero card illustrations are drawn in a 270×216 frame: the size of a desktop
 * card, in px. The frame is pinned to the card's top-left at that size (and
 * scaled down on phones), so it always lines up with the card's Memoji.
 */
export const CARD = { w: 270, h: 216 } as const;
/** Centre of the card's own Memoji in that frame (p-6 + half of 56px). */
export const AVATAR = { x: 52, y: 52 } as const;

/** Imperative controls a hero card uses to drive its illustration. */
export type StatAnimationHandle = {
  /** Cursor arrived, tap or keyboard focus: show the illustration */
  enter: () => void;
  /** Cursor left or focus moved on: return to rest */
  leave: () => void;
};

/** Imperative controls for one-shot illustrations. */
export type PlayHandle = { play: () => void };
