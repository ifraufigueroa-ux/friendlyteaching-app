// FriendlyTeaching.cl — Daily Practice: adaptive placement types
//
// A grammar-only adaptive test that lives INSIDE Daily Practice (no
// teacher required). Up to 50 questions, one at a time, with the next
// question chosen based on how the student has answered so far. The
// doc at dailyPracticePlacement/{uid} is written on every answer so
// the student can close the tab and pick up exactly where they left
// off — the resume flow is a first-class state.

import type { Timestamp, FieldValue } from 'firebase/firestore';
import type { PracticeLevel } from './practice';

// ── Question pool ────────────────────────────────────────────

/** One grammar question. Multiple-choice with exactly one correct
 *  option. The pool is picked over at runtime so each question also
 *  carries the CEFR level it tests and the micro-topic — the latter
 *  lets the result screen (eventually) show per-topic strengths. */
export interface DPPQuestion {
  id:       string;          // stable, e.g. 'dpp-b1-reported-01'
  level:    PracticeLevel;   // 'A0' … 'C1'
  topic:    string;          // 'reported speech', 'phrasal verbs' …
  prompt:   string;          // the stem
  options:  string[];        // 4 options; exactly one is right
  correct:  number;          // 0-based index into options[]
  explain?: string;          // one-liner shown in the result review
  /** When true, the runtime option-shuffle is skipped. Use for items
   *  where the option ORDER itself carries meaning — a sequence
   *  ("1, 2, 3, 4"), a pedagogical progression (present → past → future),
   *  or paired/composite options where re-ordering would read as
   *  gibberish. Missing / false = shuffle normally.
   *
   *  Lives on the authoring side ONLY — the shuffle at serve time
   *  (lib/placement/shuffleOptions.ts) consults this flag. Never set in
   *  user data. */
  fixedOrder?: boolean;
}

// ── Session ──────────────────────────────────────────────────

/** One answered question in the running session. */
export interface DPPAnswer {
  questionId:   string;
  level:        PracticeLevel;   // denormalised for cheap scoring
  topic:        string;          // denormalised for the per-topic view
  /** Index in the SHUFFLED option order the student actually saw at
   *  test time — NOT an index into the raw pool. Indexing the raw pool
   *  with this value in the report shows the wrong text whenever the
   *  per-question shuffle isn't the identity (which is ~23/24 of the
   *  time). Use `pickedText` for display when present; otherwise
   *  reconstruct the session seed (uid + clientStartedAt) and apply
   *  maybeShuffleQuestion to recover the order. */
  pickedIndex:  number;
  correct:      boolean;
  /** Text of the option the student actually clicked, captured at
   *  submit time from the shuffled question's options. Added 2026-12-01
   *  so the teacher-monitoring report can display the pick directly
   *  without having to reconstruct the per-session shuffle. Optional
   *  for backward compatibility with answers written before this date. */
  pickedText?:  string;
  /** ms spent on the question (first show → submit). Captured for the
   *  future diagnostic view; the engine does not use it today. */
  elapsedMs?:   number;
}

export type DPPStatus = 'in_progress' | 'paused' | 'completed' | 'abandoned';

/** The Firestore document at dailyPracticePlacement/{uid}. Rewritten on
 *  every answer so a crash never loses more than the latest question. */
export interface DPPSession {
  uid:          string;
  status:       DPPStatus;
  startedAt:    Timestamp | FieldValue | null;
  /** Client-side millisecond timestamp captured at session start. Used
   *  as the deterministic-but-unique seed for the question picker. The
   *  server `startedAt` is a pending placeholder in Firestore's local
   *  cache for the first 100-500 ms of a session; if the picker used
   *  THAT, the seed would briefly fall to 0 and the first question
   *  would be deterministic across every retake. This client value is
   *  known synchronously, so the seed is stable + unique from question
   *  one. Added 2026-11-26. */
  clientStartedAt?: number;
  updatedAt:    Timestamp | FieldValue | null;
  pausedAt?:    Timestamp | FieldValue | null;
  completedAt?: Timestamp | FieldValue | null;
  answers:      DPPAnswer[];
  /** The engine's current best guess of the student's CEFR level. Updates
   *  after every answer. */
  currentLevelEstimate: PracticeLevel;
  /** When the test is finished, this is the final placement decision. */
  placedLevel?: PracticeLevel;
  /** Accuracy per level after the final question, for the result screen
   *  and any downstream diagnostic. Written at completion time. */
  perLevelAccuracy?: Partial<Record<PracticeLevel, {
    answered: number;
    correct:  number;
    pct:      number;
  }>>;
}

// ── Engine config ────────────────────────────────────────────

export const DPP_CONFIG = {
  /** Hard cap. Student can always stop sooner once the engine locks. */
  MAX_QUESTIONS: 50,
  /** Earliest we'll even consider ending the session. Keeps the floor
   *  of signal high enough to trust the result. */
  MIN_QUESTIONS_BEFORE_EARLY_STOP: 25,
  /** The engine starts at this level — somewhere in the middle of the
   *  ladder so climbers and descenders both have room. */
  STARTING_LEVEL: 'B1' as PracticeLevel,
  /** Legacy single-threshold "passed" bar — retained for any callers
   *  reading it. The engine now uses the two-threshold model below
   *  (MASTERED + PARTIAL) for both in-session probing and final
   *  placement. */
  PASS_THRESHOLD: 0.6,
  /** Two-threshold placement model (introduced 2026-11-25, re-tuned
   *  2026-11-30 after the "everyone lands at A1" audit).
   *  - MASTERED: student clearly commands this level. The placed level
   *    floor is the highest level with pct ≥ MASTERED. Lowered from
   *    0.7 → 0.65 so a strong-but-imperfect run at a band (e.g. 65% B1)
   *    counts as the floor instead of falling through to the level
   *    below.
   *  - PARTIAL: student shows meaningful knowledge above random chance
   *    (25% on 4-option MCQ). Used to "bridge up" — if the level above
   *    the highest mastered level is at PARTIAL, we place the student
   *    there rather than at the safe floor.
   *  - UP_PROBE: how high the next-level pct needs to be before the
   *    engine will keep probing UP mid-test after MIN answers. Lowered
   *    from the implicit 0.5 (PARTIAL) to 0.35 — just above random
   *    chance on 4-MCQ — so a shaky-but-emerging up-level signal
   *    doesn't close the ceiling permanently. Fixes the floor-lock
   *    trap that was placing B1 learners at A1. */
  MASTERED_THRESHOLD: 0.65,
  PARTIAL_THRESHOLD:  0.5,
  UP_PROBE_THRESHOLD: 0.35,
  /** "Forgiveness probe" window. If the engine's estimate has been
   *  stuck at the same level for this many answers in a row, the picker
   *  forces one extra probe at the level ABOVE regardless of UP_PROBE.
   *  Catches the case where the student has a bad streak at their
   *  ceiling early (micro-topics they don't know) but learns during the
   *  test — gives them a real chance to show the skipped grade later.
   *  Capped by stats[up].answered < MIN_QUESTIONS_PER_LEVEL * 2 so the
   *  engine stops churning after a genuinely-failed ceiling. */
  STAGNATION_WINDOW: 8,
  /** Questions per level considered meaningful when measuring pass. */
  // Raised from 3 to 5 (audit incident 2026-11-23 · Francisco).
  // Three attempts at a level was too tight — a student who failed 2
  // of 3 at the ceiling level was declared "not there" before we had
  // real signal. Five gives the engine a fair sample before it
  // commits, and is paired with isPlacementConfirmed() requiring
  // ≥ MIN at the level ABOVE the placed level (see adaptiveRunner.ts)
  // so the test won't short-close until it has actually probed the
  // ceiling.
  MIN_QUESTIONS_PER_LEVEL: 5,
  /** Early-stop trigger: the estimate has been stable for this many
   *  answers in a row AND we're past the minimum. */
  STABLE_ANSWERS_FOR_EARLY_STOP: 6,
} as const;
