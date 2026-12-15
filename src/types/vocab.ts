// FriendlyTeaching.cl — vocab-review (SRS) domain types.
//
// Pool is authored once per language/exam target (first wave: IELTS
// Academic) and persists under src/lib/data/vocab/. Per-student review
// progress lives in Firestore under vocabReviewProgress/{uid}/items/{itemId}.

export type VocabPos =
  | 'noun' | 'verb' | 'adjective' | 'adverb'
  | 'phrase' | 'idiom' | 'phrasal-verb' | 'collocation'
  | 'conjunction' | 'discourse-marker' | 'sentence-opener';

export type VocabBand = 6 | 7 | 8 | 9;

// Semantic categories for the first wave. Keep in sync with the pool
// author rule: every item carries one category so the UI can filter and
// so FSRS exposure can be weighted (e.g. "give me linking adverbs only").
export type VocabCategory =
  | 'lexical-repertoire'
  | 'linking-adverbs'
  | 'subordinators'
  | 'coordinators'
  | 'sentence-openers'
  | 'academic-collocations';

export interface VocabItem {
  id:            string;              // stable slug, e.g. 'ielts-la-nevertheless'
  term:          string;              // the headword / chunk / connector
  pos:           VocabPos;
  category:      VocabCategory;
  band:          VocabBand;           // 6 → entry B2, 9 → C2 / near-native
  defEn:         string;              // short English definition
  translationEs: string;              // neutral LatAm Spanish
  example:       string;              // IELTS-essay-flavoured sentence
  usageNote?:    string;              // register / pitfall / collocation note
  // Wave 2 will add `cloze?: string`, `audioUrl?: string`,
  // `relatedIds?: string[]` without touching anything above.
}

// ─── FSRS state stored per (student, item) in Firestore ────────────
// Mirrors the subset of ts-fsrs's Card we need to persist. ISO date
// strings so Firestore JSON serialisation stays boring. Nulls are
// avoided — new items read as an empty object and get seeded on first
// rating.

export interface VocabCardState {
  due:           string;              // ISO datetime of next review
  stability:     number;              // FSRS stability (days)
  difficulty:    number;              // FSRS difficulty (1-10)
  elapsed_days:  number;
  scheduled_days: number;
  reps:          number;              // total reviews
  lapses:        number;              // times graded "Again"
  state:         0 | 1 | 2 | 3;        // New / Learning / Review / Relearning
  last_review?:  string;              // ISO datetime of most-recent review
}

// Rating comes from the four review buttons. Matches ts-fsrs.Rating:
// 1=Again, 2=Hard, 3=Good, 4=Easy.
export type VocabRating = 1 | 2 | 3 | 4;

// Shape persisted at vocabReviewProgress/{uid}/items/{itemId}.
export interface VocabProgressDoc extends VocabCardState {
  itemId:        string;
  updatedAt:     string;              // ISO datetime
}

// ─── Session history ──────────────────────────────────────────────
// Persisted at vocabReviewSessions/{uid}/sessions/{sessionId}.
// One document per completed session so a student can see "yesterday
// I did 12 cards in IELTS Academic → Linking adverbs, 8/10 blanks".

export interface VocabSessionDoc {
  id:              string;              // auto-id
  poolId:          string;              // 'general-english' | 'academic-english'
  poolLabel:       string;              // snapshot — survives pool renames
  category:        'all' | string;      // the VocabCategory the student picked, or 'all'
  categoryLabel:   string;              // snapshot
  startedAt:       string;              // ISO
  finishedAt:      string;              // ISO
  itemIds:         string[];            // items actually reviewed in this session
  cardsReviewed:   number;              // itemIds.length (denormalised for queries)
  blanksAttempted: number;              // 0 if the student skipped the fill-blank phase
  blanksCorrect:   number;
}
