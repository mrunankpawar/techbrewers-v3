'use client';

import { useEffect, useId, useRef } from 'react';

/**
 * Giant outlined wordmark whose edges catch the light near the cursor.
 *
 * The outline is drawn from each letter's silhouette with an SVG filter
 * (grow the shape by a pixel, subtract the original) rather than
 * `-webkit-text-stroke`. Text stroke traces every contour in the font,
 * including overlapping ones, which leaves stray lines inside letters such
 * as the bar of the "e". The silhouette outline is clean.
 *
 * Two copies of the same text:
 *  1. base: faint fill and hairline outline, always visible
 *  2. rim: a bright outline, masked to a circle around the cursor, so only
 *     the edges near the cursor light up (the letters themselves stay dark)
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
  const id = useId().replace(/:/g, '');
  const baseId = `wm-base-${id}`;
  const rimId = `wm-rim-${id}`;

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

  const fade = 'opacity-0 transition-opacity duration-500 group-data-[lit=true]/spot:opacity-100';

  return (
    <div ref={wrapRef} aria-hidden data-lit="false" className={`group/spot relative select-none ${className}`}>
      <svg width="0" height="0" className="absolute" focusable="false">
        <defs>
          {/* Faint fill plus a 1px hairline around the silhouette */}
          <filter id={baseId} x="-2%" y="-10%" width="104%" height="120%" colorInterpolationFilters="sRGB">
            <feMorphology in="SourceAlpha" operator="dilate" radius="1" result="grown" />
            <feComposite in="grown" in2="SourceAlpha" operator="out" result="edge" />
            <feFlood floodColor="#F5F0E6" floodOpacity="0.16" />
            <feComposite in2="edge" operator="in" result="line" />
            <feFlood floodColor="#F5F0E6" floodOpacity="0.035" />
            <feComposite in2="SourceAlpha" operator="in" result="fill" />
            <feMerge>
              <feMergeNode in="fill" />
              <feMergeNode in="line" />
            </feMerge>
          </filter>
          {/* Bright warm outline only */}
          <filter id={rimId} x="-2%" y="-10%" width="104%" height="120%" colorInterpolationFilters="sRGB">
            <feMorphology in="SourceAlpha" operator="dilate" radius="1.25" result="grown" />
            <feComposite in="grown" in2="SourceAlpha" operator="out" result="edge" />
            <feFlood floodColor="#FFF4E6" floodOpacity="0.9" />
            <feComposite in2="edge" operator="in" />
          </filter>
        </defs>
      </svg>

      {/* Base */}
      <div className="relative text-paper" style={{ filter: `url(#${baseId})` }}>
        {text}
      </div>
      {/* Rim light, tight and bright */}
      <div
        className={`pointer-events-none absolute inset-0 ${fade}`}
        style={{ WebkitMaskImage: mask(240), maskImage: mask(240) }}
      >
        <div className="text-paper" style={{ filter: `url(#${rimId})` }}>
          {text}
        </div>
      </div>
    </div>
  );
}
