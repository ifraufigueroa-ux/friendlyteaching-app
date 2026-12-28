// Friendlistenings® — B2 · The robot behind the bar
//
// A ~2:30 interview. Journalist Clara Baeza talks to Ismael, owner of
// a Santiago café that replaced its barista with a robot arm eleven
// months ago. The honest numbers aren't the ones he expected. B2 —
// nominalisation, concede-and-pivot, hedged quantification.

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB2RobotBehindBar: FLLesson = {
  id:           'b2-robot-behind-the-bar',
  title:        'The robot behind the bar',
  subtitle:     'A café owner on what actually changed in eleven months',
  level:        'B2',
  topic:        'Automation · small business · labour',
  scenario:     'Ismael automated his café. Clara pushes him for the honest numbers — did it save money, what was lost, and would he do it again. His answer has three layers he didn\'t expect.',
  estimatedMin: 40,
  tags:         ['automation', 'labour', 'small-business', 'bounded-concession'],
  createdAt:    '2026-12-19',

  cover: { accent: '#4A6B7A', emoji: '🤖' },

  audio: {
    durationSec: 108,
    speakers: [
      { id: 'clara',  displayName: 'Clara',  accent: 'US', gender: 'f',
        suggestedVoice: { voiceId: 'FGY2WhTYpPnrIDTdsKH5', name: 'Laura', note: 'ElevenLabs · sunny US female — journalist asking honestly.' } },
      { id: 'ismael', displayName: 'Ismael', accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'nPczCjzI2devNBz1zQrb', name: 'Brian', note: 'ElevenLabs · deep US male — owner being honest about his own experiment.' } },
    ],
    script: [
      { speakerId: 'clara',  approxStartSec:   0, text: 'Ismael, eleven months ago, you replaced the barista at your café with a robot arm. What were you promised, and what did you get?' },
      { speakerId: 'ismael', approxStartSec:  12, text: 'I was promised three things. Lower costs, consistent coffee, no human-resources headaches. I got one and a half of the three. Let me unpack that.' },
      { speakerId: 'clara',  approxStartSec:  26, text: 'Please.' },
      { speakerId: 'ismael', approxStartSec:  28, text: 'Lower costs: half true. The hardware payment and the maintenance contract came close to what two baristas cost me together. The saving is real but smaller than the sales pitch. Consistent coffee: fully true. Every espresso is the same. Granted, that\'s only an advantage if "the same" is also "good", which it is.' },
      { speakerId: 'clara',  approxStartSec:  53, text: 'And no human-resources headaches?' },
      { speakerId: 'ismael', approxStartSec:  57, text: 'That\'s where I was wrong, and it\'s the uncomfortable part. The customers who kept coming aren\'t the same customers I had. The regulars who stopped — the ones who knew Luis by name, who told him about their mothers — they stopped. Quietly. No complaints. They just stopped. Revenue from repeat customers is down twenty-eight percent. The new customers are curious tourists. Good traffic. Different people.' },
      { speakerId: 'clara',  approxStartSec:  89, text: 'So the human-resources department you removed was actually a loyalty department.' },
      { speakerId: 'ismael', approxStartSec:  95, text: 'That\'s exactly how I\'d put it now. Luis wasn\'t only making coffee. He was running a small-scale identification system. "Hey Carmen, usual?" That\'s not sentiment. It\'s unpaid relationship infrastructure. I didn\'t see it on any spreadsheet.' },
      { speakerId: 'clara',  approxStartSec: 115, text: 'Would you reverse it?' },
      { speakerId: 'ismael', approxStartSec: 118, text: 'I wouldn\'t go back to the exact arrangement. But I\'m hiring one person next month — not as a barista, as a host. The robot stays. The human comes back, with a different job. By my reading, that\'s the real lesson of eleven months of data: what the robot replaced was less of the job than I thought.' },
    ],
  },

  steps: [
    {
      kind: 'lead-in', title: 'Before we start', hookEmoji: '🤖',
      intro: 'Automation is often sold as a simple trade: lower costs, same output. Ismael automated his café eleven months ago and tells Clara what actually happened — including the quiet loss of customers nobody warned him about.',
      openQuestions: [
        { id: 'li1', prompt: 'In your daily life, which human service job would you NOT want to be automated? Why?' },
        { id: 'li2', prompt: 'Ismael says Luis was running a "small-scale identification system". What did that mean for the café, besides coffee?' },
        { id: 'li3', prompt: 'When a loyal customer stops coming without a complaint, is that different from a bad review? Which hurts a business more in the long run?' },
      ],
    },
    {
      kind: 'vocab', title: 'Key vocabulary', intro: '10 B2 items.',
      items: [
        { id: 'v1', word: 'a barista',                        pos: 'noun',    translation: 'Un/a barista.',                  example: 'Replaced the barista.',                              definition: 'a person who makes coffee professionally' },
        { id: 'v2', word: 'a sales pitch',                    pos: 'noun',    translation: 'Un discurso de venta.',          example: 'Smaller than the sales pitch.',                       definition: 'the prepared speech or claim used to sell something' },
        { id: 'v3', word: 'human-resources headaches',        pos: 'phrase',  translation: 'Dolores de cabeza de recursos humanos.', example: 'No human-resources headaches.',             definition: 'the recurring problems that come with managing employees' },
        { id: 'v4', word: 'a regular (customer)',             pos: 'noun',    translation: 'Un/a cliente habitual.',         example: 'The regulars who stopped.',                           definition: 'a customer who comes back often' },
        { id: 'v5', word: 'to stop quietly',                   pos: 'phrase', translation: 'Dejar de venir sin decir nada.', example: 'They just stopped. Quietly. No complaints.',          definition: 'to leave a business without complaining or giving a reason' },
        { id: 'v6', word: 'revenue',                           pos: 'noun',   translation: 'Ingresos.',                      example: 'Revenue from repeat customers is down twenty-eight percent.', definition: 'the money a business earns from sales' },
        { id: 'v7', word: 'traffic (= visits)',                pos: 'noun',   translation: 'Flujo de clientes.',             example: 'Good traffic. Different people.',                     definition: 'the number of customers coming in' },
        { id: 'v8', word: 'unpaid relationship infrastructure', pos: 'phrase', translation: 'Infraestructura de relaciones no remunerada.', example: 'That\'s unpaid relationship infrastructure.', definition: 'B2 analytical phrase: the human work that holds loyalty, usually uncounted' },
        { id: 'v9', word: 'to put it (another way)',           pos: 'phrase', translation: 'Decirlo (de otra forma).',      example: 'That\'s exactly how I\'d put it now.',               definition: 'B2 agreement move: accept a rephrasing of your own point' },
        { id: 'v10', word: 'by my reading',                    pos: 'phrase', translation: 'A mi juicio.',                   example: 'By my reading, that\'s the real lesson.',             definition: 'B2 hedged attribution' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: '"Unpaid relationship infrastructure" refers to…',
          options: [
            { id: 'a', text: 'the internet connection' },
            { id: 'b', text: 'free coffee for employees' },
            { id: 'c', text: 'invisible human work that holds loyalty but isn\'t counted in salary' }
          ],
          correct: 'c', explain: 'B2 analytical framing.' },
        { kind: 'mcq', id: 'vq2', prompt: 'A customer who leaves "quietly" is one who…',
          options: [
            { id: 'a', text: 'speaks in a low voice' },
            { id: 'b', text: 'leaves a tip' },
            { id: 'c', text: 'stops coming without complaining' }
          ],
          correct: 'c', explain: '"Quietly" = without public exit.' },
        { kind: 'mcq', id: 'vq3', prompt: '"By my reading" is a B2 way of saying…',
          options: [
            { id: 'a', text: 'according to my analysis of the evidence' },
            { id: 'b', text: 'because I am reading a book' },
            { id: 'c', text: 'I disagree' }
          ],
          correct: 'a', explain: 'B2 hedged attribution.' },
      ],
    },
    {
      kind: 'prediction', title: 'What will you hear?', intro: 'Guess.',
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'Of the three promises, how many did Ismael actually get?',
          options: [
            { id: 'a', text: 'zero' },
            { id: 'b', text: 'one and a half out of three' },
            { id: 'c', text: 'all three' }
          ],
          correct: 'b', explain: 'The honest tally.' },
        { kind: 'mcq', id: 'p2', prompt: 'What will Ismael do next?',
          options: [
            { id: 'a', text: 'remove the robot and go back to two baristas' },
            { id: 'b', text: 'hire a HOST (not a barista), keep the robot' },
            { id: 'c', text: 'add a second robot' }
          ],
          correct: 'b', explain: 'The nuanced closer.' },
      ],
    },
    {
      kind: 'gist', title: 'Listen for the big picture', intro: 'First listen.',
      listenFor: ['The three promises', 'What was quietly lost', 'Ismael\'s closing move'],
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'Which of the three promises was NOT fully delivered?',
          options: [
            { id: 'a', text: '"no HR headaches" — the regulars quietly stopped coming' },
            { id: 'b', text: '"lower costs"' },
            { id: 'c', text: '"consistent coffee"' }
          ],
          correct: 'a', explain: 'The uncomfortable one.' },
        { kind: 'mcq', id: 'g2', prompt: 'How much did revenue from repeat customers fall?',
          options: [
            { id: 'a', text: '28%' },
            { id: 'b', text: '60%' },
            { id: 'c', text: '5%' }
          ],
          correct: 'a', explain: 'Verbatim figure.' },
        { kind: 'true-false', id: 'g3', prompt: 'Ismael says Luis was running a "small-scale identification system" — remembering customers by name.',
          correct: 'T', explain: 'Verbatim.' },
        { kind: 'mcq', id: 'g4', prompt: 'What will Ismael do?',
          options: [
            { id: 'a', text: 'keep the robot and hire a HUMAN HOST with a different role' },
            { id: 'b', text: 'close the café' },
            { id: 'c', text: 'return to two baristas' }
          ],
          correct: 'a', explain: 'His reversal is partial, not full.' },
      ],
      allowTranscript: false,
    },
    {
      kind: 'detail', title: 'Listen for the details', intro: 'Second listen.', allowTranscript: true,
      questions: [
        { kind: 'gap-fill', id: 'd1', sentence: 'The robot has been running for ___ months.',
          answers: ['eleven'], alts: [['11']], hint: 'A specific number.' },
        { kind: 'mcq', id: 'd2', prompt: 'What are the new customers mostly?',
          options: [
            { id: 'a', text: 'business executives' },
            { id: 'b', text: 'students' },
            { id: 'c', text: 'curious tourists' }
          ],
          correct: 'c', explain: 'Verbatim.' },
        { kind: 'gap-fill', id: 'd3', sentence: 'The regulars who stopped used to know Luis by ___.',
          answers: ['name'], hint: 'Social intimacy marker.' },
        { kind: 'true-false', id: 'd4', prompt: 'Ismael claims he didn\'t see the "loyalty department" value on any spreadsheet.',
          correct: 'T', explain: 'Verbatim.' },
        { kind: 'mcq', id: 'd5', prompt: 'Clara reformulates Ismael\'s point as "the HR department you removed was actually a loyalty department". Ismael…',
          options: [
            { id: 'a', text: 'rejects it' },
            { id: 'b', text: 'accepts her phrasing — "that\'s exactly how I\'d put it now"' },
            { id: 'c', text: 'ignores it' }
          ],
          correct: 'b', explain: 'B2 agreement move.' },
        { kind: 'gap-fill', id: 'd6', sentence: 'Revenue from repeat customers is down ___ percent.',
          answers: ['twenty-eight'], alts: [['28']], hint: 'Exact number Ismael gives.' },
      ],
    },
    {
      kind: 'language-awareness', title: 'Notice these expressions', intro: '5 B2 moves.',
      chunks: [
        { id: 'c1', chunk: 'I got X of the Y', category: 'collocation', gloss: 'Obtuve X de los Y.', example: 'I got one and a half of the three.', notice: 'B2 honest-count phrase. Lets you give a precise, partial yes.' },
        { id: 'c2', chunk: 'granted, X is only Y if Z', category: 'grammar-pattern', gloss: 'Reconozco que X solo es Y si Z.', example: 'Granted, that\'s only an advantage if "the same" is also "good".', notice: 'B2 bounded concession with embedded condition. High analytical register.' },
        { id: 'c3', chunk: 'they just stopped. Quietly.', category: 'collocation', gloss: 'Simplemente dejaron de venir. Sin decir nada.', example: 'They just stopped. Quietly. No complaints.', notice: 'B2 three-beat sentence structure. Signals a silent, costly event.' },
        { id: 'c4', chunk: 'that\'s exactly how I\'d put it now', category: 'discourse-marker', gloss: 'Así mismo lo diría yo ahora.', example: 'That\'s exactly how I\'d put it now.', notice: 'B2 agreement move — accept someone else\'s rephrasing of your own point.' },
        { id: 'c5', chunk: 'what X replaced was less of the job than I thought', category: 'collocation', gloss: 'Lo que reemplazó X era menos parte del trabajo de lo que pensaba.', example: 'What the robot replaced was less of the job than I thought.', notice: 'B2 reflective reframe — acknowledges hidden parts of a task after the fact.' },
      ],
    },
    {
      kind: 'controlled-practice', title: 'Guided practice', intro: '7 drills.',
      activities: [
        { kind: 'gap-fill', id: 'cp1', sentence: 'The sales pitch promised five features. I got three ___ the five.',
          answers: ['of'], alts: [['out of']], hint: 'Honest-count structure.' },
        { kind: 'mcq', id: 'cp2', prompt: 'Which sentence uses the bounded concession structure correctly?',
          options: [
            { id: 'a', text: 'Granted, speed is only a virtue if you aim at the right thing.' },
            { id: 'b', text: 'Granted speed virtue right thing.' },
            { id: 'c', text: 'Speed granted virtue.' }
          ],
          correct: 'a', explain: 'B2 concession with embedded condition.' },
        { kind: 'gap-fill', id: 'cp3', sentence: 'A quarter of our clients just ___ renewing. No complaints.',
          answers: ['stopped'], hint: 'Quiet exit verb.' },
        { kind: 'mcq', id: 'cp4', prompt: 'A friend rephrases your point better than you did. What is a B2 agreement move?',
          options: [
            { id: 'a', text: 'No, that\'s not what I meant.' },
            { id: 'b', text: 'That\'s exactly how I\'d put it now.' },
            { id: 'c', text: 'Let me think about it.' }
          ],
          correct: 'b', explain: 'B2 acceptance of rephrasing.' },
        { kind: 'gap-fill', id: 'cp5', sentence: 'By ___ reading, the trial shows a smaller effect than the press release suggested.',
          answers: ['my'], alts: [['our', 'their']], hint: 'B2 hedged attribution.' },
        { kind: 'mcq', id: 'cp6', prompt: 'Which sentence uses the "less of the job than I thought" reframe correctly?',
          options: [
            { id: 'a', text: 'The job was replaced thought.' },
            { id: 'b', text: 'What the software replaced was less of the job than I thought.' },
            { id: 'c', text: 'The software was less job thought.' }
          ],
          correct: 'b', explain: 'B2 reflective reframe.' },
        { kind: 'gap-fill', id: 'cp7', sentence: 'Revenue is ___ twelve percent year-on-year.',
          answers: ['down'], hint: 'B2 data phrase.' },
      ],
    },
    {
      kind: 'production', title: 'Now you',
      intro: '2 minutes speaking or 140 words writing.',
      mode: 'speaking',
      prompt: 'Think of a service you use regularly (a café, a bank, a clinic, a classroom). If it were fully automated, what would be lost beyond the obvious service? Who would quietly stop coming? Use at least one "I got X of the Y" tally, one "granted, X is only Y if Z" concession, and one "what X replaced was less of the job than I thought" reframe.',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minSeconds: 120,
    },
  ],
};
