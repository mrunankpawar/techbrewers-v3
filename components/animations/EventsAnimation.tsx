'use client';

import { forwardRef, useImperativeHandle } from 'react';
import { motion, useAnimationControls, useReducedMotion } from 'framer-motion';
import { CARD, spring, type StatAnimationHandle } from './motion';

const INK = '#211710';
const ORIGIN = { x: 52, y: 51 };
const REST = { x: 0, y: 0, rotate: 0, scale: 0.35, opacity: 0 };

/**
 * Three event tickets fanned like a hand of cards. Back to front: mustard,
 * burnt orange, cream. Angles are deliberately uneven.
 */
const TICKETS = [
  { fill: '#ffc257', x: 120, y: 60, rotate: -21 },
  { fill: '#f47940', x: 156, y: 46, rotate: -2 },
  { fill: '#fffaf0', x: 192, y: 61, rotate: 19 },
] as const;

const open = (i: number) => {
  const t = TICKETS[i];
  return { x: t.x - ORIGIN.x, y: t.y - ORIGIN.y, rotate: t.rotate, scale: 1, opacity: 1 };
};

/** A 72×44 ticket centred on (0, 0): tear line, a little `</>`, a barcode stub */
function Ticket({ fill }: { fill: string }) {
  return (
    <g stroke={INK} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <rect x="-36" y="-22" width="72" height="44" rx="6" fill={fill} strokeWidth="1.5" />
      <path d="M15-19v4m0 5v4m0 5v4m0 5v4m0 5v2" strokeWidth="1.4" />
      <path d="M-18-6l-7 6 7 6m14-12 7 6-7 6m-4-14-5 16" strokeWidth="2" />
      <path d="M23-11v22m5-22v22" strokeWidth="2.5" />
    </g>
  );
}

/**
 * Events & workshops: three tickets slide out from behind the Memoji and
 * fan open, then shuffle back behind it.
 */
export const EventsAnimation = forwardRef<StatAnimationHandle>(function EventsAnimation(_, ref) {
  const tickets = useAnimationControls();
  const reduce = useReducedMotion();

  useImperativeHandle(
    ref,
    () => ({
      enter() {
        tickets.start((i: number) =>
          reduce
            ? { ...open(i), transition: { duration: 0, opacity: { duration: 0.2 } } }
            : {
                ...open(i),
                transition: { ...spring.pop, delay: i * 0.04, opacity: { duration: 0.14, delay: i * 0.04, ease: 'easeOut' } },
              },
        );
      },
      leave() {
        tickets.start((i: number) => {
          if (reduce) return { opacity: 0, transition: { duration: 0.2 } };
          const delay = (TICKETS.length - 1 - i) * 0.025;
          return { ...REST, transition: { ...spring.tuck, delay, opacity: { duration: 0.14, delay: delay + 0.1, ease: 'easeIn' } } };
        });
      },
    }),
    [tickets, reduce],
  );

  return (
    <svg aria-hidden viewBox={`0 0 ${CARD.w} ${CARD.h}`} className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
      {TICKETS.map((t, i) => (
        <g key={t.fill} transform={`translate(${ORIGIN.x} ${ORIGIN.y})`}>
          <motion.g custom={i} initial={REST} animate={tickets}>
            <Ticket fill={t.fill} />
          </motion.g>
        </g>
      ))}
    </svg>
  );
});
