// FriendlyTeaching.cl — Quick Lesson as a slide deck
//
// One idea per screen, same shell as ExerciseRunner (close · progress ·
// content · footer button), so the lesson flows straight into the drill.
// Move with the buttons, arrow keys or a swipe.
'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Lightbulb, Play } from 'lucide-react';
import { buildQuickSlides, type QuickSlide } from '@/lib/practice/quickLessonSlides';
import type { PracticeUnit, QuickLesson } from '@/types/practice';

type Lang = 'en' | 'es';

export function QuickLessonDeck({ unit, quick }: { unit: PracticeUnit; quick: QuickLesson }) {
  const hasEs = useMemo(
    () => !!quick.summaryEs || quick.sections.some(s => s.headingEs || s.bodyEs || s.tipEs || s.examplesEs?.length),
    [quick],
  );
  // Beginners start with the Spanish support on.
  const [lang, setLang] = useState<Lang>(hasEs && /^A/.test(unit.level) ? 'es' : 'en');
  const es = lang === 'es' && hasEs;
  // Both languages yield the same number of slides, so toggling keeps the place.
  const slides = useMemo(() => buildQuickSlides(quick, es), [quick, es]);
  const [idx, setIdx] = useState(0);
  const last = slides.length - 1;
  const slide = slides[Math.min(idx, last)];
  const touch = useRef<{ x: number; y: number } | null>(null);

  const go = (step: number) => setIdx(i => Math.min(last, Math.max(0, i + step)));

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'ArrowRight') setIdx(i => Math.min(last, i + 1));
      if (e.key === 'ArrowLeft') setIdx(i => Math.max(0, i - 1));
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [last]);

  function onTouchEnd(e: React.TouchEvent) {
    const from = touch.current;
    touch.current = null;
    if (!from) return;
    const dx = e.changedTouches[0].clientX - from.x;
    const dy = e.changedTouches[0].clientY - from.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1);
  }

  return (
    <div className="min-h-full flex flex-col bg-grid">
      <header className="px-4 pt-4 flex items-center gap-3 flex-shrink-0">
        <Link
          href="/dashboard/student/practice"
          aria-label="Leave lesson"
          className="w-9 h-9 rounded-xl flex items-center justify-center text-[#845ec2] bg-white/70 border border-[#e5d9f2] hover:bg-white text-lg font-bold flex-shrink-0"
        >
          ×
        </Link>
        <div
          role="progressbar"
          aria-label="Lesson progress"
          aria-valuemin={1}
          aria-valuemax={slides.length}
          aria-valuenow={idx + 1}
          className="flex-1 flex gap-1"
        >
          {slides.map((_, i) => (
            <span
              key={i}
              className={`h-2 flex-1 rounded-full transition-colors duration-300 ${i <= idx ? 'bg-[#845ec2]' : 'bg-[#e5d9f2]'}`}
            />
          ))}
        </div>
        {hasEs && (
          <div className="inline-flex rounded-full bg-white border border-[#e5d9f2] p-0.5 text-[11px] font-black flex-shrink-0">
            {(['en', 'es'] as const).map(l => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                aria-label={l === 'en' ? 'English only' : 'With Spanish support'}
                className={`px-2.5 py-1.5 rounded-full uppercase transition-colors ${lang === l ? 'bg-[#845ec2] text-white' : 'text-[#6b4c9a]'}`}
              >
                {l}
              </button>
            ))}
          </div>
        )}
      </header>

      <main
        className="flex-1 flex items-center justify-center px-4 py-6"
        onTouchStart={e => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
        onTouchEnd={onTouchEnd}
      >
        <div key={idx} aria-live="polite" className="w-full max-w-2xl animate-ft-fade-in">
          <SlideView slide={slide} unit={unit} es={es} />
        </div>
      </main>

      <footer
        className="sticky bottom-0 z-10 bg-white/95 border-t border-[#e5d9f2] flex-shrink-0"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-3">
          {idx > 0 && (
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous slide"
              className="btn-game btn-game--ghost w-14 h-12 rounded-2xl inline-flex items-center justify-center flex-shrink-0"
            >
              <ArrowLeft className="w-5 h-5" strokeWidth={2.5} />
            </button>
          )}
          {idx < last ? (
            <button
              type="button"
              onClick={() => go(1)}
              className="btn-game flex-1 h-12 rounded-2xl inline-flex items-center justify-center gap-2 text-sm font-fun font-bold uppercase tracking-wider"
            >
              {idx === 0 ? 'Start' : 'Next'} <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
            </button>
          ) : (
            <Link
              href={`/dashboard/student/practice/lesson/${unit.id}`}
              className="btn-game btn-game--emerald flex-1 h-12 rounded-2xl inline-flex items-center justify-center gap-2 text-sm font-fun font-bold uppercase tracking-wider"
            >
              <Play className="w-4 h-4 fill-current" strokeWidth={2.5} /> Go practice
            </Link>
          )}
        </div>
      </footer>
    </div>
  );
}

function SlideView({ slide, unit, es }: { slide: QuickSlide; unit: PracticeUnit; es: boolean }) {
  switch (slide.kind) {
    case 'cover':
      return (
        <div
          className="rounded-3xl p-7 md:p-10 text-white text-center shadow-lg"
          style={{ background: 'linear-gradient(135deg, #5A3D7A, #2D1B4E)' }}
        >
          <div className="text-6xl mb-4" aria-hidden>{unit.icon}</div>
          <p className="text-xs font-bold text-white/75 mb-2">{unit.level} · Quick Lesson</p>
          <h1 className="font-fun text-3xl md:text-4xl font-extrabold leading-tight">{unit.title}</h1>
          <p className="text-white/90 text-base md:text-lg mt-4 leading-relaxed">{slide.summary}</p>
        </div>
      );
    case 'idea':
      return (
        <div className="text-center">
          {slide.heading && <Heading>{slide.heading}</Heading>}
          {slide.words.length > 0 && (
            <ul className={`mt-5 flex flex-wrap justify-center ${slide.words.length > 9 ? 'gap-1.5' : 'gap-2'}`}>
              {slide.words.map(w => (
                <li key={w} className={`rounded-2xl bg-white border-2 border-[#e5d9f2] text-[#4b3869] font-semibold ${slide.words.length > 9 ? 'px-3 py-1.5 text-sm' : 'px-3.5 py-2 text-[15px]'}`}>
                  {w}
                </li>
              ))}
            </ul>
          )}
          <div className="mt-5 space-y-3">
            {slide.paragraphs.map((p, i) => (
              <p
                key={i}
                className={`text-[#3d2e55] leading-relaxed ${
                  slide.words.length > 0 || p.length > 220 ? 'text-base md:text-lg' : 'text-lg md:text-2xl'
                }`}
              >
                <Rich text={p} />
              </p>
            ))}
          </div>
          {slide.tip && <Tip text={slide.tip} />}
        </div>
      );
    case 'examples':
      return (
        <div>
          {slide.heading && <Heading small>{slide.heading}</Heading>}
          <ul className="mt-4 space-y-3">
            {slide.items.map((ex, i) => (
              <li key={i} className="bg-white rounded-2xl border-2 border-[#e5d9f2] px-4 py-3.5">
                <p className="text-[17px] md:text-xl text-[#2D1B4E] leading-snug"><Rich text={ex.en} /></p>
                {ex.es && <p lang="es" className="text-sm text-[#6b5b80] mt-1 leading-snug"><Rich text={ex.es} /></p>}
              </li>
            ))}
          </ul>
          {slide.tip && <Tip text={slide.tip} />}
        </div>
      );
    case 'ready':
      return (
        <div className="text-center">
          <div className="text-6xl mb-4" aria-hidden>💪</div>
          <Heading>{es ? '¡Ahora te toca a ti!' : 'Your turn!'}</Heading>
          <p className="mt-3 text-lg text-[#3d2e55]">
            {es
              ? `${unit.exercises.length} ejercicios cortos para usar lo que viste.`
              : `${unit.exercises.length} short exercises to use what you just saw.`}
          </p>
        </div>
      );
  }
}

function Heading({ children, small = false }: { children: React.ReactNode; small?: boolean }) {
  return (
    <h2 className={`font-fun font-extrabold text-[#4b3869] leading-tight text-center ${small ? 'text-xl md:text-2xl' : 'text-3xl md:text-4xl'}`}>
      {children}
    </h2>
  );
}

function Tip({ text }: { text: string }) {
  return (
    <div className="mt-5 rounded-2xl bg-amber-50 border border-amber-200 px-4 py-3 flex items-start gap-2.5 text-left">
      <Lightbulb className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" strokeWidth={2.25} />
      <p className="text-sm md:text-base text-amber-950 leading-snug"><Rich text={text} /></p>
    </div>
  );
}

/** `**target**` → highlighted grammar target. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
        i % 2 ? <strong key={i} className="font-extrabold text-[#845ec2]">{part}</strong> : part,
      )}
    </>
  );
}
