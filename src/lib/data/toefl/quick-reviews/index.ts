// FriendlyTeaching.cl — TOEFL quick-reviews index
//
// All 7 quick-reviews available to a TOEFL-track student from the hub,
// keyed by id so the review viewer can look one up from the URL param.
// If a review is missing, the hub falls back to "Skip review, start now".

import type { TOEFLQuickReview, TOEFLQuickReviewId } from '@/types/toefl-review';
import { reviewReading }                         from './reading';
import { reviewListening }                       from './listening';
import { reviewSpeakingListenAndRepeat }         from './speaking-listen-and-repeat';
import { reviewSpeakingTakeAnInterview }         from './speaking-take-an-interview';
import { reviewWritingBuildSentence }            from './writing-build-sentence';
import { reviewWritingEmail }                    from './writing-email';
import { reviewWritingAcademicDiscussion }       from './writing-academic-discussion';

export const TOEFL_QUICK_REVIEWS: Record<TOEFLQuickReviewId, TOEFLQuickReview> = {
  'reading':                       reviewReading,
  'listening':                     reviewListening,
  'speaking-listen-and-repeat':    reviewSpeakingListenAndRepeat,
  'speaking-take-an-interview':    reviewSpeakingTakeAnInterview,
  'writing-build-sentence':        reviewWritingBuildSentence,
  'writing-email':                 reviewWritingEmail,
  'writing-academic-discussion':   reviewWritingAcademicDiscussion,
};

export const TOEFL_QUICK_REVIEW_LIST: TOEFLQuickReview[] =
  Object.values(TOEFL_QUICK_REVIEWS);

export function getQuickReview(id: TOEFLQuickReviewId): TOEFLQuickReview | null {
  return TOEFL_QUICK_REVIEWS[id] ?? null;
}
