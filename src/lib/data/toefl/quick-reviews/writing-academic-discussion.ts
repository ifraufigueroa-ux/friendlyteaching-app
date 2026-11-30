import type { TOEFLQuickReview } from '@/types/toefl-review';

export const reviewWritingAcademicDiscussion: TOEFLQuickReview = {
  id:        'writing-academic-discussion',
  section:   'writing',
  isSubtask: true,

  title:    'Writing · Academic Discussion — 10 minutes, 100+ words',
  subtitle: 'Join a classroom debate, take a side, and defend it with ONE specific example.',
  readingTimeMin: 3,
  icon:    '🗣️',
  accent:  '#059669',

  summary: 'Academic Discussion is the biggest piece of the Writing section — 50% of the band. A professor opens a debate on a social / policy / ethics question; two students post short opinions on opposite sides. You join the thread with your own position, agreeing or disagreeing with one of them. 100 words minimum, 10 minutes on the clock. A tight, specific position beats a balanced, generic one every time.',

  whatYouSee: [
    {
      heading: 'Professor post + 2 student replies',
      body: 'The professor frames the question (e.g. "Should schools teach financial literacy instead of a second language?"). Student A posts 50-60 words supporting one side. Student B posts the opposite view. You see their names, their positions, and their reasons. Your job is to join the debate.',
    },
    {
      heading: 'Your reply: 100+ words, in 10 minutes',
      body: 'The textarea locks when the timer hits 0. Minimum 100 words; a sweet spot is 140-170. Longer answers risk grammar slippage without buying points. There is no required format — but a stance sentence → one reason → one specific example → a one-line close is what rater training manuals optimise for.',
    },
    {
      heading: 'AI grading on 3 rubrics',
      body: 'Development (your position + ONE well-developed reason + ONE specific example), Organisation (logical flow, cohesion markers), Language Use (range + accuracy). Each 0-5, averaged into a 0-5 raw that carries 50% of the Writing band.',
    },
  ],

  howItsScored: {
    headline: '0-5 raw · 50% of the Writing band',
    body: 'Development is the single biggest lever. One deep example (a real detail, a number, a name) beats three shallow ones. A 5 is rare: it needs a stance, a reason the other students didn\'t make, and an example a rater can picture. A 4 is very achievable — stance + reason + one concrete detail.',
    rubric: [
      { band: '5', description: 'Clear stance; one original reason; one specific, detailed example; varied grammar; natural cohesion.' },
      { band: '4', description: 'Clear stance; a reason that extends the thread; one concrete example; mostly accurate grammar with range.' },
      { band: '3', description: 'Stance present but reason overlaps with a student\'s post; example is general, not specific; grammar accurate but limited in range.' },
      { band: '2', description: 'Stance unclear or shifts; reason is a restatement; no real example; frequent errors.' },
      { band: '1', description: 'Off-topic, under 70 words, or lifts a student\'s post verbatim.' },
    ],
  },

  tips: [
    {
      title: 'Write a stance sentence in the FIRST line',
      body: '"I agree with [Student A] that financial literacy should take priority…". The rater sees the position in the first 10 words and starts the Development count. Burying your stance in paragraph 2 caps Development at 3.',
    },
    {
      title: 'Give a specific example — a number, a place, a name',
      body: '"Many people struggle with budgeting" is a general claim. "A friend of mine spent three months rebuilding her credit after one missed payment at 22" is a specific example. Specific wins — always.',
    },
    {
      title: 'Add ONE "even though" or "while" clause',
      body: 'A concessive clause ("While I see Student B\'s concern about language skills, financial literacy touches every adult every month") shows range and acknowledges the opposing view without shrinking your position. This alone usually lifts Language Use from 3 to 4.',
    },
    {
      title: 'Close in one sentence',
      body: '"For these reasons, financial literacy is the better choice for the required curriculum." A closing sentence signals control and lets Organisation hit 4+. A reply that trails off at word 140 reads as a drafting failure to raters.',
    },
  ],

  pitfalls: [
    {
      title: 'Agreeing with both students',
      body: '"I see the value in both arguments" reads as evasion. Pick one side cleanly. You can acknowledge the other side, but your position has to be unambiguous.',
    },
    {
      title: 'Restating a student\'s reason as your own',
      body: 'If your reason echoes Student A\'s wording, Development drops. Add a new angle: a different stakeholder, a time horizon, a counter-example to Student B.',
    },
    {
      title: 'Writing 240 words with no clear structure',
      body: 'Length does not score. Clarity scores. If you can\'t cut your draft to 160 words without losing the argument, your argument is bloated. Trim the hedging phrases first ("in my humble opinion", "it goes without saying").',
    },
    {
      title: 'Opening with "In today\'s world…"',
      body: 'Flagged in every ETS training manual as cliché filler. Open with your stance; the rater already knows what world they live in.',
    },
  ],

  ctaLabel: 'Start Academic Discussion',
};
