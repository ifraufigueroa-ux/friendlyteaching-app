// FriendlyTeaching.cl — Daily Practice: option-order shuffle (runner side)
//
// Same contract as src/lib/placement/shuffleOptions.ts: deterministic
// Fisher-Yates permutation keyed by a session seed + the exercise id,
// applied at serve time so the raw 447-item catalogue stays untouched
// but a pattern-pick ("always B") can't grind a passing score.
//
// Why this exists alongside the placement one: the placement engine
// uses a DPPQuestion shape (`correct: number`); the practice exercises
// use MultipleChoiceExercise / ListenChooseExercise (`correctIndex:
// number`). Keeping the helpers independent lets each caller type-check
// against its own data layer without an awkward generic.
//
// The audit layers in scripts/_audit-daily-practice.mjs still run
// against the RAW indexes, so authoring-side bias auditing remains
// meaningful even though the student never sees the raw order.

import type { MultipleChoiceExercise, ListenChooseExercise } from '@/types/practice';

type ShufflableExercise = MultipleChoiceExercise | ListenChooseExercise;

/** Small, stable FNV-1a style hash — same shape as hashSeed() in the
 *  placement shuffler. Keeps one PRNG discipline across the codebase. */
function hashSeed(seed: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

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

function seededPermutation(n: number, rng: () => number): number[] {
  const arr = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j]!, arr[i]!];
  }
  return arr;
}

/** Permute the options of a multiple-choice / listen-choose exercise
 *  deterministically for one session. Returns a NEW exercise with the
 *  shuffled `options` AND the updated `correctIndex` pointing at the
 *  new position of the correct option. Never mutates the input.
 *
 *  Honours `fixedOrder: true` by returning the original untouched —
 *  for items where option order is semantically meaningful (sequences,
 *  pedagogical progressions, composites). */
export function maybeShufflePracticeExercise<T extends ShufflableExercise>(
  exercise:    T,
  sessionSeed: string,
): T {
  if (exercise.fixedOrder) return exercise;
  if (!Array.isArray(exercise.options) || exercise.options.length < 2) return exercise;

  const rng  = makeRng(hashSeed(`${sessionSeed}::${exercise.id}`));
  const perm = seededPermutation(exercise.options.length, rng);

  if (perm.every((v, i) => v === i)) return exercise;

  const newOptions = perm.map((oldIdx) => exercise.options[oldIdx]!);
  const newCorrect = perm.indexOf(exercise.correctIndex);
  return { ...exercise, options: newOptions, correctIndex: newCorrect };
}
