'use client';

import { forwardRef, useCallback, useEffect, useId, useImperativeHandle, useRef } from 'react';
import { animate, motion, useAnimationControls, useReducedMotion } from 'framer-motion';
import { RocketIllustration } from '../illustrations/RocketIllustration';
import { AVATAR, CARD, easeOut, spring, type StatAnimationHandle } from './motion';

/**
 * Flight path in the 270×216 card frame: from a launch spot just right of
 * the Memoji (where the rocket is fully visible), slightly downhill, bottoming
 * out mid-card well above the numbers, then climbing out past the top-right
 * corner. Shaped after the reference prototype's flight.
 */
const P0 = { x: 98, y: 58 };
const P1 = { x: 160, y: 104 };
const P2 = { x: 236, y: 36 };
const PATH = `M${P0.x} ${P0.y}Q${P1.x} ${P1.y} ${P2.x} ${P2.y}`;
const SCALE = 0.31;
/** The rocket keeps going a little past the end of the trail, out of the card */
const OVERSHOOT = 1.22;

function pointAt(t: number) {
  const u = 1 - t;
  const x = u * u * P0.x + 2 * u * t * P1.x + t * t * P2.x;
  const y = u * u * P0.y + 2 * u * t * P1.y + t * t * P2.y;
  const dx = 2 * u * (P1.x - P0.x) + 2 * t * (P2.x - P1.x);
  const dy = 2 * u * (P1.y - P0.y) + 2 * t * (P2.y - P1.y);
  // The artwork points up (nose at -y), so heading = tangent angle + 90°.
  return { x, y, angle: (Math.atan2(dy, dx) * 180) / Math.PI + 90 };
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * And growing: the rocket peeks out from behind the Memoji, crouches, then
 * launches along a dotted curve and out of the card, flame flickering.
 * It plays once per hover; hovering again mid-flight does not restart it.
 */
export const GrowthAnimation = forwardRef<StatAnimationHandle>(function GrowthAnimation(_, ref) {
  const reduce = useReducedMotion();
  const rocket = useAnimationControls();
  const slide = useAnimationControls();
  const crouch = useAnimationControls();
  const flame = useAnimationControls();
  const trail = useAnimationControls();
  const placeRef = useRef<SVGGElement>(null);
  const revealRef = useRef<SVGPathElement>(null);
  const flying = useRef(false);
  const uid = useId().replace(/:/g, '');
  const maskId = `growth-trail-${uid}`;
  const shadowId = `growth-shadow-${uid}`;

  /** Put the rocket on the curve (t may run past 1) and reveal the trail up to it */
  const place = useCallback((t: number) => {
    const p = pointAt(t);
    placeRef.current?.setAttribute('transform', `translate(${p.x} ${p.y}) rotate(${p.angle})`);
    revealRef.current?.setAttribute('stroke-dashoffset', String(1 - Math.min(t, 1)));
  }, []);

  useEffect(() => place(0), [place]);

  useImperativeHandle(
    ref,
    () => ({
      async enter() {
        if (flying.current) return;
        flying.current = true;
        try {
          if (reduce) {
            // No flight: show the rocket partway along its trail, then fade away.
            place(0.72);
            rocket.set({ scale: 1, opacity: 0 });
            trail.set({ opacity: 0 });
            await Promise.all([rocket.start({ opacity: 1, transition: { duration: 0.2 } }), trail.start({ opacity: 1, transition: { duration: 0.2 } })]);
            await wait(1200);
            await Promise.all([rocket.start({ opacity: 0, transition: { duration: 0.25 } }), trail.start({ opacity: 0, transition: { duration: 0.25 } })]);
            return;
          }
          place(0);
          trail.set({ opacity: 1 });

          // 1. Slide out from behind the Memoji onto the launch spot.
          slide.set({ x: AVATAR.x - P0.x, y: AVATAR.y - P0.y });
          rocket.start({ scale: 1, opacity: 1, transition: { ...spring.pop, opacity: { duration: 0.12 } } });
          slide.start({ x: 0, y: 0, transition: spring.pop });
          // Start the crouch as the slide is settling, not after its spring
          // has fully come to rest, so there's no dead pause before liftoff.
          await wait(300);

          // 2. Anticipation: sit back, nose lifting a touch.
          await crouch.start({ x: -4, y: -3, rotate: 7, transition: { duration: 0.18, ease: easeOut } });

          // 3. Launch: the crouch releases as it goes, the flame flickers, slow
          //    start then committed, out past the corner.
          crouch.start({ x: 0, y: 0, rotate: 0, transition: { duration: 0.22, ease: easeOut } });
          flame.start({ scaleY: [1, 1.45, 1.05, 1.4, 1.1, 1.35, 0.9], transition: { duration: 0.95, ease: 'linear' } });
          await animate(0, OVERSHOOT, { duration: 1.05, ease: [0.55, 0.05, 0.35, 1], onUpdate: place });

          // 4. The trail lingers for a moment, then clears.
          rocket.set({ scale: 0, opacity: 0 });
          await trail.start({ opacity: 0, transition: { duration: 0.45, delay: 0.15, ease: 'easeOut' } });
          flame.set({ scaleY: 1 });
        } finally {
          flying.current = false;
        }
      },
      // The flight always finishes on its own, so leaving does nothing.
      leave() {},
    }),
    [reduce, slide, rocket, crouch, flame, trail, place],
  );

  return (
    <svg aria-hidden viewBox={`0 0 ${CARD.w} ${CARD.h}`} className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse">
          <path ref={revealRef} d={PATH} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1} stroke="#fff" strokeWidth="8" fill="none" />
        </mask>
        {/* Applied outside the rotation, so the shadow always falls down-right */}
        <filter id={shadowId} x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="1.4" dy="2.4" stdDeviation="1.4" floodColor="#3a1505" floodOpacity=".42" />
        </filter>
      </defs>
      <motion.g initial={{ opacity: 0 }} animate={trail}>
        <path d={PATH} mask={`url(#${maskId})`} fill="none" stroke="#fffaf0" strokeWidth="3.6" strokeLinecap="round" strokeDasharray="0 6.5" />
      </motion.g>
      <motion.g animate={slide} filter={`url(#${shadowId})`}>
        <g ref={placeRef}>
          <motion.g initial={{ scale: 0, opacity: 0 }} animate={rocket}>
            <motion.g animate={crouch}>
              <g transform={`scale(${SCALE})`}>
                <RocketIllustration flame={flame} />
              </g>
            </motion.g>
          </motion.g>
        </g>
      </motion.g>
    </svg>
  );
});
