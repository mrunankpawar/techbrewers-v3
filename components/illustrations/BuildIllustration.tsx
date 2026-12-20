'use client';

import { forwardRef } from 'react';
import { motion, useAnimationControls, type Easing } from 'framer-motion';
import { twinkle, type PlayHandle } from '../animations/motion';
import { RocketIllustration } from './RocketIllustration';
import { usePlayOnce } from './usePlayOnce';

/**
 * Build: the rocket crouches, launches diagonally out of the frame on a puff
 * of smoke with its flame flickering, then swoops back in from the opposite
 * corner and settles on a spring.
 */
export const BuildIllustration = forwardRef<PlayHandle, { className?: string }>(function BuildIllustration({ className }, ref) {
  const ship = useAnimationControls();
  const flame = useAnimationControls();
  const smoke = useAnimationControls();
  const stars = useAnimationControls();

  usePlayOnce(ref, async () => {
    await Promise.all([
      ship.start({
        // crouch, crouch deeper, out of frame top-right, jump unseen to
        // bottom-left, back in, overshoot, settle
        x: [0, -9, -12, 245, 245, -250, -250, 9, -3, 0],
        y: [0, 12, 14, -285, -285, 290, 290, -11, 4, 0],
        rotate: [0, -5, 3, 0, 0, 0, 0, 0, 0, 0],
        opacity: [1, 1, 1, 1, 0, 0, 1, 1, 1, 1],
        transition: {
          duration: 2,
          times: [0, 0.12, 0.21, 0.47, 0.48, 0.49, 0.5, 0.81, 0.91, 1],
          ease: ['easeOut', 'easeInOut', [0.6, 0, 0.9, 0.4], 'linear', 'linear', 'linear', [0.1, 0.6, 0.3, 1], 'easeInOut', 'easeInOut'] as Easing[],
        },
      }),
      flame.start({ scaleY: [1, 1.42, 1, 1.38, 1.05, 1.42, 1.1, 1.36, 1, 1.3, 1, 1.2, 1], transition: { duration: 1.44, ease: 'easeInOut' } }),
      // A cartoon puff at liftoff: billows out, then shrinks away rather than
      // fading (cream fading over the dark tile turns a muddy grey), and is
      // gone before the rocket swoops back in.
      smoke.start({
        opacity: [0, 1, 1, 1],
        x: [0, -16, -30, -38],
        y: [0, 12, 24, 30],
        scale: [0.1, 1, 1.15, 0],
        transition: { duration: 0.62, delay: 0.42, times: [0, 0.3, 0.55, 1], ease: ['easeOut', 'easeOut', 'easeIn'] as Easing[] },
      }),
      stars.start({ ...twinkle.keyframes, transition: twinkle.timing }),
    ]);
    stars.set({ rotate: 0 });
  });

  return (
    <svg viewBox="22 14 262 262" aria-hidden className={className}>
      <g fill="#fff9ea" stroke="#251b17" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
        <g stroke="#fff4da" fill="#ffbc43" strokeWidth="2.5">
          <g transform="translate(85 67)">
            <motion.g animate={stars}>
              <path d="M0-18q2 16 15 18-13 1-15 18-2-17-15-18 13-2 15-18Z" />
            </motion.g>
          </g>
          <g transform="translate(252 166)">
            <motion.g animate={stars}>
              <path d="M0-16q2 14 13 16-11 1-13 16-2-15-13-16 11-2 13-16Z" />
            </motion.g>
          </g>
          <path d="M53 119h9m-4-5v10m142 85h10m-5-5v10M134 40h7m-4-4v8" fill="none" />
        </g>
        <motion.g initial={{ opacity: 0 }} animate={smoke}>
          <circle cx="102" cy="190" r="18" />
          <circle cx="82" cy="202" r="21" />
          <circle cx="113" cy="212" r="14" />
        </motion.g>
        <motion.g animate={ship}>
          <g transform="translate(168 121) rotate(40)">
            <RocketIllustration flame={flame} />
          </g>
        </motion.g>
      </g>
    </svg>
  );
});
