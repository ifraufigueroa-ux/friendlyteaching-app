// FriendlyTeaching.cl — fill-in-the-blank grading for Daily Practice
//
// Authors write ONE form per blank ("'ll think"). Students legitimately
// type the other one ("will think"), repeat the pronoun ("I'll think"),
// or split words across neighbouring blanks differently. Listing every
// variant by hand in `alts` doesn't scale and kept producing false
// "wrong" verdicts, so equivalence lives here instead.

import type { FillBlankExercise } from '@/types/practice';

export function normalizeAnswer(s: string): string {
  return s
    // iOS/Android autocorrect ' into typographic quotes.
    .replace(/[‘’‛′´`]/g, "'")
    .replace(/[“”‟″]/g, '"')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    // "I 'll" / "do n't" typed with a stray space.
    .replace(/\s+(?='(?:m|re|ve|ll|d|s)\b)/g, '')
    .trim()
    .replace(/[.,!?;:]+$/, '')
    .trim();
}

const PRONOUN = /^(i|you|he|she|it|we|they)$/;

/** Rewrites every contraction as its full form. `'s` and `'d` are
 *  ambiguous, so they resolve on the word that follows. */
export function expandContractions(input: string): string {
  return input
    .replace(/\bwon't\b/g, 'will not')
    .replace(/\bcan't\b/g, 'can not')
    .replace(/\bcannot\b/g, 'can not')
    .replace(/\bshan't\b/g, 'shall not')
    .replace(/n't\b/g, ' not')
    .replace(/'m\b/g, ' am')
    .replace(/'re\b/g, ' are')
    .replace(/'ve\b/g, ' have')
    .replace(/'ll\b/g, ' will')
    .replace(/\s+/g, ' ')
    .trim();
}

/** All full forms a string can stand for. */
function readings(s: string): Set<string> {
  let out = [expandContractions(s)];
  // Only a clitic `'s` counts: at the start of the blank, or after a word
  // that can host one. "sister's" (possessive) must stay untouched.
  const S = /(^|\b(?:he|she|it|there|that|what|who|where|how))'s\b/;
  const D = /(^|\b(?:i|you|he|she|it|we|they|there|who))'d\b/;
  for (const [re, forms] of [[S, ['is', 'has']], [D, ['would', 'had']]] as const) {
    out = out.flatMap(v => (re.test(v) ? forms.map(f => v.replace(re, `$1 ${f}`)) : [v]));
  }
  return new Set(out.map(v => v.replace(/\s+/g, ' ').trim()));
}

/** The one correct reading of an AUTHORED form — unlike a student's
 *  typing, "'s got" here can only mean "has got", never "is got". */
function authoredReading(s: string): string {
  const [, ...rest] = s.split(' ');
  const next = rest[0] ?? '';
  const all = [...readings(s)];
  if (/'s\b/.test(s)) {
    const want = /^(got|been)$/.test(next) ? 'has' : 'is';
    return all.find(v => v.split(' ').includes(want)) ?? all[0];
  }
  if (/'d\b/.test(s)) {
    const want = /^(better|been|got)$/.test(next) ? 'had' : 'would';
    return all.find(v => v.split(' ').includes(want)) ?? all[0];
  }
  return all[0];
}

/** A shortened auxiliary needs a host before it and something after it:
 *  "I'm fine" works, "Yes, she's." and "'re you tired?" don't. */
function contractionFits(before: string, after: string, typed: string): boolean {
  if (!/^'(m|re|ve|ll|d|s)\b/.test(typed)) return true;
  if (!/[\p{L}\p{N}]\s*$/u.test(before)) return false;
  return typed.includes(' ') || /^\s*[\p{L}\p{N}]/u.test(after);
}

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
  return groupBlanks(ex.sentence).every(({ idx, before, after }) => {
    let got = normalizeAnswer(idx.map(i => typed[i] ?? '').join(' '));
    const accepted = acceptedPhrases(ex, idx);
    if (accepted.includes(got)) return true;

    // "I ___ (think)" answered as "I'll think": drop the repeated pronoun.
    const host = normalizeAnswer(before).split(' ').pop() ?? '';
    if (PRONOUN.test(host) && got.startsWith(host) && /^[ ']/.test(got.slice(host.length))) {
      got = got.slice(host.length).trim();
      if (accepted.includes(got)) return true;
    }

    if (ex.exactForm || !contractionFits(before, after, got)) return false;
    const mine = readings(got);
    return accepted.some(a => mine.has(authoredReading(a)));
  });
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
