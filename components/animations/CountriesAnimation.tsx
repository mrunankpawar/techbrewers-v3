'use client';

import { forwardRef, useImperativeHandle } from 'react';
import { motion, useAnimationControls, useReducedMotion, type Easing } from 'framer-motion';
import { CARD, spring, type StatAnimationHandle } from './motion';

const INK = '#211710';
const ORIGIN = { x: 52, y: 53 };
const TARGET = { x: 175, y: 53 };
const REST = { x: 0, y: 0, rotate: -60, scale: 0.45, opacity: 0 };
/** Pins in the globe's own coordinates, in the order they pop */
const PINS = [
  { x: -19, y: -5 },
  { x: 15, y: 9 },
  { x: 10, y: -17 },
] as const;

/** Little map pin with its tip at (0, 0) */
function Pin() {
  return (
    <g stroke={INK} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M0 0Q-17-19 0-20Q17-19 0 0Z" fill="#ff783b" />
      <circle cy="-13" r="3" fill="#fffaf0" stroke="none" />
    </g>
  );
}

/**
 * Countries: a miniature globe rolls out from behind the Memoji, turns
 * slowly, and pins pop up on it one after another.
 */
export const CountriesAnimation = forwardRef<StatAnimationHandle>(function CountriesAnimation(_, ref) {
  const globe = useAnimationControls();
  const pins = useAnimationControls();
  const reduce = useReducedMotion();

  useImperativeHandle(
    ref,
    () => ({
      enter() {
        const to = { x: TARGET.x - ORIGIN.x, y: TARGET.y - ORIGIN.y, scale: 1 };
        if (reduce) {
          globe.start({ ...to, rotate: 0, opacity: 1, transition: { duration: 0, opacity: { duration: 0.2 } } });
          pins.start({ scale: 1, transition: { duration: 0 } });
          return;
        }
        globe.start({
          ...to,
          opacity: 1,
          // Rolls in turning forward, lands a few degrees past upright, then
          // keeps drifting back slowly while it is held. One drift, not a loop.
          rotate: [null, 8, -8],
          transition: {
            ...spring.settle,
            opacity: { duration: 0.18, ease: 'easeOut' },
            rotate: { duration: 2.4, times: [0, 0.22, 1], ease: ['easeOut', 'easeInOut'] as Easing[] },
          },
        });
        pins.start((i: number) => ({ scale: 1, transition: { type: 'spring', stiffness: 520, damping: 16, delay: 0.26 + i * 0.11 } }));
      },
      leave() {
        if (reduce) {
          globe.start({ opacity: 0, transition: { duration: 0.2 } });
          pins.start({ scale: 0, transition: { duration: 0, delay: 0.2 } });
          return;
        }
        // Pins drop first (last one in, first one out), then the globe rolls home.
        pins.start((i: number) => ({ scale: 0, transition: { duration: 0.14, ease: 'easeIn', delay: (PINS.length - 1 - i) * 0.04 } }));
        globe.start({ ...REST, transition: { ...spring.tuck, delay: 0.08, opacity: { duration: 0.16, delay: 0.22, ease: 'easeIn' } } });
      },
    }),
    [globe, pins, reduce],
  );

  return (
    <svg aria-hidden viewBox={`0 0 ${CARD.w} ${CARD.h}`} className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
      <g transform={`translate(${ORIGIN.x} ${ORIGIN.y})`}>
        <motion.g initial={REST} animate={globe}>
          <circle r="38" fill="#aedbd3" />
          <path
            d="M-38 0H38M-32-19Q0-11 32-19M-32 19Q0 11 32 19M0-38Q-42 0 0 38Q42 0 0-38"
            stroke={INK}
            strokeWidth="1.4"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {PINS.map((p, i) => (
            <g key={i} transform={`translate(${p.x} ${p.y})`}>
              <motion.g custom={i} initial={{ scale: 0 }} animate={pins} style={{ originX: 0.5, originY: 1 }}>
                <Pin />
              </motion.g>
            </g>
          ))}
        </motion.g>
      </g>
    </svg>
  );
});
