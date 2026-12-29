// FriendlyTeaching.cl — the frame shared by the slide decks
// (Friendlistenings and Quick Lessons): picks the layout, scales the frame
// and makes every slide fit without scrolling.
'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';

export type StageLayout = 'stage' | 'phone';

/** A frame in its own pixels. Declare it outside the component. */
export interface StageFrame { width: number; height: number; minWindow: number; fill: number; maxScale: number }

/** Which layout fits, and how much to scale the frame. Null until measured. */
export function useStage(STAGE: StageFrame) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [view, setView] = useState<{ layout: StageLayout; scale: number } | null>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const { clientWidth: w, clientHeight: h } = el;
      if (w === 0 || h === 0) return;
      const layout: StageLayout = w >= STAGE.minWindow && h >= 480 ? 'stage' : 'phone';
      const scale = Math.min(STAGE.maxScale, (w * STAGE.fill) / STAGE.width, (h * STAGE.fill) / STAGE.height);
      setView(v => (v && v.layout === layout && Math.abs(v.scale - scale) < 0.002 ? v : { layout, scale }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [STAGE]);
  return { ref, view };
}

// ─── Fit ────────────────────────────────────────────────────

const SHRINK = [1, 0.94, 0.88, 0.82, 0.78];
const GROW = [1.24, 1.16, 1.08];
/** Free height a grown slide keeps, so checking an answer doesn't resize it. */
const GROW_RESERVE = 96;

export function FitSlide({ children, className, hidden = false, grow = false, fill = false }: {
  children:  ReactNode;
  className: string;
  hidden?:   boolean;
  /** Enlarge short slides so they don't float in an empty frame. */
  grow?:     boolean;
  /** The slide draws its own full-height layout. */
  fill?:     boolean;
}) {
  const box = useRef<HTMLDivElement | null>(null);
  const inner = useRef<HTMLDivElement | null>(null);
  const ceiling = useRef<number | null>(null);

  const fit = useCallback(() => {
    const b = box.current, c = inner.current;
    if (!b || !c || b.clientHeight === 0) return;
    const tryZoom = (z: number) => {
      c.style.setProperty('zoom', String(z));
      return b.scrollHeight <= b.clientHeight + 1;
    };
    if (ceiling.current === null) {
      ceiling.current = 1;
      if (grow) {
        const style = getComputedStyle(b);
        const room = b.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom) - GROW_RESERVE;
        c.style.setProperty('zoom', '1');
        const natural = c.offsetHeight;
        ceiling.current = GROW.find(z => natural * z <= room) ?? 1;
      }
    }
    for (const z of [...GROW, ...SHRINK]) {
      if (z <= ceiling.current && tryZoom(z)) return;
    }
  }, [grow]);

  // After every render, so an explanation never shows at the wrong size first.
  useLayoutEffect(fit);
  // Rotation, late fonts and the student typing long text.
  useEffect(() => {
    const ro = new ResizeObserver(fit);
    if (box.current) ro.observe(box.current);
    if (inner.current) ro.observe(inner.current);
    return () => ro.disconnect();
  }, [fit]);

  return (
    <div ref={box} data-fit={hidden ? undefined : ''} className={`animate-ft-fade-in motion-reduce:animate-none flex-1 min-h-0 ${fill ? 'overflow-hidden' : 'overflow-y-auto overflow-x-hidden'} flex flex-col ${className} ${hidden ? 'hidden' : ''}`}>
      <div ref={inner} className={`w-full ${fill ? 'flex-1 min-h-0' : 'm-auto'}`}>{children}</div>
    </div>
  );
}
