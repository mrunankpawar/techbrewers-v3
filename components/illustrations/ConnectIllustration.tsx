'use client';

import { forwardRef } from 'react';
import { motion, useAnimationControls, type Easing } from 'framer-motion';
import { twinkle, type PlayHandle } from '../animations/motion';
import { usePlayOnce } from './usePlayOnce';

const INK = '#251b17';
const BUBBLE = 'M85 53h69a44 44 0 0 1 0 88h-42l-38 24 5-25a44 44 0 0 1 6-87Z';
const REPLY = 'M164 113h64a42 42 0 0 1 6 84l8 23-40-22h-38a42 42 0 0 1 0-85Z';

/**
 * The bounce a bubble does when it "speaks": a quick squash, a stretch up
 * with a lean, then it settles with one small follow-through hop.
 * Kept within the tile: the stretch tops out at 1.06.
 */
const talk = (delay: number, lean: number) => ({
  scale: [1, 0.93, 1.06, 0.99, 1],
  rotate: [0, -lean, lean * 1.2, -lean * 0.4, 0],
  y: [0, 1, -8, -3, 0],
  transition: {
    duration: 0.9,
    delay,
    times: [0, 0.14, 0.38, 0.66, 1],
    ease: ['easeOut', [0.34, 1.3, 0.64, 1], 'easeInOut', 'easeOut'] as Easing[],
  },
});

/**
 * Connect: a speech bubble types (three dots hop in turn) and a smiling
 * orange bubble answers with a bounce a beat later, like a conversation.
 */
export const ConnectIllustration = forwardRef<PlayHandle, { className?: string }>(function ConnectIllustration({ className }, ref) {
  const bubble = useAnimationControls();
  const dots = useAnimationControls();
  const reply = useAnimationControls();
  const star = useAnimationControls();

  usePlayOnce(ref, async () => {
    // A small conversation: the first bubble speaks, its dots "type" twice in
    // a ripple, and only then does the orange bubble answer.
    await Promise.all([
      bubble.start(talk(0, 4)),
      dots.start((i: number) => ({
        y: [0, -12, 0, -12, 0],
        transition: { duration: 0.8, delay: 0.18 + i * 0.09, times: [0, 0.25, 0.5, 0.75, 1], ease: 'easeInOut' },
      })),
      reply.start(talk(0.95, -5)),
      star.start({ ...twinkle.keyframes, transition: { ...twinkle.timing, delay: 1.05 } }),
    ]);
    star.set({ rotate: 0 });
  });

  return (
    <svg viewBox="22 14 262 262" aria-hidden className={className}>
      <g fill="#fff9ea" stroke={INK} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
        <motion.g animate={bubble}>
          <g transform="rotate(-8 120 105)">
            <path d={BUBBLE} fill="#281e19" transform="translate(4 6)" />
            <path d={BUBBLE} />
            <g fill="#281e19">
              {[92, 119, 146].map((cx, i) => (
                <motion.circle key={cx} custom={i} animate={dots} cx={cx} cy="97" r="5" />
              ))}
            </g>
          </g>
        </motion.g>
        <motion.g animate={reply}>
          <g transform="rotate(8 200 155)">
            <path d={REPLY} fill="#251b17" transform="translate(4 6)" />
            <path d={REPLY} fill="#fa652b" />
            <path d="M183 141v9m26-9v9" strokeWidth="7" />
            <path d="M177 163q19 24 38 0" fill="none" strokeWidth="5" />
          </g>
        </motion.g>
        <g transform="translate(230 72)">
          <motion.g animate={star}>
            <path d="M0-19q2 18 16 19-14 2-16 19-3-17-16-19 13-1 16-19Z" />
          </motion.g>
        </g>
        <path d="M94 180l-12 12m25-4-4 16m-20-35-16 4" fill="none" />
      </g>
    </svg>
  );
});
