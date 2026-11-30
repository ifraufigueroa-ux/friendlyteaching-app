import type { TOEFLQuickReview } from '@/types/toefl-review';

export const reviewWritingBuildSentence: TOEFLQuickReview = {
  id:        'writing-build-sentence',
  section:   'writing',
  isSubtask: true,

  title:    'Writing · Build a Sentence — drag-to-order chips',
  subtitle: 'A 4-minute grammar sprint. One pass, no AI grading — exact match only.',
  readingTimeMin: 2,
  icon:    '🧩',
  accent:  '#059669',

  summary: 'Build a Sentence opens the Writing section. You get 4-6 shuffled sentences; for each one, a set of word chips drags into order to form the target. Auto-graded on exact match, so one wrong preposition sinks the item — no partial credit. It\'s the fastest way to lift the Writing band if your grammar is solid but slow.',

  whatYouSee: [
    {
      heading: '4-6 items, one timer for the set',
      body: 'Each item shows a short instruction above a row of shuffled chips (sometimes single words, sometimes 2-word phrases). You drag the chips into the correct order. The total timer is ~4 minutes for the whole set — ~45 seconds per item.',
    },
    {
      heading: 'One canonical answer, plus listed alternatives',
      body: 'The grader checks your exact string against the canonical answer AND any pre-listed variants (e.g. the contracted vs. uncontracted form, or an acceptable split-infinitive variant). Punctuation and capitalisation are checked — "She didn\'t" ≠ "She did not" unless both are listed.',
    },
    {
      heading: 'Skipping an item scores 0',
      body: 'There is no half-credit for "almost right". An item left in shuffled order scores 0 the same as a wrong order. Guess if you have to — a plausible guess has a shot at matching one of the accepted variants.',
    },
  ],

  howItsScored: {
    headline: 'Each item 1 or 0; share → Writing band weight 20%',
    body: 'BAS contributes 20% of the Writing section score. Email contributes 30% and Academic Discussion 50%. A perfect BAS pass lifts the Writing band by about 0.5; a half-pass by about 0.25. It is the lowest-risk, highest-return 4 minutes in the whole TOEFL.',
  },

  tips: [
    {
      title: 'Sort the chips by function before you drag',
      body: 'Subject pronoun / noun phrase → verb phrase → object → adverbial. One mental pass is enough. Physically cluster the chips in the UI before you commit the order.',
    },
    {
      title: 'Check the prepositions LAST',
      body: 'Prepositions are the most-tested piece. "at the station" vs "in the station" vs "on the station" — the test author chose one. Read the instruction prompt again before you confirm; it usually hints at the context.',
    },
    {
      title: 'Watch for a chip that has to come twice but is only there once',
      body: 'If your draft needs "to" twice, you\'ve mis-parsed the sentence shape. One chip usually serves as a pivot — rethink which verb phrase takes the complement.',
    },
    {
      title: 'If stuck, commit a confident-looking order and move on',
      body: 'An unconfirmed item scores 0. A plausible wrong one also scores 0 — but a plausible wrong one might match a listed alternative. 45 seconds is the budget; don\'t overspend.',
    },
  ],

  pitfalls: [
    {
      title: 'Treating "could\'ve" and "could have" as the same',
      body: 'If the canonical answer is one form and the alternatives list doesn\'t include the other, you score 0. Default to the UNCONTRACTED form in formal register items; use contractions only when the chip list forces it.',
    },
    {
      title: 'Wasting the clock on a single item',
      body: 'The timer covers the whole set. 3 minutes on item 2 means 1 minute for the remaining 3. Flag and move on.',
    },
    {
      title: 'Capitalising the wrong chip',
      body: 'The chip that becomes the first word of the sentence has to carry the capital. If your order flips the subject, the capital flips with it — the grader does NOT auto-correct.',
    },
  ],

  ctaLabel: 'Start Build a Sentence',
};
