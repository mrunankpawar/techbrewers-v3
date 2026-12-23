'use client';

import { forwardRef, useId, useImperativeHandle } from 'react';
import { motion, useAnimationControls, useReducedMotion, type Easing } from 'framer-motion';
import { CARD, spring, type StatAnimationHandle } from './motion';

const ORIGIN = { x: 52, y: 53 };
const TARGET = { x: 175, y: 53 };
const R = 38;
/** Position, size and opacity. The roll is separate (SPIN), so the light stays put. */
const REST = { x: 0, y: 0, scale: 0.45, opacity: 0 };
const SPIN_REST = { rotate: -60 };
/** Pins in the globe's own coordinates, in the order they land */
const PINS = [
  { x: -19, y: -5 },
  { x: 15, y: 9 },
  { x: 10, y: -17 },
] as const;
const PIN_DELAY = (i: number) => 0.26 + i * 0.11;

/** Cream land masses, loosely continental, in the globe's own coordinates */
const LAND = [
  'M-30-22c5-6 14-8 19-4s1 9 6 12-1 10-7 10-6 6-11 4-5-9-9-11-3-7 2-11Z',
  'M-6 6c4-2 10 0 11 4s5 6 2 11-5 9-9 9-5-6-4-10-1-6-3-8 0-5 3-6Z',
  'M4-30c6-3 15-1 19 4s6 12 1 14-8-4-12-2-6 5-10 2 0-7-3-10 1-6 5-8Z',
  'M22 2c4 1 9 4 9 9s-4 7-8 6-4-6-5-9 1-6 4-6Z',
];

/** An enamel map pin with its tip at (0, 0), and a shadow where it stands */
function Pin({ id }: { id: string }) {
  return (
    <g strokeLinejoin="round">
      <ellipse cx="1" cy=".4" rx="3.2" ry="1.1" fill="#0b2a2e" opacity=".35" />
      <path d="M0 0Q-15-17-.2-19.6Q15-17 0 0Z" fill={`url(#${id}-pin)`} stroke="#8f3508" strokeWidth=".8" />
      <circle cy="-12.6" r="3.2" fill="#fff6ea" />
      <path d="M-5.6-14.6q1-3.4 4-4.2" fill="none" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" opacity=".75" />
    </g>
  );
}

/**
 * Countries: a small glossy globe rolls out from behind the Memoji, keeps
 * turning slowly, and map pins land on it one after another.
 */
export const CountriesAnimation = forwardRef<StatAnimationHandle>(function CountriesAnimation(_, ref) {
  const globe = useAnimationControls();
  const spin = useAnimationControls();
  const pins = useAnimationControls();
  const ripples = useAnimationControls();
  const reduce = useReducedMotion();
  const id = useId().replace(/:/g, '');
  const u = (name: string) => `url(#${id}-${name})`;

  useImperativeHandle(
    ref,
    () => ({
      enter() {
        const to = { x: TARGET.x - ORIGIN.x, y: TARGET.y - ORIGIN.y, scale: 1 };
        if (reduce) {
          globe.start({ ...to, opacity: 1, transition: { duration: 0, opacity: { duration: 0.2 } } });
          spin.start({ rotate: 0, transition: { duration: 0 } });
          pins.start({ scale: 1, transition: { duration: 0 } });
          return;
        }
        globe.start({ ...to, opacity: 1, transition: { ...spring.settle, opacity: { duration: 0.18, ease: 'easeOut' } } });
        // Rolls in turning forward, lands a few degrees past upright, then
        // keeps drifting back slowly while it is held. One drift, not a loop.
        spin.start({
          rotate: [null, 8, -8],
          transition: { duration: 2.4, times: [0, 0.22, 1], ease: ['easeOut', 'easeInOut'] as Easing[] },
        });
        pins.start((i: number) => ({ scale: 1, transition: { type: 'spring', stiffness: 520, damping: 16, delay: PIN_DELAY(i) } }));
        // A ring spreads from each pin's tip as it lands
        ripples.start((i: number) => ({
          scale: [0.3, 2.2],
          opacity: [0.85, 0],
          transition: { duration: 0.5, delay: PIN_DELAY(i) + 0.07, ease: 'easeOut' },
        }));
      },
      leave() {
        if (reduce) {
          globe.start({ opacity: 0, transition: { duration: 0.2 } });
          pins.start({ scale: 0, transition: { duration: 0, delay: 0.2 } });
          return;
        }
        // Pins lift first (last one in, first one out), then the globe rolls home.
        ripples.stop();
        ripples.set({ opacity: 0 });
        pins.start((i: number) => ({ scale: 0, transition: { duration: 0.14, ease: 'easeIn', delay: (PINS.length - 1 - i) * 0.04 } }));
        spin.start({ ...SPIN_REST, transition: { ...spring.tuck, delay: 0.08 } });
        globe.start({ ...REST, transition: { ...spring.tuck, delay: 0.08, opacity: { duration: 0.16, delay: 0.22, ease: 'easeIn' } } });
      },
    }),
    [globe, spin, pins, ripples, reduce],
  );

  return (
    <svg aria-hidden viewBox={`0 0 ${CARD.w} ${CARD.h}`} className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
      <defs>
        <radialGradient id={`${id}-sea`} cx=".36" cy=".32" r=".75">
          <stop stopColor="#dcf3ee" />
          <stop offset=".55" stopColor="#a8d9d0" />
          <stop offset="1" stopColor="#6aaea9" />
        </radialGradient>
        <linearGradient id={`${id}-land`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#fffdf6" />
          <stop offset="1" stopColor="#f1e3c4" />
        </linearGradient>
        {/* Darkens toward the lower-right limb, so the ball reads as round */}
        <radialGradient id={`${id}-shade`} cx=".38" cy=".34" r=".7">
          <stop offset=".5" stopColor="#0d3236" stopOpacity="0" />
          <stop offset="1" stopColor="#0d3236" stopOpacity=".5" />
        </radialGradient>
        <radialGradient id={`${id}-pin`} cx=".35" cy=".25" r=".85">
          <stop stopColor="#ffa56e" />
          <stop offset=".5" stopColor="#ef6a26" />
          <stop offset="1" stopColor="#b5450b" />
        </radialGradient>
        <clipPath id={`${id}-ball`}>
          <circle r={R} />
        </clipPath>
        <filter id={`${id}-shadow`} x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="1.6" dy="3" stdDeviation="2.2" floodColor="#0b0603" floodOpacity=".5" />
        </filter>
      </defs>
      <g transform={`translate(${ORIGIN.x} ${ORIGIN.y})`}>
        <motion.g initial={REST} animate={globe} filter={u('shadow')}>
          <circle r={R} fill={u('sea')} />
          <g clipPath={u('ball')}>
            <motion.g initial={SPIN_REST} animate={spin}>
              <g fill="none" stroke="#fff" strokeWidth=".8" opacity=".4">
                <path d="M-38 0H38M-33-19Q0-12 33-19M-33 19Q0 12 33 19" />
                <path d="M0-38Q-24 0 0 38Q24 0 0-38" />
              </g>
              <g fill={u('land')} stroke="#d9c49a" strokeWidth=".5">
                {LAND.map((d) => (
                  <path key={d} d={d} />
                ))}
              </g>
            </motion.g>
          </g>
          {/* Shading and gloss stay fixed to the light while the ball turns */}
          <circle r={R} fill={u('shade')} />
          <circle r={R - 0.4} fill="none" stroke="#2c6d6c" strokeWidth=".8" opacity=".55" />
          <ellipse cx="-15" cy="-19" rx="10" ry="5.2" transform="rotate(-36 -15 -19)" fill="#fff" opacity=".55" />
          <circle cx="-25" cy="-8" r="1.6" fill="#fff" opacity=".6" />
          <motion.g initial={SPIN_REST} animate={spin}>
            {PINS.map((p, i) => (
              <g key={i} transform={`translate(${p.x} ${p.y})`}>
                <motion.ellipse
                  custom={i}
                  rx="4"
                  ry="1.6"
                  fill="none"
                  stroke="#fff5e3"
                  strokeWidth="1"
                  initial={{ scale: 0.3, opacity: 0 }}
                  animate={ripples}
                />
                <motion.g custom={i} initial={{ scale: 0 }} animate={pins} style={{ originX: 0.5, originY: 1 }}>
                  <Pin id={id} />
                </motion.g>
              </g>
            ))}
          </motion.g>
        </motion.g>
      </g>
    </svg>
  );
});
