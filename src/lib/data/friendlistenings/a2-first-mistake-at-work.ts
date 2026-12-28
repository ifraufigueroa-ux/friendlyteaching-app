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
      intro: 'Everyone has a "first mistake at work" story. Today Camilo tells us about his — one Tuesday morning at a cafe, when he was nineteen. The story is small. The lesson stayed with him.',
      openQuestions: [
        { id: 'li1', prompt: 'What was your first job? Were you nervous on the first day?' },
        { id: 'li2', prompt: 'Have you made a mistake at work that you still remember? What happened?' },
        { id: 'li3', prompt: 'What makes a good boss when you are new and scared?' },
      ],
    },
    {
      kind: 'vocab', title: 'Key vocabulary', intro: '8 A2 items from the story.',
      items: [
        { id: 'v1', word: 'a cafe',             pos: 'noun',         translation: 'Un café (tienda).',        example: 'I got my first job in a cafe.',       definition: 'a small place where you buy coffee and food' },
        { id: 'v2', word: 'nervous',            pos: 'adjective',    translation: 'Nervioso/a.',               example: 'I was very nervous.',                   soundsLike: 'NUR-vus', definition: 'with a strange feeling before something important' },
        { id: 'v3', word: 'an order',           pos: 'noun',         translation: 'Un pedido.',                example: 'I took all the orders.',                definition: 'what a customer asks for in a restaurant' },
        { id: 'v4', word: 'to mix up',          pos: 'phrasal-verb', translation: 'Confundir / mezclar.',      example: 'I mixed up the papers.',                definition: 'to put things in the wrong order by mistake' },
        { id: 'v5', word: 'angry',              pos: 'adjective',    translation: 'Enojado/a.',               example: 'People were angry.',                     definition: 'with a bad feeling because something is wrong' },
        { id: 'v6', word: 'to lose (a job)',    pos: 'verb',         translation: 'Perder (un trabajo).',       example: 'I thought: I am going to lose my job.', definition: 'to stop having something you had before' },
        { id: 'v7', word: 'safe',               pos: 'adjective',    translation: 'Seguro/a (sin peligro).',   example: 'A good boss makes you feel safe.',       definition: 'without danger or fear' },
        { id: 'v8', word: 'small (= new / junior)', pos: 'adjective', translation: 'Pequeño/a — aquí: nuevo/a, con poca experiencia.', example: 'When you are small.', definition: 'here: new, with little experience, a beginner' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: 'To "mix up" the orders means to…',
          options: [{ id: 'a', text: 'put them in the wrong place' }, { id: 'b', text: 'make hot drinks for people' }, { id: 'c', text: 'read them slowly and well' }],
          correct: 'a', explain: 'Mix up = confuse / scramble.' },
        { kind: 'mcq', id: 'vq2', prompt: '"Safe" is the opposite of…',
          options: [{ id: 'a', text: 'tall' }, { id: 'b', text: 'in danger' }, { id: 'c', text: 'happy' }],
          correct: 'b', explain: 'When you feel safe, you are not afraid. Rosa helps Camilo feel like that.' },
        { kind: 'mcq', id: 'vq3', prompt: 'If you "lose your job", you…',
          options: [{ id: 'a', text: 'get a promotion' }, { id: 'b', text: 'stop having that job' }, { id: 'c', text: 'go on a vacation' }],
          correct: 'b', explain: 'Lose a job = not have it anymore.' },
      ],
    },
    {
      kind: 'prediction', title: 'What will you hear?', intro: 'Guess.',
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
      kind: 'language-awareness', title: 'Notice these expressions', intro: '5 A2 pieces.',
      chunks: [
        { id: 'c1', chunk: 'when I was (age)', category: 'grammar-pattern', gloss: 'Cuando yo tenía (edad).', example: 'When I was nineteen, I got my first job.', notice: '"When + I was + age" — a very common A2 story opener.' },
        { id: 'c2', chunk: 'to be + adjective', category: 'grammar-pattern', gloss: 'Estar + adjetivo (en inglés usamos "to be").', example: 'I was very nervous. People were angry.', notice: 'In English we always use "to be" for feelings. Not "I had nervous".' },
        { id: 'c3', chunk: 'at the same time', category: 'collocation', gloss: 'Al mismo tiempo.', example: 'Ten people came at the same time.', notice: 'A2 fixed phrase, use with "at".' },
        { id: 'c4', chunk: 'I thought: "…"', category: 'grammar-pattern', gloss: 'Yo pensé: "…"', example: 'I thought: "I am going to lose my job."', notice: 'Past of "think" is "thought". Use it to report your inner voice.' },
        { id: 'c5', chunk: 'nobody dies from X', category: 'collocation', gloss: 'Nadie se muere por X. — frase de consuelo informal.', example: 'Nobody dies from a wrong order.', notice: 'A2-friendly way to say "it\'s not the end of the world".' },
      ],
    },
    {
      kind: 'controlled-practice', title: 'Guided practice', intro: 'A2 drills.',
      activities: [
        { kind: 'gap-fill', id: 'cp1', sentence: '___ I was a child, I lived with my grandmother.',
          answers: ['When'], hint: 'A2 story opener.' },
        { kind: 'gap-fill', id: 'cp2', sentence: 'I ___ ten years old when my sister was born.',
          answers: ['was'], hint: 'Past of "to be" with "I".' },
        { kind: 'mcq', id: 'cp3', prompt: 'Which is correct?',
          options: [{ id: 'a', text: 'We arrived at the same place time.' }, { id: 'b', text: 'We arrived at the same time.' }, { id: 'c', text: 'We arrived in the same time.' }],
          correct: 'b', explain: '"At the same time" — fixed phrase.' },
        { kind: 'gap-fill', id: 'cp4', sentence: 'When I saw the bill, I ___: "This is too expensive!"',
          answers: ['thought'], hint: 'Past of "to think".' },
        { kind: 'mcq', id: 'cp5', prompt: 'A friend did something embarrassing. Which A2 line comforts them best?',
          options: [{ id: 'a', text: 'Nobody dies from a small mistake.' }, { id: 'b', text: 'I am going to call the police.' }, { id: 'c', text: 'You should not have done that.' }],
          correct: 'a', explain: 'The A2 "it\'s not the end of the world" line.' },
        { kind: 'gap-fill', id: 'cp6', sentence: 'The students ___ very nervous before the exam.',
          answers: ['were'], hint: 'Past of "to be" with "they".' },
      ],
    },
    {
      kind: 'production', title: 'Now you',
      intro: 'Write about 70 words.',
      mode: 'writing',
      prompt: 'Think of your first job, or your first day at a new school. What were you afraid of? Did you make a mistake? How did it end? Use "When I was X" and "I thought: …".',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minWords: 70,
    },
  ],
};
