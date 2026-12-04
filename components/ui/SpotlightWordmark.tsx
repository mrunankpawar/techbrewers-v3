'use client';

import { useEffect, useRef } from 'react';

/**
 * Giant outlined wordmark whose edges catch the light near the cursor.
 *
 * Three stacked copies of the same text:
 *  1. base: a faint fill and hairline outline, always visible
 *  2. glow: a soft ember light behind the letters, following the cursor
 *  3. rim: a bright outline, masked to a circle around the cursor
 *
 * The cursor position is written straight to CSS variables (no React
 * re-renders). `trackRef` is the area that moves the light, so it can be
 * approached from anywhere in the footer, not only over the letters.
 * Touch screens and reduced-motion users get the static outline.
 */
export function SpotlightWordmark({
  text,
  trackRef,
  className = '',
}: {
  text: string;
  trackRef: React.RefObject<HTMLElement>;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const area = trackRef.current;
    const wrap = wrapRef.current;
    if (!area || !wrap) return;
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reduced) return;

    let frame = 0;
    let x = 0;
    let y = 0;
    const apply = () => {
      frame = 0;
      const r = wrap.getBoundingClientRect();
      wrap.style.setProperty('--mx', `${x - r.left}px`);
      wrap.style.setProperty('--my', `${y - r.top}px`);
    };
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      wrap.dataset.lit = 'true';
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      wrap.dataset.lit = 'false';
    };

    area.addEventListener('pointermove', onMove);
    area.addEventListener('pointerleave', onLeave);
    return () => {
      area.removeEventListener('pointermove', onMove);
      area.removeEventListener('pointerleave', onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [trackRef]);

  const mask = (size: number) =>
    `radial-gradient(${size}px circle at var(--mx, 50%) var(--my, 50%), #000 0%, rgba(0,0,0,0.55) 35%, transparent 70%)`;

  return (
    <div ref={wrapRef} aria-hidden data-lit="false" className={`group/spot relative select-none ${className}`}>
      {/* Soft ember light under the cursor */}
      <div
        className="pointer-events-none absolute -inset-[360px] opacity-0 transition-opacity duration-500 group-data-[lit=true]/spot:opacity-100"
        style={{
          background:
            'radial-gradient(320px circle at calc(var(--mx, 50%) + 360px) calc(var(--my, 50%) + 360px), rgba(197,79,14,0.28), transparent 70%)',
        }}
      />
      {/* Base: faint fill and hairline outline, always visible */}
      <div className="relative text-paper/[0.035] [-webkit-text-stroke:1px_rgba(245,240,230,0.14)]">{text}</div>
      {/* Rim light: bright outline only near the cursor */}
      <div
        className="pointer-events-none absolute inset-0 text-transparent opacity-0 transition-opacity duration-500 [-webkit-text-stroke:1.5px_rgba(255,226,190,0.95)] group-data-[lit=true]/spot:opacity-100"
        style={{ WebkitMaskImage: mask(260), maskImage: mask(260) }}
      >
        {text}
      </div>
      {/* Faint lit fill, wider and softer than the rim */}
      <div
        className="pointer-events-none absolute inset-0 text-paper/[0.07] opacity-0 transition-opacity duration-500 group-data-[lit=true]/spot:opacity-100"
        style={{ WebkitMaskImage: mask(380), maskImage: mask(380) }}
      >
        {text}
      </div>
    </div>
  );
}
