'use client';

import { forwardRef } from 'react';
import { motion, useAnimationControls, type Easing } from 'framer-motion';
import { twinkle, type PlayHandle } from '../animations/motion';
import { Sparkle } from './RocketIllustration';
import { usePlayOnce } from './usePlayOnce';

const INK = '#251b17';
const D = 1.65;

/**
 * Learn: a spiral notebook with a little `</>` on it. On play the pencil
 * lifts back to the start of the line and writes it again, the stroke
 * following the pencil tip, and the sparkle twinkles.
 */
export const LearnIllustration = forwardRef<PlayHandle, { className?: string }>(function LearnIllustration({ className }, ref) {
  const pen = useAnimationControls();
  const ink = useAnimationControls();
  const star = useAnimationControls();

  usePlayOnce(ref, async () => {
    const writing = pen.start({
      // Lift back to the line start (quick, tilting), then write in four
      // little strokes back to rest. The last 30% is a quiet hold.
      x: [0, -65, -49, -33, -16, 0, 0],
      y: [0, 2, 6, -3, 2, 0, 0],
      rotate: [0, -10, 0, -4, 0, 0, 0],
      transition: {
        duration: D,
        times: [0, 0.15, 0.3, 0.43, 0.56, 0.7, 1],
        ease: [[0.33, 0, 0.2, 1], 'easeInOut', 'easeInOut', 'easeInOut', [0.3, 0, 0.2, 1], 'linear'] as Easing[],
      },
    });
    const twinkling = star.start({ ...twinkle.keyframes, transition: { ...twinkle.timing, duration: D } });
    // The old line fades while the pencil lifts, then is redrawn in step with the tip.
    await ink.start({ opacity: 0, transition: { duration: 0.18, ease: 'easeOut' } });
    ink.set({ pathLength: 0, opacity: 1 });
    const drawing = ink.start({ pathLength: 1, transition: { duration: D * 0.55, delay: D * 0.15 - 0.18, ease: 'linear' } });
    await Promise.all([writing, twinkling, drawing]);
    star.set({ rotate: 0 });
  });

  return (
    <svg viewBox="22 14 262 262" aria-hidden className={className}>
      <g fill="#fff9ea" stroke={INK} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
        <g transform="rotate(-9 152 138)">
          <rect x="77" y="64" width="151" height="158" rx="14" fill="#291e19" />
          <rect x="73" y="56" width="150" height="158" rx="13" fill="#f36a27" />
          <rect x="73" y="48" width="145" height="156" rx="11" />
          <path d="M100 49v154" stroke="#ef9f7c" strokeWidth="2" />
          <path d="M63 70h19m-19 24h19m-19 24h19m-19 24h19m-19 24h19m-19 24h19" strokeWidth="7" />
          <path d="M137 78l-15 12 15 12m35-24 15 12-15 12m-13-30-11 36" strokeWidth="5" />
          <path d="M118 128h74m-74 13h46" strokeWidth="5" stroke="#afc2bd" />
          <motion.path
            d="M117 173q14-17 18-5t17-2q6-8 8 0t14 1l10-2"
            stroke="#e85c1b"
            strokeWidth="5"
            fill="none"
            initial={{ pathLength: 1, opacity: 1 }}
            animate={ink}
          />
        </g>
        <motion.g animate={pen}>
          <g transform="translate(188 159) rotate(39)">
            <path d="M-11-135h22v111L0 0l-11-24Z" fill="#ffb534" />
            <path d="M-11-24 0 0l11-24Z" />
            <path d="M-4-9h8L0 0Z" fill="#231912" />
            <path d="M-11-122v-13q0-7 7-7h8q7 0 7 7v13" fill="#f47347" />
            <path d="M-11-122h22v10h-22z" fill="#add3cf" />
            <path d="M-3-104v71" stroke="#fff2ae" />
          </g>
        </motion.g>
        <g transform="translate(43 66)">
          <motion.g animate={star}>
            <Sparkle />
          </motion.g>
        </g>
        <path d="M248 180l17 8m-25 4 9 14m3-38 16-2" fill="none" />
      </g>
    </svg>
  );
});
