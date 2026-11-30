import type { TOEFLQuickReview } from '@/types/toefl-review';

export const reviewWritingEmail: TOEFLQuickReview = {
  id:        'writing-email',
  section:   'writing',
  isSubtask: true,

  title:    'Writing · Email Response — 7 minutes, 3 key points',
  subtitle: 'A short reply to a scenario email. Task completeness trumps elegance.',
  readingTimeMin: 3,
  icon:    '✉️',
  accent:  '#059669',

  summary: 'The Email task hands you a scenario — a professor, a housing officer, a manager writes to you with a problem or a request. You reply covering three required points in ~90 words, in 7 minutes. Graders check that you addressed every point before they look at grammar. Miss a point and the ceiling drops instantly, however polished your prose.',

  whatYouSee: [
    {
      heading: 'A scenario + an email + an instruction',
      body: 'A 1-2 sentence scenario frames your role ("You received this email from your professor…"). Then the received email: from, subject, body. Then a short instruction that lists the 3 key points you must cover in your reply (e.g. "reply with (1) your availability, (2) a question about the project, (3) a suggestion for the meeting time").',
    },
    {
      heading: '7 minutes, ~90 words minimum',
      body: 'The timer is hard — the textarea locks when it hits 0. You can type, delete, re-edit until then. The minimum is 90 words; dropping below caps your task-response score. The ceiling is around 130-150 words — longer answers cost grammar accuracy, not gain points.',
    },
    {
      heading: 'AI grading on 3 rubrics',
      body: 'Task Response (did you cover all 3 points, in context?), Organisation (greeting → body → closing, with natural paragraphing), Language Use (grammar range + accuracy). Each 0-5, averaged into a 0-5 raw that counts for 30% of the Writing section band.',
    },
  ],

  howItsScored: {
    headline: '0-5 raw · 30% of the Writing band',
    body: 'Of the three rubrics, Task Response is the hardest to bluff. Missing a single key point drops Task Response from a 4 to a 2. Organisation and Language Use are easier to lift with a formulaic opener + closer and one piece of varied grammar.',
    rubric: [
      { band: '5', description: 'All 3 points covered specifically and in context; natural register; a range of grammar used accurately; clear greeting + body + closing.' },
      { band: '4', description: 'All 3 points covered, one lightly; register mostly right; one or two minor grammar slips.' },
      { band: '3', description: '2 of 3 points covered; email structure present but basic; recurrent grammar slips that don\'t block meaning.' },
      { band: '2', description: '1 point covered or 3 covered vaguely; no clear structure or wrong register (too casual / too formal); frequent errors.' },
      { band: '1', description: 'Off-topic or under 50 words.' },
    ],
  },

  tips: [
    {
      title: 'Before you type, number the 3 points on scratch paper',
      body: 'Write 1, 2, 3 in the margin of your scratch pad and jot one word next to each. As you write the reply, cross each off as you cover it. It is the single highest-ROI habit for Email — a missed point halves the score.',
    },
    {
      title: 'Open with "Dear [X]," and close with "Best regards,"',
      body: 'This is NOT the task to invent a creative opener. ETS scorers reward a formal frame that matches the register of the received email. Use the sender\'s name from the "from:" field — "Dear Prof. Martin," not "Dear professor,".',
    },
    {
      title: 'Point 2 is almost always the "ask a question" point',
      body: 'Many prompts phrase point 2 as "ask a question about…". Make that question specific to information you actually need to proceed ("Could you clarify whether…?"), not generic ("What should I do?"). Specific questions prove comprehension; generic ones score as evasive.',
    },
    {
      title: 'One subordinate clause and one modal lift Language Use',
      body: 'A plain reply made of 7 simple sentences caps at Language Use 3. Add one "if" clause ("If Thursday doesn\'t work, I could also…") and one modal of possibility ("I should be able to…") and you unlock the 4 band without more time.',
    },
  ],

  pitfalls: [
    {
      title: 'Starting with "I am writing to…"',
      body: 'TOEFL raters flag this as a memorised opener from older test prep. Use "Thank you for your email — I\'m happy to…" instead and you keep the formal register without the red flag.',
    },
    {
      title: 'Treating "a question" as a general question about the topic',
      body: 'If the prompt says "ask a question", it wants ONE direct question with a question mark. Embedding it in a statement ("I was wondering about the deadline") does not get credit.',
    },
    {
      title: 'Going past 150 words with no new content',
      body: 'A 180-word Email with repetition and filler usually scores lower than a tight 110-word Email. Once you have the 3 points covered + a clean closing, stop.',
    },
  ],

  ctaLabel: 'Start Email practice',
};
