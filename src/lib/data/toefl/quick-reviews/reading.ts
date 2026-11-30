import type { TOEFLQuickReview } from '@/types/toefl-review';

export const reviewReading: TOEFLQuickReview = {
  id:        'reading',
  section:   'reading',
  isSubtask: false,

  title:    'Reading — 2 passages, 20 questions, 35 minutes',
  subtitle: 'A short tour of the question types that move the needle most.',
  readingTimeMin: 3,
  icon:    '📖',
  accent:  '#0369a1',

  summary: 'The Reading section is a close-reading test disguised as a comprehension test. Half your score comes from one skill: finding the sentence the question actually points to — and ignoring the three options that paraphrase a different sentence.',

  whatYouSee: [
    {
      heading: 'Two academic passages',
      body: 'Each passage is 650-750 words, split into 6-8 paragraphs on an undergraduate topic (astronomy, history, biology, business). You get 10 questions per passage. No prior knowledge is needed — every answer is in the text.',
    },
    {
      heading: 'Seven recurring question types',
      body: 'Factual, Negative-Factual ("NOT mentioned"), Vocabulary (a highlighted word), Inference, Rhetorical Purpose ("the author mentions X in order to…"), Sentence Simplification (a highlighted sentence is restated — pick the version that keeps the meaning), and Reference (what pronoun / noun does a highlighted word refer back to). The last question of each passage is a Prose Summary where you drag 3 of 6 options into a summary frame.',
    },
    {
      heading: 'One shared timer for both passages',
      body: 'The 35 minutes are for the WHOLE section. You can navigate back and forth between questions in the same passage. You can NOT go back to passage 1 after you confirm you have finished it. Budget ~17 minutes per passage.',
    },
  ],

  howItsScored: {
    headline: 'Raw → 1-6 band (0.5 steps)',
    body: 'Every question is worth 1 point, except the Prose Summary which is worth 2. ETS converts your raw score out of 22 into a 1-6 band in 0.5 increments. 18+ correct puts you in the 5.0 range, 20+ in the 5.5-6.0 range. Guessing is not penalised — never leave a question blank.',
  },

  tips: [
    {
      title: 'Read the question before the paragraph',
      body: 'Factual, Negative-Factual, Reference and Rhetorical Purpose all name a paragraph or highlight a sentence. Read those cues first, go straight to the right place, then scan. Reading the whole passage top-to-bottom before you see the questions wastes 10 minutes you need for the second passage.',
    },
    {
      title: 'Sentence Simplification is a trap by design',
      body: 'Three of the four options keep most of the words of the original sentence but drop ONE critical qualifier ("usually", "only after", "except in"). The correct option uses different words but preserves EVERY logical piece. Underline the qualifiers in the highlighted sentence before you look at the options.',
    },
    {
      title: 'On Vocabulary, ignore your gut if the context contradicts it',
      body: 'A Vocabulary question is a context test, not a dictionary test. "Novel" can be an unfamiliar object ("new, unusual") or a book — the paragraph decides which meaning the author used. Read the sentence BEFORE and AFTER the highlighted word, then pick the synonym that fits the local context.',
    },
    {
      title: 'Prose Summary: pick the 3 main ideas, skip the details',
      body: 'Three of the six draggable options are major points (one per section of the passage). Three are supporting details that are true but minor, or claims the passage never made. Ask of each option: "would the passage make sense without this?". If yes, it\'s a detail — leave it out.',
    },
  ],

  pitfalls: [
    {
      title: 'Falling for the "mostly-right" distractor',
      body: 'TOEFL distractors are almost always built from real wording in the passage, re-combined into a false claim. If you recognise a phrase, that is NOT evidence the answer is correct — verify the WHOLE claim against the text.',
    },
    {
      title: 'Negative-Factual questions read backwards',
      body: '"According to the passage, all of the following are true EXCEPT…" — three of the options ARE in the passage. Check each option against the passage, cross out the ones you confirm, and the one you can\'t confirm is your answer.',
    },
    {
      title: 'Spending 4+ minutes on a single question',
      body: 'If a question has you stuck past the 2-minute mark, guess your best option, flag it, and move on. The last Prose Summary is worth 2 points and takes 3 minutes of its own — protect that budget.',
    },
  ],

  ctaLabel: 'Start Reading practice',
};
