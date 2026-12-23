'use client';

import { forwardRef, useId, useImperativeHandle } from 'react';
import { motion, useAnimationControls, useReducedMotion } from 'framer-motion';
import { CARD, spring, type StatAnimationHandle } from './motion';

const ORIGIN = { x: 52, y: 51 };
const REST = { x: 0, y: 0, rotate: 0, scale: 0.35, opacity: 0 };

/**
 * Three admission tickets fanned like a hand of cards. Back to front:
 * mustard enamel, ember enamel, white paper. Angles are deliberately uneven.
 */
const TICKETS = [
  { kind: 'mustard', x: 120, y: 60, rotate: -21 },
  { kind: 'ember', x: 156, y: 46, rotate: -2 },
  { kind: 'paper', x: 192, y: 61, rotate: 19 },
] as const;
type Kind = (typeof TICKETS)[number]['kind'];

/** Fill stops (lit from the upper left), edge, and mark colours per ticket */
const FINISH: Record<Kind, { stops: [string, string, string]; edge: string; mark: string; perf: string }> = {
  mustard: { stops: ['#ffdc8a', '#ffc257', '#e9a033'], edge: '#b97d1c', mark: '#4a3214', perf: '#b97d1c' },
  ember: { stops: ['#ffa36b', '#f47940', '#d2561a'], edge: '#9a3a07', mark: '#fff4ea', perf: '#fff1e4' },
  paper: { stops: ['#ffffff', '#fbfbfc', '#f2f4f7'], edge: '#c8cfd8', mark: '#3d3a3a', perf: '#aeb7c2' },
};

/** 72×44 ticket outline centred on (0, 0), notched where the stub tears off at x = 15 */
const OUTLINE =
  'M-31-22H11A4 4 0 0 0 19-22H31Q36-22 36-17V17Q36 22 31 22H19A4 4 0 0 0 11 22H-31Q-36 22-36 17V-17Q-36-22-31-22Z';

const open = (i: number) => {
  const t = TICKETS[i];
  return { x: t.x - ORIGIN.x, y: t.y - ORIGIN.y, rotate: t.rotate, scale: 1, opacity: 1 };
};

/** A ticket: enamel or paper face, perforated stub, a `</>` stamp and a barcode */
function Ticket({ kind, id }: { kind: Kind; id: string }) {
  const f = FINISH[kind];
  const grad = `${id}-${kind}`;
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <linearGradient id={grad} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor={f.stops[0]} />
          <stop offset=".45" stopColor={f.stops[1]} />
          <stop offset="1" stopColor={f.stops[2]} />
        </linearGradient>
      </defs>
      <path d={OUTLINE} fill={`url(#${grad})`} stroke={f.edge} strokeWidth=".9" />
      {/* a bright line along the lit top edge */}
      <path d="M-31-20.4H9M21-20.4H31" stroke="#fff" strokeWidth="1.2" opacity=".7" />
      <path d="M15-16.5V16.5" stroke={f.perf} strokeWidth="1.3" strokeDasharray="0 3.6" />
      <path d="M-17-6.5l-6.5 6.5 6.5 6.5M-3-6.5l6.5 6.5-6.5 6.5M-7.6-9-12.4 9" fill="none" stroke={f.mark} strokeWidth="2.1" opacity=".88" />
      <path d="M22.5-10.5v21M25.5-10.5v21M29-10.5v21" stroke={f.mark} strokeWidth="1.5" opacity=".7" />
      <path d="M27.2-10.5v21" stroke={f.mark} strokeWidth=".7" opacity=".7" />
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
  const id = useId().replace(/:/g, '');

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
      <defs>
        {/* On the wrapper, outside each ticket's rotation, so every shadow falls down-right */}
        <filter id={`${id}-shadow`} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="1.2" dy="2.2" stdDeviation="1.5" floodColor="#3a1f12" floodOpacity=".26" />
        </filter>
      </defs>
      <g filter={`url(#${id}-shadow)`}>
        {TICKETS.map((t, i) => (
          <g key={t.kind} transform={`translate(${ORIGIN.x} ${ORIGIN.y})`}>
            <motion.g custom={i} initial={REST} animate={tickets}>
              <Ticket kind={t.kind} id={id} />
            </motion.g>
          </g>
        ))}
      </g>
    </svg>
  );
});
