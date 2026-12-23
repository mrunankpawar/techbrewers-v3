'use client';

import { useCallback, useEffect, useMemo, useRef, type RefObject } from 'react';
import type { StatAnimationHandle } from './motion';

/** How long a tapped card stays open on touch screens before settling back */
const TAP_HOLD_MS = 1800;
/** Pause between collapsing and reopening when replayed from the keyboard */
const REPLAY_GAP_MS = 240;

/**
 * Event handlers that drive a hero card's illustration:
 *
 * - mouse: opens on enter, closes on leave
 * - touch and pen: a tap opens it, then it settles back on its own
 * - keyboard: opens on focus (focus-visible only), closes on blur,
 *   Enter or Space replays it
 *
 * Nothing here causes a React render; the illustration is driven through
 * its imperative handle.
 */
export function useStatInteraction(ref: RefObject<StatAnimationHandle>) {
  const pointerType = useRef<string>('mouse');
  const timer = useRef<number>();

  const clear = useCallback(() => window.clearTimeout(timer.current), []);
  useEffect(() => clear, [clear]);

  return useMemo(
    () => ({
      onPointerDown: (e: React.PointerEvent) => {
        pointerType.current = e.pointerType;
      },
      onPointerEnter: (e: React.PointerEvent) => {
        if (e.pointerType !== 'mouse') return;
        clear();
        ref.current?.enter();
      },
      onPointerLeave: (e: React.PointerEvent) => {
        if (e.pointerType !== 'mouse') return;
        ref.current?.leave();
      },
      onClick: () => {
        if (pointerType.current === 'mouse') return;
        clear();
        ref.current?.enter();
        timer.current = window.setTimeout(() => ref.current?.leave(), TAP_HOLD_MS);
      },
      onFocus: (e: React.FocusEvent<HTMLElement>) => {
        if (e.currentTarget.matches(':focus-visible')) ref.current?.enter();
      },
      onBlur: () => {
        clear();
        ref.current?.leave();
      },
      onKeyDown: (e: React.KeyboardEvent) => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        e.preventDefault();
        clear();
        ref.current?.leave();
        timer.current = window.setTimeout(() => ref.current?.enter(), REPLAY_GAP_MS);
      },
    }),
    [ref, clear],
  );
}
