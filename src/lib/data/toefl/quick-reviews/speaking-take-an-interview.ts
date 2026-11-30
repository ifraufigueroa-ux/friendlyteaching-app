import type { TOEFLQuickReview } from '@/types/toefl-review';

export const reviewSpeakingTakeAnInterview: TOEFLQuickReview = {
  id:        'speaking-take-an-interview',
  section:   'speaking',
  isSubtask: true,

  title:    'Speaking · Take an Interview — 4 questions, 45 seconds each',
  subtitle: 'A virtual interviewer, one everyday topic, zero prep. Structure beats vocabulary.',
  readingTimeMin: 3,
  icon:    '🎤',
  accent:  '#7c3aed',

  summary: 'Take an Interview is the second half of the 2026 Speaking section. A virtual interviewer introduces an everyday topic ("your studies", "your neighbourhood", "how you spend your free time"), then asks you 4 questions on it. You get 45 seconds per answer, no preparation, no retake. The rater scores you on four dimensions — not on how clever your ideas are.',

  whatYouSee: [
    {
      heading: 'One topic, four questions',
      body: 'The interviewer opens with a 1-2 sentence intro ("Today I\'d like to ask you about your neighbourhood…"), then fires four questions on that topic. The questions move from easy ("where do you live?") to deeper ("what\'s one thing you\'d change about it?"). The topic is always everyday — you will NEVER get asked about an academic topic here.',
    },
    {
      heading: '45 seconds per answer, immediate recording',
      body: 'The microphone opens the moment each question ends. No reading time, no prep time. The window is 45 seconds; you are expected to use 40+ of them. Finishing in 20 seconds caps your score.',
    },
    {
      heading: 'The 4 scoring dimensions, one score each',
      body: 'Every answer is rated on four axes, each 0-5: Fluency (pace, pauses), Intelligibility (pronunciation + stress), Language Use (grammar + range of vocabulary), Organization (does your answer have a start, middle, end?). The dimension scores are averaged, then the 4 items are summed into the section band.',
    },
  ],

  howItsScored: {
    headline: 'Each answer 0-5 per dimension, averaged',
    body: 'An answer scoring 4-4-4-4 (fluent, clear, correct, structured) beats a 5-5-5-2 (brilliant but rambling). ETS raters reward a structured 30-second answer over a 45-second unstructured one — if you have nothing more to say at second 30, close the answer cleanly rather than filler your way to 45.',
    rubric: [
      { band: '5', description: 'Fluid, well-structured, varied vocabulary, confident grammar. Answer has a clear start, a developed middle, and an ending.' },
      { band: '4', description: 'Mostly fluid with one or two hesitations; clear structure; occasional minor grammar slip.' },
      { band: '3', description: 'Comprehensible but choppy; some structure; limited range; grammar slips that do not block meaning.' },
      { band: '2', description: 'Short, fragmented; one idea only; frequent errors that force the listener to work.' },
      { band: '1', description: 'Isolated words / phrases; mostly off-topic or unintelligible.' },
      { band: '0', description: 'No response or completely unrelated.' },
    ],
  },

  tips: [
    {
      title: 'Use the 2-30-10 structure every time',
      body: '2 seconds: restate the question as a statement ("In my neighbourhood, the thing I\'d change is…"). 30 seconds: develop ONE reason with a specific example. 10 seconds: close it ("…so that\'s what I\'d change if I could."). This pattern buys you Organization 4s without thinking.',
    },
    {
      title: 'Pick ONE concrete example, not three vague ones',
      body: 'Raters score depth, not breadth. A 30-second answer about "the loud café under my window every Saturday morning" beats a 30-second list of "noise, traffic, pollution and parking". Specifics also prove you understand — raters note that.',
    },
    {
      title: 'Buy time with a transition, not a filler',
      body: '"Let me think about that for a second…" is a legal 1.5-second pause that signals control. "Um, uh, eh…" is a 1.5-second pause that signals panic. The rater hears the difference.',
    },
    {
      title: 'Vary your grammar across the 4 answers',
      body: 'If every answer opens with "I think…" and uses present simple, Language Use caps at 3. Hit a past form ("When I was younger…"), a conditional ("If I could change one thing…"), and a reduced clause ("Having lived there for five years, I…") across the four items.',
    },
  ],

  pitfalls: [
    {
      title: 'Opening with "that\'s a great question"',
      body: 'US / UK school raters mark this as cliché filler that eats 2 seconds without adding content. Start with your answer.',
    },
    {
      title: 'Running out of ideas and restarting a new topic',
      body: 'A second idea tacked on at second 35 usually drops Organization by 1-2 points. If you finish early, close cleanly: "…so that\'s really the main thing for me."',
    },
    {
      title: 'Treating the questions as independent',
      body: 'The 4 questions share a topic — reference the previous answer when it helps ("As I mentioned, the café below me is the main issue, and…"). This signals cohesion and lifts Organization.',
    },
  ],

  ctaLabel: 'Start Speaking · Take an Interview',
};
