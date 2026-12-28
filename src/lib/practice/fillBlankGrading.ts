// FriendlyTeaching.cl — fill-in-the-blank grading for Daily Practice
//
// Authors write ONE form per blank ("'ll think"). Students legitimately
// type the other one ("will think"), repeat the pronoun ("I'll think"),
// or split words across neighbouring blanks differently. Listing every
// variant by hand in `alts` doesn't scale and kept producing false
// "wrong" verdicts, so equivalence lives here instead.

import type { FillBlankExercise } from '@/types/practice';
import { authoredReading, matchesEitherForm, normalizeAnswer } from '@/lib/text/contractions';

interface BlankGroup { idx: number[]; before: string; after: string }

/** Blanks separated only by spaces are graded as one phrase, so
 *  "have been | reading" and "have | been reading" both count. */
function groupBlanks(sentence: string): BlankGroup[] {
  const parts = sentence.split('___');
  const groups: BlankGroup[] = [];
  for (let i = 0; i < parts.length - 1; i++) {
    const last = groups[groups.length - 1];
    if (i > 0 && last && parts[i].trim() === '') {
      last.idx.push(i);
      last.after = parts[i + 1];
    } else {
      groups.push({ idx: [i], before: parts[i], after: parts[i + 1] });
    }
  }
  return groups;
}

function acceptedPhrases(ex: FillBlankExercise, idx: number[]): string[] {
  return idx.reduce<string[]>((acc, i) => {
    const forms = [ex.answers[i] ?? '', ...(ex.alts?.[i] ?? [])].map(normalizeAnswer);
    return acc.flatMap(a => forms.map(f => normalizeAnswer(`${a} ${f}`)));
  }, ['']);
}

export function gradeFillBlank(ex: FillBlankExercise, typed: string[]): boolean {
  return groupBlanks(ex.sentence).every(({ idx, before, after }) =>
    matchesEitherForm(
      idx.map(i => typed[i] ?? '').join(' '),
      acceptedPhrases(ex, idx),
      { before, after, exact: ex.exactForm },
    ));
}

/** Correct answer as a readable phrase: "will think (I'll think)" rather
 *  than a bare "'ll think". */
export function formatFillBlankAnswer(ex: FillBlankExercise): string {
  return groupBlanks(ex.sentence).map(({ idx, before }) => {
    const phrase = idx.map(i => ex.answers[i] ?? '').join(' ').replace(/\s+'/g, "'");
    if (!phrase.startsWith("'")) return phrase;
    const host = before.trim().split(/\s+/).pop() ?? '';
    return `${authoredReading(normalizeAnswer(phrase))} (${host}${phrase})`;
  }).join(' / ');
}
