import type { TOEFLQuickReview } from '@/types/toefl-review';

export const reviewSpeakingListenAndRepeat: TOEFLQuickReview = {
  id:        'speaking-listen-and-repeat',
  section:   'speaking',
  isSubtask: true,

  title:    'Speaking · Listen and Repeat — 7 items, no prep',
  subtitle: 'Hear a sentence, repeat it verbatim. Pronunciation, stress and rhythm are everything.',
  readingTimeMin: 2,
  icon:    '🎙️',
  accent:  '#7c3aed',

  summary: 'Listen and Repeat is the first half of the 2026 Speaking section. You hear a sentence once, you repeat it exactly. Clarity and natural stress score far higher than a confident but mumbled attempt. The clock starts the moment the sentence ends — no prep time at all.',

  whatYouSee: [
    {
      heading: 'Seven sentences, one at a time',
      body: 'The microphone opens the instant the sentence finishes playing. Items 1-2 give you 8 seconds to record, items 3-5 give you 10 seconds, items 6-7 give you 12 seconds. The recording window length matches the sentence length — you will have time for ONE clean try, not two attempts.',
    },
    {
      heading: 'Sentence difficulty escalates',
      body: 'Item 1 is a plain 7-8 word statement. By item 7 you are repeating a complex 18-20 word sentence with embedded clauses ("Although the professor acknowledged the exception, she maintained that the general rule still applied"). You cannot replay the audio, so attention peaks early.',
    },
    {
      heading: 'No retakes',
      body: 'Once the recording window closes, the item is locked and the next sentence plays. There is no "try again" button — unlike some older TOEFL formats, 2026 L&R is single-shot.',
    },
  ],

  howItsScored: {
    headline: 'Each item 0-5, holistic',
    body: 'Items are graded as a whole — not on individual sounds. The rater asks: "Would a native listener understand this sentence on the first hearing, with natural stress?". Perfect accuracy on every word with monotone delivery scores LOWER than near-perfect wording with natural rhythm and stress.',
    rubric: [
      { band: '5', description: 'Fluid, intelligible, accurate — any minor slip does not block meaning. Natural stress on content words.' },
      { band: '4', description: 'Intelligible with minor word errors or a missed syllable; stress pattern mostly right.' },
      { band: '3', description: 'Mostly understandable but with 1-2 word errors or flat intonation that forces the listener to work.' },
      { band: '2', description: 'Several errors; listener has to rebuild the sentence. Stress pattern missing.' },
      { band: '1', description: 'Mostly unintelligible — long pauses, dropped words, or a different sentence altogether.' },
      { band: '0', description: 'No response or completely unrelated speech.' },
    ],
  },

  tips: [
    {
      title: 'Listen for the STRESS pattern, not just the words',
      body: 'In English, content words (nouns, main verbs, adjectives) get stress. Function words (the, of, to, a) get swallowed. If you copy the rhythm, you can miss a word and still score 4 or 5. If you say every word flat and equal, you score 2 even with zero errors.',
    },
    {
      title: 'Start speaking within the first second',
      body: 'A 1.5-second pause before you begin eats most of the recording window on short items. Take a short breath AS the audio ends, then start immediately.',
    },
    {
      title: 'If you lose a word, keep the rhythm going',
      body: 'A hum or a plausible filler that keeps the sentence\'s rhythm beats a dead stop. "She, uh, acknowledged the exception" > silence followed by a perfect finish. Raters forgive a hesitation; they do NOT forgive a broken rhythm.',
    },
    {
      title: 'Drill long sentences at home before the test',
      body: 'Items 6-7 are what separate 4.5 from 5.5 overall. Record yourself repeating 18-word sentences from a podcast transcript, listen back, fix the stress. Three sessions of 15 minutes beats one 90-minute cram.',
    },
  ],

  pitfalls: [
    {
      title: 'Perfect pronunciation with no stress',
      body: 'A word-by-word, equally-stressed reading scores lower than a slightly-flawed natural delivery. Raters hear "stress-less English" as evidence of memorised, not acquired, speech.',
    },
    {
      title: 'Overloading the first items',
      body: 'Items 1-2 are deliberately easy to warm you up. Don\'t perform for them — save the mental energy for 6-7 where the delta between bands is largest.',
    },
    {
      title: 'Skipping the item when you blank',
      body: 'A partial attempt is scored; silence is not. If you remember half the sentence, say that half with good rhythm. Half a point beats zero.',
    },
  ],

  ctaLabel: 'Start Speaking · Listen and Repeat',
};
