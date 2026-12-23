'use client';

import Image from 'next/image';
import { forwardRef, useEffect, useImperativeHandle } from 'react';
import { useAnimate, useReducedMotion } from 'framer-motion';
import { AVATAR, CARD, spring, type StatAnimationHandle } from './motion';

/** Diameter of a fanned avatar in the card frame (the card's own is 56 + ring) */
const SIZE = 58;

/**
 * Where each Memoji lands, in the 270×216 card frame. Left to right, each one
 * a little further, higher or lower and tilted its own way so the row reads
 * as a loose, hand-placed fan rather than a grid.
 */
const FAN = [
  { src: '/images/header/2.png', x: 104, y: 56, rotate: -9 },
  { src: '/images/header/4.png', x: 155, y: 47, rotate: 6 },
  { src: '/images/header/3.png', x: 206, y: 55, rotate: -12 },
] as const;

const pct = (v: number) => `${(v / SIZE) * 100}%`;

/**
 * Members: more Memojis slide out from behind the card's own avatar and fan
 * out to the right, then tuck back behind it.
 */
export const MembersAnimation = forwardRef<StatAnimationHandle>(function MembersAnimation(_, ref) {
  const [scope, animate] = useAnimate();
  const reduce = useReducedMotion();

  useEffect(() => {
    animate('[data-fan]', { x: 0, y: 0, rotate: 0, scale: 0.82, opacity: 0 }, { duration: 0 });
  }, [animate]);

  useImperativeHandle(
    ref,
    () => ({
      enter() {
        FAN.forEach((f, i) => {
          const el = `[data-fan="${i}"]`;
          const to = { x: pct(f.x - AVATAR.x), y: pct(f.y - AVATAR.y), rotate: f.rotate, scale: 1 };
          if (reduce) {
            animate(el, to, { duration: 0 });
            animate(el, { opacity: 1 }, { duration: 0.2 });
            return;
          }
          // The nearest one leaves first; the far one has further to go, so it
          // starts a beat later and arrives last, which reads as a fan opening.
          const delay = i * 0.045;
          animate(el, to, { ...spring.pop, delay });
          animate(el, { opacity: 1 }, { duration: 0.16, delay, ease: 'easeOut' });
        });
      },
      leave() {
        FAN.forEach((_, i) => {
          const el = `[data-fan="${i}"]`;
          if (reduce) {
            animate(el, { opacity: 0 }, { duration: 0.2 });
            return;
          }
          // Far one first, so they stack back up behind the avatar in order.
          const delay = (FAN.length - 1 - i) * 0.03;
          animate(el, { x: 0, y: 0, rotate: 0, scale: 0.82 }, { ...spring.tuck, delay });
          animate(el, { opacity: 0 }, { duration: 0.14, delay: delay + 0.12, ease: 'easeIn' });
        });
      },
    }),
    [animate, reduce],
  );

  return (
    <div ref={scope} aria-hidden className="pointer-events-none absolute inset-0">
      {/* Reverse order so the left (first-arriving) one sits on top */}
      {[...FAN].reverse().map((f) => {
        const i = FAN.indexOf(f);
        return (
          <div
            key={f.src}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{
              left: `${(AVATAR.x / CARD.w) * 100}%`,
              top: `${(AVATAR.y / CARD.h) * 100}%`,
              width: `${(SIZE / CARD.w) * 100}%`,
              aspectRatio: '1',
            }}
          >
            {/* A paper-white rim lit from the upper left, with a short shadow down-right */}
            <div
              data-fan={i}
              className="h-full w-full rounded-full bg-[linear-gradient(135deg,#ffffff_25%,#f2f4f7_60%,#dce1e7)] p-[5%] shadow-[2px_4px_8px_-3px_rgba(58,31,18,0.5),inset_0_0_0_0.5px_#c8cfd8]"
              style={{ opacity: 0 }}
            >
              <div className="relative h-full w-full overflow-hidden rounded-full bg-white shadow-[inset_0_0_0_0.5px_rgba(26,18,11,0.18)]">
                <Image src={f.src} alt="" fill sizes="64px" className="scale-110 object-cover" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
});
