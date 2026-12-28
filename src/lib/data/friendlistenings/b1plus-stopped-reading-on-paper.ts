// Friendlistenings® — B1+ · Why we stopped reading on paper
//
// A ~2:15 interview. Lina (41), an editor at a small publishing house,
// is asked by host Felipe why physical book sales in their country
// are down 32% in five years — and what she thinks it means. B1+ —
// present perfect + 2nd/3rd conditional + hedging + nominalisation
// light.

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB1PlusStoppedReadingOnPaper: FLLesson = {
  id:           'b1plus-stopped-reading-on-paper',
  title:        'Why we stopped reading on paper',
  subtitle:     'A small-press editor on a 32% five-year drop',
  level:        'B1+',
  topic:        'Reading · publishing · attention',
  scenario:     'Felipe pushes Lina to explain the collapse in paper book sales without blaming the usual suspects. Lina refuses the "young people don\'t read" story and points at three things most publishers won\'t say out loud.',
  estimatedMin: 40,
  tags:         ['publishing', 'reading', 'reflection', 'present-perfect', 'hedging'],
  createdAt:    '2026-12-19',

  cover: { accent: '#9B6E5A', emoji: '📚' },

  audio: {
    durationSec: 99,
    speakers: [
      { id: 'felipe', displayName: 'Felipe', accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'iP95p4xoKVk53GoZ742B', name: 'Chris', note: 'ElevenLabs · casual US male — radio host who has read the data.' } },
      { id: 'lina',   displayName: 'Lina',   accent: 'US', gender: 'f',
        suggestedVoice: { voiceId: 'FGY2WhTYpPnrIDTdsKH5', name: 'Laura', note: 'ElevenLabs · sunny US female — editor who speaks slowly and precisely.' } },
    ],
    script: [
      { speakerId: 'felipe', approxStartSec:   0, text: 'Lina, physical book sales in our country are down thirty-two percent in five years. The usual explanation is "young people don\'t read anymore". Do you buy that?' },
      { speakerId: 'lina',   approxStartSec:  13, text: 'Not really. That\'s the comfortable version. The uncomfortable version has three parts, and I don\'t hear them in the industry conversations.' },
      { speakerId: 'felipe', approxStartSec:  22, text: 'Go.' },
      { speakerId: 'lina',   approxStartSec:  24, text: 'First. Books have become more expensive, in real terms, than they\'ve ever been. We\'ve raised prices every year since the pandemic. If a person earns the minimum wage in this country, a paperback costs them nearly four hours of work. Twenty years ago, it was ninety minutes. We don\'t talk about that in the industry.' },
      { speakerId: 'felipe', approxStartSec:  48, text: 'That\'s a specific number.' },
      { speakerId: 'lina',   approxStartSec:  52, text: 'Second. The thing that used to compete with books was television. Then it was Facebook. Now it\'s something categorically different: eight apps that are each designed to compete with ALL of attention. Not books specifically. Attention. Books are asking the reader for thirty hours. That\'s not a value problem — it\'s a format problem. Mind you, that doesn\'t mean reading is dying. It means paper reading in long form is losing a fight it was never designed to fight.' },
      { speakerId: 'felipe', approxStartSec:  85, text: 'What\'s the third?' },
      { speakerId: 'lina',   approxStartSec:  88, text: 'The third is the one my colleagues really don\'t like. We\'ve stopped editing books into the shape readers actually want. A lot of what we publish now is three hundred pages for an argument that should have been eighty. If we\'d held the line on length in 2018, I think the numbers would be different. We blame the audience for not reading what we chose not to shorten.' },
      { speakerId: 'felipe', approxStartSec: 115, text: 'That\'s brave to say on the record.' },
      { speakerId: 'lina',   approxStartSec: 119, text: 'By and large, publishing talks about readers as if they changed. I think the reader is largely the same. We changed. And I don\'t say that with pride.' },
    ],
  },

  steps: [
    {
      kind: 'lead-in', title: 'Before we start', hookEmoji: '📚',
      intro: 'Every industry in trouble has a comfortable explanation. Today Lina, who works inside publishing, refuses the easy one — "young people don\'t read" — and names three things she doesn\'t hear in the industry conversations. All three point back at the industry, not the reader.',
      openQuestions: [
        { id: 'li1', prompt: 'When was the last time you finished a paper book? What did you like or dislike about reading it that way?' },
        { id: 'li2', prompt: 'Is a book competing with "ALL of attention" — or just with other books?' },
        { id: 'li3', prompt: 'Is it fair to say an industry in trouble is often blaming its customers for changes the industry itself made?' },
      ],
    },
    {
      kind: 'vocab', title: 'Key vocabulary', intro: '10 B1+ items.',
      items: [
        { id: 'v1', word: 'physical / paper book',       pos: 'phrase',   translation: 'Libro físico / en papel.',    example: 'Physical book sales are down thirty-two percent.', definition: 'a traditional printed book, not e-book or audiobook' },
        { id: 'v2', word: 'to be down X percent',        pos: 'phrase',   translation: 'Haber bajado un X por ciento.', example: 'Down thirty-two percent in five years.',             definition: 'to have fallen by that proportion' },
        { id: 'v3', word: 'the usual explanation',       pos: 'phrase',   translation: 'La explicación habitual.',    example: 'The usual explanation is "young people don\'t read anymore".', definition: 'the common first-reach answer' },
        { id: 'v4', word: 'in real terms',               pos: 'phrase',   translation: 'En términos reales.',          example: 'More expensive, in real terms, than ever.',          definition: 'adjusted for inflation; comparing purchasing power' },
        { id: 'v5', word: 'the minimum wage',            pos: 'noun',     translation: 'El salario mínimo.',          example: 'If a person earns the minimum wage.',                definition: 'the lowest hourly or monthly pay allowed by law' },
        { id: 'v6', word: 'categorically different',     pos: 'phrase',   translation: 'Cualitativamente distinto.',  example: 'Something categorically different.',                  definition: 'B1+ analytical phrase: different in kind, not just degree' },
        { id: 'v7', word: 'a format problem',            pos: 'phrase',   translation: 'Un problema de formato.',     example: 'That\'s not a value problem — it\'s a format problem.', definition: 'B1+ analytical framing: the issue is the shape, not the quality' },
        { id: 'v8', word: 'to hold the line (on X)',     pos: 'phrase',   translation: 'Mantener la línea / no ceder en X.', example: 'If we\'d held the line on length.',             definition: 'to refuse to compromise on a specific standard' },
        { id: 'v9', word: 'on the record',               pos: 'phrase',   translation: 'En público, para la grabación.', example: 'That\'s brave to say on the record.',              definition: 'B1+ journalism phrase: publicly, attributed to the speaker' },
        { id: 'v10', word: 'by and large',               pos: 'phrase',   translation: 'En general.',                  example: 'By and large, publishing talks about readers as if they changed.', definition: 'B1+ hedged generalisation' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: '"In real terms" means…',
          options: [
            { id: 'a', text: 'in the exact number of dollars' },
            { id: 'b', text: 'with facts instead of stories' },
            { id: 'c', text: 'considering what money can buy' }
          ],
          correct: 'c', explain: 'Lina compares hours of work: "nearly four hours" now and "ninety minutes" twenty years ago.' },
        { kind: 'mcq', id: 'vq2', prompt: '"Categorically different" means…',
          options: [
            { id: 'a', text: 'different in kind, not just degree' },
            { id: 'b', text: 'rare and expensive' },
            { id: 'c', text: 'belonging to the same category' }
          ],
          correct: 'a', explain: 'Television and apps are not the same kind of rival: apps compete with "ALL of attention".' },
        { kind: 'mcq', id: 'vq3', prompt: 'To "hold the line" on something means to…',
          options: [
            { id: 'a', text: 'draw a line on the floor' },
            { id: 'b', text: 'wait for a long time' },
            { id: 'c', text: 'refuse to lower a standard' }
          ],
          correct: 'c', explain: 'Lina wishes they had "held the line on length", which means refusing books that were too long.' },
      ],
    },
    {
      kind: 'prediction', title: 'What will you hear?', intro: 'Guess.',
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'Will Lina accept "young people don\'t read" as the explanation?',
          options: [
            { id: 'a', text: 'no, she will call it the comfortable version and give three uncomfortable ones' },
            { id: 'b', text: 'yes, with details' },
            { id: 'c', text: 'she will refuse to answer' }
          ],
          correct: 'a', explain: 'She works in the industry and calls that answer "the comfortable version".' },
        { kind: 'mcq', id: 'p2', prompt: 'Lina\'s three uncomfortable items will probably all blame…',
          options: [
            { id: 'a', text: 'the government' },
            { id: 'b', text: 'the publishing industry itself (prices, formats, length)' },
            { id: 'c', text: 'teenagers' }
          ],
          correct: 'b', explain: 'She includes herself in the problem: listen for how often she says "we".' },
      ],
    },
    {
      kind: 'gist', title: 'Listen for the big picture', intro: 'First listen.',
      listenFor: ['The three uncomfortable items', 'Lina\'s "format problem" distinction', 'Her closing admission'],
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'What are Lina\'s three uncomfortable items?',
          options: [
            { id: 'a', text: 'high prices, apps that take attention, and long books' },
            { id: 'b', text: 'shipping costs, large online shops and illegal copies' },
            { id: 'c', text: 'lazy young readers, social media and bad weather' }
          ],
          correct: 'a', explain: 'She counts them: books are more expensive, eight apps want all our attention, and books are not shortened.' },
        { kind: 'mcq', id: 'g2', prompt: 'When Lina says "that\'s not a value problem — it\'s a format problem", she means…',
          options: [
            { id: 'a', text: 'people still value reading, but not in long paper form' },
            { id: 'b', text: 'people think that books are not worth the money now' },
            { id: 'c', text: 'people believe that ebooks are better than paper ones' }
          ],
          correct: 'a', explain: 'Lina adds "that doesn\'t mean reading is dying". It is "paper reading in long form" that is losing.' },
        { kind: 'true-false', id: 'g3', prompt: 'Lina says publishers held the line on book length, so the length is fine.',
          correct: 'F', explain: 'She says the opposite — books got too long.' },
        { kind: 'mcq', id: 'g4', prompt: 'How does Lina end?',
          options: [
            { id: 'a', text: 'She defends the work of the industry' },
            { id: 'b', text: 'She says that the industry changed' },
            { id: 'c', text: 'She blames the large online shops' }
          ],
          correct: 'b', explain: 'Lina says "I think the reader is largely the same. We changed."' },
      ],
      allowTranscript: false,
    },
    {
      kind: 'detail', title: 'Listen for the details', intro: 'Second listen.', allowTranscript: true,
      questions: [
        { kind: 'gap-fill', id: 'd1', sentence: 'Book sales are down ___ percent in five years.',
          answers: ['32'], alts: [['thirty-two']], hint: 'Exact figure.' },
        { kind: 'mcq', id: 'd2', prompt: 'Twenty years ago, a paperback cost a minimum-wage worker about…',
          options: [
            { id: 'a', text: 'four hours of work' },
            { id: 'b', text: 'a whole day of work' },
            { id: 'c', text: 'ninety minutes of work' }
          ],
          correct: 'c', explain: 'Lina says "Twenty years ago, it was ninety minutes." Four hours is the cost today.' },
        { kind: 'gap-fill', id: 'd3', sentence: 'Lina says books are asking the reader for ___ hours.',
          answers: ['thirty'], alts: [['30']], hint: 'Length of reading a typical book.' },
        { kind: 'true-false', id: 'd4', prompt: 'Lina says if the industry had held the line on length in 2018, the numbers would be different.',
          correct: 'T', explain: 'Verbatim third conditional.' },
        { kind: 'mcq', id: 'd5', prompt: 'When Lina says "I don\'t say that with pride", she means…',
          options: [
            { id: 'a', text: 'she is not sure that it is true' },
            { id: 'b', text: 'she is afraid of what her boss will say' },
            { id: 'c', text: 'she feels bad about her industry\'s part' }
          ],
          correct: 'c', explain: 'She says "We changed", and she includes herself in that "we".' },
        { kind: 'gap-fill', id: 'd6', sentence: 'For a minimum-wage worker, a paperback now costs nearly ___ hours of work.',
          answers: ['four'], alts: [['4']], hint: 'The number Lina gives for today\'s cost.' },
      ],
    },
    {
      kind: 'language-awareness', title: 'Notice these expressions', intro: '5 B1+ pieces.',
      chunks: [
        { id: 'c1', chunk: 'to be down X percent (in Y years)', category: 'collocation', gloss: 'Haber bajado un X% (en Y años).', example: 'Book sales are down thirty-two percent in five years.', notice: 'B1+ data phrase. Use with "up / down" + percentage + time window.' },
        { id: 'c2', chunk: 'that\'s not a X problem — it\'s a Y problem', category: 'grammar-pattern', gloss: 'Eso no es un problema de X — es un problema de Y.', example: 'That\'s not a value problem — it\'s a format problem.', notice: 'B1+ analytical reframe. Rejects a category and names a better one.' },
        { id: 'c3', chunk: 'if we\'d held X, Y would be different', category: 'grammar-pattern', gloss: 'Si hubiéramos mantenido X, Y sería distinto. — condicional 3 mixto.', example: 'If we\'d held the line on length, the numbers would be different.', notice: 'B1+ third conditional with present-outcome. Common in analytical writing.' },
        { id: 'c4', chunk: 'mind you', category: 'discourse-marker', gloss: 'Eso sí / dicho esto.', example: 'Mind you, that doesn\'t mean reading is dying.', notice: 'B1+ qualifier that adds an important clarification.' },
        { id: 'c5', chunk: 'we blame the audience for X we chose to Y', category: 'collocation', gloss: 'Culpamos al público por X que nosotros elegimos Y.', example: 'We blame the audience for not reading what we chose not to shorten.', notice: 'B1+ self-implicating reframe. Shifts responsibility inward.' },
      ],
    },
    {
      kind: 'controlled-practice', title: 'Guided practice', intro: '7 drills.',
      activities: [
        { kind: 'gap-fill', id: 'cp1', sentence: 'Attendance is ___ fifteen percent in three semesters.',
          answers: ['down'], hint: 'Opposite of "up".' },
        { kind: 'mcq', id: 'cp2', prompt: 'Which sentence uses the "not X problem, Y problem" reframe correctly?',
          options: [
            { id: 'a', text: 'That\'s a staffing problem not process one.' },
            { id: 'b', text: 'It\'s not a staffing problem, but a process one.' },
            { id: 'c', text: 'It\'s both not either problem, I think.' }
          ],
          correct: 'b', explain: 'First you reject one explanation, then you give the right one after "it\'s".' },
        { kind: 'gap-fill', id: 'cp3', sentence: 'If we ___ the quality of our customer service, we would still be here.',
          answers: ['\'d held'], alts: [['had held']], hint: '"If + had + past participle".' },
        { kind: 'mcq', id: 'cp4', prompt: 'Which sentence uses "mind you" correctly?',
          options: [
            { id: 'a', text: 'The report mind you was weak, and it was written in four days.' },
            { id: 'b', text: 'The report was weak. Mind you, it was written in four days.' },
            { id: 'c', text: 'Mind you I wrote the report in four days and it was weak.' }
          ],
          correct: 'b', explain: 'The second sentence adds a fact that makes the criticism softer.' },
        { kind: 'gap-fill', id: 'cp5', sentence: 'In ___ terms, wages haven\'t risen since 2018.',
          answers: ['real'], hint: 'B1+ economics phrase: inflation-adjusted.' },
        { kind: 'mcq', id: 'cp6', prompt: 'Which sentence uses "hold the line" correctly?',
          options: [
            { id: 'a', text: 'We held the line stand up.' },
            { id: 'b', text: 'We held the line on the floor for two years.' },
            { id: 'c', text: 'We held the line on no overtime for two years.' }
          ],
          correct: 'c', explain: 'You hold the line "on" a rule or a standard. Here the rule is no overtime.' },
        { kind: 'gap-fill', id: 'cp7', sentence: '"We blame the audience for not reading what we ___ not to shorten."',
          answers: ['chose'], hint: 'Past of "choose".' },
      ],
    },
    {
      kind: 'production', title: 'Now you',
      intro: '90 seconds speaking or 130 words writing.',
      mode: 'speaking',
      prompt: 'Think of an industry you know (media, education, restaurants, banking, retail…). If sales or attendance there dropped 30% in five years, what would be the "comfortable" explanation industry people would give? What would be the three UNCOMFORTABLE ones that blame the industry itself? Use at least one third conditional and one "that\'s not an X problem — it\'s a Y problem" reframe.',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minSeconds: 90,
    },
  ],
};
