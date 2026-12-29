// FriendlyTeaching.cl — voice narration for Quick Lessons: script and rhythm
//
// A lesson is a list of cues (one sentence each). The silence after a cue is
// named by what the student does in it, never by a number in the script:
//
//   breath   two halves of one idea ("I am…" / "I'm…")
//   sentence the next sentence of an explanation
//   absorb   a rule was just given: reread it before the example arrives
//   repeat   the student says the sentence aloud: grows with its length
//   think    the student answers before the voice does
//
// Slides never advance by themselves: the voice paces the reading inside a
// slide, the student paces the lesson.
import type { QuickSlide } from '@/lib/practice/quickLessonSlides';

export type Gap = 'breath' | 'sentence' | 'absorb' | 'repeat' | 'think';

export type CueAt =
  | { section: number; part: 'heading' | 'words' | 'body' | 'tip' }
  | { section: number; part: 'example'; index: number }
  | { part: 'ready' };

export interface CuePart {
  /** What Bella says. */
  say: string;
  /** The words on screen it goes with. Omit when nothing should light up. */
  show?: string;
}

export interface Cue {
  id: string;
  at: CueAt;
  parts: CuePart[];
  then: Gap;
  /** Keep these words covered until the voice reaches them. */
  hide?: boolean;
}

/** Written by scripts/bake-quick-narration.mts. */
export interface CueAudio { src: string; dur: number; speechEnd: number; starts: number[] }
export interface Narration { cues: Cue[]; audio: Record<string, CueAudio> }

/** Before the first word of a slide, so the eyes land before the ears. */
export const SETTLE_MS = 800;

export function gapMs(gap: Gap, spokenMs: number, level: string): number {
  // Beginners decode slower, so every silence is a little longer for them.
  const ease = /^A/.test(level) ? 1 : 0.85;
  const base = {
    breath: 550,
    sentence: 800,
    absorb: 1700,
    // Time to start speaking, then the sentence at a learner's pace.
    repeat: Math.max(2400, 900 + spokenMs * 1.4),
    think: 3200,
  }[gap];
  return Math.round(base * ease);
}

/** Cues that belong to a slide, in script order. */
export function cuesForSlide(cues: Cue[], slide: QuickSlide): Cue[] {
  return cues.filter(({ at }) => {
    if (at.part === 'ready') return slide.kind === 'ready';
    if (slide.kind === 'cover' || slide.kind === 'ready') return false;
    if (at.section !== slide.section) return false;
    if (at.part === 'tip') return slide.kind === 'tip';
    if (at.part === 'example') {
      return slide.kind === 'examples' && at.index >= slide.from && at.index < slide.from + slide.items.length;
    }
    return slide.kind === 'idea';
  });
}

export const cueText = (c: Cue) => c.parts.map((p) => p.say).join(' ');
