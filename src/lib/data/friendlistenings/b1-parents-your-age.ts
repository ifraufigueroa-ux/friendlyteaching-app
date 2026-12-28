// Friendlistenings® — B1 · When your parents were your age
//
// A ~2:00 casual conversation between two friends at a park bench.
// Diego, 32, has been reading old family letters. He tells Sofía
// about what his dad was doing at thirty-two — already married, first
// kid, a factory job. Sofía pushes back: it's a different world,
// different rules. Where do we stop comparing?
//
// CEFR: B1 — past simple (reg + irreg), present perfect ("have you
// ever… / I've been thinking"), first conditional, basic modals
// (can/could/would/should), some common phrasal verbs (grow up,
// move out, think about, catch up with). Keep sentences clean. No
// inversion, no cleft, no idioms opaque at B1.

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB1ParentsYourAge: FLLesson = {
  id:           'b1-parents-your-age',
  title:        'When your parents were your age',
  subtitle:     'Two friends compare generations on a park bench',
  level:        'B1',
  topic:        'Generations · life milestones · comparison',
  scenario:     'Diego has been reading old family letters and is a bit shaken by how much his dad had done at his age. Sofía pushes back — it\'s a different world, a different clock.',
  estimatedMin: 35,
  tags:         ['generations', 'reflection', 'present-perfect', 'first-conditional'],
  createdAt:    '2026-12-18',

  cover: {
    accent: '#6B9B7E',
    emoji:  '👴',
  },

  audio: {
    durationSec: 96,
    speakers: [
      {
        id: 'diego',  displayName: 'Diego',  accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'nPczCjzI2devNBz1zQrb', name: 'Brian', note: 'ElevenLabs · deep US male — reads as a 32-year-old thinking out loud with a friend. Steady, a little reflective.' },
      },
      {
        id: 'sofia',  displayName: 'Sofía',  accent: 'US', gender: 'f',
        suggestedVoice: { voiceId: 'cgSgspJ2msm6clMCkdW9', name: 'Jessica', note: 'ElevenLabs · expressive US female — warm, pushes back without being harsh. Classic "good friend" register.' },
      },
    ],
    script: [
      { speakerId: 'diego', approxStartSec:   0, text: 'Sofi, I was reading some old family letters last weekend. My mom gave me a box. And honestly, I\'ve been thinking about them all week.' },
      { speakerId: 'sofia', approxStartSec:  10, text: 'Letters? Like real letters, on paper? From who?' },
      { speakerId: 'diego', approxStartSec:  15, text: 'From my dad. From when he was my age. He was thirty-two. He already had two kids — my sister and me. He worked at the factory. He had this small apartment, and he was saving money to buy a car.' },
      { speakerId: 'sofia', approxStartSec:  31, text: 'Okay, and what are you thinking?' },
      { speakerId: 'diego', approxStartSec:  35, text: 'I\'m thirty-two now. I don\'t have kids. I don\'t own anything. I\'ve changed jobs four times in six years. And I thought — what\'s wrong with me?' },
      { speakerId: 'sofia', approxStartSec:  47, text: 'Diego, come on. Nothing is wrong with you. What was the rent on that small apartment in the letters?' },
      { speakerId: 'diego', approxStartSec:  56, text: 'I don\'t remember the number, but… cheap. Really cheap.' },
      { speakerId: 'sofia', approxStartSec:  60, text: 'Exactly. Your dad bought a car on a factory salary. Could you do that today? I couldn\'t.' },
      { speakerId: 'diego', approxStartSec:  67, text: 'I know, I know. But it\'s not only about the money. He was sure of everything. The job, the family, the city. I\'m still not sure.' },
      { speakerId: 'sofia', approxStartSec:  78, text: 'Was he sure? Or did he just not have a choice? Think about it. If my mom had options at twenty-five, she wouldn\'t have stayed in the same town for forty years.' },
      { speakerId: 'diego', approxStartSec:  93, text: 'That\'s a fair point.' },
      { speakerId: 'sofia', approxStartSec:  96, text: 'I think your dad was doing his best with the rules he had. You\'re doing your best with the rules you have. The rules are not the same.' },
      { speakerId: 'diego', approxStartSec: 106, text: 'So you\'re saying I should stop comparing?' },
      { speakerId: 'sofia', approxStartSec: 110, text: 'I\'m saying compare the problem, not the score. You and your dad were both trying to build something. That\'s the same. Everything else is just the year on the calendar.' },
    ],
  },

  steps: [
    {
      kind:      'lead-in',
      title:     'Before we start',
      intro:     'A lot of people, at some point, start comparing their life to their parents\' life at the same age. Today, Diego has been reading old letters and he\'s not feeling great about the comparison. His friend Sofía has a different view.',
      hookEmoji: '👴',
      openQuestions: [
        { id: 'li1', prompt: 'At your age, what was your mom or your dad doing? Do you know?' },
        { id: 'li2', prompt: 'Is it fair to compare your life with your parents\' life? Why or why not?' },
        { id: 'li3', prompt: 'If you could ask your parents one question about when they were your age, what would it be?', hint: 'It can be big ("were you scared?") or small ("what was your favorite song?").' },
      ],
    },

    {
      kind:  'vocab',
      title: 'Key vocabulary',
      intro: '8 words and expressions from the conversation.',
      items: [
        { id: 'v1', word: 'to compare',           pos: 'verb',         translation: 'Comparar.',                                      example: 'He compared his life with his dad\'s life.',  definition: 'to look at two things and see the differences' },
        { id: 'v2', word: 'a choice',             pos: 'noun',         translation: 'Una opción, una elección.',                      example: 'My mom didn\'t have a choice.',               definition: 'the option to decide between two or more things' },
        { id: 'v3', word: 'to be sure',           pos: 'phrase',       translation: 'Estar seguro/a.',                                example: 'I\'m still not sure about my job.',           definition: 'to have no doubt' },
        { id: 'v4', word: 'to own',               pos: 'verb',         translation: 'Poseer, ser dueño/a de.',                        example: 'I don\'t own anything.',                      definition: 'to have something as your property' },
        { id: 'v5', word: 'a rule',               pos: 'noun',         translation: 'Una regla.',                                     example: 'The rules are not the same now.',             definition: 'a statement about what you can or cannot do' },
        { id: 'v6', word: 'to do your best',      pos: 'phrase',       translation: 'Hacer lo mejor que puedas.',                     example: 'He was doing his best.',                      definition: 'to try as hard as you can' },
        { id: 'v7', word: 'a fair point',         pos: 'phrase',       translation: 'Un buen argumento, tienes razón en eso.',        example: 'That\'s a fair point.',                       definition: 'something true that the other person said' },
        { id: 'v8', word: 'to catch up (with)',   pos: 'phrasal-verb', translation: 'Ponerse al día (con alguien).',                   example: 'We catch up every Sunday.',                    definition: 'to meet a friend and tell each other news' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: 'If you say "That\'s a fair point," you mean…',
          options: [{ id: 'a', text: 'I disagree with you completely' },
{ id: 'b', text: 'you are right about that part' },
{ id: 'c', text: 'I don\'t understand your idea' }
          ],
          correct: 'b', explain: '"A fair point" = a good argument from the other person.' },
        { kind: 'mcq', id: 'vq2', prompt: 'To "own" something means to…',
          options: [{ id: 'a', text: 'pay to use it every month' },
{ id: 'b', text: 'borrow it from a friend' },
{ id: 'c', text: 'have it as your property' }
          ],
          correct: 'c', explain: 'If you own a house, the house is yours.' },
        { kind: 'mcq', id: 'vq3', prompt: 'If I say "I didn\'t have a choice", it means…',
          options: [{ id: 'a', text: 'I chose very carefully' },
{ id: 'b', text: 'there was only one option' },
{ id: 'c', text: 'I needed some more time' }
          ],
          correct: 'b', explain: 'No choice = no real option to decide.' },
      ],
    },

    {
      kind:  'prediction',
      title: 'What will you hear?',
      intro: 'You know Diego and Sofía meet to talk. Before you listen, make a guess.',
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'Who will defend the "things are different now" idea?',
          options: [{ id: 'a', text: 'Diego' },
{ id: 'b', text: 'Sofía' },
{ id: 'c', text: 'both agree from the start' }
          ],
          correct: 'b', explain: 'Diego starts worried about the comparison. Sofía is the one who pushes back.' },
        { kind: 'mcq', id: 'p2', prompt: 'What will Diego probably feel at the beginning?',
          options: [{ id: 'a', text: 'proud of himself' },
{ id: 'b', text: 'a little worried about his life' },
{ id: 'c', text: 'angry with his dad' }
          ],
          correct: 'b', explain: 'He feels something is "wrong" with him for not having what his dad had.' },
      ],
    },

    {
      kind:  'gist',
      title: 'Listen for the big picture',
      intro: 'One listen, no pausing. Focus on the main idea of each person.',
      listenFor: ['What Diego was reading', 'Why he feels strange about it', 'What Sofía says to push back'],
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'What did Diego read?',
          options: [{ id: 'a', text: 'old family letters from his dad' },
{ id: 'b', text: 'an article about generations' },
{ id: 'c', text: 'his dad\'s diary' }
          ],
          correct: 'a', explain: '"My mom gave me a box… letters… from my dad."' },
        { kind: 'mcq', id: 'g2', prompt: 'At thirty-two, Diego\'s dad was already…',
          options: [{ id: 'a', text: 'a traveler with no fixed home' },
{ id: 'b', text: 'rich, and famous in his town' },
{ id: 'c', text: 'a father with a factory job' }
          ],
          correct: 'c', explain: 'Diego says "He already had two kids" and "He worked at the factory."' },
        { kind: 'true-false', id: 'g3', prompt: 'Sofía says Diego and his dad had the same rules.',
          correct: 'F', explain: 'She says the opposite: "The rules are not the same."' },
        { kind: 'mcq', id: 'g4', prompt: 'How does Sofía end the conversation?',
          options: [{ id: 'a', text: 'Compare the problem, not the score.' },
{ id: 'b', text: 'Call your dad tonight and ask him.' },
{ id: 'c', text: 'Life was easier before, for everyone.' }
          ],
          correct: 'a', explain: 'Sofía says "I\'m saying compare the problem, not the score." Both were trying to build something.' },
      ],
      allowTranscript: false,
    },

    {
      kind:  'detail',
      title: 'Listen for the details',
      intro: 'Second listen. Transcript is on if you need it.',
      allowTranscript: true,
      questions: [
        { kind: 'gap-fill', id: 'd1', sentence: 'Diego has changed jobs ___ times in six years.',
          answers: ['four'], alts: [['4']], hint: 'He says the exact number.' },
        { kind: 'mcq', id: 'd2', prompt: 'When Sofía asks about the rent in the letters, Diego says…',
          options: [{ id: 'a', text: 'it was cheap, but he forgot the number' },
{ id: 'b', text: 'it was about two thousand dollars a month' },
{ id: 'c', text: 'his dad did not pay any rent there' }
          ],
          correct: 'a', explain: '"I don\'t remember the number, but… cheap. Really cheap."' },
        { kind: 'gap-fill', id: 'd3', sentence: 'Sofía says: "If my mom had options at ___, she wouldn\'t have stayed in the same town for forty years."',
          answers: ['25'], alts: [['twenty-five']], hint: 'An age mentioned in the second conditional sentence.' },
        { kind: 'true-false', id: 'd4', prompt: 'Diego says his dad was "sure of everything".',
          correct: 'T', explain: '"He was sure of everything. The job, the family, the city."' },
        { kind: 'mcq', id: 'd5', prompt: 'What does Sofía mean by "compare the problem, not the score"?',
          options: [
            { id: 'a', text: 'Think about the problem more than about the person.' },
            { id: 'b', text: 'Look at what you both tried to do, not at the numbers.' },
            { id: 'c', text: 'Always try to get a better score than your parents did.' }
          ],
          correct: 'b', explain: 'She wants him to see they were both "trying to build something".' },
        { kind: 'gap-fill', id: 'd6', sentence: 'Diego\'s dad worked at the ___.',
          answers: ['factory'], hint: 'A place where things are made or assembled.' },
      ],
    },

    {
      kind:  'language-awareness',
      title: 'Notice these expressions',
      intro: 'Five B1 pieces from the conversation. These are high-frequency structures you can reuse.',
      chunks: [
        {
          id: 'c1', chunk: 'I\'ve been thinking (about …)',
          category: 'grammar-pattern',
          gloss: 'He estado pensando (en…).',
          example: 'I\'ve been thinking about them all week.',
          notice: 'Present perfect continuous: "have / has + been + verb-ing". We use it for things that started some days ago and continue now.',
        },
        {
          id: 'c2', chunk: 'what\'s wrong with (me / this)?',
          category: 'collocation',
          gloss: '¿Qué me pasa? / ¿Qué está mal conmigo?',
          example: 'What\'s wrong with me?',
          notice: 'Common B1 self-doubt expression. The structure is "what\'s wrong with + pronoun/noun".',
        },
        {
          id: 'c3', chunk: 'if + past, would + base verb',
          category: 'grammar-pattern',
          gloss: 'Condicional 2: hablar de situaciones imaginarias.',
          example: 'If my mom had options, she wouldn\'t have stayed.',
          notice: 'We use the second conditional for imagined past or present situations. "If I HAD time, I WOULD help you."',
        },
        {
          id: 'c4', chunk: 'that\'s a fair point',
          category: 'discourse-marker',
          gloss: 'Tienes razón en eso. / Es un buen argumento.',
          example: 'That\'s a fair point.',
          notice: 'Use this to accept something true the other person said — without agreeing with everything.',
        },
        {
          id: 'c5', chunk: 'doing (one\'s) best',
          category: 'collocation',
          gloss: 'Hacer lo mejor que puedas.',
          example: 'Your dad was doing his best with the rules he had.',
          notice: 'Common B1 phrase of empathy. "She\'s doing her best." / "I did my best."',
        },
      ],
    },

    {
      kind:  'controlled-practice',
      title: 'Guided practice',
      intro: 'Short drills. All reuse the structures you just saw.',
      activities: [
        { kind: 'gap-fill', id: 'cp1', sentence: 'I\'ve ___ thinking about this problem all morning.',
          answers: ['been'], hint: 'Present perfect continuous: "have/has + ___ + verb-ing".' },
        { kind: 'mcq', id: 'cp2', prompt: 'Which sentence is a correct second conditional?',
          options: [
            { id: 'a', text: 'If I will have time, I would call her.' },
            { id: 'b', text: 'If I had time, I would call her.' },
            { id: 'c', text: 'If I had time, I will call her.' }
          ],
          correct: 'b', explain: 'Second conditional: "if + past, would + base verb".' },
        { kind: 'gap-fill', id: 'cp3', sentence: 'That\'s a fair ___ — I hadn\'t thought about it that way.',
          answers: ['point'], hint: 'The word that completes the expression Sofía uses.' },
        { kind: 'mcq', id: 'cp4', prompt: 'If a friend says "I don\'t know, what\'s wrong with me?", what are they expressing?',
          options: [{ id: 'a', text: 'they feel bad about themselves' },
{ id: 'b', text: 'they are sick and need a doctor' },
{ id: 'c', text: 'they want you to leave them alone' }
          ],
          correct: 'a', explain: 'It\'s a B1 way of expressing self-doubt — they probably want you to listen.' },
        { kind: 'gap-fill', id: 'cp5', sentence: 'She may not be perfect, but she\'s ___ her best.',
          answers: ['doing'], hint: '"___ your best" = trying hard.' },
        { kind: 'mcq', id: 'cp6', prompt: 'Which one uses present perfect continuous correctly?',
          options: [
            { id: 'a', text: 'I have reading this book for a week.' },
            { id: 'b', text: 'I have been read this book for a week.' },
            { id: 'c', text: 'I have been reading this book for a week.' }
          ],
          correct: 'c', explain: 'Structure: have/has + been + verb-ing.' },
        { kind: 'gap-fill', id: 'cp7', sentence: 'If I ___ enough money, I would buy a house in the countryside.',
          answers: ['had'], hint: 'Second conditional: the "if" part uses the past simple.' },
      ],
    },

    {
      kind:         'production',
      title:        'Now you',
      intro:        'Imagine you are telling a friend about this. Speak for 60–90 seconds.',
      mode:         'speaking',
      prompt:       'Think about ONE of your parents at YOUR age. What were they doing? What was one thing they had that you don\'t, and one thing you have that they didn\'t? End with: do you think you have it easier or harder than them, and why? Use the second conditional at least once.',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minSeconds:   60,
    },
  ],
};
