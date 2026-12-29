// Friendlistenings® — the lesson as a slide deck.
//
// Same identity as the Friendlistenings and teacher-made HTML lessons: lilac
// to cream background, pastel header with the logo, named steps, white card,
// a cat per section, dashed instructions box, Fraunces titles and one colour
// per step. Two layouts (see lessonSlides.ts):
//
//   stage — computer or projector. A frame of fixed proportions, scaled as
//           one piece to the window, so it looks the same everywhere.
//           The side panel has the step's cat, title, instructions, audio.
//   phone — the same slides stacked in one column, in smaller groups.
//
// Nothing scrolls in normal use. FitSlide shrinks an unusually long slide a
// little, and only if that is not enough lets that slide scroll.
//
// Move with the buttons, arrow keys or a swipe. Progress is saved per step.
'use client';

import {
  useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode,
} from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, BookOpen, Check, Download, RotateCcw, X } from 'lucide-react';
import FullscreenButton from '@/components/ui/FullscreenButton';
import LanguageCard from '@/components/friendlistenings/LanguageCard';
import LessonAudioBar from '@/components/friendlistenings/LessonAudioBar';
import SpeakingFeedback from '@/components/friendlistenings/SpeakingFeedback';
import SpeakingRecorder from '@/components/friendlistenings/SpeakingRecorder';
import { useListeningProgress, type SaveState } from '@/hooks/useListeningProgress';
import { loadFriendlisteningsAudio } from '@/lib/friendlistenings/audioStore';
import {
  blankCount, isAnswerCorrect, isBlankCorrect, scoreLesson, trueFalseChoices, type FLAnswer,
} from '@/lib/friendlistenings/grading';
import {
  buildLessonSlides, resumeSlide, slideText, type FLLayout, type FLSlide,
} from '@/lib/friendlistenings/lessonSlides';
import type { FLSpeaking } from '@/lib/friendlistenings/progressStore';
import type { FriendlyAssignmentStatus } from '@/types/firebase';
import type {
  FLChunk, FLGapFill, FLLesson, FLMCQ, FLOpenQuestion, FLQuestion, FLStep, FLStepProduction, FLTrueFalse, FLVocabItem,
} from '@/types/friendlistenings';

// ─── Look ───────────────────────────────────────────────────

type Cat = 'welcome' | 'start' | 'read' | 'predict' | 'listen' | 'detail' | 'language' | 'practice' | 'speak' | 'write' | 'done';

/** Step colours are the ones in the exported HTML lessons. */
const STEP: Record<FLStep['kind'], { label: string; cat: Cat; color: string; tint: string }> = {
  'lead-in':             { label: 'Lead-in',    cat: 'start',    color: '#E87BAD', tint: '#FBE7F1' },
  'vocab':               { label: 'Vocabulary', cat: 'read',     color: '#F2DF6B', tint: '#FCF7D8' },
  'prediction':          { label: 'Predict',    cat: 'predict',  color: '#7ED6E0', tint: '#E6F6F9' },
  'gist':                { label: 'Main idea',  cat: 'listen',   color: '#7BC67E', tint: '#EAF7EB' },
  'detail':              { label: 'Details',    cat: 'detail',   color: '#F4A261', tint: '#FDEBDD' },
  'language-awareness':  { label: 'Language',   cat: 'language', color: '#B794D1', tint: '#F0E5FF' },
  'controlled-practice': { label: 'Practice',   cat: 'practice', color: '#B794D1', tint: '#F0E5FF' },
  'production':          { label: 'Your turn',  cat: 'speak',    color: '#E87BAD', tint: '#FBE7F1' },
};

const catFor = (step: FLStep): Cat => (step.kind === 'production' && step.mode === 'writing' ? 'write' : STEP[step.kind].cat);

/** The presentation frame, in its own pixels. It is scaled, never reflowed. */
const STAGE = { width: 1160, height: 744, minWindow: 900, fill: 0.92, maxScale: 2 };

const HEADER = 'linear-gradient(120deg, #FBF3B4 0%, #FAD9E7 55%, #CFECF1 100%)';

const FONTS = `
  .fl-deck { overflow-wrap: break-word; font-family: var(--font-jakarta), 'Plus Jakarta Sans', 'Segoe UI', sans-serif; }
  /* Same family as the platform sidebar: subtitles and instructions. */
  .fl-soft { font-family: var(--font-fredoka), Fredoka, 'Segoe UI', sans-serif; font-weight: 400; }
  .fl-display { font-family: var(--font-fraunces), Fraunces, Georgia, serif; font-weight: 800; font-variation-settings: 'SOFT' 100, 'opsz' 72; letter-spacing: -.01em; }
`;

function CatImage({ name, size }: { name: Cat; size: number }) {
  return (
    <Image src={`/friendlistenings/${name}.webp`} alt="" width={size * 2} height={size * 2} unoptimized priority draggable={false}
      style={{ width: size, height: size, objectFit: 'contain' }} className="select-none pointer-events-none" />
  );
}

function Logo({ size }: { size: number }) {
  return (
    <Image src="/friendlistenings/logo.webp" alt="FriendlyTeaching.cl" width={240} height={240} unoptimized priority draggable={false}
      style={{ width: size, height: size, objectFit: 'contain' }} className="shrink-0 select-none" />
  );
}

/** Which layout fits, and how much to scale the frame. Null until measured. */
function useStage() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [view, setView] = useState<{ layout: FLLayout; scale: number } | null>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const { clientWidth: w, clientHeight: h } = el;
      if (w === 0 || h === 0) return;
      const layout: FLLayout = w >= STAGE.minWindow && h >= 480 ? 'stage' : 'phone';
      const scale = Math.min(STAGE.maxScale, (w * STAGE.fill) / STAGE.width, (h * STAGE.fill) / STAGE.height);
      setView(v => (v && v.layout === layout && Math.abs(v.scale - scale) < 0.002 ? v : { layout, scale }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return { ref, view };
}

// ─── Deck ───────────────────────────────────────────────────

interface Work {
  answers:  Record<string, FLAnswer>;
  openText: Record<string, string>;
  speaking: FLSpeaking | null;
}
const EMPTY: Work = { answers: {}, openText: {}, speaking: null };

type Panel = 'transcript' | 'sources' | 'task' | 'feedback' | null;

interface DeckProps {
  lesson:      FLLesson;
  studentId:   string;   // '' for teacher previews — nothing is saved
  assignments: { id: string; teacherId: string; status: FriendlyAssignmentStatus }[];
  /** The catalog this person came from: teachers and students have their own. */
  catalogHref: string;
}

export default function LessonDeck(props: DeckProps) {
  const { ref, view } = useStage();
  return (
    <div ref={ref} className="fl-deck h-full min-h-0 overflow-hidden text-[#2E2A33]"
      style={{ background: 'linear-gradient(135deg, #E8D8F5 0%, #FFFDF5 100%)' }}>
      <style>{FONTS}</style>
      {view && <Deck {...props} layout={view.layout} scale={view.scale} />}
    </div>
  );
}

function Deck({ lesson, studentId, assignments, catalogHref, layout, scale }: DeckProps & { layout: FLLayout; scale: number }) {
  const stage = layout === 'stage';
  const slides = useMemo(() => buildLessonSlides(lesson, layout), [lesson, layout]);
  const last = slides.length - 1;
  const [place, setPlace] = useState({ at: 0, layout });
  const [work, setWork] = useState<Work>(EMPTY);
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const [panel, setPanel] = useState<Panel>(null);

  // The two layouts have different slides: after a resize or rotation, stay
  // in the same step.
  let at = Math.min(place.at, last);
  if (place.layout !== layout) {
    const before = buildLessonSlides(lesson, place.layout)[place.at];
    at = !before || before.kind === 'cover' ? 0 : Math.max(1, resumeSlide(slides, before.stepIdx, work.answers, work.openText));
    setPlace({ at, layout });
  }

  const slide = slides[at];
  const done = slide.stepIdx >= lesson.steps.length;
  const step = done ? null : lesson.steps[slide.stepIdx];

  const { loaded, canSave, saveState, teacherFeedback, startNewAttempt } = useListeningProgress({
    lesson, studentId, assignments, idx: slide.stepIdx, work,
    onRestore: saved => {
      const stepIdx = Math.min(saved.stepIdx, lesson.steps.length);
      setPlace({ at: resumeSlide(slides, stepIdx, saved.answers, saved.openText), layout });
      setWork({ answers: saved.answers, openText: saved.openText, speaking: saved.speaking });
    },
  });

  // Firestore wins over the static lesson default.
  const [audioUrl, setAudioUrl] = useState<string | null>(lesson.audio.audioUrl ?? null);
  useEffect(() => {
    let alive = true;
    loadFriendlisteningsAudio(lesson.id).then(url => { if (alive && url) setAudioUrl(url); });
    return () => { alive = false; };
  }, [lesson.id]);

  const main = useRef<HTMLElement | null>(null);
  const goTo = useCallback((i: number) => {
    setPanel(null);
    setPlace({ at: Math.min(last, Math.max(0, i)), layout });
    // Keyboard and screen reader users continue from the new slide.
    main.current?.focus({ preventScroll: true });
  }, [last, layout]);
  const goToStep = (stepIdx: number) => goTo(slides.findIndex(s => s.stepIdx === stepIdx && s.kind !== 'cover'));

  const setAnswer = (id: string, a: FLAnswer) => setWork(w => ({ ...w, answers: { ...w.answers, [id]: a } }));
  const setText = (id: string, t: string) => setWork(w => ({ ...w, openText: { ...w.openText, [id]: t } }));

  // The one main button: check whatever is filled in, otherwise move on.
  const open = slide.kind === 'questions' && slide.graded ? slide.qs.filter(q => !work.answers[q.id]?.locked) : [];
  const toCheck = open.filter(q => isFilled(q, work.answers[q.id]));
  const skipping = open.length > 0 && toCheck.length === 0;
  const primary = () => {
    if (panel) setPanel(null);
    else if (toCheck.length > 0) {
      setWork(w => ({
        ...w,
        answers: { ...w.answers, ...Object.fromEntries(toCheck.map(q => [q.id, { ...w.answers[q.id], locked: true }])) },
      }));
    } else goTo(at + 1);
  };

  // Leaving this slide throws away a recording in progress, so only the
  // buttons may do it.
  const guarded = slide.kind === 'answer';

  const onKey = useRef<(e: KeyboardEvent) => void>(() => {});
  onKey.current = e => {
    if (e.key === 'Escape') { setPanel(null); return; }
    const t = e.target as HTMLElement | null;
    if (guarded || panel || t?.closest('input, textarea, button, a, audio, [contenteditable="true"]')) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown')   { e.preventDefault(); goTo(at + 1); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); goTo(at - 1); }
    else if (e.key === 'Enter' && !done)                  { e.preventDefault(); primary(); }
  };
  useEffect(() => {
    const handler = (e: KeyboardEvent) => onKey.current(e);
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const touch = useRef<{ x: number; y: number } | null>(null);
  const onTouchEnd = (e: React.TouchEvent) => {
    const from = touch.current;
    touch.current = null;
    if (!from || guarded || panel) return;
    const dx = e.changedTouches[0].clientX - from.x;
    const dy = e.changedTouches[0].clientY - from.y;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.8) goTo(at + (dx < 0 ? 1 : -1));
  };

  if (!loaded) {
    return <div className="h-full flex"><p className="m-auto text-[16px] text-[#6B6478]">Loading your lesson…</p></div>;
  }

  const cover = slide.kind === 'cover';
  const inStep = slides.filter(s => s.stepIdx === slide.stepIdx && s.kind !== 'cover');
  const pos = inStep.indexOf(slide) + 1;
  const listening = step?.kind === 'gist' || step?.kind === 'detail';
  const transcriptAllowed = listening && (!audioUrl || (step.kind === 'detail' && step.allowTranscript));

  const audio = listening && (
    <div className={`rounded-2xl bg-white border-2 border-[#E8D8F5] px-3 py-2 ${stage ? 'w-full' : 'flex items-center gap-2'}`}>
      {audioUrl
        ? <LessonAudioBar key="audio" src={audioUrl} stacked={stage} />
        : <p className="flex-1 text-[14px] leading-snug text-[#4A2060]">The audio is not ready yet. Use the transcript for now.</p>}
      {transcriptAllowed && (
        <button
          type="button"
          onClick={() => setPanel(p => (p === 'transcript' ? null : 'transcript'))}
          aria-pressed={panel === 'transcript'}
          aria-label="Transcript"
          title="Transcript"
          className={`rounded-full flex items-center justify-center gap-2 shrink-0 border-2 border-[#E8D8F5] text-[14px] font-bold ${
            stage ? 'w-full h-9 mt-2' : 'w-9 h-9'} ${panel === 'transcript' ? 'bg-[#4A2060] text-white' : 'bg-white text-[#4A2060]'}`}
        >
          <BookOpen className="w-[17px] h-[17px]" strokeWidth={2.25} />{stage && 'Transcript'}
        </button>
      )}
    </div>
  );

  const body = (
    <main
      ref={main}
      tabIndex={-1}
      className="flex-1 min-w-0 min-h-0 flex flex-col focus:outline-none"
      onTouchStart={e => {
        const busy = (e.target as HTMLElement).closest('input, textarea');
        touch.current = busy ? null : { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }}
      onTouchEnd={onTouchEnd}
    >
      {panel && (
        <div className={`flex-1 min-h-0 overflow-y-auto ${stage ? 'px-9 py-7' : 'p-4'}`} data-panel={panel}>
          <div className={stage ? '' : 'rounded-3xl bg-white p-5'}>
            {panel === 'transcript' && <Transcript lesson={lesson} />}
            {panel === 'sources' && <Sources lesson={lesson} />}
            {panel === 'feedback' && work.speaking && <SpeakingFeedback speaking={work.speaking} />}
            {panel === 'task' && slide.kind === 'answer' && <Task text={slide.step.prompt} stage={stage} />}
          </div>
        </div>
      )}
      {/* Hidden, not unmounted: opening the task must not stop a recording. */}
      <FitSlide key={`${layout}-${at}`} hidden={!!panel} fill={cover && stage} grow={stage && !cover && !done} className={cover && stage ? '' : stage ? 'px-9 py-6' : 'px-4 py-3'}>
        {slide.opener && step && <StepOpener step={step} />}
        <SlideView
          slide={slide}
          stage={stage}
          lesson={lesson}
          audioUrl={audioUrl}
          work={work}
          flipped={flipped}
          recorderUid={canSave ? studentId : ''}
          teacherFeedback={teacherFeedback}
          onFlip={id => setFlipped(f => ({ ...f, [id]: !f[id] }))}
          onAnswer={setAnswer}
          onText={setText}
          onSpeaking={speaking => setWork(w => ({ ...w, speaking }))}
          onPanel={setPanel}
          onSubmit={() => { if (toCheck.length > 0) primary(); }}
        />
      </FitSlide>
    </main>
  );

  const back = at > 0 && !panel && (
    <button type="button" onClick={() => goTo(at - 1)} aria-label="Previous slide"
      className={`h-12 rounded-2xl border-2 border-[#9B72B8] text-[#4A2060] bg-white flex items-center justify-center gap-2 shrink-0 text-[17px] font-bold active:scale-95 transition ${stage ? 'px-6' : 'w-14'}`}>
      <ArrowLeft className="w-5 h-5" strokeWidth={2.5} />{stage && 'Back'}
    </button>
  );
  const restart = () => {
    startNewAttempt();
    // The recording stays until the student makes a new one.
    setWork(w => ({ ...EMPTY, speaking: w.speaking }));
    setFlipped({});
    goTo(0);
  };
  const wide = stage ? 'px-9' : 'flex-1';
  const forward = at === last && !panel ? (
    <>
      <button type="button" onClick={restart} className="h-12 px-4 rounded-2xl border-2 border-[#9B72B8] text-[#4A2060] bg-white text-[16px] font-bold inline-flex items-center gap-2">
        <RotateCcw className="w-4 h-4" strokeWidth={2.5} /> {stage ? 'Do it again' : 'Again'}
      </button>
      <Link href={catalogHref} className={`h-12 rounded-2xl bg-[#9B72B8] text-white font-bold whitespace-nowrap inline-flex items-center justify-center ${stage ? 'text-[19px]' : 'text-[17px]'} ${wide}`}>
        More lessons
      </Link>
    </>
  ) : (
    <button
      type="button"
      onClick={primary}
      data-primary
      className={`h-12 rounded-2xl text-[19px] font-bold inline-flex items-center justify-center gap-2 active:scale-[.98] transition ${wide} ${
        skipping && !panel ? 'bg-white text-[#4A2060] border-2 border-[#C8A8DC]' : 'bg-[#9B72B8] text-white'
      }`}
    >
      {panel ? 'Back to the slide'
        : toCheck.length > 0 ? <><Check className="w-5 h-5" strokeWidth={2.75} /> Check</>
        : <>{cover ? 'Start' : skipping ? 'Skip' : slide.kind === 'answer' ? 'Finish' : 'Next'} <ArrowRight className="w-5 h-5" strokeWidth={2.5} /></>}
    </button>
  );

  const close = (
    <Link href={catalogHref} aria-label="Close lesson" className="w-9 h-9 rounded-lg border-2 border-[#E8D8F5] bg-white text-[#4A2060] flex items-center justify-center shrink-0">
      <X className="w-5 h-5" strokeWidth={2.5} />
    </Link>
  );

  if (!stage) {
    return (
      <div className="h-full flex flex-col">
        <header className="shrink-0">
          <div className="flex items-center gap-2.5 px-4 py-1.5" style={{ background: HEADER }}>
            <Logo size={42} />
            <div className="flex-1 min-w-0">
              <p className="fl-display truncate text-[17px] leading-tight text-[#4A2060]">{step ? STEP[step.kind].label : 'Lesson complete'}</p>
              {step && !cover && <p className="text-[13px] leading-tight text-[#6B6478] tabular-nums">{pos} of {inStep.length}</p>}
            </div>
            <SaveBadge state={saveState} />
            {close}
          </div>
          <nav aria-label="Lesson steps" className="flex gap-1 px-4">
            {lesson.steps.map((s, i) => (
              <button key={i} type="button" onClick={() => goToStep(i)} title={STEP[s.kind].label} aria-label={`Step ${i + 1}: ${STEP[s.kind].label}`}
                aria-current={i === slide.stepIdx ? 'step' : undefined} className="flex-1 py-2.5">
                <span className="block h-2 rounded-full bg-white overflow-hidden">
                  <span className="block h-full rounded-full transition-[width] duration-300" style={{
                    background: STEP[s.kind].color,
                    width: `${i < slide.stepIdx ? 100 : i === slide.stepIdx ? (pos / inStep.length) * 100 : 0}%`,
                  }} />
                </span>
              </button>
            ))}
          </nav>
        </header>
        {audio && <div className="shrink-0 px-4">{audio}</div>}
        {body}
        <footer className="shrink-0 bg-white border-t border-[#E8D8F5]" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
          <div className="px-4 py-3 flex items-center gap-3">{back}{forward}</div>
        </footer>
      </div>
    );
  }

  return (
    <div className="h-full flex items-center justify-center">
      <div data-stage className="shrink-0 flex flex-col gap-3" style={{ width: STAGE.width, height: STAGE.height, zoom: scale } as CSSProperties}>
        <header className="shrink-0 rounded-2xl shadow-[0_4px_18px_rgba(74,32,96,.09)] flex items-center gap-3 px-5" style={{ height: 74, background: HEADER }}>
          <Logo size={60} />
          <div className="flex-1 min-w-0">
            <p className="fl-display text-[23px] leading-tight text-[#4A2060] truncate">{lesson.title}</p>
            <p className="text-[14px] font-medium text-[#5E4A6B]">{lesson.level} Friendlistening</p>
          </div>
          <SaveBadge state={saveState} />
          <FullscreenButton variant="inline" className="!bg-white !text-[#4A2060] !border-white !shadow-none shrink-0" />
          {close}
        </header>

        <nav aria-label="Lesson steps" className="shrink-0 h-9 flex items-center gap-2">
          {lesson.steps.map((s, i) => {
            const now = i === slide.stepIdx && !cover;
            const past = i < slide.stepIdx;
            return (
              <button key={i} type="button" onClick={() => goToStep(i)} aria-current={now ? 'step' : undefined}
                className={`flex-1 h-9 rounded-full text-[14.5px] font-bold text-[#4A2060] flex items-center justify-center gap-1.5 border-2 transition-colors ${now ? '' : 'hover:border-[#9B72B8]'}`}
                style={{ borderColor: past || now ? STEP[s.kind].color : '#E8D8F5', background: now ? STEP[s.kind].color : past ? STEP[s.kind].tint : '#fff' }}>
                {past ? <Check className="w-4 h-4" strokeWidth={3} aria-label="Done" /> : <span className="tabular-nums">{i + 1}</span>}
                {STEP[s.kind].label}
              </button>
            );
          })}
        </nav>

        <div className="flex-1 min-h-0 rounded-3xl bg-white shadow-[0_10px_34px_rgba(74,32,96,.12)] overflow-hidden flex">
          {step && !cover && (
            <aside className="shrink-0 flex flex-col" style={{ width: 330, background: STEP[step.kind].tint, borderRight: `5px solid ${STEP[step.kind].color}` }}>
              {/* Outside FitSlide's key: the audio must survive slide changes. */}
              <FitSlide key={slide.stepIdx} className="px-5 py-4">
                <SidePanel step={step} number={slide.stepIdx + 1} />
              </FitSlide>
              {audio && <div className="shrink-0 px-4 pb-4">{audio}</div>}
            </aside>
          )}
          {body}
        </div>

        <footer className="shrink-0 h-12 flex items-center justify-between gap-4">
          <div className="flex-1 flex">{back}</div>
          {!cover && !done && !panel && (
            <div className="flex items-center gap-2" role="img" aria-label={`Slide ${pos} of ${inStep.length} in this step`}>
              {inStep.length > 1 && inStep.map((_, i) => (
                <span key={i} className={`h-2.5 rounded-full transition-all ${i + 1 === pos ? 'w-7 bg-[#9B72B8]' : i + 1 < pos ? 'w-2.5 bg-[#9B72B8]' : 'w-2.5 bg-[#D9C6E8]'}`} />
              ))}
            </div>
          )}
          <div className="flex-1 flex justify-end gap-3 whitespace-nowrap">{forward}</div>
        </footer>
      </div>
    </div>
  );
}

function SidePanel({ step, number }: { step: FLStep; number: number }) {
  const listenFor = step.kind === 'gist' ? step.listenFor : [];
  const listening = step.kind === 'gist' || step.kind === 'detail';
  // The more there is to read, the smaller the cat, so the text stays large.
  const text = slideText(step);
  const reading = text.length + listenFor.reduce((n, l) => n + l.length + 20, 0) + (listening ? 200 : 0);
  const size = reading > 480 ? 84 : reading > 320 ? 125 : 185;
  return (
    <div className="flex flex-col">
      <div className="self-center"><CatImage name={catFor(step)} size={size} /></div>
      <h1 className="fl-display mt-3 text-[25px] leading-[1.15] text-[#4A2060]" style={{ textWrap: 'balance' }}>
        <span className="inline-flex items-center justify-center w-9 h-9 mr-2 rounded-[10px] text-[19px] align-middle" style={{ background: STEP[step.kind].color }}>{number}</span>
        {step.title}
      </h1>
      <div className="mt-3 rounded-2xl border-2 border-dashed bg-[#FFFDF5] px-3.5 py-3" style={{ borderColor: STEP[step.kind].color }}>
      <p className="fl-soft text-[17.5px] leading-[1.42]" style={{ textWrap: 'pretty' }}>{text}</p>
      {listenFor.length > 0 && (
        <>
          <h2 className="fl-soft mt-2 text-[17.5px] !font-semibold text-[#4A2060]">Listen for</h2>
          <ul className="fl-soft list-disc pl-5 mt-1 space-y-0.5 text-[17px] leading-snug">{listenFor.map(l => <li key={l}>{l}</li>)}</ul>
        </>
      )}
      </div>
    </div>
  );
}

function isFilled(q: FLQuestion, a: FLAnswer | undefined): boolean {
  if (!a) return false;
  if (a.kind === 'gap-fill') {
    return q.kind === 'gap-fill' && Array.from({ length: blankCount(q) }, (_, i) => a.vals[i] ?? '').every(v => v.trim());
  }
  return a.picked !== null;
}

// ─── Fit ────────────────────────────────────────────────────

const SHRINK = [1, 0.94, 0.88, 0.82, 0.78];
const GROW = [1.24, 1.16, 1.08];
/** Free height a grown slide keeps, so checking an answer doesn't resize it. */
const GROW_RESERVE = 96;

function FitSlide({ children, className, hidden = false, grow = false, fill = false }: {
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

// ─── Slides ─────────────────────────────────────────────────

interface SlideViewProps {
  slide:           FLSlide;
  stage:           boolean;
  lesson:          FLLesson;
  audioUrl:        string | null;
  work:            Work;
  flipped:         Record<string, boolean>;
  recorderUid:     string;
  teacherFeedback: string;
  onFlip:          (id: string) => void;
  onAnswer:        (id: string, a: FLAnswer) => void;
  onText:          (id: string, t: string) => void;
  onSpeaking:      (s: FLSpeaking) => void;
  onPanel:         (p: Panel) => void;
  onSubmit:        () => void;
}

function SlideView(p: SlideViewProps) {
  const { slide, stage, lesson, work } = p;
  switch (slide.kind) {
    case 'cover':
      return <CoverView lesson={lesson} audioUrl={p.audioUrl} stage={stage} onPanel={p.onPanel} />;
    case 'intro':
      return <StepOpener step={lesson.steps[slide.stepIdx]} listenFor={slide.listenFor} big />;
    case 'open':
      return (
        <div className={stage ? 'space-y-4' : 'space-y-3'}>
          {slide.qs.map(q => <OpenQuestion key={q.id} q={q} stage={stage} value={work.openText[q.id] ?? ''} onChange={t => p.onText(q.id, t)} />)}
        </div>
      );
    case 'words':
      return (
        <div className={stage ? 'grid grid-cols-2 gap-4' : 'space-y-2.5'}>
          {slide.items.map(i => <WordCard key={i.id} item={i} compact={!stage} flipped={!!p.flipped[i.id]} onFlip={() => p.onFlip(i.id)} />)}
        </div>
      );
    case 'questions':
      return (
        <div className={stage ? 'space-y-7' : 'space-y-6'}>
          {slide.qs.map((q, i) => (
            <QuestionView key={q.id} q={q} number={slide.from + i} graded={slide.graded} stage={stage} lesson={lesson}
              answer={work.answers[q.id]} onAnswer={a => p.onAnswer(q.id, a)} onSubmit={p.onSubmit} />
          ))}
          {!slide.graded && <p className="!mt-4 text-[15px] text-[#6B6478]">These are guesses. They do not count for your score.</p>}
        </div>
      );
    case 'language':
      return (
        <div className={!stage ? 'space-y-3' : slide.cards.length > 1 ? 'grid grid-cols-2 gap-4' : ''}>
          {slide.cards.map(c => <LanguageCard key={c.chunk.id + c.part} lessonId={lesson.id} chunk={c.chunk} index={c.index} part={c.part} big={stage && slide.cards.length === 1} />)}
        </div>
      );
    case 'task':
      return <Task text={slide.text} targets={slide.targets} stage={stage} />;
    case 'answer':
      return <AnswerView {...p} step={slide.step} showTask={slide.showTask} targets={slide.targets} />;
    case 'end':
      return <EndView {...p} score={slide.score} chunks={slide.chunks} />;
  }
}

/** Phone: title and instructions of a step, alone or above its first content. */
function StepOpener({ step, listenFor = [], big = false }: { step: FLStep; listenFor?: string[]; big?: boolean }) {
  const { color, tint } = STEP[step.kind];
  const text = <p className={`fl-soft leading-[1.35] ${big ? 'mt-1.5 text-[18px]' : 'mt-0.5 text-[15.5px]'}`} style={{ textWrap: 'pretty' }}>{slideText(step)}</p>;
  if (!big) {
    return (
      <div className="mb-3.5 rounded-2xl pl-2 pr-3.5 py-2.5 flex items-center gap-2" style={{ background: tint, border: `2px solid ${color}` }}>
        <CatImage name={catFor(step)} size={76} />
        <div className="flex-1 min-w-0"><h1 className="fl-display text-[19px] leading-tight text-[#4A2060]">{step.title}</h1>{text}</div>
      </div>
    );
  }
  return (
    <div className="rounded-3xl px-5 py-4 text-center" style={{ background: tint, border: `3px solid ${color}` }}>
      <div className="flex justify-center"><CatImage name={catFor(step)} size={listenFor.length > 0 ? 100 : 150} /></div>
      <h1 className="fl-display mt-1 text-[25px] leading-tight text-[#4A2060]" style={{ textWrap: 'balance' }}>{step.title}</h1>
      {text}
      {listenFor.length > 0 && (
        <div className="text-left mt-2.5">
          <h2 className="fl-soft !font-semibold text-[17.5px] text-[#4A2060]">Listen for</h2>
          <ul className="fl-soft list-disc pl-5 mt-0.5 space-y-0.5 text-[16.5px] leading-snug">{listenFor.map(l => <li key={l}>{l}</li>)}</ul>
        </div>
      )}
    </div>
  );
}

const FIELD = 'block w-full px-4 py-2.5 border-2 border-[#E8D8F5] rounded-xl text-[17px] leading-relaxed text-[#2E2A33] bg-white focus:outline-none focus:border-[#9B72B8] resize-none';

function Prompt({ children, number, stage }: { children: ReactNode; number?: number; stage: boolean }) {
  return (
    <h2 className={`${stage ? 'text-[20px]' : 'text-[18px]'} font-bold leading-[1.4] text-[#4A2060]`} style={{ textWrap: 'pretty' }}>
      {number !== undefined && <span className="fl-display text-[#9B72B8] mr-2">{number}.</span>}{children}
    </h2>
  );
}

/** The scrolling version of the lesson, to keep and review at home. */
function GuideButton({ lesson, audioUrl }: { lesson: FLLesson; audioUrl: string | null }) {
  const [state, setState] = useState<'idle' | 'busy' | 'error'>('idle');
  const download = async () => {
    setState('busy');
    try {
      const { exportLessonToHTML } = await import('@/lib/friendlistenings/exportHTML');
      await exportLessonToHTML(lesson, audioUrl);
      setState('idle');
    } catch (err) {
      console.warn('[LessonDeck] guide download failed:', err);
      setState('error');
    }
  };
  return (
    <button type="button" onClick={download} disabled={state === 'busy'} data-guide
      className="h-11 px-4 rounded-xl border-2 border-[#E8D8F5] bg-white text-[15px] font-bold text-[#4A2060] inline-flex items-center gap-2 hover:border-[#9B72B8]">
      <Download className="w-4 h-4" strokeWidth={2.5} />
      {state === 'busy' ? 'Preparing your guide…' : state === 'error' ? 'It did not download. Try again' : 'Download the study guide'}
    </button>
  );
}

function CoverView({ lesson, audioUrl, stage, onPanel }: { lesson: FLLesson; audioUrl: string | null; stage: boolean; onPanel: (p: Panel) => void }) {
  const text = (
    <>
      <h1 className={`fl-display text-[#4A2060] ${stage ? 'text-[56px] leading-[1.05]' : 'text-[34px] leading-tight'}`} style={{ textWrap: 'balance' }}>{lesson.title}</h1>
      <p className={`fl-soft mt-3 ${stage ? 'text-[26px]' : 'text-[20px]'} leading-snug`}>{lesson.subtitle}</p>
      <p className="fl-soft mt-2 text-[18px] text-[#6B6478]">Level {lesson.level}, about {lesson.estimatedMin} minutes</p>
    </>
  );
  const sources = !!lesson.references?.length && (
    <button type="button" onClick={() => onPanel('sources')} className="h-11 text-[15px] font-semibold text-[#6B4585] underline underline-offset-4">Sources ({lesson.references.length})</button>
  );
  const guide = <GuideButton lesson={lesson} audioUrl={audioUrl} />;
  if (!stage) {
    return <div className="text-center"><div className="flex justify-center mb-3"><CatImage name="welcome" size={200} /></div>{text}<div className="mt-4 flex flex-wrap items-center justify-center gap-x-4">{guide}{sources}</div></div>;
  }
  return (
    <div className="flex items-stretch h-full">
      <div className="flex-1 min-w-0 flex flex-col justify-center pl-14 pr-10">
        {text}
        <div className="mt-7 flex items-center gap-5">{guide}{sources}</div>
      </div>
      <div className="w-[430px] shrink-0 flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #FBF3B4, #FAD9E7 60%, #CFECF1)' }}>
        <CatImage name="welcome" size={350} />
      </div>
    </div>
  );
}

function OpenQuestion({ q, stage, value, onChange }: { q: FLOpenQuestion; stage: boolean; value: string; onChange: (t: string) => void }) {
  return (
    <div className="rounded-2xl border-2 border-[#F3D3E2] bg-[#FFFDF5] px-4 py-3.5">
      <Prompt stage={stage}>{q.prompt}</Prompt>
      {q.hint && <p className="mt-1 text-[15px] text-[#6B6478] leading-snug">{q.hint}</p>}
      <textarea value={value} onChange={e => onChange(e.target.value)} rows={1} aria-label={q.prompt} placeholder={stage ? 'Write it, say it or just think about it' : 'Write it, or just say it'} className={`mt-2.5 ${FIELD}`} />
    </div>
  );
}

function WordCard({ item, compact, flipped, onFlip }: { item: FLVocabItem; compact: boolean; flipped: boolean; onFlip: () => void }) {
  if (compact) {
    // Four fit on a phone: the example comes with the Spanish.
    return (
      <button type="button" onClick={onFlip} aria-expanded={flipped} className="block w-full text-left rounded-2xl border-2 border-[#F0E3A0] px-4 py-2.5" style={{ background: 'linear-gradient(135deg, #FCF7D8, #FFFFFF 70%)' }}>
        <span className="flex items-baseline justify-between gap-3">
          <span className="fl-display text-[19px] leading-tight text-[#4A2060]">{item.word}</span>
          <span className="shrink-0 text-[13px] font-bold text-[#7E55A0]">{flipped ? 'English' : 'Spanish'}</span>
        </span>
        {flipped
          ? <><span lang="es" className="block text-[16px] font-semibold leading-snug text-[#7A3B5F]">{item.translation}</span><span className="block text-[14.5px] italic leading-snug text-[#5B5468]">“{item.example}”</span></>
          : <span className="block text-[16px] leading-snug">{item.definition ?? `“${item.example}”`}</span>}
      </button>
    );
  }
  return (
    <div className="rounded-2xl border-2 border-[#F0E3A0] px-5 py-4" style={{ background: 'linear-gradient(135deg, #FCF7D8, #FFFFFF 70%)' }}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="fl-display text-[23px] leading-tight text-[#4A2060]">{item.word}</h2>
          <p className="mt-0.5 text-[14px] font-semibold text-[#7E55A0]">{item.pos?.replace('-', ' ')}{item.soundsLike && <span className="font-medium"> 🔊 {item.soundsLike}</span>}</p>
        </div>
        <button type="button" onClick={onFlip} aria-expanded={flipped} className={`shrink-0 h-9 px-3 rounded-full border-2 text-[14px] font-bold ${flipped ? 'bg-[#9B72B8] border-[#9B72B8] text-white' : 'bg-white border-[#E8D8F5] text-[#4A2060]'}`}>
          Spanish
        </button>
      </div>
      {flipped
        ? <p lang="es" className="mt-2 text-[17px] font-semibold leading-snug text-[#7A3B5F]">{item.translation}</p>
        : item.definition && <p className="mt-2 text-[17px] leading-snug">{item.definition}</p>}
      <p className="mt-2 text-[15.5px] italic leading-snug text-[#5B5468]">“{item.example}”</p>
    </div>
  );
}

function QuestionView({ q, number, graded, stage, lesson, answer, onAnswer, onSubmit }: {
  q: FLQuestion; number: number; graded: boolean; stage: boolean; lesson: FLLesson; answer: FLAnswer | undefined;
  onAnswer: (a: FLAnswer) => void; onSubmit: () => void;
}) {
  const locked = !!answer?.locked;
  const right = locked && isAnswerCorrect(q, answer);
  const redo = () => onAnswer(
    q.kind === 'gap-fill' ? { kind: 'gap-fill', vals: Array(blankCount(q)).fill(''), locked: false }
      : { kind: q.kind, picked: null, locked: false } as FLAnswer,
  );
  const note = q.kind === 'gap-fill' ? (right ? '' : q.answers.join(' · ')) : q.explain ?? '';
  return (
    <div data-question>
      {q.kind === 'mcq' && <Choices q={q} number={number} graded={graded} stage={stage} answer={answer} onAnswer={onAnswer} />}
      {q.kind === 'true-false' && <TrueFalse q={q} number={number} stage={stage} choices={trueFalseChoices(lesson)} answer={answer} onAnswer={onAnswer} />}
      {q.kind === 'gap-fill' && <GapFill q={q} number={number} stage={stage} answer={answer} onAnswer={onAnswer} onSubmit={onSubmit} />}
      {graded && locked && (
        <div role="status" className={`mt-2.5 rounded-xl border-l-[5px] px-4 py-2 flex items-start gap-3 ${right ? 'bg-[#EAF7EB] border-[#7BC67E] text-[#2F6B33]' : 'bg-[#FBE7F1] border-[#E87BAD] text-[#7A3B5F]'}`}>
          <p className="flex-1 text-[15px] leading-snug"><strong>{right ? 'Correct.' : q.kind === 'gap-fill' ? 'Answer:' : 'Not quite.'}</strong> {note}</p>
          <button type="button" onClick={redo} className="shrink-0 -my-1 h-8 text-[14px] font-bold underline underline-offset-4">Redo</button>
        </div>
      )}
    </div>
  );
}

function optionStyle(picked: boolean, correct: boolean, reveal: boolean): string {
  if (reveal && correct) return 'border-[#7BC67E] bg-[#EAF7EB]';
  if (reveal && picked)  return 'border-[#E87BAD] bg-[#FBE7F1]';
  if (reveal)            return 'border-[#E8D8F5] bg-white text-[#6B6478]';
  return picked ? 'border-[#9B72B8] bg-[#E8D8F5]' : 'border-[#E8D8F5] bg-white hover:border-[#9B72B8]';
}

function Choices({ q, number, graded, stage, answer, onAnswer }: {
  q: FLMCQ; number: number; graded: boolean; stage: boolean; answer: FLAnswer | undefined; onAnswer: (a: FLAnswer) => void;
}) {
  const picked = answer?.kind === 'mcq' ? answer.picked : null;
  const reveal = graded && !!answer?.locked;
  const correct = Array.isArray(q.correct) ? q.correct : [q.correct];
  const half = q.options.every(o => o.text.length <= (stage ? 38 : 15));
  return (
    <>
      <Prompt number={number} stage={stage}>{q.prompt}</Prompt>
      <div className={`mt-2.5 grid gap-2 ${half ? 'grid-cols-2' : ''}`}>
        {q.options.map((o, i) => {
          const isPicked = picked === o.id, isRight = correct.includes(o.id);
          return (
            <button
              key={o.id}
              type="button"
              disabled={reveal}
              aria-pressed={isPicked}
              // Guesses are never revealed, so they are final as soon as they are made.
              onClick={() => onAnswer({ kind: 'mcq', picked: o.id, locked: !graded })}
              // On a phone the explanation takes the place of the options that no longer matter.
              className={`${reveal && !stage && !isPicked && !isRight ? 'hidden' : 'flex'} items-center gap-2.5 text-left min-h-12 px-4 py-2 rounded-xl border-2 text-[16.5px] leading-snug transition-colors ${optionStyle(isPicked, isRight, reveal)}`}
            >
              <span className="font-extrabold text-[#9B72B8]">{'ABCDEF'[i]}.</span>
              <span className="flex-1">{o.text}</span>
              {reveal && isRight && <Check className="w-5 h-5 shrink-0 text-[#2F6B33]" strokeWidth={3} aria-label="Correct answer" />}
              {reveal && isPicked && !isRight && <X className="w-5 h-5 shrink-0 text-[#B23A5E]" strokeWidth={3} aria-label="Your answer" />}
            </button>
          );
        })}
      </div>
    </>
  );
}

const TF_LABEL = { T: 'True', F: 'False', NG: 'Not given' } as const;

function TrueFalse({ q, number, stage, choices, answer, onAnswer }: {
  q: FLTrueFalse; number: number; stage: boolean; choices: ('T' | 'F' | 'NG')[]; answer: FLAnswer | undefined; onAnswer: (a: FLAnswer) => void;
}) {
  const picked = answer?.kind === 'true-false' ? answer.picked : null;
  const reveal = !!answer?.locked;
  return (
    <>
      <Prompt number={number} stage={stage}>{q.prompt}</Prompt>
      <div className="mt-2.5 flex gap-2">
        {choices.map(k => (
          <button
            key={k}
            type="button"
            disabled={reveal}
            aria-pressed={picked === k}
            onClick={() => onAnswer({ kind: 'true-false', picked: k, locked: false })}
            className={`flex-1 min-h-12 px-2 rounded-xl border-2 text-[17px] font-bold inline-flex items-center justify-center gap-1.5 transition-colors ${optionStyle(picked === k, k === q.correct, reveal)}`}
          >
            {TF_LABEL[k]}
            {reveal && k === q.correct && <Check className="w-5 h-5 text-[#2F6B33]" strokeWidth={3} aria-label="Correct answer" />}
            {reveal && picked === k && k !== q.correct && <X className="w-5 h-5 text-[#B23A5E]" strokeWidth={3} aria-label="Your answer" />}
          </button>
        ))}
      </div>
    </>
  );
}

function GapFill({ q, number, stage, answer, onAnswer, onSubmit }: {
  q: FLGapFill; number: number; stage: boolean; answer: FLAnswer | undefined; onAnswer: (a: FLAnswer) => void; onSubmit: () => void;
}) {
  const n = blankCount(q);
  const saved = answer?.kind === 'gap-fill' ? answer.vals : [];
  const vals = Array.from({ length: n }, (_, i) => saved[i] ?? '');
  const locked = !!answer?.locked;
  return (
    <>
      <p className={`${stage ? 'text-[20px]' : 'text-[18px]'} font-semibold`} style={{ lineHeight: 1.85 }}>
        <span className="fl-display text-[#9B72B8] mr-2">{number}.</span>
        {q.sentence.split('___').map((part, i) => (
          <span key={i}>
            {part}
            {i < n && (
              <input
                type="text"
                value={vals[i]}
                disabled={locked}
                onChange={e => onAnswer({ kind: 'gap-fill', vals: vals.map((v, j) => (j === i ? e.target.value : v)), locked: false })}
                onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); onSubmit(); } }}
                aria-label={`Question ${number}, blank ${i + 1} of ${n}`}
                autoCapitalize="off"
                autoComplete="off"
                spellCheck={false}
                style={{ width: `${Math.max(7, vals[i].length + 2)}ch`, maxWidth: '100%', lineHeight: 1.4 }}
                className={`mx-1 px-1.5 text-center font-bold rounded-t-lg border-b-[3px] focus:outline-none ${
                  !locked ? 'bg-[#F6F0FA] border-[#9B72B8] text-[#4A2060] focus:bg-[#E8D8F5]'
                    : isBlankCorrect(q, i, vals[i]) ? 'bg-[#EAF7EB] border-[#7BC67E] text-[#2F6B33]'
                    : 'bg-[#FBE7F1] border-[#E87BAD] text-[#7A3B5F]'
                }`}
              />
            )}
          </span>
        ))}
      </p>
      {q.hint && <p className="mt-1 text-[15px] text-[#5B5468] leading-snug">{q.hint}</p>}
    </>
  );
}

function ChunkList({ title, chunks }: { title: string; chunks: FLChunk[] }) {
  if (chunks.length === 0) return null;
  return (
    <div>
      <h3 className="text-[17px] font-extrabold text-[#4A2060]">{title}</h3>
      <ul className="mt-2 flex flex-wrap gap-2">
        {chunks.map(c => <li key={c.id} className="px-3 py-1.5 rounded-2xl bg-white border-2 border-[#E8D8F5] text-[15.5px] font-semibold leading-snug text-[#4A2060]">{c.chunk}</li>)}
      </ul>
    </div>
  );
}

function Task({ text, targets = [], stage }: { text: string; targets?: FLChunk[]; stage: boolean }) {
  return (
    <div className="space-y-4">
      {text && (
        <div className="rounded-2xl border-l-[6px] border-[#E87BAD] bg-[#FBE7F1] px-5 py-4">
          <p className={`font-semibold leading-relaxed text-[#4A2060] ${stage && text.length < 400 ? 'text-[20px]' : 'text-[18px]'}`} style={{ textWrap: 'pretty' }}>{text}</p>
        </div>
      )}
      <ChunkList title="Try to use" chunks={targets} />
    </div>
  );
}

function AnswerView({ step, showTask, targets, stage, lesson, work, recorderUid, onText, onSpeaking, onPanel }: SlideViewProps & {
  step: FLStepProduction; showTask: boolean; targets: FLChunk[];
}) {
  const key = `prod-${lesson.id}`;
  const text = work.openText[key] ?? '';
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  return (
    <div className="space-y-4">
      {showTask ? <Task text={step.prompt} targets={targets} stage={stage} /> : (
        <div className="flex items-center justify-between gap-3">
          <Prompt stage={stage}>{step.mode === 'speaking' ? 'Record your answer' : 'Write your answer'}</Prompt>
          <button type="button" onClick={() => onPanel('task')} className="shrink-0 h-10 text-[15px] font-bold text-[#6B4585] underline underline-offset-4">See the task</button>
        </div>
      )}
      {step.mode === 'speaking' ? (
        <SpeakingRecorder uid={recorderUid} lessonId={lesson.id} minSeconds={step.minSeconds ?? 60} value={work.speaking} onChange={onSpeaking} onOpenFeedback={() => onPanel('feedback')} />
      ) : (
        <div>
          <textarea value={text} onChange={e => onText(key, e.target.value)} rows={showTask ? 5 : stage ? 12 : 8} aria-label="Your answer" placeholder="Write here" className={FIELD} />
          <p className="mt-1 text-right text-[14px] text-[#6B6478] tabular-nums">{words}{step.minWords ? ` of ${step.minWords}` : ''} words</p>
        </div>
      )}
    </div>
  );
}

function EndView({ lesson, stage, work, audioUrl, teacherFeedback, score, chunks }: SlideViewProps & { score: boolean; chunks: FLChunk[] }) {
  const { correct, total, available } = scoreLesson(lesson, work.answers);
  const list = chunks.length > 0 && (
    <div className="rounded-2xl px-5 py-4 text-left" style={{ background: 'linear-gradient(135deg, #FBE7F1, #F0E5FF)' }}>
      <ChunkList title="Remember" chunks={chunks} />
    </div>
  );
  if (!score) return list;
  return (
    <div className={stage ? 'flex items-center gap-10 px-6' : 'text-center'}>
      <div className={stage ? 'shrink-0' : 'flex justify-center'}><CatImage name="done" size={stage ? 330 : 120} /></div>
      <div className="flex-1 min-w-0 space-y-3">
        <h1 className={`fl-display text-[#4A2060] leading-tight ${stage ? 'text-[40px]' : 'text-[27px]'}`} style={{ textWrap: 'balance' }}>You finished {lesson.title}</h1>
        <p className={stage ? 'text-[22px]' : 'text-[18px]'}>
          {total === 0 ? 'You did not check any answers this time.' : <><strong>{correct} of {total}</strong> correct.</>}
          {total > 0 && total < available && <> You skipped {available - total} questions.</>}
        </p>
        {teacherFeedback && (
          <div className="rounded-2xl border-l-[6px] border-[#9B72B8] bg-[#F0E5FF] px-5 py-3 text-left">
            <h2 className="text-[16px] font-extrabold text-[#4A2060]">From your teacher</h2>
            <p className="mt-1 text-[16px] leading-relaxed whitespace-pre-wrap">{teacherFeedback}</p>
          </div>
        )}
        {list}
        <GuideButton lesson={lesson} audioUrl={audioUrl} />
      </div>
    </div>
  );
}

// ─── Panels (reference material, these may scroll) ──────────

function Transcript({ lesson }: { lesson: FLLesson }) {
  const names = new Map(lesson.audio.speakers.map(s => [s.id, s.displayName]));
  return (
    <>
      <Prompt stage={false}>Transcript</Prompt>
      <div className="mt-3 space-y-3">
        {lesson.audio.script.map((line, i) => (
          <p key={i} className="text-[16px] leading-relaxed">
            <strong className="text-[#6B3F8C]">{names.get(line.speakerId) ?? line.speakerId}:</strong> {line.text}
          </p>
        ))}
      </div>
    </>
  );
}

function Sources({ lesson }: { lesson: FLLesson }) {
  return (
    <>
      <Prompt stage={false}>Sources</Prompt>
      <ol className="mt-3 space-y-3 list-decimal pl-5 text-[15px] leading-relaxed">
        {(lesson.references ?? []).map((r, i) => (
          <li key={i}>
            {r.citation}{' '}
            {r.url && <a href={r.url} target="_blank" rel="noreferrer noopener" className="font-semibold text-[#6B3F8C] underline underline-offset-2">Open source</a>}
            {r.note && <span className="block text-[14px] text-[#6B6478]">{r.note}</span>}
          </li>
        ))}
      </ol>
    </>
  );
}

function SaveBadge({ state }: { state: SaveState }) {
  if (state === 'off') return null;
  const failed = state === 'error';
  return (
    <span role="status" className={`text-[13px] font-semibold shrink-0 ${failed ? 'text-[#B23A5E]' : 'text-[#6B6478]'}`}>
      {failed ? 'Not saved' : state === 'saving' ? 'Saving…' : 'Saved'}
    </span>
  );
}
