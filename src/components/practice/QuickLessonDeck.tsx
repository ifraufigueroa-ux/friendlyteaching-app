// FriendlyTeaching.cl — Quick Lesson as a slide deck
//
// One idea per screen inside a chunky game card. Each section of the lesson
// has its own colour, which also tints the page. The cat is the student's
// companion: it stands next to the slide and shows what to do right now
// (look at the board, answer, say it aloud).
//
// Units with a recorded voice (see data/practice/narration) can be listened
// to: the voice paces the reading inside a slide, the student moves on.
//
// Move with the buttons, arrow keys or a swipe.
'use client';

import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Pause, Play, RotateCcw, Volume2, X } from 'lucide-react';
import { FitSlide, useStage, type StageFrame, type StageLayout } from '@/components/lesson/LessonStage';
import { buildQuickSlides, type QuickSlide } from '@/lib/practice/quickLessonSlides';
import { cuesForSlide, type Cue } from '@/lib/practice/narration';
import { useLessonVoice } from '@/hooks/useLessonVoice';
import { useNarration, type NarrationState } from '@/hooks/useNarration';
import type { PracticeUnit, QuickLesson } from '@/types/practice';

// ─── Look ───────────────────────────────────────────────────

type Cat = 'welcome' | 'language' | 'listen' | 'speak' | 'predict' | 'read' | 'done';
interface Theme { color: string; tint: string }

const PLUM = '#3d2558';
const SECTION: Theme[] = [
  { color: '#f08ab8', tint: '#fdeaf3' },
  { color: '#62c6d4', tint: '#e3f5f8' },
  { color: '#f2a03d', tint: '#fdefdc' },
  { color: '#6dc072', tint: '#e8f6e9' },
  { color: '#a67dd4', tint: '#f1e9fb' },
];
const COVER: Theme = { color: '#a67dd4', tint: '#f1e9fb' };
const TIP: Theme = { color: '#f0c419', tint: '#fff6cf' };
const READY: Theme = { color: '#6dc072', tint: '#e8f6e9' };
const LIT = '#ffe07a';

const STAGE: StageFrame = { width: 1160, height: 700, minWindow: 860, fill: 0.94, maxScale: 2 };

const FUN: CSSProperties = { fontFamily: "var(--font-fredoka), Fredoka, 'Segoe UI', sans-serif" };

function themeOf(slide: QuickSlide): Theme {
  if (slide.kind === 'cover') return COVER;
  if (slide.kind === 'ready') return READY;
  return slide.kind === 'tip' ? TIP : SECTION[slide.section % SECTION.length];
}

function CatImage({ name, size }: { name: Cat; size: number }) {
  return (
    <Image
      key={name}
      src={`/friendlistenings/${name}.webp`} alt="" width={520} height={520} unoptimized priority draggable={false}
      style={{ width: size, height: size, objectFit: 'contain', objectPosition: 'bottom', animation: 'ql-pop .28s cubic-bezier(.3,1.5,.5,1) both' }}
      className="ql-move select-none pointer-events-none shrink-0"
    />
  );
}

/** What the cat does and says. English, then Spanish. */
function companion(slide: QuickSlide, voiceOn: boolean, state: NarrationState): { cat: Cat; text: [string, string] } {
  const rest: Cat = slide.kind === 'examples' ? 'listen' : slide.kind === 'tip' ? 'read' : 'language';
  if (!voiceOn || state.phase === 'idle') {
    if (slide.kind === 'examples') return { cat: 'speak', text: ['Say them out loud', 'Dilas en voz alta'] };
    if (slide.kind === 'tip') return { cat: 'read', text: ['Keep this one in mind', 'Tenlo siempre en cuenta'] };
    return { cat: 'language', text: ['Read it at your own pace', 'Léelo a tu ritmo'] };
  }
  if (state.paused) return { cat: rest, text: ['Paused', 'En pausa'] };
  switch (state.phase) {
    case 'repeat': return { cat: 'speak', text: ['Now you say it', 'Ahora dilo tú'] };
    case 'think':  return { cat: 'predict', text: ['What is the answer?', '¿Cuál es la respuesta?'] };
    case 'absorb': return { cat: 'read', text: ['Read it once more', 'Léelo una vez más'] };
    case 'error':  return { cat: rest, text: ['The voice did not load. You can keep reading.', 'La voz no cargó. Puedes seguir leyendo.'] };
    case 'done':
      return slide.kind === 'examples'
        ? { cat: 'speak', text: ['Tap a sentence to hear it again', 'Toca una frase para oírla otra vez'] }
        : { cat: rest, text: ['Ready? Go on', '¿Listo? Sigue'] };
    default: return { cat: rest, text: ['Listen', 'Escucha'] };
  }
}

// ─── Deck ───────────────────────────────────────────────────

export function QuickLessonDeck(props: { unit: PracticeUnit; quick: QuickLesson }) {
  const { ref, view } = useStage(STAGE);
  return (
    <div ref={ref} className="h-full min-h-0 overflow-hidden">
      <style>{`
        @keyframes ql-wait { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        @keyframes ql-pop { from { transform: scale(.9); opacity: .4; } to { transform: none; opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ql-move { animation: none !important; } }
      `}</style>
      {view && <Deck {...props} layout={view.layout} scale={view.scale} />}
    </div>
  );
}

function Deck({ unit, quick, layout, scale }: { unit: PracticeUnit; quick: QuickLesson; layout: StageLayout; scale: number }) {
  const stage = layout === 'stage';
  const hasEs = useMemo(
    () => !!quick.summaryEs || quick.sections.some(s => s.headingEs || s.bodyEs || s.tipEs || s.examplesEs?.length),
    [quick],
  );
  // Beginners start with the Spanish support on.
  const [lang, setLang] = useState<'en' | 'es'>(hasEs && /^A/.test(unit.level) ? 'es' : 'en');
  const es = lang === 'es' && hasEs;
  // English always leads (it is what the voice reads); Spanish sits below.
  // Both languages yield the same number of slides.
  const slides = useMemo(() => buildQuickSlides(quick, false), [quick]);
  const esSlides = useMemo(() => buildQuickSlides(quick, true), [quick]);
  const [idx, setIdx] = useState(0);
  const last = slides.length - 1;
  const slide = slides[idx];
  const theme = themeOf(slide);
  const support = es ? esSlides[idx] : undefined;

  // ── Voice ──
  const narration = useLessonVoice(unit.id);
  const [voiceOn, setVoiceOn] = useState(false);
  const [slow, setSlow] = useState(false);
  const voice = useNarration(narration?.audio, unit.level, slow);
  const cues = useMemo(() => (narration ? cuesForSlide(narration.cues, slide) : []), [narration, slide]);

  const goTo = (target: number, withVoice = voiceOn) => {
    const next = Math.min(last, Math.max(0, target));
    if (next === idx) return;
    setIdx(next);
    if (withVoice && narration) voice.playSlide(cuesForSlide(narration.cues, slides[next]));
  };
  const goRef = useRef<(step: number) => void>(() => {});
  useEffect(() => { goRef.current = (step) => goTo(idx + step); });

  function start(withVoice: boolean) {
    setVoiceOn(withVoice);
    if (withVoice) voice.unlock();
    else voice.stop();
    goTo(1, withVoice);
  }

  useEffect(() => {
    // The cat changes with the voice: have every drawing ready.
    for (const c of ['language', 'listen', 'speak', 'predict', 'read', 'done']) new window.Image().src = `/friendlistenings/${c}.webp`;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'ArrowRight') goRef.current(1);
      if (e.key === 'ArrowLeft') goRef.current(-1);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const touch = useRef<{ x: number; y: number } | null>(null);
  function onTouchEnd(e: React.TouchEvent) {
    const from = touch.current;
    touch.current = null;
    if (!from) return;
    const dx = e.changedTouches[0].clientX - from.x;
    const dy = e.changedTouches[0].clientY - from.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) goRef.current(dx < 0 ? 1 : -1);
  }

  // ── Pieces shared by both layouts ──
  const cover = slide.kind === 'cover';
  const plain = cover || slide.kind === 'ready';
  const buddy = companion(slide, voiceOn, voice.state);
  const finished = ['done', 'error', 'idle'].includes(voice.state.phase);

  const header = (
    <header className={`shrink-0 flex items-center ${stage ? 'gap-4 h-14' : 'gap-3 px-4 pt-3 pb-1'}`}>
      <Image src="/friendlistenings/logo.webp" alt="FriendlyTeaching.cl" width={240} height={240} unoptimized priority draggable={false}
        style={{ width: stage ? 58 : 42, height: stage ? 58 : 42, objectFit: 'contain' }} className="shrink-0 select-none" />
      <div className="flex-1 min-w-0">
        {stage && <p className="font-semibold text-[17px] leading-none mb-2 truncate" style={FUN}>{unit.title}</p>}
        <div role="progressbar" aria-label="Lesson progress" aria-valuemin={1} aria-valuemax={slides.length} aria-valuenow={idx + 1} className="flex gap-1.5">
          {slides.map((s, i) => (
            <span key={i} className={`flex-1 rounded-full transition-colors duration-300 ${stage ? 'h-3' : 'h-2.5'}`} style={{ background: i <= idx ? themeOf(s).color : '#fff' }} />
          ))}
        </div>
      </div>
      {hasEs && (
        <div className="inline-flex rounded-full bg-white p-1 text-[13px] font-bold shrink-0">
          {(['en', 'es'] as const).map(l => (
            <button key={l} type="button" onClick={() => setLang(l)} aria-pressed={lang === l}
              aria-label={l === 'en' ? 'English only' : 'With Spanish support'}
              className={`min-w-9 h-8 px-2 rounded-full uppercase transition-colors ${lang === l ? 'bg-[#845ec2] text-white' : 'text-[#4b3869]'}`}>
              {l}
            </button>
          ))}
        </div>
      )}
      <Link href="/dashboard/student/practice" aria-label="Leave lesson" className="w-10 h-10 rounded-full bg-white text-[#4b3869] flex items-center justify-center shrink-0">
        <X className="w-5 h-5" strokeWidth={2.75} />
      </Link>
    </header>
  );

  const bigButton = `btn-game ${stage ? 'h-14 px-9 text-[20px]' : 'h-13 flex-1 px-4 text-[17px]'} rounded-2xl font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap`;
  const startButtons = narration !== null ? (
    <>
      <button type="button" data-primary disabled={!narration} onClick={() => start(true)} className={bigButton} style={{ ...FUN, minHeight: 52 }}>
        <Volume2 className="w-5 h-5" strokeWidth={2.5} /> Start with voice
      </button>
      <button type="button" onClick={() => start(false)} className={`btn-game btn-game--ghost rounded-2xl font-semibold whitespace-nowrap ${stage ? 'h-14 px-7 text-[19px]' : 'px-4 text-[16px]'}`} style={{ ...FUN, minHeight: 52 }}>
        Just read
      </button>
    </>
  ) : (
    <button type="button" data-primary onClick={() => start(false)} className={bigButton} style={{ ...FUN, minHeight: 52 }}>
      Start <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
    </button>
  );
  const back = !cover && (
    <button type="button" onClick={() => goTo(idx - 1)} aria-label="Previous slide" style={{ minHeight: 52 }}
      className={`btn-game btn-game--ghost rounded-2xl inline-flex items-center justify-center shrink-0 ${stage ? 'w-16' : 'w-13 px-4'}`}>
      <ArrowLeft className="w-5 h-5" strokeWidth={2.75} />
    </button>
  );
  const forward = idx < last ? (
    <button type="button" data-primary onClick={() => goTo(idx + 1)} className={bigButton} style={{ ...FUN, minHeight: 52 }}>
      Next <ArrowRight className="w-5 h-5" strokeWidth={2.75} />
    </button>
  ) : (
    <Link href={`/dashboard/student/practice/lesson/${unit.id}`} data-primary className={`${bigButton} btn-game--emerald`} style={{ ...FUN, minHeight: 52 }}>
      <Play className="w-5 h-5 fill-current" strokeWidth={2.5} /> Go practice
    </Link>
  );

  const hasVoice = voiceOn && cues.length > 0;
  const VoiceIcon = finished ? RotateCcw : voice.state.paused ? Play : Pause;
  const playButton = hasVoice && (
    <button
      type="button"
      onClick={finished ? () => voice.playSlide(cues) : voice.state.paused ? voice.resume : voice.pause}
      aria-label={finished ? 'Listen to this slide again' : voice.state.paused ? 'Resume the voice' : 'Pause the voice'}
      className="w-13 h-13 rounded-full text-white flex items-center justify-center shrink-0 active:scale-95 transition-transform"
      style={{ width: 52, height: 52, background: PLUM }}
    >
      <VoiceIcon className="w-6 h-6" strokeWidth={2.5} />
    </button>
  );
  const slowButton = hasVoice && (
    <button type="button" onClick={() => setSlow(s => !s)} aria-pressed={slow} style={{ ...FUN, minHeight: 44 }}
      className={`px-4 rounded-full text-[16px] font-medium shrink-0 ${slow ? 'bg-[#3d2558] text-white' : 'bg-white text-[#4b3869]'}`}>
      {es ? 'Más lento' : 'Slower'}
    </button>
  );

  const bubble = <Bubble text={buddy.text[es ? 1 : 0]} state={voiceOn ? voice.state : null} color={theme.color} stage={stage} />;

  const view = (
    <FitSlide key={`${layout}-${idx}`} grow={stage && !plain} className={stage ? 'px-9 py-7' : 'px-4 py-3'}>
      {slide.kind === 'cover' && <CoverSlide unit={unit} summary={slide.summary} summaryEs={support?.kind === 'cover' ? support.summary : undefined} stage={stage} actions={stage ? startButtons : null} />}
      {slide.kind === 'ready' && <ReadySlide count={unit.exercises.length} es={es} stage={stage} />}
      {(slide.kind === 'idea' || slide.kind === 'examples' || slide.kind === 'tip') && (
        <ContentSlide slide={slide} support={support} stage={stage} theme={theme} cues={voiceOn ? cues : []} allCues={cues} state={voice.state}
          onHear={voiceOn ? (i) => voice.playOne(cues, i) : undefined} />
      )}
    </FitSlide>
  );

  const swipe = {
    onTouchStart: (e: React.TouchEvent) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; },
    onTouchEnd,
  };
  const page: CSSProperties = { backgroundColor: theme.tint, color: PLUM, transition: 'background-color .4s' };

  if (!stage) {
    return (
      <div className="bg-grid h-full flex flex-col" style={page}>
        {header}
        <main className="flex-1 min-h-0 flex flex-col" aria-live={voiceOn ? 'off' : 'polite'} {...swipe}>{view}</main>
        <footer className="shrink-0" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
          {!plain && (
            <div className="px-4 flex items-end gap-1.5">
              <CatImage name={buddy.cat} size={78} />
              <div className="flex-1 min-w-0 pb-2.5">{bubble}</div>
              {playButton && <div className="pb-2.5">{playButton}</div>}
            </div>
          )}
          <div className="px-4 py-3 flex items-center gap-2.5" style={{ background: theme.color }}>
            {cover ? startButtons : <>{back}{slowButton}{forward}</>}
          </div>
        </footer>
      </div>
    );
  }

  return (
    <div className="bg-grid h-full flex items-center justify-center" style={page}>
      <div data-stage className="shrink-0 flex flex-col gap-4" style={{ width: STAGE.width, height: STAGE.height, zoom: scale } as CSSProperties}>
        {header}
        <main
          className="flex-1 min-h-0 rounded-[32px] bg-white flex overflow-hidden"
          aria-live={voiceOn ? 'off' : 'polite'}
          style={{ border: `4px solid ${theme.color}`, boxShadow: `0 9px 0 0 ${theme.color}`, transition: 'border-color .4s, box-shadow .4s' }}
          {...swipe}
        >
          {view}
          {!plain && (
            <aside className="shrink-0 my-4 mr-4 rounded-3xl flex flex-col items-center justify-end px-5 pb-5" style={{ width: 318, background: theme.tint }}>
              {bubble}
              <div className="mt-5"><CatImage name={buddy.cat} size={250} /></div>
            </aside>
          )}
        </main>
        <footer className="shrink-0 h-16 mt-2 flex items-center gap-4">
          {!cover && (
            <>
              {back}
              <div className="flex-1 flex items-center justify-center gap-3">{playButton}{slowButton}</div>
              {forward}
            </>
          )}
        </footer>
      </div>
    </div>
  );
}

/** The cat's speech bubble. Only the silences that belong to the student
 *  show a countdown. */
function Bubble({ text, state, color, stage }: { text: string; state: NarrationState | null; color: string; stage: boolean }) {
  const yourTurn = !!state && (state.phase === 'repeat' || state.phase === 'think');
  return (
    <div className={`relative rounded-2xl bg-white ${stage ? 'w-full px-5 py-4 text-center' : 'px-3.5 py-2.5'}`} style={{ border: `3px solid ${color}` }}>
      <p className={`font-medium leading-tight ${stage ? 'text-[22px]' : 'text-[16px]'}`} style={{ ...FUN, textWrap: 'balance' }}>{text}</p>
      {yourTurn && (
        <div aria-hidden className="mt-2 h-2 rounded-full overflow-hidden" style={{ background: '#efe7f7' }}>
          <div
            key={`${state.cue}-${state.phase}`}
            className="h-full rounded-full origin-left"
            style={{ background: color, animation: `ql-wait ${state.waitMs}ms linear both`, animationPlayState: state.paused ? 'paused' : 'running' }}
          />
        </div>
      )}
      <span aria-hidden className="absolute bg-white" style={{
        width: 14, height: 14, transform: 'rotate(45deg)',
        ...(stage
          ? { bottom: -9, left: '50%', marginLeft: -7, borderRight: `3px solid ${color}`, borderBottom: `3px solid ${color}` }
          : { left: -9, bottom: 12, borderLeft: `3px solid ${color}`, borderBottom: `3px solid ${color}` }),
      }} />
    </div>
  );
}

// ─── Slides ─────────────────────────────────────────────────

function CoverSlide({ unit, summary, summaryEs, stage, actions }: {
  unit: PracticeUnit; summary: string; summaryEs?: string; stage: boolean; actions: ReactNode;
}) {
  const text = (
    <div className={stage ? 'flex-1 min-w-0' : 'text-center'}>
      <p className={`inline-block rounded-full font-medium px-3.5 py-1 ${stage ? 'text-[17px]' : 'text-[15px]'}`} style={{ ...FUN, background: LIT }}>{unit.level} Quick Lesson</p>
      <h1 className={`mt-3 font-bold leading-[1.05] ${stage ? 'text-[60px]' : 'text-[36px]'}`} style={{ ...FUN, textWrap: 'balance' }}>{unit.title}</h1>
      <p className={`mt-4 leading-snug ${stage ? 'text-[22px]' : 'text-[17px]'}`} style={FUN}><Marked text={summary} marks={[]} /></p>
      {summaryEs && summaryEs !== summary && <p lang="es" className={`mt-2 leading-snug text-[#5e4f72] ${stage ? 'text-[17px]' : 'text-[15px]'}`}><Marked text={summaryEs} marks={[]} /></p>}
      {actions && <div className="mt-8 flex gap-3">{actions}</div>}
    </div>
  );
  if (!stage) return <><div className="flex justify-center mb-3"><CatImage name="welcome" size={190} /></div>{text}</>;
  return <div className="flex items-center gap-10">{text}<CatImage name="welcome" size={400} /></div>;
}

function ReadySlide({ count, es, stage }: { count: number; es: boolean; stage: boolean }) {
  return (
    <div className="flex flex-col items-center text-center">
      <CatImage name="done" size={stage ? 300 : 220} />
      <h2 className={`mt-4 font-bold leading-tight ${stage ? 'text-[48px]' : 'text-[34px]'}`} style={FUN}>{es ? '¡Ahora te toca a ti!' : 'Your turn!'}</h2>
      <p className={`mt-2 ${stage ? 'text-[22px]' : 'text-[18px]'}`} style={FUN}>
        {es ? `${count} ejercicios cortos para usar lo que viste.` : `${count} short exercises to use what you just saw.`}
      </p>
    </div>
  );
}

type Mark = 'now' | 'covered';
type MarkRange = { range: [number, number]; mark: Mark };
type Part = 'heading' | 'words' | 'body' | 'tip' | 'example';

/** Where `show` sits in the text once the ** marks are gone. */
function rangeOf(text: string, show: string): [number, number] | null {
  const at = text.replace(/\*\*/g, '').indexOf(show);
  return at < 0 ? null : [at, at + show.length];
}

/** One idea per line, so the eye always knows where it is. With a voice the
 *  lines follow the cues; without one, the sentences. */
function ideaLines(text: string, cues: Cue[], part: 'body' | 'tip'): string[] {
  const starts = cues
    .filter(c => c.at.part === part)
    .map(c => text.indexOf(c.parts[0].show ?? '\u0000'))
    .filter(at => at > 0);
  if (cues.some(c => c.at.part === part)) {
    const cuts = [0, ...starts, text.length];
    return cuts.slice(0, -1).map((at, i) => text.slice(at, cuts[i + 1]).trim().replace(/\s*[,·/]$/, '')).filter(Boolean);
  }
  return text.replace(/([^.\s]{3,}[.!?]["”)]*)\s+(?=["“(]?[A-Z])/g, '$1\n').split('\n');
}

/** Runs of very short lines ("am (I)", "is (he/she/it)"…) become tiles. */
function groupTiles(lines: string[]): (string | string[])[] {
  const out: (string | string[])[] = [];
  for (let i = 0; i < lines.length;) {
    let j = i;
    while (j < lines.length && lines[j].length <= 22) j++;
    if (j - i >= 3) { out.push(lines.slice(i, j)); i = j; } else { out.push(lines[i]); i++; }
  }
  return out;
}

function ContentSlide({ slide, support, stage, theme, cues, allCues, state, onHear }: {
  slide: Extract<QuickSlide, { kind: 'idea' | 'examples' | 'tip' }>;
  /** The same slide in Spanish. */
  support?: QuickSlide;
  stage: boolean;
  theme: Theme;
  /** Empty while the voice is off. */
  cues: Cue[];
  allCues: Cue[];
  state: NarrationState;
  onHear?: (cueIndex: number) => void;
}) {
  // Answers uncovered so far stay uncovered when one sentence is replayed.
  const [seen, setSeen] = useState(-1);
  if (state.phase === 'settle' && seen !== -1) setSeen(-1);
  else if (state.phase !== 'settle' && state.phase !== 'idle' && state.cue > seen) setSeen(state.cue);

  const running = !['idle', 'done', 'error'].includes(state.phase);
  const active = running && state.phase !== 'settle' ? cues[state.cue] : undefined;
  const isHere = (c: Cue | undefined, part: Part, index?: number) =>
    !!c && c.at.part === part && (index === undefined || (c.at.part === 'example' && c.at.index === index));

  function marks(text: string, part: Part, index?: number): MarkRange[] {
    const out: MarkRange[] = [];
    cues.forEach((c, i) => {
      if (!c.hide || !isHere(c, part, index) || i <= seen || !running) return;
      const range = rangeOf(text, c.parts[0].show ?? '\u0000');
      if (range) out.push({ range, mark: 'covered' });
    });
    if (active && isHere(active, part, index)) {
      const range = rangeOf(text, active.parts[Math.min(state.part, active.parts.length - 1)].show ?? '\u0000');
      if (range) out.push({ range, mark: 'now' });
    }
    return out;
  }
  const line = (text: string, part: Part, index?: number) => <Marked text={text} marks={marks(text, part, index)} />;
  const spanish = `text-[#5e4f72] leading-relaxed ${stage ? 'text-[17px]' : 'text-[15px]'}`;

  if (slide.kind === 'tip') {
    return (
      <div>
        <h2 className={`font-bold leading-tight ${stage ? 'text-[40px]' : 'text-[28px]'}`} style={FUN}>{support ? 'Ojo con esto' : 'Watch out'}</h2>
        <div className={`mt-4 space-y-3 leading-[1.5] ${stage ? 'text-[24px]' : 'text-[19px]'}`} style={FUN}>
          {ideaLines(slide.tip, allCues, 'tip').map(l => <p key={l}>{line(l, 'tip')}</p>)}
        </div>
        {support?.kind === 'tip' && <p lang="es" className={`mt-5 ${spanish}`}><Marked text={support.tip} marks={[]} /></p>}
      </div>
    );
  }

  if (slide.kind === 'idea') {
    const esIdea = support?.kind === 'idea' ? support : undefined;
    // The Spanish word list already carries both languages: "shirt (camisa)".
    const words = esIdea?.words.length ? esIdea.words : slide.words;
    return (
      <div>
        {slide.heading && (
          <h2 className={`font-bold leading-[1.12] ${stage ? 'text-[42px]' : 'text-[30px]'}`} style={{ ...FUN, textWrap: 'balance' }}>{line(slide.heading, 'heading')}</h2>
        )}
        {words.length > 0 && (
          <ul className={`mt-5 flex flex-wrap ${stage ? 'gap-2.5' : 'gap-1.5'}`}>
            {words.map((w, i) => (
              <li key={w} className={`rounded-2xl font-medium transition-colors duration-300 ${stage ? 'px-4 py-2 text-[20px]' : 'px-3 py-1.5 text-[16px]'}`} style={{ ...FUN, background: marks(slide.words[i] ?? '', 'words').length ? LIT : stage ? theme.tint : '#fff', border: `2px solid ${theme.color}` }}>{w}</li>
            ))}
          </ul>
        )}
        <div className={`mt-4 space-y-3.5 leading-[1.45] ${stage ? 'text-[24px]' : 'text-[19px]'}`} style={FUN}>
          {groupTiles(slide.paragraphs.flatMap(p => ideaLines(p, allCues, 'body'))).map(l => {
            if (typeof l === 'string') return <p key={l} style={{ textWrap: 'pretty' }}>{line(l, 'body')}</p>;
            return (
              <ul key={l[0]} className="flex flex-wrap gap-2.5">
                {l.map(t => {
                  const [, big, small] = /^(.+?)\s*\((.+)\)\.?$/.exec(t) ?? [null, t.replace(/\.$/, ''), ''];
                  const pair = / [→↔] /.test(big);
                  const lit = marks(t, 'body').some(m => m.mark === 'now');
                  return (
                    <li key={t} className={`rounded-2xl text-center transition-colors duration-300 ${stage ? 'px-3 py-4' : 'px-1.5 py-3'}`}
                      style={{ flex: `1 1 ${stage ? 150 : 92}px`, background: lit ? LIT : stage ? theme.tint : '#fff', border: `3px solid ${theme.color}` }}>
                      <span className={`block font-bold leading-none ${pair ? (stage ? 'text-[26px]' : 'text-[19px] whitespace-nowrap') : stage ? 'text-[40px]' : 'text-[28px]'}`}>{big}</span>{' '}
                      {small && <span className={`block mt-2 leading-tight ${stage ? 'text-[18px]' : 'text-[14.5px]'}`}>{small.replace(/\//g, ', ')}</span>}
                    </li>
                  );
                })}
              </ul>
            );
          })}
        </div>
        {esIdea && esIdea.paragraphs.length > 0 && (
          <div lang="es" className={`mt-5 space-y-2 ${spanish}`}>
            {esIdea.paragraphs.map(p => <p key={p}><Marked text={p} marks={[]} /></p>)}
          </div>
        )}
      </div>
    );
  }

  return (
    <div>
      {slide.heading && <h2 className={`font-bold leading-tight ${stage ? 'text-[32px]' : 'text-[23px]'}`} style={{ ...FUN, textWrap: 'balance' }}>{slide.heading}</h2>}
      <ul className={stage ? 'mt-5 space-y-3.5' : 'mt-3 space-y-2.5'}>
        {slide.items.map((ex, i) => {
          const index = slide.from + i;
          const here = isHere(active, 'example', index);
          // Tapping repeats what the student is asked to say: the last cue.
          const target = cues.findLastIndex(c => isHere(c, 'example', index));
          const esText = support?.kind === 'examples' ? support.items[i]?.es : undefined;
          const sides = ex.en.split(' → ');
          const body = (
            <span className="block">
              {stage && sides.length === 2 ? (
                <span className="grid items-center gap-4" style={{ gridTemplateColumns: 'minmax(0,1fr) 24px minmax(0,1.15fr)' }}>
                  <span>{line(sides[0], 'example', index)}</span>
                  <ArrowRight aria-hidden className="w-6 h-6" style={{ color: theme.color }} strokeWidth={3} />
                  <span>{line(sides[1], 'example', index)}</span>
                </span>
              ) : line(ex.en, 'example', index)}
              {/* The Spanish line may hold the answer: it waits with it. */}
              {esText && <span lang="es" className={`${marks(ex.en, 'example', index).some(m => m.mark === 'covered') ? 'invisible' : ''} block mt-1 leading-snug text-[#5e4f72] ${stage ? 'text-[16px]' : 'text-[14.5px]'}`} style={{ fontFamily: 'var(--font-inter), Inter, sans-serif' }}><Marked text={esText} marks={[]} /></span>}
            </span>
          );
          const cls = `w-full text-left rounded-2xl flex items-center gap-3 leading-[1.4] transition-colors duration-300 ${stage ? 'px-5 py-3.5 text-[21px]' : 'px-3.5 py-2.5 text-[17.5px]'}`;
          const look: CSSProperties = { ...FUN, background: here && stage ? theme.tint : '#fff', border: `3px solid ${here ? theme.color : '#ece3f7'}` };
          return (
            <li key={index}>
              {onHear && target >= 0 ? (
                <button type="button" disabled={running && !state.paused} onClick={() => onHear(target)} style={look}
                  className={`${cls} focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#845ec2]`}>
                  <span className="flex-1 min-w-0">{body}</span>
                  <Volume2 aria-hidden className="w-5 h-5 shrink-0 transition-opacity" style={{ opacity: running && !state.paused ? 0 : 1, color: '#845ec2' }} strokeWidth={2.5} />
                </button>
              ) : <div className={cls} style={look}><span className="flex-1 min-w-0">{body}</span></div>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** `**target**` in bold, the words being spoken lit up, answers covered. */
function Marked({ text, marks }: { text: string; marks: MarkRange[] }) {
  // Split into bold / plain runs, then cut each run where a mark starts or ends.
  const runs: { text: string; bold: boolean; at: number }[] = [];
  let at = 0;
  text.split(/\*\*(.+?)\*\*/g).forEach((t, i) => { if (t) { runs.push({ text: t, bold: i % 2 === 1, at }); at += t.length; } });
  const cuts = marks.flatMap(m => m.range);
  return (
    <>
      {runs.flatMap(r => {
        const end = r.at + r.text.length;
        const points = [...new Set([r.at, ...cuts.filter(c => c > r.at && c < end), end])].sort((a, b) => a - b);
        return points.slice(0, -1).map((p, k) => {
          const mark = marks.find(m => p >= m.range[0] && p < m.range[1])?.mark;
          const style: CSSProperties = {
            transition: 'background-color .25s, color .25s',
            ...(mark === 'now' ? { backgroundColor: LIT } : {}),
            ...(mark === 'covered' ? { color: 'transparent', backgroundColor: '#e4d8f2', borderRadius: '.3em', userSelect: 'none' } : {}),
          };
          const cls = r.bold ? `font-semibold ${mark === 'covered' ? '' : 'text-[#7443b8]'}` : undefined;
          return <span key={p} data-mark={mark} className={cls} style={style} aria-hidden={mark === 'covered' || undefined}>{r.text.slice(p - r.at, points[k + 1] - r.at)}</span>;
        });
      })}
    </>
  );
}
