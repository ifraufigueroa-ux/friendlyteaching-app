// FriendlyTeaching.cl — Maze Arcade domain types.
//
// The arcade is a minigame where a ninja-cat navigates a maze, avoiding
// patrolling skeletons, to reach one of four answer tiles placed in the
// corners of the map. Content comes from one of the existing question
// pools — Daily Practice (by CEFR level / specific unit) or vocab-review
// fill-blanks — through a single adapter interface. Each session is a
// full game run; progress is persisted so the teacher can see it.

export type ArcadeDifficulty = 'small' | 'medium' | 'large';

/** Grid dimensions per difficulty tier. Bumped 2026-12-15 — the
 *  original 7×7 / 10×8 / 13×10 felt too small on desktop and the
 *  ninja-cat's hops were barely visible. New set is roughly 1.6×
 *  larger across the board, while still fitting on a phone at the
 *  small tier (SVG scales to 100% width). */
export const ARCADE_GRID: Record<ArcadeDifficulty, { cols: number; rows: number; skeletons: number }> = {
  small:  { cols:  9, rows:  9, skeletons: 2 },
  medium: { cols: 13, rows: 10, skeletons: 3 },
  large:  { cols: 17, rows: 13, skeletons: 5 },
};

/** A single question the arcade will serve. Always exactly 4 options
 *  (the four corner tiles of the maze), always one correct, with a
 *  stable id so we can record per-item performance. */
export interface ArcadeQuestion {
  id:          string;              // stable — maps back to a Daily Practice exercise or vocab item
  prompt:      string;
  options:     [string, string, string, string];
  correctIdx:  0 | 1 | 2 | 3;
  // Optional meta for the teacher-facing summary
  sourceLabel?: string;             // e.g. "Daily Practice · A2 · Articles"
  explain?:    string;
}

/** What the picker chose before starting a run. */
export type ArcadeSource =
  | { kind: 'daily-practice-level'; level: string }                       // all MCQs at a CEFR level
  | { kind: 'daily-practice-unit';  unitId: string }                      // one specific unit
  | { kind: 'vocab-review';         poolId: string; cefrLevel?: string }; // SRS fill-blank, optionally level-scoped

export interface ArcadeSessionDoc {
  id:             string;
  difficulty:     ArcadeDifficulty;
  source:         ArcadeSource;
  startedAt:      string;              // ISO
  finishedAt?:    string;              // ISO — unset if the student quit mid-run
  outcome:        'won' | 'lost' | 'quit';
  questionsAsked: number;              // how many MCQs were served this run (default 8)
  questionsRight: number;
  livesUsed:      number;              // out of 3
  skeletonHits:   number;
  xpAwarded:      number;
}
