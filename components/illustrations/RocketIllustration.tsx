'use client';

import { useId } from 'react';
import { motion, type AnimationControls } from 'framer-motion';

/**
 * The TechThrusters rocket as a small enamel toy, drawn around its own centre
 * with the nose at y = -100 and the flame hanging below y = 53. Lit from the
 * upper left: white enamel body, ember nose and fins, a glass porthole in a
 * brass rim, and a banded steel nozzle. Used by the hero "And growing" card.
 *
 * Pass `flame` controls to make the exhaust flicker; it scales from the
 * nozzle (its top edge).
 */
export function RocketIllustration({ flame }: { flame?: AnimationControls }) {
  const id = useId().replace(/:/g, '');
  const u = (name: string) => `url(#${id}-${name})`;

  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id={`${id}-body`} x1="0" x2="1">
          <stop stopColor="#eef1f4" />
          <stop offset=".28" stopColor="#ffffff" />
          <stop offset=".66" stopColor="#e7ebf0" />
          <stop offset="1" stopColor="#b7c0cb" />
        </linearGradient>
        <linearGradient id={`${id}-ember`} x1="0" x2="1">
          <stop stopColor="#ff9f63" />
          <stop offset=".45" stopColor="#ec6a24" />
          <stop offset="1" stopColor="#b5450b" />
        </linearGradient>
        <linearGradient id={`${id}-fin`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#ffb07a" />
          <stop offset=".5" stopColor="#f6813f" />
          <stop offset="1" stopColor="#c2500f" />
        </linearGradient>
        <linearGradient id={`${id}-steel`} x1="0" x2="1">
          <stop stopColor="#8b95a1" />
          <stop offset=".18" stopColor="#f5f7f9" />
          <stop offset=".42" stopColor="#a9b2bd" />
          <stop offset=".62" stopColor="#e6eaef" />
          <stop offset="1" stopColor="#7a8491" />
        </linearGradient>
        <linearGradient id={`${id}-brass`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#ffe6a1" />
          <stop offset=".45" stopColor="#f0b443" />
          <stop offset="1" stopColor="#a86c14" />
        </linearGradient>
        <radialGradient id={`${id}-glass`} cx=".42" cy=".42" r=".62">
          <stop stopColor="#17343b" />
          <stop offset=".7" stopColor="#2f6b72" />
          <stop offset="1" stopColor="#7fc0c0" />
        </radialGradient>
        <linearGradient id={`${id}-flame`} x2="0" y2="1">
          <stop stopColor="#ffd36b" />
          <stop offset=".55" stopColor="#f6893a" />
          <stop offset="1" stopColor="#e2621b" stopOpacity=".85" />
        </linearGradient>
      </defs>

      <motion.g animate={flame} style={{ originX: 0.5, originY: 0 }}>
        <path d="M-19 53Q-27 78 0 111 27 78 19 53Z" fill={u('flame')} />
        <path d="M-9 58Q-13 72 0 92 13 72 9 58Z" fill="#fff4cf" />
      </motion.g>

      {/* fins sit behind the body */}
      <path d="M-25-4Q-65 10-57 65L-21 40ZM25-4Q65 10 57 65L21 40Z" fill={u('fin')} stroke="#7a2c04" strokeWidth="1.6" />
      <path d="M-29 4Q-52 16-52 48" fill="none" stroke="#ffe0c8" strokeWidth="2.6" opacity=".85" />

      {/* nozzle */}
      <path d="M-22 40h44l-3 18h-38Z" fill={u('steel')} stroke="#6f7884" strokeWidth="1.4" />

      {/* body and nose cone */}
      <path d="M0-100Q-57-41-28 45H28Q57-41 0-100Z" fill={u('body')} stroke="#a3adb9" strokeWidth="1.8" />
      <path d="M0-100Q-19-79-26-57H26Q19-79 0-100Z" fill={u('ember')} stroke="#9a3a07" strokeWidth="1.4" />
      <path d="M-26-57H26" stroke="#c6ced7" strokeWidth="1.6" />
      <path d="M-28 31h56" stroke="#c6ced7" strokeWidth="1.6" />
      {/* the long highlight down the lit side */}
      <path d="M-22-50Q-32-12-23 26" fill="none" stroke="#fff" strokeWidth="4.5" opacity=".95" />
      <path d="M-9-90Q-15-80-18-68" fill="none" stroke="#ffd2b3" strokeWidth="3" opacity=".8" />

      {/* porthole: brass rim, dark glass, one small reflection */}
      <circle cy="-14" r="23" fill={u('brass')} stroke="#8a5a10" strokeWidth="1.4" />
      <circle cy="-14" r="16.5" fill={u('glass')} stroke="#6e4a0c" strokeWidth="1.2" />
      <path d="M-9-19q2-6 8-8" fill="none" stroke="#fff" strokeWidth="3.6" opacity=".9" />
      <circle cx="7" cy="-5" r="1.8" fill="#bfe3e2" opacity=".7" />
    </g>
  );
}
