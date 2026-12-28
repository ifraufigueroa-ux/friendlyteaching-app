// Friendlistenings® — answer checking and lesson score.
//
// Single source of truth for the student runner and the teacher results
// view, so the per-question feedback and the final score can't disagree.
//
// Gap-fill contract: `answers` holds exactly one entry per `___` blank;
// any other accepted spelling goes in `alts[blankIndex]`.
// scripts/_audit-friendlistenings.ts enforces it.

import type { FLGapFill, FLLesson, FLQuestion } from '@/types/friendlistenings';

export type FLAnswer =
  | { kind: 'mcq';        picked: string | null; locked: boolean }
  | { kind: 'true-false'; picked: 'T' | 'F' | 'NG' | null; locked: boolean }
  | { kind: 'gap-fill';   vals: string[]; locked: boolean };

/** Fold away differences that aren't language mistakes: case, spacing,
 *  trailing punctuation, and the curly quotes phone keyboards insert. */
export function normaliseAnswer(s: string): string {
  return s
    .replace(/[\u2018\u2019\u02BC\u00B4`]/g, "'")
    .replace(/[\u2010-\u2015]/g, '-')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/[.,!?;:]+$/, '');
}

export function blankCount(q: FLGapFill): number {
  return Math.max(0, q.sentence.split('___').length - 1);
}

export function isBlankCorrect(q: FLGapFill, i: number, value: string): boolean {
  const got = normaliseAnswer(value ?? '');
  if (!got) return false;
  return [q.answers[i] ?? '', ...(q.alts?.[i] ?? [])]
    .some(x => normaliseAnswer(x) === got);
}

export function isAnswerCorrect(q: FLQuestion, a: FLAnswer | undefined): boolean {
  if (!a || a.kind !== q.kind) return false;
  if (q.kind === 'gap-fill' && a.kind === 'gap-fill') {
    return Array.from({ length: blankCount(q) }, (_, i) => i)
      .every(i => isBlankCorrect(q, i, a.vals[i] ?? ''));
  }
  if (a.kind === 'gap-fill' || a.picked === null) return false;
  if (q.kind === 'mcq') {
    return (Array.isArray(q.correct) ? q.correct : [q.correct]).includes(a.picked);
  }
  return q.kind === 'true-false' && a.picked === q.correct;
}

/** Every graded question in lesson order. Predictions are not graded. */
export function gradedQuestions(lesson: FLLesson): FLQuestion[] {
  return lesson.steps.flatMap((step): FLQuestion[] => {
    switch (step.kind) {
      case 'vocab':               return step.quiz;
      case 'gist':
      case 'detail':              return step.questions;
      case 'controlled-practice': return step.activities;
      default:                    return [];
    }
  });
}

/** `total` counts only checked questions; `available` counts all of them. */
export function scoreLesson(lesson: FLLesson, answers: Record<string, FLAnswer>) {
  const questions = gradedQuestions(lesson);
  const checked = questions.filter(q => answers[q.id]?.locked);
  return {
    correct:   checked.filter(q => isAnswerCorrect(q, answers[q.id])).length,
    total:     checked.length,
    available: questions.length,
  };
}

/** Offer "Not given" only where the lesson really uses it — otherwise it is
 *  a free elimination. */
export function trueFalseChoices(lesson: FLLesson): ('T' | 'F' | 'NG')[] {
  const usesNG = gradedQuestions(lesson).some(q => q.kind === 'true-false' && q.correct === 'NG');
  return usesNG ? ['T', 'F', 'NG'] : ['T', 'F'];
}
