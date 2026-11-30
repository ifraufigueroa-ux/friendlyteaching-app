// FriendlyTeaching.cl — TOEFL Quick-Review types
//
// A quick-review is a 2-3 minute "quick lesson" that fires before a student
// starts a TOEFL component (or a writing sub-task). Not required — the student
// chooses between "Quick review" and "Skip to the test" from the hub. The
// content follows ETS 2026 iBT specs.

import type { TOEFLSection } from './toefl';

/** Sub-task grain the quick-review can target — some sections (reading /
 *  listening) have one review; speaking and writing split into their 2026 /
 *  composite sub-tasks so the student can review just the piece they're
 *  about to practise. */
export type TOEFLQuickReviewId =
  | 'reading'
  | 'listening'
  | 'speaking-listen-and-repeat'
  | 'speaking-take-an-interview'
  | 'writing-build-sentence'
  | 'writing-email'
  | 'writing-academic-discussion';

export interface TOEFLQuickReviewBlock {
  heading: string;
  body:    string;
  /** Optional short examples — rendered as a quoted list under the block. */
  examples?: string[];
}

export interface TOEFLQuickReviewRubricRow {
  band:        string;    // "5", "4", … or "Top band"
  description: string;
}

export interface TOEFLQuickReviewTip {
  title: string;
  body:  string;
}

export interface TOEFLQuickReview {
  id:              TOEFLQuickReviewId;
  /** Section the review belongs to — groups the hub list and decides which
   *  runner params to pass when the student clicks "Start the test". */
  section:         TOEFLSection;
  /** True for the 4 sub-task reviews (speaking-LR, speaking-TI, writing-BAS,
   *  writing-email, writing-AD). False for the single section reviews
   *  (reading, listening). Lets the hub show "Section · Component" badges. */
  isSubtask:       boolean;

  title:           string;
  subtitle:        string;
  /** Rounded estimate, shown on the hub button. Keep under 4 min. */
  readingTimeMin:  number;
  icon:            string;   // emoji
  accent:          string;   // hex, used for the review card accent

  /** One-sentence hook rendered at the top of the review. */
  summary:         string;
  /** The test mechanics — "what will I see when the timer starts". */
  whatYouSee:      TOEFLQuickReviewBlock[];
  /** ETS 2026 scoring: how points stack, what each band looks like. */
  howItsScored: {
    headline:    string;
    body:        string;
    rubric?:     TOEFLQuickReviewRubricRow[];
  };
  /** Tips & tricks — concrete, applicable in the next 10 minutes. */
  tips:            TOEFLQuickReviewTip[];
  /** Common mistakes that cost bands. Pair with the tip that prevents each. */
  pitfalls:        TOEFLQuickReviewTip[];

  /** CTA label shown on the "Start the test" button at the bottom of the
   *  review. The hub uses the section + isSubtask flags to build the actual
   *  URL (section-only runs for section reviews; the full mock with the
   *  right sub-task focus for the writing/speaking reviews). */
  ctaLabel:        string;
}
