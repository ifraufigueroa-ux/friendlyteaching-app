// Friendlistenings® — turns the 8 authored steps into slides.
//
// Authors keep writing steps. Saved progress stays per step (`stepIdx`), so
// old progress keeps working whatever this file does with the slides.
//
// Two layouts. 'stage' is the presentation frame (computer, projector):
// the side panel carries the step's title and instructions, so slides hold
// only content, grouped until the frame is comfortably full. 'phone' has no
// panel, so the first slide of a step carries the title above its content.
// Heights are estimates in unscaled pixels; FitSlide absorbs the error.

import type { FLAnswer } from '@/lib/friendlistenings/grading';
import type {
  FLChunk, FLLesson, FLOpenQuestion, FLQuestion, FLStep, FLStepProduction, FLVocabItem,
} from '@/types/friendlistenings';

export type FLLayout = 'stage' | 'phone';

type SlideBody =
  | { kind: 'cover' }
  | { kind: 'intro';     listenFor: string[] }
  | { kind: 'open';      qs: FLOpenQuestion[] }
  | { kind: 'words';     items: FLVocabItem[] }
  | { kind: 'questions'; qs: FLQuestion[]; graded: boolean; from: number }
  | { kind: 'language';  cards: FLLanguageCard[] }
  | { kind: 'task';      text: string; targets: FLChunk[] }
  | { kind: 'answer';    step: FLStepProduction; showTask: boolean; targets: FLChunk[] }
  | { kind: 'end';       score: boolean; chunks: FLChunk[] };

export interface FLLanguageCard {
  chunk: FLChunk;
  index: number;
  /** Long cards on a phone show the example first, the explanation next. */
  part:  'all' | 'form' | 'notice';
}

/** `stepIdx` equals `steps.length` on the closing slides. */
export type FLSlide = SlideBody & {
  stepIdx: number;
  /** Phone: this slide opens the step, so it shows the title and `slideText`. */
  opener?: boolean;
};

/** The short text for slides. The downloadable guide uses `intro`. */
export const slideText = (step: FLStep) => step.slideIntro ?? step.intro;

const TEXT_LIMIT = 330;       // characters that read comfortably on a phone
const TASK_LIMIT = 330;       // task text that leaves room to answer on the same slide

/** Usable height (on a small 360 × 640 phone FitSlide shrinks a full slide
 *  about 10%; larger phones show it at full size), characters per line and largest group, per layout. */
const ROOM = {
  stage: { open: 520, ask: 470, chars: 70, optionChars: 84, halfOption: 38, noteChars: 92, max: 3 },
  phone: { open: 480, ask: 480, chars: 34, optionChars: 34, halfOption: 15, noteChars: 38, max: 3 },
};

/** The audio bar takes this much of a phone screen. */
const AUDIO_BAR = 62;

/** Split long text at sentence ends. */
export function splitText(text: string, limit = TEXT_LIMIT): string[] {
  if (text.length <= limit) return [text];
  const sentences = text.split(/(?<=[.!?…]["”’')]?)\s+/);
  const pages = Math.ceil(text.length / limit);
  const target = text.length / pages;   // even pages, no one-line leftovers
  const out: string[] = [];
  let page = '';
  for (const s of sentences) {
    const full = page && (page.length + s.length + 1 > limit || page.length >= target);
    if (full) { out.push(page); page = s; }
    else page = page ? `${page} ${s}` : s;
  }
  if (page) out.push(page);
  return out;
}

const lines = (text: string, chars: number) => Math.ceil(text.length / chars);

/** Rough height of a question once it is checked and explained. */
function questionHeight(q: FLQuestion, layout: FLLayout): number {
  const r = ROOM[layout];
  const phone = layout === 'phone';
  const line = phone ? 25 : 29;
  const note = (t?: string) => (t ? 34 + lines(t, r.noteChars) * 21 : 0);
  if (q.kind === 'gap-fill') return lines(q.sentence, r.chars) * (phone ? 34 : 38) + (q.hint ? 6 + lines(q.hint, r.noteChars) * 22 : 0) + 55;
  if (q.kind === 'true-false') return lines(q.prompt, r.chars) * line + 66 + note(q.explain);
  const prompt = lines(q.prompt, r.chars) * line + 12;
  if (q.options.every(o => o.text.length <= r.halfOption)) {
    return prompt + Math.ceil(q.options.length / 2) * 56 + note(q.explain);
  }
  const options = q.options.map(o => 34 + lines(o.text, r.optionChars) * 22);
  const all = options.reduce((h, o) => h + o, 0);
  if (!phone) return prompt + all + note(q.explain);
  // On a phone the explanation replaces the options that no longer matter.
  const kept = options.sort((x, y) => y - x).slice(0, 2).reduce((h, o) => h + o, 0);
  return prompt + Math.max(all, kept + note(q.explain));
}

/** Group neighbours while they fit. Never reorders. */
function pack<T>(items: T[], height: (t: T) => number, room: number, max: number, start = 0, gap = 28): T[][] {
  const out: T[][] = [];
  let used = 0;
  for (const item of items) {
    const h = height(item);
    const group = out[out.length - 1];
    if (group && group.length < max && used + gap + h <= room) { group.push(item); used += gap + h; }
    else { used = h + (out.length === 0 ? start : 0); out.push([item]); }
  }
  return out;
}

function targetChunks(lesson: FLLesson, step: FLStepProduction): FLChunk[] {
  const awareness = lesson.steps.find(s => s.kind === 'language-awareness');
  if (awareness?.kind !== 'language-awareness') return [];
  return (step.targetChunks ?? [])
    .map(id => awareness.chunks.find(c => c.id === id))
    .filter((c): c is FLChunk => !!c);
}

function languageSlides(chunks: FLChunk[], layout: FLLayout, start: number): SlideBody[] {
  const cards = chunks.map((chunk, index): FLLanguageCard => ({ chunk, index, part: 'all' }));
  if (layout === 'phone') {
    const room = ROOM.phone.ask;
    const parts = cards.flatMap(c => (cardHeight(c) <= room ? [c] : [{ ...c, part: 'form' as const }, { ...c, part: 'notice' as const }]));
    return pack(parts, cardHeight, room, 2, start, 12).map((g): SlideBody => ({ kind: 'language', cards: g }));
  }
  // Expressions go two by two; a grammar form or a long card gets the frame to itself.
  const size = (c: FLChunk) => c.chunk.length + c.gloss.length + c.example.length + c.notice.length;
  const alone = (c: FLChunk) => c.category === 'grammar-pattern' || size(c) > 340;
  const groups: FLLanguageCard[][] = [];
  for (const c of cards) {
    const last = groups[groups.length - 1];
    if (last?.length === 1 && !alone(last[0].chunk) && !alone(c.chunk)) last.push(c);
    else groups.push([c]);
  }
  return groups.map((g): SlideBody => ({ kind: 'language', cards: g }));
}

/** Phone height of a language card. */
function cardHeight({ chunk, part }: FLLanguageCard): number {
  const head = 40 + lines(chunk.chunk, 26) * 28 + lines(chunk.gloss, 38) * 21;
  const example = 32 + lines(chunk.example, 30) * 27;
  const notice = 28 + lines(chunk.notice, 38) * 25;
  return head + (part === 'notice' ? 0 : example) + (part === 'form' ? 0 : notice);
}

/** Phone height of the title block that opens a step. */
const openerHeight = (step: FLStep) => 34 + Math.max(76, 30 + lines(slideText(step), 29) * 21);

function contentSlides(lesson: FLLesson, step: FLStep, layout: FLLayout, start: number): SlideBody[] {
  const r = ROOM[layout];
  const stage = layout === 'stage';
  const ask = (qs: FLQuestion[], graded = true, first = start) => {
    const audio = !stage && (step.kind === 'gist' || step.kind === 'detail') ? AUDIO_BAR : 0;
    let from = 1;
    return pack(qs, q => questionHeight(q, layout), r.ask - audio, r.max, first).map((g): SlideBody => {
      const slide: SlideBody = { kind: 'questions', qs: g, graded, from };
      from += g.length;
      return slide;
    });
  };

  switch (step.kind) {
    case 'lead-in': {
      const height = (q: FLOpenQuestion) => lines(q.prompt, stage ? r.chars : 28) * (stage ? 29 : 25)
        + (q.hint ? 6 + lines(q.hint, r.noteChars) * 21 : 0) + (stage ? 90 : 78);
      return pack(step.openQuestions, height, r.open, 4, start, 16).map((qs): SlideBody => ({ kind: 'open', qs }));
    }
    case 'vocab': {
      const word = (i: FLVocabItem) => 24 + lines(i.word, 20) * 25 + lines(i.definition ?? i.translation, 36) * 21;
      return [
        ...pack(step.items, i => (stage ? 0 : word(i)), r.ask, stage ? 4 : 5, start, stage ? 0 : 10).map((items): SlideBody => ({ kind: 'words', items })),
        ...ask(step.quiz, true, 0),
      ];
    }
    case 'prediction':
      return ask(step.questions, false);
    case 'gist':
    case 'detail':
      return ask(step.questions);
    case 'language-awareness':
      return languageSlides(step.chunks, layout, start);
    case 'controlled-practice':
      return ask(step.activities);
    case 'production': {
      const targets = targetChunks(lesson, step);
      if (stage && step.prompt.length <= TASK_LIMIT) return [{ kind: 'answer', step, showTask: true, targets }];
      const taskHeight = 32 + lines(step.prompt, 33) * 28;
      const task: SlideBody[] = stage || taskHeight + 16 + chunkListHeight(targets) + start <= r.ask
        ? [{ kind: 'task', text: step.prompt, targets }]
        : [
          ...splitText(step.prompt).map((text): SlideBody => ({ kind: 'task', text, targets: [] })),
          ...(targets.length ? [{ kind: 'task' as const, text: '', targets }] : []),
        ];
      return [...task, { kind: 'answer', step, showTask: false, targets: [] }];
    }
  }
}

/** Phone height of a list of target expressions. */
const chunkListHeight = (chunks: FLChunk[]) =>
  (chunks.length ? 34 + chunks.reduce((h, c) => h + 20 + lines(c.chunk, 34) * 22, 0) : 0);

/** Rough height of a phone slide, to see if the title block fits above it. */
function phoneHeight(s: SlideBody): number {
  switch (s.kind) {
    case 'questions': return s.qs.reduce((h, q) => h + questionHeight(q, 'phone'), 0);
    case 'language':  return s.cards.reduce((h, c) => h + cardHeight(c), 0);
    case 'task':      return 32 + lines(s.text, 33) * 28 + chunkListHeight(s.targets);
    default:          return 0;
  }
}

function stepSlides(lesson: FLLesson, step: FLStep, layout: FLLayout): (SlideBody & { opener?: boolean })[] {
  if (layout === 'stage') return contentSlides(lesson, step, layout, 0);
  // The gist opens with what to listen for: that is where the student first
  // plays the audio, before seeing any question.
  const start = openerHeight(step);
  const audio = step.kind === 'detail' ? AUDIO_BAR : 0;
  if (step.kind !== 'gist') {
    const [first, ...rest] = contentSlides(lesson, step, layout, start);
    if (start + phoneHeight(first) <= ROOM.phone.ask - audio) return [{ ...first, opener: true }, ...rest];
  }
  return [
    { kind: 'intro', listenFor: step.kind === 'gist' ? step.listenFor : [] },
    ...contentSlides(lesson, step, layout, 0),
  ];
}

export function buildLessonSlides(lesson: FLLesson, layout: FLLayout): FLSlide[] {
  const awareness = lesson.steps.find(s => s.kind === 'language-awareness');
  const chunks = awareness?.kind === 'language-awareness' ? awareness.chunks : [];
  const end = { kind: 'end' as const, stepIdx: lesson.steps.length };
  const long = layout === 'phone' && chunkListHeight(chunks) > 190;
  return [
    { kind: 'cover', stepIdx: 0 },
    ...lesson.steps.flatMap((step, stepIdx) => stepSlides(lesson, step, layout).map(s => ({ ...s, stepIdx }))),
    { ...end, score: true, chunks: long ? [] : chunks },
    ...(long ? [{ ...end, score: false, chunks }] : []),
  ];
}

/** Where to reopen a saved step: after the last thing the student answered. */
export function resumeSlide(
  slides: FLSlide[], stepIdx: number,
  answers: Record<string, FLAnswer>, openText: Record<string, string>,
): number {
  const start = Math.max(0, slides.findIndex(s => s.stepIdx === stepIdx));
  let at = start;
  for (let i = start; i < slides.length && slides[i].stepIdx === stepIdx; i++) {
    const s = slides[i];
    const done = s.kind === 'questions' ? s.qs.every(q => answers[q.id]?.locked)
      : s.kind === 'open' && s.qs.every(q => openText[q.id]?.trim());
    if (done) at = slides[i + 1]?.stepIdx === stepIdx ? i + 1 : i;
  }
  return at;
}
