// Friendlistenings® — A2 · My first mistake at work
//
// A ~1:30 monologue. Camilo, 25, tells about his first big mistake at
// work and what he learned. A2 — past simple + couldn't + going to.

import type { FLLesson } from '@/types/friendlistenings';

export const lessonA2FirstMistakeAtWork: FLLesson = {
  id:           'a2-first-mistake-at-work',
  title:        'My first mistake at work',
  subtitle:     'A barista tells about his worst Tuesday morning',
  level:        'A2',
  topic:        'Work · growing up · mistakes',
  scenario:     'Camilo was nineteen and new at the cafe. One morning, he mixed up the orders of ten customers. He tells us what happened and what his boss said.',
  estimatedMin: 30,
  tags:         ['work', 'reflection', 'past-simple', 'firsts'],
  createdAt:    '2026-12-19',

  cover: { accent: '#D29B5C', emoji: '💼' },

  audio: {
    speed: 0.7,
    durationSec: 66,
    speakers: [
      { id: 'camilo', displayName: 'Camilo', accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'iP95p4xoKVk53GoZ742B', name: 'Chris', note: 'ElevenLabs · casual US male — reads as a 25-year-old remembering an embarrassing moment. Honest, a bit self-deprecating.' } },
    ],
    script: [
      { speakerId: 'camilo', approxStartSec:  0, text: 'When I was nineteen, I got my first job. In a cafe. I was very nervous. I wanted to do everything perfectly.' },
      { speakerId: 'camilo', approxStartSec: 14, text: 'On the first Tuesday, the cafe was very full. Ten people came at the same time. I took all the orders. I wrote them on paper.' },
      { speakerId: 'camilo', approxStartSec: 27, text: 'Then, I don\'t know how, but I mixed up the papers. A woman got a chocolate cake, but she wanted a vegan salad. A man got coffee with milk, but he wanted tea.' },
      { speakerId: 'camilo', approxStartSec: 43, text: 'People were angry. Not all of them. But some. I was so red. I couldn\'t speak.' },
      { speakerId: 'camilo', approxStartSec: 54, text: 'My boss, Rosa, came. I thought: "I am going to lose my job." But she only said, "Breathe. Ask every person again. Make new orders. It\'s okay."' },
      { speakerId: 'camilo', approxStartSec: 72, text: 'That day, I learned something important. Not about coffee. About people. Nobody dies from a wrong order. And a good boss makes you feel safe when you are small.' },
    ],
  },

  steps: [
    {
      kind: 'lead-in', title: 'Before we start', hookEmoji: '💼',
      slideIntro: "It's Camilo's first job, in a cafe. It's a busy Tuesday morning, and a lot of people want to order at the same time.",
      intro: "It's Camilo's first job, in a cafe. It's a busy Tuesday morning, and a lot of people want to order at the same time. Then something goes wrong. He tells us what happened and what his boss said.",
      openQuestions: [
        { id: 'li1', prompt: 'What was your first job? Were you nervous on the first day?' },
        { id: 'li2', prompt: 'Have you made a mistake at work that you still remember? What happened?' },
        { id: 'li3', prompt: "If a new worker makes a mistake, what should the boss say?" },
      ],
    },
    {
      kind: 'vocab', title: 'Key vocabulary', intro: '8 A2 items from the story.',
      items: [
        { id: 'v1', word: 'a cafe',             pos: 'noun',         translation: 'Un café (tienda).',        example: "We meet at the cafe every Friday.",       definition: 'a small place where you buy coffee and food' },
        { id: 'v2', word: 'nervous',            pos: 'adjective',    translation: 'Nervioso/a.',               example: "I'm nervous about my exam.",                   soundsLike: 'NUR-vus', definition: 'with a strange feeling before something important' },
        { id: 'v3', word: 'an order',           pos: 'noun',         translation: 'Un pedido.',                example: "The waiter forgot my order.",                definition: 'what a customer asks for in a restaurant' },
        { id: 'v4', word: 'to mix up',          pos: 'phrasal-verb', translation: 'Confundir / mezclar.',      example: "I always mix up their names.",                definition: 'to put things in the wrong order by mistake' },
        { id: 'v5', word: 'angry',              pos: 'adjective',    translation: 'Enojado/a.',               example: "My neighbour is angry about the noise.",                     definition: 'with a bad feeling because something is wrong' },
        { id: 'v6', word: 'to lose (a job)',    pos: 'verb',         translation: 'Perder (un trabajo).',       example: "She doesn't want to lose her job.", definition: 'to stop having something you had before' },
        { id: 'v7', word: 'safe',               pos: 'adjective',    translation: 'Seguro/a (sin peligro).',   example: "This street is safe at night.",       definition: 'without danger or fear' },
        { id: 'v8', word: 'small (= new / junior)', pos: 'adjective', translation: 'Pequeño/a — aquí: nuevo/a, con poca experiencia.', example: "I felt small on my first day at university.", definition: 'here: new, with little experience, a beginner' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: "To \"mix up\" two names means to…",
          options: [{ id: 'a', text: "say one name when you mean the other" }, { id: 'b', text: "write the two names on paper" }, { id: 'c', text: "read the two names slowly and well" }],
          correct: 'a', explain: 'Mix up = confuse / scramble.' },
        { kind: 'mcq', id: 'vq2', prompt: '"Safe" is the opposite of…',
          options: [{ id: 'a', text: 'tall' }, { id: 'b', text: 'in danger' }, { id: 'c', text: 'happy' }],
          correct: 'b', explain: "When you feel safe, you are not afraid." },
        { kind: 'mcq', id: 'vq3', prompt: 'If you "lose your job", you…',
          options: [{ id: 'a', text: 'get a promotion' }, { id: 'b', text: 'stop having that job' }, { id: 'c', text: 'go on a vacation' }],
          correct: 'b', explain: 'Lose a job = not have it anymore.' },
      ],
    },
    {
      kind: 'prediction', title: 'What will you hear?', intro: "Camilo is new, and the cafe is full. Guess what happens next.",
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'How will Camilo\'s boss probably react?',
          options: [{ id: 'a', text: 'she will be very angry and fire him' }, { id: 'b', text: 'she will stay calm and help him fix it' }, { id: 'c', text: 'she won\'t notice' }],
          correct: 'b', explain: 'The story is about a good boss.' },
        { kind: 'mcq', id: 'p2', prompt: 'At the end, what does Camilo think the lesson is about?',
          options: [{ id: 'a', text: 'coffee technique' }, { id: 'b', text: 'people and safety, not the mistake itself' }, { id: 'c', text: 'arriving early to work' }],
          correct: 'b', explain: 'The real lesson is about his boss.' },
      ],
    },
    {
      kind: 'gist', title: 'Listen for the big picture', intro: 'One listen.',
      listenFor: ['Camilo\'s age', 'What he did wrong', 'What his boss said'],
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'How old was Camilo?',
          options: [{ id: 'a', text: '19' }, { id: 'b', text: '25' }, { id: 'c', text: '15' }],
          correct: 'a', explain: 'Camilo says "When I was nineteen, I got my first job."' },
        { kind: 'mcq', id: 'g2', prompt: 'What did Camilo do wrong?',
          options: [{ id: 'a', text: 'He broke the coffee machine.' }, { id: 'b', text: 'He mixed up the orders.' }, { id: 'c', text: 'He arrived late to work.' }],
          correct: 'b', explain: 'The main action of the story.' },
        { kind: 'true-false', id: 'g3', prompt: 'Rosa, his boss, told him to breathe and fix the orders calmly.',
          correct: 'T', explain: 'Verbatim.' },
        { kind: 'mcq', id: 'g4', prompt: 'What is Camilo\'s final line about?',
          options: [{ id: 'a', text: 'a good boss makes you feel safe when you are small' }, { id: 'b', text: 'you should never work in a cafe' }, { id: 'c', text: 'coffee is more complicated than it looks' }],
          correct: 'a', explain: 'He says "Nobody dies from a wrong order", and then he talks about good bosses.' },
      ],
      allowTranscript: false,
    },
    {
      kind: 'detail', title: 'Listen for the details', intro: 'Second listen.', allowTranscript: true,
      questions: [
        { kind: 'gap-fill', id: 'd1', sentence: 'On the Tuesday morning, ___ people came at the same time.',
          answers: ['ten'], alts: [['10']], hint: 'Exact number.' },
        { kind: 'mcq', id: 'd2', prompt: 'What did the woman want?',
          options: [{ id: 'a', text: 'a vegan salad' }, { id: 'b', text: 'a chocolate cake' }, { id: 'c', text: 'coffee with milk' }],
          correct: 'a', explain: 'She got a chocolate cake, "but she wanted a vegan salad".' },
        { kind: 'gap-fill', id: 'd3', sentence: 'His boss\'s name is ___.',
          answers: ['Rosa'], hint: 'A proper noun.' },
        { kind: 'true-false', id: 'd4', prompt: 'Camilo thought he was going to lose his job.',
          correct: 'T', explain: 'He says it directly.' },
        { kind: 'mcq', id: 'd5', prompt: 'How old was Camilo when he got his first job?',
          options: [{ id: 'a', text: 'twenty-nine' },
            { id: 'b', text: 'twelve' },
            { id: 'c', text: 'nineteen' }
          ],
          correct: 'c', explain: '"When I was nineteen, I got my first job."' },
        { kind: 'gap-fill', id: 'd6', sentence: 'Rosa told Camilo: "Breathe. Ask every person again. Make new ___."',
          answers: ['orders'], hint: 'The word for what customers ask for in a cafe.' },
      ],
    },
    {
      kind: 'language-awareness', title: 'Notice these expressions', intro: 'Five expressions from the conversation that you can reuse.',
      chunks: [
        { id: 'c3', chunk: 'at the same time', category: 'collocation', gloss: 'Al mismo tiempo.', example: 'Ten people came at the same time.', notice: 'A2 fixed phrase, use with "at".' },
        { id: 'c5', chunk: 'nobody dies from X', category: 'collocation', gloss: 'Nadie se muere por X. — frase de consuelo informal.', example: 'Nobody dies from a wrong order.', notice: 'A2-friendly way to say "it\'s not the end of the world".' },
        {
          id:       'c11',
          chunk:    'to mix up (things)',
          category: 'phrasal-verb',
          gloss:    'Confundir, mezclar por error',
          example:  'I mixed up the papers.',
          notice:   'You put things in the wrong order or take one for another: "I mixed up the names."',
        },
        {
          id:       'c12',
          chunk:    'to take an order',
          category: 'collocation',
          gloss:    'Tomar un pedido',
          example:  'I took all the orders.',
          notice:   'In a cafe or restaurant, the waiter takes your order. Then they bring your food.',
        },
        {
          id:       'c13',
          chunk:    'to lose my job',
          category: 'collocation',
          gloss:    'Perder el trabajo',
          example:  'I am going to lose my job.',
          notice:   'We say "get a job" for the start and "lose a job" for the end.',
        },
      ],
    },
    {
      kind: 'controlled-practice', title: 'Guided practice', intro: 'Use the expressions from Step 6 in short tasks.',
      activities: [
        { kind: 'mcq', id: 'cp3', prompt: 'Which is correct?',
          options: [{ id: 'a', text: 'We arrived at the same place time.' }, { id: 'b', text: 'We arrived at the same time.' }, { id: 'c', text: 'We arrived in the same time.' }],
          correct: 'b', explain: '"At the same time" — fixed phrase.' },
        { kind: 'mcq', id: 'cp5', prompt: 'A friend did something embarrassing. Which A2 line comforts them best?',
          options: [{ id: 'a', text: 'Nobody dies from a small mistake.' }, { id: 'b', text: 'I am going to call the police.' }, { id: 'c', text: 'You should not have done that.' }],
          correct: 'a', explain: 'The A2 "it\'s not the end of the world" line.' },
        {
          kind:     'gap-fill',
          id:       'cp7',
          sentence: 'The twins look the same. I always mix ___ their names.',
          answers:  ['up'],
          hint:     'It completes the expression for "confundir".',
        },
        {
          kind:     'gap-fill',
          id:       'cp8',
          sentence: 'The waiter came to our table to ___ our order.',
          answers:  ['take'],
          hint:     'The verb we use with "order".',
        },
        {
          kind: 'mcq',
          id: 'cp9',
          prompt: 'The shop closed last month and Ana worked there. What happened?',
          options: [
            { id: 'a', text: 'She got her job.' },
            { id: 'b', text: 'She took her job.' },
            { id: 'c', text: 'She lost her job.' }
          ],
          correct: 'c',
          explain: 'When your work ends and you didn\'t want it, you lose your job.',
        },
        {
          kind:     'gap-fill',
          id:       'cp10',
          sentence: 'Two people spoke at the same ___.',
          answers:  ['time'],
          hint:     'At one moment, together.',
        },
      ],
    },
    {
      kind: 'production', title: 'Now you',
      intro: 'Write about 70 words.',
      mode: 'writing',
      prompt: 'Think of your first job, or your first day at a new school. Did you make a mistake? What happened? How did it end? Write about 70 words. Use at least 3 of: "mix up", "at the same time", "take an order", "lose my job", "nobody dies from…".',
      targetChunks: ['c3', 'c5', 'c11', 'c12', 'c13'],
      minWords: 70,
    },
  ],
};
