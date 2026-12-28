// FriendlyTeaching.cl — turns an authored QuickLesson into a slide deck
//
// Authors keep writing sections (body + examples + tip). This splits them
// into one-idea slides so nothing scrolls like a long guide.

import type { QuickLesson } from '@/types/practice';

export interface SlideExample { en: string; es?: string }

export type QuickSlide =
  | { kind: 'cover'; summary: string }
  | { kind: 'idea'; heading?: string; words: string[]; paragraphs: string[]; tip?: string }
  | { kind: 'examples'; heading?: string; items: SlideExample[]; tip?: string }
  | { kind: 'ready' };

const MAX_EXAMPLES = 4;

/** Vocabulary bodies open with a long comma list ("shirt, jeans, …").
 *  Those read far better as word chips than as a paragraph. */
export function splitWordList(body: string): { words: string[]; rest: string } {
  const end = body.search(/\.(\s|$)/);
  const first = end === -1 ? body : body.slice(0, end);
  const words = first.split(/,\s*(?![^(]*\))/).map(w => w.trim()).filter(Boolean);
  const isList = words.length >= 5 && words.every(w => w.length <= 46 && !/[:;—]|\."|" \+/.test(w));
  return isList ? { words, rest: body.slice(first.length + 1).trim() } : { words: [], rest: body };
}

/** `examplesEs` repeats the English and appends "(traducción)". Keep the
 *  English as the headline and only the translation underneath. */
function toExample(en: string, es?: string): SlideExample {
  if (!es || es === en) return { en };
  const tail = es.startsWith(en) ? es.slice(en.length).trim() : es;
  const inner = /^\(([\s\S]*)\)$/.exec(tail);
  return { en, es: inner ? inner[1] : tail };
}

/** Characters that still fit a phone screen next to the heading. */
const MAX_CHARS = 320;

/** Even groups, so 5 examples become 3 + 2 rather than 4 + 1. `chars` is
 *  the text of the longer language: both must split into the same slides. */
function chunk<T>(items: T[], chars: number): T[][] {
  const pages = Math.max(Math.ceil(items.length / MAX_EXAMPLES), items.length > 2 && chars > MAX_CHARS ? 2 : 0);
  const size = Math.ceil(items.length / Math.max(1, pages));
  return Array.from({ length: pages }, (_, i) => items.slice(i * size, (i + 1) * size));
}

function longest(...texts: (string | undefined)[]): number {
  return Math.max(...texts.map(t => t?.replace(/\*\*/g, '').length ?? 0));
}

export function buildQuickSlides(q: QuickLesson, es: boolean): QuickSlide[] {
  const slides: QuickSlide[] = [{ kind: 'cover', summary: (es && q.summaryEs) || q.summary }];
  for (const s of q.sections) {
    const heading = (es && s.headingEs) || s.heading;
    const tip = (es && s.tipEs) || s.tip;
    const { words, rest } = splitWordList((es && s.bodyEs) || s.body);
    const examples = s.examples ?? [];
    const chars = longest(s.tip, s.tipEs)
      + examples.reduce((sum, ex, i) => sum + longest(ex, s.examplesEs?.[i]), 0);
    const pages = chunk(examples.map((ex, i) => toExample(ex, es ? s.examplesEs?.[i] : undefined)), chars);
    slides.push({
      kind: 'idea', heading, words,
      paragraphs: rest.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean),
      tip: pages.length === 0 ? tip : undefined,
    });
    pages.forEach((items, i) => slides.push({
      kind: 'examples', heading, items, tip: i === pages.length - 1 ? tip : undefined,
    }));
  }
  slides.push({ kind: 'ready' });
  return slides;
}
