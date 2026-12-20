'use client';

import { motion, type AnimationControls } from 'framer-motion';

/**
 * The TechThrusters rocket, drawn around its own centre with the nose at
 * y = -100 and the flame hanging below y = 53. Shared by the hero
 * "And growing" card and the "Build" illustration.
 *
 * Pass `flame` controls to make the exhaust flicker; it scales from the
 * nozzle (its top edge).
 */
export function RocketIllustration({ strokeWidth = 3.5, flame }: { strokeWidth?: number; flame?: AnimationControls }) {
  return (
    <g fill="#fff9ea" stroke="#251b17" strokeWidth={strokeWidth} strokeLinejoin="round" strokeLinecap="round">
      <motion.g animate={flame} style={{ originX: 0.5, originY: 0 }}>
        <path d="M-19 53Q-27 78 0 111 27 78 19 53Z" fill="#f66521" />
        <path d="M-8 61Q-13 73 0 92 13 73 8 61" fill="#ffc949" stroke="none" />
      </motion.g>
      <path d="M-25-4Q-65 10-57 65L-21 40M25-4Q65 10 57 65L21 40" fill="#f36930" />
      <path d="M-24 41h48v17h-48Z" fill="#9ac5be" />
      <path d="M0-100Q-57-41-28 45H28Q57-41 0-100Z" />
      <path d="M0-100Q-19-79-26-57H26Q19-79 0-100Z" fill="#f36930" />
      <circle cy="-14" r="24" fill="#ffb937" />
      <circle cy="-14" r="17" fill="#9bcaca" />
      <path d="M-9-14q0-7 7-9" stroke="white" fill="none" strokeWidth={strokeWidth * 1.4} />
      <path d="M-28 31h56" />
    </g>
  );
}

/** Four-point hand-drawn sparkle centred on (0, 0), about 34 units across */
export function Sparkle({ fill = '#ffb534', stroke, strokeWidth }: { fill?: string; stroke?: string; strokeWidth?: number }) {
  return <path d="M0-17q2 16 14 17-12 1-14 17-2-16-14-17 12-1 14-17Z" fill={fill} stroke={stroke} strokeWidth={strokeWidth} />;
}
