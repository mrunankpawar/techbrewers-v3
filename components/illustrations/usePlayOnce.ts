'use client';

import { useImperativeHandle, useRef, type Ref } from 'react';
import { useReducedMotion } from 'framer-motion';
import type { PlayHandle } from '../animations/motion';

/**
 * Exposes `play()` for a one-shot illustration. A play that arrives while one
 * is already running is dropped, so rapid hovers never stack animations, and
 * nothing plays at all for people who prefer reduced motion.
 */
export function usePlayOnce(ref: Ref<PlayHandle>, run: () => Promise<unknown>) {
  const reduce = useReducedMotion();
  const playing = useRef(false);
  const runRef = useRef(run);
  runRef.current = run;

  useImperativeHandle(
    ref,
    () => ({
      async play() {
        if (reduce || playing.current) return;
        playing.current = true;
        try {
          await runRef.current();
        } finally {
          playing.current = false;
        }
      },
    }),
    [reduce],
  );
}
