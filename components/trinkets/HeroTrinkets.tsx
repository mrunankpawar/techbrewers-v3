'use client';

import { useId } from 'react';
import styles from './trinkets.module.css';
import { TrinketFrame } from './WhyTrinkets';

/**
 * Trinkets for the four hero stat cards. Each is a small object that sits
 * in the card's top-right corner at rest and performs one action while
 * `active`: hover, a tap, or keyboard focus on the card.
 */

type Props = { active?: boolean };

/** A unique, SVG-safe id prefix for this drawing's gradients and clips */
const useUid = () => useId().replace(/:/g, '');

/* ─────────────────── Members: tally counter, 1900 → 1901 ─────────────────── */

export function MembersTrinket({ active }: Props) {
  const id = useUid();
  const digits = ['1', '9', '0'];
  return (
    <TrinketFrame active={active}>
      <defs>
        <linearGradient id={`${id}-steel`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#fbfcfd" />
          <stop offset=".3" stopColor="#d9dee5" />
          <stop offset=".62" stopColor="#a9b2bd" />
          <stop offset=".8" stopColor="#e7ebf0" />
          <stop offset="1" stopColor="#87919e" />
        </linearGradient>
        <linearGradient id={`${id}-face`} x1="1" y1="1" x2="0" y2="0">
          <stop stopColor="#f4f6f8" />
          <stop offset=".55" stopColor="#c9d0d8" />
          <stop offset="1" stopColor="#9aa4b0" />
        </linearGradient>
        <linearGradient id={`${id}-cap`} x2="0" y2="1">
          <stop stopColor="#ff9a5c" />
          <stop offset="1" stopColor="#c54f0e" />
        </linearGradient>
        <linearGradient id={`${id}-wheel`} x2="0" y2="1">
          <stop stopColor="#000" stopOpacity=".55" />
          <stop offset=".3" stopColor="#000" stopOpacity="0" />
          <stop offset=".7" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".55" />
        </linearGradient>
        <clipPath id={`${id}-cell`}>
          <rect x="48.4" y="39.6" width="7.2" height="10.8" />
        </clipPath>
      </defs>
      {/* thumb ring behind the body */}
      <circle cx="40" cy="70" r="6.2" fill="none" stroke={`url(#${id}-steel)`} strokeWidth="3" />
      {/* plunger: stem and ember cap, pressed on play */}
      <g className={styles.plunger}>
        <rect x="37" y="15" width="6" height="10" fill={`url(#${id}-steel)`} stroke="#7d8794" strokeWidth=".5" />
        <rect x="32.5" y="9.5" width="15" height="7.5" rx="3.6" fill={`url(#${id}-cap)`} />
        <path d="M35.5 11.6h6.5" stroke="#fff" strokeWidth=".9" opacity=".6" />
      </g>
      <g className={styles.counterBody}>
        <circle cx="40" cy="44" r="22" fill={`url(#${id}-steel)`} stroke="#7d8794" strokeWidth=".6" />
        <circle cx="40" cy="44" r="18.4" fill={`url(#${id}-face)`} />
        <path d="M24.5 36.5A17 17 0 0 1 36 27.4" fill="none" stroke="#fff" strokeWidth="1.3" opacity=".8" />
        {/* the digit window */}
        <rect x="22.8" y="38.4" width="34.4" height="13.2" rx="2.4" fill="#151a21" />
        {digits.map((d, i) => (
          <g key={i}>
            <rect x={24.4 + i * 8} y="39.6" width="7.2" height="10.8" rx=".8" fill="#2a313b" />
            <text x={28 + i * 8} y="48.1" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#f5f0e6" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace">
              {d}
            </text>
          </g>
        ))}
        <rect x="48.4" y="39.6" width="7.2" height="10.8" rx=".8" fill="#2a313b" />
        <g clipPath={`url(#${id}-cell)`}>
          <g className={styles.wheel}>
            {['0', '1'].map((d, k) => (
              <text key={d} x="52" y={48.1 + k * 10.8} textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#ffb37a" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace">
                {d}
              </text>
            ))}
          </g>
        </g>
        <rect x="24.4" y="39.6" width="31.2" height="10.8" fill={`url(#${id}-wheel)`} />
        <circle cx="25" cy="57" r="1.1" fill="#8a94a1" />
        <circle cx="55" cy="57" r="1.1" fill="#8a94a1" />
      </g>
    </TrinketFrame>
  );
}

/* ──────────────── Events & workshops: a roll of admission tickets ──────────────── */

const PITCH = 12;

/** One ticket of the strip, from x to x + PITCH, with a tear line on its right */
function Ticket({ x, id }: { x: number; id: string }) {
  return (
    <g>
      <rect x={x} y="48" width={PITCH} height="12" fill={`url(#${id}-ticket)`} />
      <path d={`M${x + PITCH} 48.8V59.2`} stroke="#fff3e8" strokeWidth=".7" strokeDasharray="1.1 1.3" />
      <path
        d={`M${x + 6} 50.6l.85 1.75 1.9.27-1.38 1.34.33 1.9-1.7-.9-1.7.9.33-1.9-1.38-1.34 1.9-.27Z`}
        fill="#fff3e8"
        opacity=".92"
      />
    </g>
  );
}

export function EventsTrinket({ active }: Props) {
  const id = useUid();
  return (
    <TrinketFrame active={active}>
      <defs>
        <linearGradient id={`${id}-ticket`} x2="0" y2="1">
          <stop stopColor="#f8955a" />
          <stop offset="1" stopColor="#d4561a" />
        </linearGradient>
        <radialGradient id={`${id}-roll`} cx=".38" cy=".35" r=".75">
          <stop stopColor="#f37d3e" />
          <stop offset="1" stopColor="#a8420b" />
        </radialGradient>
        <clipPath id={`${id}-feed`}>
          <rect x="22" y="40" width="44" height="24" />
        </clipPath>
      </defs>
      {/* the strip feeds out from under the roll */}
      <g clipPath={`url(#${id}-feed)`}>
        <g className={styles.strip}>
          {[-8, 4, 16, 28, 40].map((x) => (
            <Ticket key={x} x={x} id={id} />
          ))}
        </g>
      </g>
      {/* the end ticket, which tears off on play */}
      <g className={styles.tail}>
        <rect x="52" y="48" width={PITCH} height="12" rx=".6" fill={`url(#${id}-ticket)`} />
        <path d="M58 50.6l.85 1.75 1.9.27-1.38 1.34.33 1.9-1.7-.9-1.7.9.33-1.9-1.38-1.34 1.9-.27Z" fill="#fff3e8" opacity=".92" />
      </g>
      <circle cx="27" cy="35" r="17" fill={`url(#${id}-roll)`} />
      <g className={styles.roll}>
        <circle cx="27" cy="35" r="13.6" fill="none" stroke="#ffb27f" strokeWidth=".55" opacity=".55" />
        <circle cx="27" cy="35" r="10.4" fill="none" stroke="#ffb27f" strokeWidth=".55" opacity=".45" />
        {/* where the outer layer ends, so the turn is visible */}
        <path d="M33.8 21.8L36.2 17" stroke="#ffd2b0" strokeWidth="1.1" />
      </g>
      <circle cx="27" cy="35" r="6.6" fill="#e6cda3" stroke="#b9965f" strokeWidth=".6" />
      <circle cx="27" cy="35" r="3.4" fill="#3a2a1f" />
      <path d="M14.5 29A13.5 13.5 0 0 1 22 22" fill="none" stroke="#fff" strokeWidth="1.1" opacity=".55" />
    </TrinketFrame>
  );
}

/* ───────────────────── Countries: desk globe and a landing pin ───────────────────── */

export function CountriesTrinket({ active }: Props) {
  const id = useUid();
  return (
    <TrinketFrame active={active}>
      <defs>
        <radialGradient id={`${id}-sea`} cx=".35" cy=".3" r=".8">
          <stop stopColor="#a9dde2" />
          <stop offset="1" stopColor="#3d8b9f" />
        </radialGradient>
        <radialGradient id={`${id}-shade`} cx=".38" cy=".32" r=".72">
          <stop offset=".55" stopColor="#0b2530" stopOpacity="0" />
          <stop offset="1" stopColor="#0b2530" stopOpacity=".42" />
        </radialGradient>
        <linearGradient id={`${id}-brass`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#ffe7a3" />
          <stop offset=".45" stopColor="#e3a83c" />
          <stop offset="1" stopColor="#9c6a17" />
        </linearGradient>
        <radialGradient id={`${id}-head`} cx=".35" cy=".3" r=".75">
          <stop stopColor="#ff9a5c" />
          <stop offset="1" stopColor="#b8460c" />
        </radialGradient>
        <clipPath id={`${id}-sphere`}>
          <circle cx="37" cy="32" r="19" />
        </clipPath>
      </defs>
      {/* the stand stays still */}
      <path d="M42.7 53.3V62" stroke={`url(#${id}-brass)`} strokeWidth="2.6" />
      <path d="M28.5 65.2a14.2 4.2 0 0 0 28.4 0v2.4a14.2 4.2 0 0 1-28.4 0Z" fill="#9c6a17" />
      <ellipse cx="42.7" cy="65.2" rx="14.2" ry="4.2" fill={`url(#${id}-brass)`} />
      <g className={styles.globe}>
        <circle cx="37" cy="32" r="19" fill={`url(#${id}-sea)`} />
        <g clipPath={`url(#${id}-sphere)`} fill="#f5eedd">
          <path d="M22 20c4-3 9-3 11 0s-1 6 2 9-2 7-6 6-4-5-7-6-3-6 0-9Z" />
          <path d="M38 37c3-2 7-1 8 2s3 5 0 8-6 3-8 0 2-4 0-6-3-3 0-4Z" />
          <path d="M41 17c3-1 8 1 10 4s-1 4-4 4-6 0-7-3 0-4 1-5Z" />
        </g>
        <circle cx="37" cy="32" r="19" fill={`url(#${id}-shade)`} />
        <ellipse cx="30" cy="23.5" rx="4.6" ry="2.6" fill="#fff" opacity=".5" transform="rotate(-30 30 23.5)" />
        {/* the brass meridian, on a tilted axis */}
        <path d="M37 10a22 22 0 0 1 0 44" transform="rotate(-15 37 32)" fill="none" stroke={`url(#${id}-brass)`} strokeWidth="3" />
        <ellipse className={styles.ripple} cx="45.5" cy="24.5" rx="3.2" ry="1.4" fill="none" stroke="#ffd08a" strokeWidth="1" />
        <g className={styles.pin}>
          <path d="M45.5 17.6V24.5" stroke="#d9dee5" strokeWidth="1.1" />
          <circle cx="45.5" cy="13.6" r="4.4" fill={`url(#${id}-head)`} />
          <circle cx="44" cy="12.2" r="1.2" fill="#fff" opacity=".8" />
        </g>
      </g>
    </TrinketFrame>
  );
}

/* ───────────────────── And growing: a plant puts out a new leaf ───────────────────── */

/** A leaf with its base at (0, 0), reaching up and to the left */
const LEAF = 'M0 0C-3.6-8.2-11.6-10.2-15.4-6.4-11.6-1.2-5.6 1 0 0Z';

export function GrowthTrinket({ active }: Props) {
  const id = useUid();
  return (
    <TrinketFrame active={active}>
      <defs>
        <linearGradient id={`${id}-leaf`} x1="1" y1="1" x2="0" y2="0">
          <stop stopColor="#2f7d45" />
          <stop offset="1" stopColor="#86cc86" />
        </linearGradient>
        <linearGradient id={`${id}-glaze`} x1="0" x2="1">
          <stop stopColor="#fffaf0" />
          <stop offset=".6" stopColor="#efe5d2" />
          <stop offset="1" stopColor="#cdbfa6" />
        </linearGradient>
      </defs>
      <g className={styles.plant}>
        <path d="M40 52C38.6 45 41.8 38.6 40 28.5" fill="none" stroke="#3e8a4d" strokeWidth="2.2" />
        <g transform="translate(39.6 45)">
          <path d={LEAF} fill={`url(#${id}-leaf)`} />
          <path d="M0 0C-4.4-3.4-9-5.2-13.4-6" fill="none" stroke="#d9f0d4" strokeWidth=".55" opacity=".8" />
        </g>
        <g transform="translate(40.4 38.6) scale(-1 1)">
          <path d={LEAF} fill={`url(#${id}-leaf)`} />
          <path d="M0 0C-4.4-3.4-9-5.2-13.4-6" fill="none" stroke="#d9f0d4" strokeWidth=".55" opacity=".8" />
        </g>
        {/* the bud that unfurls on play */}
        <g transform="translate(40.1 29)">
          <g className={styles.newLeaf}>
            <g transform="rotate(62) scale(.92)">
              <path d={LEAF} fill={`url(#${id}-leaf)`} />
            </g>
          </g>
        </g>
      </g>
      {/* the pot stays still */}
      <path d="M24.6 52.4L28.8 68.6Q40 73.8 51.2 68.6L55.4 52.4Z" fill={`url(#${id}-glaze)`} stroke="#b9a988" strokeWidth=".5" />
      <path d="M26.4 59.4Q40 63.6 53.6 59.4L53.1 61.5Q40 65.7 26.9 61.5Z" fill="#3a1f12" />
      <path d="M28 55.5L30.6 66.4" stroke="#fff" strokeWidth="1.2" opacity=".75" />
      <ellipse cx="40" cy="52.2" rx="16" ry="4.6" fill="#fffaf0" stroke="#c9b997" strokeWidth=".5" />
      <ellipse cx="40" cy="52.4" rx="13.4" ry="3.2" fill="#4a2c1a" />
      <path d="M40 52C39.8 51 39.9 50.4 40 49.6" stroke="#3e8a4d" strokeWidth="2.2" />
    </TrinketFrame>
  );
}
