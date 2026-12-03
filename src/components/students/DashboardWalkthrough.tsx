// FriendlyTeaching.cl — Student · Dashboard walkthrough
//
// Short guided tour of the student dashboard. Autoshows once per
// account on the first entry (keyed in localStorage by uid), and can
// be replayed at any time from the (?) button next to the XP pill.
//
// Each step either centers on screen (welcome / finish) or anchors to
// an element in the dashboard via `data-walkthrough="<key>"`. The tour
// scrolls that element into view, dims the rest of the page with four
// rects around it (simpler and more reliable than SVG masks across
// browsers), and shows a tooltip card next to the highlighted area.

'use client';

import { useEffect, useLayoutEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Sparkles, X } from 'lucide-react';

export interface WalkthroughStep {
  /** data-walkthrough attribute value on the target element. Omit for
   *  a centered step (welcome / finish). */
  target?: string;
  title: string;
  body: string;
}

interface Props {
  open: boolean;
  onClose: () => void;
  steps: WalkthroughStep[];
}

const TOOLTIP_W = 340;
const TOOLTIP_H_ESTIMATE = 230;
const PADDING = 12;

export default function DashboardWalkthrough({ open, onClose, steps }: Props) {
  const [idx, setIdx] = useState(0);
  const [rect, setRect] = useState<DOMRect | null>(null);
  const [viewport, setViewport] = useState({ w: 0, h: 0 });

  // Start from step 0 whenever the tour (re)opens.
  useEffect(() => { if (open) setIdx(0); }, [open]);

  // Lock body scroll while open so the dim overlay can't be scrolled
  // away from the highlighted element.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [open]);

  // Track viewport for tooltip-position math. Set once on open and on
  // every resize.
  useEffect(() => {
    if (!open) return;
    const sync = () => setViewport({ w: window.innerWidth, h: window.innerHeight });
    sync();
    window.addEventListener('resize', sync);
    return () => window.removeEventListener('resize', sync);
  }, [open]);

  // Resolve the current step's anchor, scroll it into view, measure
  // immediately, and re-measure on resize. Earlier versions waited
  // ~450 ms for a smooth-scroll to settle before reading the rect, which
  // showed up as a visible lag between pressing Next and the highlight
  // landing. Instant scroll + immediate measure keeps the tour snappy.
  useLayoutEffect(() => {
    if (!open) return;
    const step = steps[idx];
    if (!step?.target) { setRect(null); return; }

    const measure = () => {
      const el = document.querySelector<HTMLElement>(`[data-walkthrough="${step.target}"]`);
      if (el) setRect(el.getBoundingClientRect());
      else setRect(null);
    };

    const el = document.querySelector<HTMLElement>(`[data-walkthrough="${step.target}"]`);
    if (!el) { setRect(null); return; }

    el.scrollIntoView({ behavior: 'auto', block: 'center' });
    measure();
    window.addEventListener('resize', measure);
    return () => {
      window.removeEventListener('resize', measure);
    };
  }, [idx, open, steps]);

  if (!open) return null;
  const step = steps[idx];
  if (!step) return null;
  const isLast = idx === steps.length - 1;

  // Tooltip position: centered when there's no target rect; otherwise
  // place it below the target if there's room, else above. Clamp to
  // the viewport so it never spills offscreen.
  let tipStyle: React.CSSProperties;
  if (!rect || viewport.w === 0) {
    tipStyle = { top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: `${TOOLTIP_W}px`, maxWidth: 'calc(100vw - 24px)' };
  } else {
    const spaceBelow = viewport.h - rect.bottom;
    const spaceAbove = rect.top;
    const useBelow = spaceBelow >= TOOLTIP_H_ESTIMATE + 24 || spaceBelow >= spaceAbove;
    const top = useBelow
      ? rect.bottom + 16
      : Math.max(16, rect.top - TOOLTIP_H_ESTIMATE - 16);
    const rawLeft = rect.left + rect.width / 2 - TOOLTIP_W / 2;
    const left = Math.max(12, Math.min(viewport.w - TOOLTIP_W - 12, rawLeft));
    tipStyle = { top, left, width: `${TOOLTIP_W}px`, maxWidth: 'calc(100vw - 24px)' };
  }

  return (
    <div
      className="fixed inset-0 z-[90]"
      role="dialog"
      aria-modal="true"
      aria-label="Dashboard walkthrough"
    >
      {/* Backdrop. When a rect is known we draw four black rects around
          it so the target stays visible; otherwise a full dim overlay. */}
      {rect ? (
        <>
          <div
            className="absolute left-0 right-0 top-0 bg-black/60"
            style={{ height: Math.max(0, rect.top - PADDING) }}
            onClick={onClose}
          />
          <div
            className="absolute left-0 right-0 bottom-0 bg-black/60"
            style={{ top: rect.bottom + PADDING }}
            onClick={onClose}
          />
          <div
            className="absolute bg-black/60"
            style={{
              top: Math.max(0, rect.top - PADDING),
              height: rect.height + PADDING * 2,
              left: 0,
              width: Math.max(0, rect.left - PADDING),
            }}
            onClick={onClose}
          />
          <div
            className="absolute bg-black/60"
            style={{
              top: Math.max(0, rect.top - PADDING),
              height: rect.height + PADDING * 2,
              left: rect.right + PADDING,
              right: 0,
            }}
            onClick={onClose}
          />
          {/* Highlight ring around the target */}
          <div
            className="absolute pointer-events-none rounded-2xl ring-4 ring-[#845ec2]/80"
            style={{
              top: rect.top - PADDING,
              left: rect.left - PADDING,
              width: rect.width + PADDING * 2,
              height: rect.height + PADDING * 2,
            }}
          />
        </>
      ) : (
        <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      )}

      {/* Tooltip card */}
      <div
        className="absolute bg-white rounded-2xl p-5 shadow-2xl border border-[#e5d9f2]"
        style={tipStyle}
      >
        <div className="flex items-center justify-between mb-2">
          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#845ec2]">
            <Sparkles className="w-3 h-3" strokeWidth={2.5} />
            Tour · {idx + 1} / {steps.length}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Skip walkthrough"
            className="w-7 h-7 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X className="w-4 h-4" strokeWidth={2.5} />
          </button>
        </div>

        <h3 className="font-fun text-lg font-bold text-[#4b3869] leading-tight">
          {step.title}
        </h3>
        <p className="text-sm text-slate-600 mt-1.5 leading-snug">
          {step.body}
        </p>

        {/* Progress dots */}
        <div className="flex gap-1.5 mt-4">
          {steps.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 flex-1 rounded-full transition-colors ${i <= idx ? 'bg-[#845ec2]' : 'bg-[#e5d9f2]'}`}
            />
          ))}
        </div>

        <div className="flex items-center justify-between mt-4">
          <button
            type="button"
            onClick={() => setIdx((i) => Math.max(0, i - 1))}
            disabled={idx === 0}
            className="inline-flex items-center gap-1 text-xs font-fun font-bold text-[#845ec2] hover:text-[#5A3D7A] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" strokeWidth={2.5} /> Back
          </button>
          <button
            type="button"
            onClick={() => (isLast ? onClose() : setIdx((i) => i + 1))}
            className="btn-game inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-fun font-bold uppercase tracking-wider"
          >
            {isLast ? (
              'Finish'
            ) : (
              <>
                Next <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

// Default steps used on the student dashboard. Exported so the host
// page can tweak copy or reorder without forking the component.
// Descriptions are in neutral Latin-American Spanish (tú) because the
// student audience is Spanish-speaking; the surrounding platform UI
// labels (buttons, sidebar) stay in English per the house style.
export const DEFAULT_DASHBOARD_STEPS: WalkthroughStep[] = [
  {
    title: '¡Bienvenido a FriendlyTeaching!',
    body: 'Un recorrido rápido por tu panel — toma menos de un minuto. Puedes volver a verlo cuando quieras desde el botón (?) al lado de tu XP.',
  },
  {
    target: 'xp-pill',
    title: 'Tu nivel y XP',
    body: 'Cada misión que completas suma XP. Llena la barra para subir de nivel y avanzar hacia la siguiente meta.',
  },
  {
    target: 'missions',
    title: 'Misiones diarias',
    body: 'Tres objetivos pequeños cada día: abre la app, envía la Palabra del Día y completa una Práctica Diaria. Toca cualquier misión pendiente para ir a hacerla.',
  },
  {
    target: 'streak',
    title: 'Tu racha',
    body: 'Hacer una misión por día mantiene tu llama viva. La constancia importa más que el volumen — aparece todos los días aunque sea cinco minutos.',
  },
  {
    target: 'next-lesson',
    title: 'Tu próxima clase',
    body: 'Tu próxima clase con tu profesor aparece aquí con una cuenta regresiva. El botón Join Meeting se activa un minuto antes del inicio.',
  },
  {
    title: '¡Listo!',
    body: 'Explora el menú lateral para Daily Practice, Word of the Day, Schedule y más. Toca el (?) al lado de tu XP cuando quieras repetir este recorrido.',
  },
];
