// FriendlyTeaching.cl — Daily Practice placement: option-order shuffle
//
// Permutes the options[] of a DPPQuestion deterministically per
// (sessionSeed, questionId) pair. Same session → same permutation on
// pause + resume + mid-session re-renders; different students see
// different letter orders.
//
// Why it exists: the raw pool has a severe authoring bias — ~54% of
// correct answers sit at index 1 (option B), only 1.4% at index 3
// (option D). A student who always picks B scores well above random
// chance (up to 67% at A2), which the engine misreads as competence
// and can over-place by 1-2 CEFR bands. Shuffling at serve time
// neutralises the bias without touching the content and protects the
// engine against future authoring drift.
//
// Items whose option ORDER carries semantic meaning (e.g. a numeric
// sequence, a pedagogical present → past → future progression, or
// paired "a / an / the" composites) can opt out via `fixedOrder: true`
// on the question (see DPPQuestion in types/daily-practice-placement).
//
// The shuffle is a side function, not an engine change — the raw pool
// stays untouched. The engine's own picker uses `answer.correct`
// (boolean), never the index, so the shuffle is invisible to it.

import type { DPPQuestion } from '@/types/daily-practice-placement';

/** Small, stable FNV-1a style hash — same shape as hashSeed() in
 *  adaptiveRunner.ts so there's one PRNG discipline in the file. */
function hashSeed(seed: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** xorshift32: a tiny deterministic PRNG. Seeded once per question,
 *  called once per Fisher-Yates swap. Plenty uniform enough for
 *  shuffling 4 elements. */
function makeRng(seed32: number): () => number {
  let s = seed32 | 0;
  if (s === 0) s = 0x9e3779b9;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return (s >>> 0) / 0x100000000;
  };
}

/** Return a permutation of [0..n-1] driven by the seeded PRNG. The
 *  caller uses it to map OLD index → NEW index for both the options
 *  array and the `correct` field. */
function seededPermutation(n: number, rng: () => number): number[] {
  const arr = Array.from({ length: n }, (_, i) => i);
  // Fisher-Yates
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j]!, arr[i]!];
  }
  return arr;
}

/** Shuffle the options of one question deterministically for the
 *  current session. Returns a NEW question object (never mutates
 *  the pool item). Honours `fixedOrder: true` by returning the
 *  original untouched.
 *
 *  `sessionSeed` is the same string used by the picker (`uid:started`)
 *  so a pause → resume shows the exact same permutation. The
 *  `question.id` is appended so each question in the same session
 *  gets its own independent shuffle. */
export function maybeShuffleQuestion(
  question:    DPPQuestion,
  sessionSeed: string,
): DPPQuestion {
  if (question.fixedOrder) return question;
  if (!Array.isArray(question.options) || question.options.length < 2) {
    return question;
  }

  const rng  = makeRng(hashSeed(`${sessionSeed}::${question.id}`));
  const perm = seededPermutation(question.options.length, rng);

  // If the permutation happens to be the identity, there's no shuffle
  // to apply — return the original. Avoids allocating a new object
  // 1-in-24 times for a 4-option pool.
  if (perm.every((v, i) => v === i)) return question;

  const newOptions = perm.map(oldIdx => question.options[oldIdx]!);
  // perm[newIdx] = oldIdx. We want newCorrect such that
  // newOptions[newCorrect] === question.options[question.correct],
  // i.e. perm[newCorrect] === question.correct.
  const newCorrect = perm.indexOf(question.correct);

  return {
    ...question,
    options: newOptions,
    correct: newCorrect,
  };
}
