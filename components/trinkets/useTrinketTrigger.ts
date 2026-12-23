'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

/**
 * Drives a Trinket from its card: plays while the mouse is over the card and
 * resets when it leaves (so a quick return replays it), plays on keyboard
 * focus, and replays on a tap or Enter/Space, settling back after `playMs`.
 */
export function useTrinketTrigger(playMs = 1600) {
  const [active, setActive] = useState(false);
  const pointerType = useRef('mouse');
  const timer = useRef<number>();
  const clear = useCallback(() => window.clearTimeout(timer.current), []);
  useEffect(() => clear, [clear]);

  const replay = useCallback(() => {
    clear();
    setActive(false);
    requestAnimationFrame(() => setActive(true));
    timer.current = window.setTimeout(() => setActive(false), playMs);
  }, [clear, playMs]);

  const handlers = useMemo(
    () => ({
      onPointerDown: (e: React.PointerEvent) => {
        pointerType.current = e.pointerType;
      },
      onPointerEnter: (e: React.PointerEvent) => {
        if (e.pointerType !== 'mouse') return;
        clear();
        setActive(true);
      },
      onPointerLeave: (e: React.PointerEvent) => {
        if (e.pointerType === 'mouse') setActive(false);
      },
      onClick: () => {
        if (pointerType.current !== 'mouse') replay();
      },
      onFocus: (e: React.FocusEvent<HTMLElement>) => {
        if (e.currentTarget.matches(':focus-visible')) setActive(true);
      },
      onBlur: () => {
        clear();
        setActive(false);
      },
      onKeyDown: (e: React.KeyboardEvent) => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        e.preventDefault();
        replay();
      },
    }),
    [clear, replay],
  );

  return { active, handlers };
}
