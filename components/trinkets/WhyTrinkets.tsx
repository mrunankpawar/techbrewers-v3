'use client';

import { useId } from 'react';
import styles from './trinkets.module.css';

/**
 * Trinkets-style illustrations for the "Why TechThrusters" rows: small
 * dimensional objects on an 80×80 grid, lit from the upper left, each with
 * one ember or flare part that identifies it. Each plays one short action
 * while `active`, and resets when it isn't.
 */

type Props = { active?: boolean };

/** Sized SVG wrapper; `.playing` on its span starts the drawing's action */
export function TrinketFrame({ active, children }: Props & { children: React.ReactNode }) {
  return (
    <span className={active ? styles.playing : styles.idle} aria-hidden="true">
      <svg viewBox="0 0 80 80" className={styles.icon} strokeLinecap="round" strokeLinejoin="round">
        {children}
      </svg>
    </span>
  );
}

/* ───────────────────────── Learn: pad and pencil ───────────────────────── */

const UNDERLINE = 'M21.5 50.5q3.4-3 6.8 0t6.8 0 6.8 0 6.8 0 5.6-.4';

/** Wooden pencil drawn with its graphite tip at (0, 0) and the body running up -y */
function Pencil({ id }: { id: string }) {
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-paint`} x1="0" x2="1">
          <stop stopColor="#ffe08a" />
          <stop offset=".42" stopColor="#ffc23d" />
          <stop offset="1" stopColor="#e39a1c" />
        </linearGradient>
        <linearGradient id={`${id}-ferrule`} x1="0" x2="1">
          <stop stopColor="#f4f6f9" />
          <stop offset=".45" stopColor="#aab3bf" />
          <stop offset="1" stopColor="#dde2e8" />
        </linearGradient>
        <linearGradient id={`${id}-eraser`} x2="0" y2="1">
          <stop stopColor="#f7a3a1" />
          <stop offset="1" stopColor="#e2646d" />
        </linearGradient>
      </defs>
      <path d="M-2.5-9L-1 -3.1H1L2.5-9Z" fill="#f1cfa0" />
      <path d="M-1-3.1L0 0 1-3.1Z" fill="#3b4250" />
      <rect x="-2.5" y="-33" width="5" height="24.5" fill={`url(#${id}-paint)`} />
      {/* painted scallops where the wood was sharpened */}
      <path d="M-2.5-9.6q.83 1.4 1.67 0t1.66 0 1.67 0V-11h-5Z" fill={`url(#${id}-paint)`} />
      <path d="M-1.3-31.5V-11.5" stroke="#fff6d6" strokeWidth=".55" opacity=".85" />
      <rect x="-2.6" y="-37" width="5.2" height="4.2" fill={`url(#${id}-ferrule)`} />
      <path d="M-2.6-35.6h5.2M-2.6-34.2h5.2" stroke="#8d97a5" strokeWidth=".35" />
      <path d="M-2.5-37V-39.4Q-2.5-41.9 0-41.9 2.5-41.9 2.5-39.4V-37Z" fill={`url(#${id}-eraser)`} />
    </g>
  );
}

export function LearnTrinket({ active }: Props) {
  const id = useId().replace(/:/g, '');
  return (
    <TrinketFrame active={active}>
      <defs>
        <linearGradient id={`${id}-paper`} x2=".5" y2="1">
          <stop stopColor="#fff" />
          <stop offset="1" stopColor="#f2f4f7" />
        </linearGradient>
        <linearGradient id={`${id}-ember`} x2=".8" y2="1">
          <stop stopColor="#f47a36" />
          <stop offset="1" stopColor="#c54f0e" />
        </linearGradient>
      </defs>
      <g transform="rotate(-7 40 40)">
        <rect x="15" y="11" width="44" height="58" rx="4.5" fill={`url(#${id}-paper)`} stroke="#c8cfd8" strokeWidth=".8" />
        <path d="M15 20v-4.5q0-4.5 4.5-4.5h35q4.5 0 4.5 4.5V20Z" fill={`url(#${id}-ember)`} />
        <path d="M15 20h44" stroke="#9c3c08" strokeWidth=".5" opacity=".5" />
        {/* a little </> printed on the page */}
        <path d="M25.5 28.5l-4 3.6 4 3.6M33.5 28.5l4 3.6-4 3.6M31.2 27.4l-3.2 9.4" fill="none" stroke="#455269" strokeWidth="2" />
        <path d="M22 45.5H51M22 57H45M22 63H48" stroke="#a7afbc" strokeWidth="1.45" />
        <path className={styles.ink} pathLength={1} d={UNDERLINE} fill="none" stroke="#c54f0e" strokeWidth="1.5" />
        <g className={styles.pen} style={{ offsetPath: `path("${UNDERLINE}")` }}>
          <g transform="rotate(33)">
            <Pencil id={id} />
          </g>
        </g>
      </g>
    </TrinketFrame>
  );
}

/* ──────────────────────── Connect: tin-can telephone ──────────────────────── */

/**
 * A tin can in its own frame: open mouth at x = 0 (turned toward the viewer),
 * closed back end at x = 14 where the string is tied. Radius 10.
 */
function Can({ id }: { id: string }) {
  return (
    <g>
      <path d="M0-10H14A4 10 0 0 1 14 10H0Z" fill={`url(#${id}-tin)`} stroke="#8d97a5" strokeWidth=".5" />
      <path d="M4.5-10H10.5V10H4.5Z" fill={`url(#${id}-label)`} />
      <path d="M2.2-10V10M12.4-10V10" stroke="#ffffff" strokeWidth=".55" opacity=".7" />
      <ellipse rx="4" ry="10" fill={`url(#${id}-mouth)`} stroke="#eef1f5" strokeWidth="1.1" />
      <path d="M-2.6-6.4Q-3.4 0-2.6 6.4" fill="none" stroke="#9aa3af" strokeWidth=".7" opacity=".8" />
    </g>
  );
}

/** Twine between the two can bottoms, sagging a little in the middle */
const STRING = 'M24.4 41.5Q40 52 55.6 41.5';

export function ConnectTrinket({ active }: Props) {
  const id = useId().replace(/:/g, '');
  return (
    <TrinketFrame active={active}>
      <defs>
        <linearGradient id={`${id}-tin`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#f8fafc" />
          <stop offset=".22" stopColor="#d6dce4" />
          <stop offset=".55" stopColor="#a9b2be" />
          <stop offset=".72" stopColor="#e6eaef" />
          <stop offset="1" stopColor="#8c96a3" />
        </linearGradient>
        <linearGradient id={`${id}-label`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#f89a5f" />
          <stop offset=".5" stopColor="#e2621b" />
          <stop offset="1" stopColor="#b5470f" />
        </linearGradient>
        <radialGradient id={`${id}-mouth`} cx=".6" cy=".55" r=".7">
          <stop stopColor="#2b323d" />
          <stop offset="1" stopColor="#5f6977" />
        </radialGradient>
      </defs>
      {/* twine first, so it disappears behind each can's body */}
      <path d={STRING} fill="none" stroke="#8a6845" strokeWidth="1.2" />
      <circle className={styles.pulse} style={{ offsetPath: `path("${STRING}")` }} r="2.3" fill="#ffc94a" stroke="#fff4d6" strokeWidth=".7" />
      <g className={styles.leftCan}>
        <g transform="translate(10.5 53) rotate(-33.7) scale(1.22)">
          <Can id={id} />
        </g>
      </g>
      <g className={styles.rightCan}>
        <g transform="translate(69.5 53) scale(-1 1) rotate(-33.7) scale(1.22)">
          <Can id={id} />
        </g>
      </g>
      <g className={styles.sound} fill="none" stroke="#e2621b" strokeWidth="1.8">
        <path d="M75 62l3.4 2.6M71.2 66.2l1.7 4M77.4 57l4 .9" />
      </g>
    </TrinketFrame>
  );
}

/* ───────────────────────── Build: snapping bricks ───────────────────────── */

type Stud = { bx: number; by: number; ty: number };
const RX = 3.86;
const RY = 2.23;

/** Isometric 2×2 brick; studs listed back to front */
function Brick({ id, tone, top, left, right, studs, edge }: {
  id: string; tone: 'flare' | 'ember'; top: string; left: string; right: string; studs: Stud[]; edge: string;
}) {
  const g = `${id}-${tone}`;
  return (
    <g>
      <path d={left} fill={`url(#${g}-left)`} />
      <path d={right} fill={`url(#${g}-right)`} />
      <path d={top} fill={`url(#${g}-top)`} />
      <path d={edge} fill="none" stroke="#fff" strokeWidth=".7" opacity=".55" />
      {studs.map((s) => (
        <g key={`${s.bx}-${s.by}`}>
          <path
            d={`M${s.bx - RX} ${s.by}V${s.ty}A${RX} ${RY} 0 0 0 ${s.bx + RX} ${s.ty}V${s.by}A${RX} ${RY} 0 0 1 ${s.bx - RX} ${s.by}Z`}
            fill={`url(#${g}-left)`}
          />
          <ellipse cx={s.bx} cy={s.ty} rx={RX} ry={RY} fill={`url(#${g}-top)`} />
          <path d={`M${s.bx - RX * 0.6} ${s.ty - RY * 0.35}A${RX} ${RY} 0 0 1 ${s.bx + RX * 0.2} ${s.ty - RY * 0.9}`} fill="none" stroke="#fff" strokeWidth=".6" opacity=".65" />
        </g>
      ))}
    </g>
  );
}

const LOWER = {
  top: 'M40 36.48L58.19 46.98L40 57.48L21.81 46.98Z',
  left: 'M21.81 46.98L40 57.48L40 68.5L21.81 58Z',
  right: 'M58.19 46.98L40 57.48L40 68.5L58.19 58Z',
  edge: 'M21.81 46.98L40 36.48L58.19 46.98',
  studs: [
    { bx: 40, by: 41.73, ty: 37.95 },
    { bx: 49.09, by: 46.98, ty: 43.2 },
    { bx: 30.91, by: 46.98, ty: 43.2 },
    { bx: 40, by: 52.23, ty: 48.45 },
  ],
};
const UPPER = {
  top: 'M40 25.45L58.19 35.95L40 46.45L21.81 35.95Z',
  left: 'M21.81 35.95L40 46.45L40 57.48L21.81 46.98Z',
  right: 'M58.19 35.95L40 46.45L40 57.48L58.19 46.98Z',
  edge: 'M21.81 35.95L40 25.45L58.19 35.95',
  studs: [
    { bx: 40, by: 30.7, ty: 26.92 },
    { bx: 49.09, by: 35.95, ty: 32.17 },
    { bx: 30.91, by: 35.95, ty: 32.17 },
    { bx: 40, by: 41.2, ty: 37.42 },
  ],
};

/** Molded plastic: bright top, mid left face, deep right face under an upper-left light */
const PLASTIC = {
  flare: { top: ['#ffe29a', '#f8b847'], left: ['#f3ae3c', '#de9226'], right: ['#cf8420', '#b06a12'] },
  ember: { top: ['#ff9a5c', '#ea6a26'], left: ['#de5f1d', '#c24c0d'], right: ['#a9410c', '#8a3308'] },
} as const;

export function BuildTrinket({ active }: Props) {
  const id = useId().replace(/:/g, '');
  return (
    <TrinketFrame active={active}>
      <defs>
        {(['flare', 'ember'] as const).flatMap((tone) =>
          (['top', 'left', 'right'] as const).map((face) => (
            <linearGradient key={`${tone}-${face}`} id={`${id}-${tone}-${face}`} x1="0" y1="0" x2={face === 'top' ? '.7' : '0'} y2="1">
              <stop stopColor={PLASTIC[tone][face][0]} />
              <stop offset="1" stopColor={PLASTIC[tone][face][1]} />
            </linearGradient>
          )),
        )}
      </defs>
      <g transform="translate(40 46) scale(1.14) translate(-40 -46)">
        <Brick id={id} tone="flare" {...LOWER} />
        <g className={styles.upper}>
          <Brick id={id} tone="ember" {...UPPER} />
          {/* seam: the upper brick's bottom edge throws a thin shadow on the lower one */}
          <path d="M21.81 46.98L40 57.48L58.19 46.98" fill="none" stroke="#6e2604" strokeWidth=".8" opacity=".45" />
        </g>
        {/* the clack: short marks either side of the seam on contact */}
        <g className={styles.impact} fill="none" stroke="#c54f0e" strokeWidth="1.4" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
          <path d="M17.6 44.2l-4.2-2.2M17.2 49.2l-4.6.4M62.4 44.2l4.2-2.2M62.8 49.2l4.6.4" />
        </g>
      </g>
    </TrinketFrame>
  );
}
