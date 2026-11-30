import type { TOEFLQuickReview } from '@/types/toefl-review';

export const reviewListening: TOEFLQuickReview = {
  id:        'listening',
  section:   'listening',
  isSubtask: false,

  title:    'Listening — 1 lecture + 1 conversation, 20 minutes',
  subtitle: 'Note-taking is 70% of the score — and you only get to listen once.',
  readingTimeMin: 3,
  icon:    '🎧',
  accent:  '#0e7490',

  summary: 'Listening tests comprehension of academic lectures and campus conversations at natural speed. You cannot replay the audio. Everything that matters happens while you listen — the questions only check what you already caught (or wrote down). A clean notes page is worth 5 band-points more than a frantic ear.',

  whatYouSee: [
    {
      heading: 'One academic lecture (4-5 minutes)',
      body: 'A professor speaks on an undergraduate topic — biology, art history, geology, engineering. Sometimes a student interjects with a question. Followed by 6 questions covering main idea, details, professor\'s purpose, and a quick "listen again" replay where ETS plays a 10-second clip and asks what the speaker meant.',
    },
    {
      heading: 'One campus conversation (2-3 minutes)',
      body: 'A student talks to a professor, advisor, librarian, or housing officer about a specific problem (registration, a late paper, a lost book). Followed by 5 questions on the problem, what each speaker suggests, and the student\'s attitude.',
    },
    {
      heading: 'Questions come AFTER the audio, not during',
      body: 'You cannot see the questions while you listen. They appear one at a time once the audio ends, with no way to go back to the clip. The notes you take during the play are the only reference you have.',
    },
  ],

  howItsScored: {
    headline: 'Raw → 1-6 band (0.5 steps)',
    body: 'Each question is 1 point (some multi-select items are worth 2). ETS converts the raw score out of ~11-12 into a 1-6 band in 0.5 increments. 10+ correct puts you at 5.0 or higher. Multi-select requires EVERY option right to score — partial credit only in some items.',
  },

  tips: [
    {
      title: 'Build a two-column notes page BEFORE the audio starts',
      body: 'Left column = main idea + professor\'s claims. Right column = examples / details / anything the student asks. Keep it short — symbols, arrows, abbreviations. "Phot → O₂, ↑CO₂" is ten words of notes, worth more than three sentences.',
    },
    {
      title: 'Watch for signposting language',
      body: '"The important thing here is…", "there are two main reasons…", "but the problem with this view is…" — every time the speaker signposts, write it down. Those phrases are where main-idea and purpose questions get built.',
    },
    {
      title: 'On "listen again" replays, listen for TONE as much as words',
      body: 'The replay question is almost never about the literal meaning of the sentence. It\'s about the speaker\'s attitude: are they surprised, skeptical, polite-but-disagreeing, confirming? Read the question before the clip plays — it tells you what to listen for.',
    },
    {
      title: 'Campus conversations: identify the PROBLEM in the first 30 seconds',
      body: 'Every campus conversation revolves around one student problem. Write it at the top of your notes before anything else. 3 of the 5 questions will refer back to it directly.',
    },
  ],

  pitfalls: [
    {
      title: 'Writing full sentences during the audio',
      body: 'By the time you finish a sentence, the speaker is 15 seconds ahead. You miss the next claim. Switch to keywords + symbols from second one.',
    },
    {
      title: 'Choosing the option that uses the speaker\'s exact words',
      body: 'TOEFL distractors regularly quote the speaker but twist the claim ("the professor said X" when the professor actually said "some people say X, but…"). Match MEANING, not wording.',
    },
    {
      title: 'Freezing when you miss a sentence',
      body: 'You WILL miss something — every test-taker does. Note a question mark on your pad and keep listening. One missed sentence is one point; freezing costs four.',
    },
  ],

  ctaLabel: 'Start Listening practice',
};
