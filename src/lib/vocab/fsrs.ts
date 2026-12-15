// Thin wrapper around ts-fsrs so the hook + UI only ever touch our own
// VocabCardState / VocabRating shapes. Any future swap of the SRS
// library stays contained in this file.
//
// ts-fsrs v6 API (what we rely on):
//   fsrs(params?)         → FSRS instance
//   createEmptyCard(now?) → Card { due, stability, difficulty,
//                                   scheduled_days, learning_steps,
//                                   reps, lapses, state, last_review? }
//   fsrs.next(card, now, grade) → { card, log }
//
// Note: v6 dropped `elapsed_days` from Card. We keep it in our persisted
// state as a derived field for forward-compat and UI diagnostics, but
// we never feed it back to the engine.

import { fsrs, createEmptyCard, Rating, State, type Card, type Grade } from 'ts-fsrs';
import type { VocabCardState, VocabRating } from '@/types/vocab';

const engine = fsrs({
  request_retention: 0.9,
  maximum_interval:  365,
  enable_fuzz:       true,
});

function cardToState(c: Card, previousDue?: Date): VocabCardState {
  const elapsed = previousDue
    ? Math.max(0, Math.round((c.due.getTime() - previousDue.getTime()) / 86400000))
    : 0;
  return {
    due:            c.due.toISOString(),
    stability:      c.stability,
    difficulty:     c.difficulty,
    elapsed_days:   elapsed,
    scheduled_days: c.scheduled_days,
    reps:           c.reps,
    lapses:         c.lapses,
    state:          c.state as 0 | 1 | 2 | 3,
    last_review:    c.last_review ? c.last_review.toISOString() : undefined,
  };
}

function stateToCard(s: VocabCardState | null | undefined): Card {
  if (!s) return createEmptyCard();
  const c = createEmptyCard();
  c.due            = new Date(s.due);
  c.stability      = s.stability;
  c.difficulty     = s.difficulty;
  c.scheduled_days = s.scheduled_days;
  c.reps           = s.reps;
  c.lapses         = s.lapses;
  c.state          = s.state as State;
  if (s.last_review) c.last_review = new Date(s.last_review);
  return c;
}

/** Returns the FSRS card state as it would exist AFTER grading `prev`
 *  with `rating`. Pure — no IO, no mutation. */
export function nextState(
  prev: VocabCardState | null | undefined,
  rating: VocabRating,
  now: Date = new Date(),
): VocabCardState {
  const card = stateToCard(prev);
  const { card: nextCard } = engine.next(card, now, rating as Grade);
  return cardToState(nextCard, card.due);
}

/** Convenience for "is this item due now?". A never-reviewed item (no
 *  state) is always due. */
export function isDue(state: VocabCardState | null | undefined, now: Date = new Date()): boolean {
  if (!state) return true;
  return new Date(state.due).getTime() <= now.getTime();
}

export { Rating, State };
