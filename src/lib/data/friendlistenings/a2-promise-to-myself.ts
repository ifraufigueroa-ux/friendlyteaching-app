// Friendlistenings® — A2 · A promise I made to myself
//
// A ~1:30 solo monologue. Marta, around 30, remembers a promise she
// made herself when she was eighteen: she wrote three things on a
// paper and put it in a book. Ten years later she finds the paper
// again. She tells us which promise she kept, which one she broke,
// and which one she just forgot — and what she thinks about it now.
//
// CEFR calibration: A2 — past simple (reg + 15 irreg commonly taught),
// present simple, "going to" for plans. NO present perfect, NO
// conditionals beyond "if I remember". Short sentences, concrete nouns,
// emotional vocab stays at A2 (happy / sad / proud / sorry).

import type { FLLesson } from '@/types/friendlistenings';

export const lessonA2PromiseToMyself: FLLesson = {
  id:           'a2-promise-to-myself',
  title:        'A promise I made to myself',
  subtitle:     'A woman finds a note she wrote 10 years ago',
  level:        'A2',
  topic:        'Memory · personal growth · promises',
  scenario:     'Marta tells us about a promise she made herself when she was eighteen, and what happened ten years later when she found the note again.',
  estimatedMin: 30,
  tags:         ['reflection', 'growth', 'memory', 'past-simple'],
  createdAt:    '2026-12-18',

  cover: {
    accent: '#C97B86',
    emoji:  '📝',
  },

  audio: {
    speed: 0.83,
    durationSec: 78,
    speakers: [
      {
        id: 'marta', displayName: 'Marta', accent: 'US', gender: 'f',
        suggestedVoice: {
          voiceId: 'XrExE9yKIg1WjnnlVkGX',
          name: 'Matilda',
          note: 'ElevenLabs · warm friendly female, upbeat but clear pace — reads as a 30-year-old woman telling a short personal story at A2 speed.',
        },
      },
    ],
    script: [
      { speakerId: 'marta', approxStartSec:   0, text: 'Last Sunday, I opened an old book. Inside, I found a small paper. It was a note from me, to me. I wrote it when I was eighteen.' },
      { speakerId: 'marta', approxStartSec:  17, text: 'On the paper, I wrote three promises. Three things I wanted to do before I was thirty. The paper was yellow and the letters were small. I remember that day. I was in my room, and I felt very sure of everything.' },
      { speakerId: 'marta', approxStartSec:  38, text: 'The first promise was easy. I wrote: "Learn to drive." I learned at twenty-two. Not bad.' },
      { speakerId: 'marta', approxStartSec:  48, text: 'The second promise was harder. I wrote: "Write a book." I did not write a book. I started one, but I never finished it. I think I was not ready.' },
      { speakerId: 'marta', approxStartSec:  62, text: 'The third promise was strange. I wrote: "Call my grandmother every Sunday." I forgot it completely. For ten years, I just forgot.' },
      { speakerId: 'marta', approxStartSec:  76, text: 'So, I called her last Sunday. She was happy. And I think, maybe, promises are not for the future. Maybe they are messages. From the person you were, to the person you are now.' },
    ],
  },

  steps: [
    // ─── Step 1 · Lead-in ─────────────────────────────────────
    {
      kind:      'lead-in',
      title:     'Before we start',
      intro:     'Think about a promise. A promise is something you say you will do. Sometimes we make promises to other people. Sometimes we make promises to ourselves. Today, Marta tells us a short story about three promises she made when she was eighteen — and what happened ten years later.',
      hookEmoji: '📝',
      openQuestions: [
        { id: 'li1', prompt: 'When you were younger, did you have plans for your future? Can you remember one?' },
        { id: 'li2', prompt: 'Is it easy or difficult to keep a promise to yourself? Why?' },
        { id: 'li3', prompt: 'What is one small promise you want to make to yourself this month?', hint: 'It can be very small — "I will read ten minutes a day", "I will call my mom every week".' },
      ],
    },

    // ─── Step 2 · Vocab ───────────────────────────────────────
    {
      kind:  'vocab',
      title: 'Key vocabulary',
      intro: 'These are 8 words from the story. Learn them before you listen.',
      items: [
        { id: 'v1', word: 'a promise',    pos: 'noun',      translation: 'Una promesa — algo que dices que vas a hacer.',       example: 'I made a promise to my friend.',             soundsLike: 'PRO-miss',   definition: 'something you say you will do' },
        { id: 'v2', word: 'to keep (a promise)', pos: 'verb', translation: 'Cumplir (una promesa).',                             example: 'I kept my promise to call her.',             definition: 'to do the thing you said you would do' },
        { id: 'v3', word: 'to forget',    pos: 'verb',      translation: 'Olvidar. (Pasado: forgot)',                            example: 'I forgot her birthday last year.',           soundsLike: 'for-GET',    definition: 'to not remember' },
        { id: 'v4', word: 'a note',       pos: 'noun',      translation: 'Una nota — un papel pequeño con un mensaje corto.',   example: 'She wrote me a note.',                        definition: 'a short message on paper' },
        { id: 'v5', word: 'to feel sure', pos: 'phrase',    translation: 'Sentirse seguro/a.',                                   example: 'I felt sure of my decision.',                 definition: 'to have no doubt about something' },
        { id: 'v6', word: 'ready',        pos: 'adjective', translation: 'Listo/a, preparado/a.',                                example: 'I was not ready to write a book.',            soundsLike: 'RED-ee',     definition: 'prepared to do something' },
        { id: 'v7', word: 'strange',      pos: 'adjective', translation: 'Extraño/a, raro/a.',                                   example: 'That was a strange idea.',                    soundsLike: 'STRAYNJ',    definition: 'unusual, not normal' },
        { id: 'v8', word: 'a message',    pos: 'noun',      translation: 'Un mensaje.',                                          example: 'Her note was a message from the past.',      definition: 'words someone sends or writes to another person' },
      ],
      quiz: [
        {
          kind: 'mcq', id: 'vq1',
          prompt: 'If you "keep a promise", you…',
          options: [
            { id: 'a', text: 'forget what you said' },
            { id: 'b', text: 'change your plan' },
            { id: 'c', text: 'do what you said' }
          ],
          correct: 'c',
          explain: 'To keep a promise = to actually do what you promised.',
        },
        {
          kind: 'mcq', id: 'vq2',
          prompt: '"A note" is…',
          options: [
            { id: 'a', text: 'a long book with many pages' },
            { id: 'b', text: 'a song for a special day' },
            { id: 'c', text: 'a short message on paper' }
          ],
          correct: 'c',
          explain: 'A note = a short written message.',
        },
        {
          kind: 'mcq', id: 'vq3',
          prompt: 'If something is "strange", it is…',
          options: [
            { id: 'a', text: 'normal and common' },
            { id: 'b', text: 'unusual, not normal' },
            { id: 'c', text: 'very big' }
          ],
          correct: 'b',
          explain: '"Strange" is the opposite of "normal". Marta uses it for the third promise.',
        },
      ],
    },

    // ─── Step 3 · Prediction ─────────────────────────────────
    {
      kind:  'prediction',
      title: 'What will you hear?',
      intro: 'You know Marta found an old note with three promises. Before you press play, try to guess.',
      questions: [
        {
          kind: 'mcq', id: 'p1',
          prompt: 'How many of her three promises do you think she kept?',
          options: [
            { id: 'a', text: 'none of them' },
            { id: 'b', text: 'all three' },
            { id: 'c', text: 'only one' }
          ],
          correct: 'c',
          explain: 'She kept one promise, started another, and forgot the third.',
        },
        {
          kind: 'mcq', id: 'p2',
          prompt: 'How does Marta probably feel at the end of the story?',
          options: [
            { id: 'a', text: 'surprised and thinking' },
            { id: 'b', text: 'she wants to throw the note away' },
            { id: 'c', text: 'angry with herself' }
          ],
          correct: 'a',
          explain: 'She is surprised, and she thinks about what the note means — not angry.',
        },
      ],
    },

    // ─── Step 4 · Gist ────────────────────────────────────────
    {
      kind:  'gist',
      title: 'Listen for the big picture',
      intro: 'Listen one time. Don\'t worry about every word. Focus on the three promises.',
      listenFor: [
        'What were the three promises?',
        'Which promise did Marta keep?',
        'What does she say at the end?',
      ],
      questions: [
        {
          kind: 'mcq', id: 'g1',
          prompt: 'How old was Marta when she wrote the note?',
          options: [
            { id: 'a', text: '22' },
            { id: 'b', text: '15' },
            { id: 'c', text: '18' }
          ],
          correct: 'c',
          explain: '"I wrote it when I was eighteen."',
        },
        {
          kind: 'mcq', id: 'g2',
          prompt: 'The three promises were about…',
          options: [
            { id: 'a', text: 'her job, her family and her health' },
            { id: 'b', text: 'her school, her friends and travel' },
            { id: 'c', text: 'driving, a book and her grandmother' }
          ],
          correct: 'c',
          explain: 'Drive, write a book, call grandmother every Sunday.',
        },
        {
          kind: 'true-false', id: 'g3',
          prompt: 'At the end, Marta thinks a promise is like a message from your past self.',
          correct: 'T',
          explain: '"Maybe they are messages. From the person you were, to the person you are now."',
        },
      ],
      allowTranscript: false,
    },

    // ─── Step 5 · Detail ──────────────────────────────────────
    {
      kind:  'detail',
      title: 'Listen for the details',
      intro: 'Now listen again. This time, pay attention to the small details — numbers, words she uses.',
      allowTranscript: true,
      questions: [
        {
          kind: 'mcq', id: 'd1',
          prompt: 'Where did Marta find the note?',
          options: [
            { id: 'a', text: 'inside an old book' },
            { id: 'b', text: 'in her mom\'s house' },
            { id: 'c', text: 'in her bag' }
          ],
          correct: 'a',
          explain: '"I opened an old book. Inside, I found a small paper."',
        },
        {
          kind: 'gap-fill', id: 'd2',
          sentence: 'Marta learned to drive at ___ years old.',
          answers: ['22'], alts: [['twenty-two', 'twentytwo']],
          hint: 'She wrote "Learn to drive" and she says the exact age in the story.',
        },
        {
          kind: 'mcq', id: 'd3',
          prompt: 'About the book she wanted to write, Marta says:',
          options: [
            { id: 'a', text: 'she wrote it and she is proud' },
            { id: 'b', text: 'she started one but she never finished it' },
            { id: 'c', text: 'she decided she does not like writing' }
          ],
          correct: 'b',
          explain: '"I started one, but I never finished it. I think I was not ready."',
        },
        {
          kind: 'gap-fill', id: 'd4',
          sentence: 'The third promise was to call her ___ every Sunday.',
          answers: ['grandmother'], alts: [['grandma']],
          hint: 'A family member — the mother of your mother or father.',
        },
        {
          kind: 'true-false', id: 'd5',
          prompt: 'Marta called her grandmother last Sunday.',
          correct: 'T',
          explain: '"So, I called her last Sunday. She was happy."',
        },
        {
          kind: 'mcq', id: 'd6',
          prompt: 'Why did Marta not finish the book?',
          options: [
            { id: 'a', text: 'She lost all the pages.' },
            { id: 'b', text: 'She was not ready.' },
            { id: 'c', text: 'Her teacher said no.' }
          ],
          correct: 'b',
          explain: '"I started one, but I never finished it. I think I was not ready."',
        },
      ],
    },

    // ─── Step 6 · Language awareness ──────────────────────────
    {
      kind:  'language-awareness',
      title: 'Notice these expressions',
      intro: 'These are five useful A2 pieces from the story. Notice how Marta uses them.',
      chunks: [
        {
          id:       'c1',
          chunk:    'I was eighteen (when)',
          category: 'grammar-pattern',
          gloss:    'Yo tenía dieciocho (años) (cuando).',
          example:  'I wrote it when I was eighteen.',
          notice:   'In English, we use "I was + age" (not "I had"). "I was 18", "She was 22".',
        },
        {
          id:       'c2',
          chunk:    'to make a promise',
          category: 'collocation',
          gloss:    'Hacer una promesa.',
          example:  'I made three promises when I was young.',
          notice:   'We MAKE a promise, we don\'t "do" or "say" a promise. The past is "I MADE a promise".',
        },
        {
          id:       'c3',
          chunk:    'I was ready / I was not ready',
          category: 'collocation',
          gloss:    'Estaba listo/a. / No estaba listo/a.',
          example:  'I was not ready to write a book.',
          notice:   'Use "to be ready" + "to + verb". "I was ready TO start", "I was not ready TO leave".',
        },
        {
          id:       'c4',
          chunk:    'I just forgot',
          category: 'collocation',
          gloss:    'Simplemente me olvidé.',
          example:  'For ten years, I just forgot.',
          notice:   '"Just" + past simple means "simply" — there was no big reason, it just happened.',
        },
        {
          id:       'c5',
          chunk:    'maybe (at the start of a sentence)',
          category: 'discourse-marker',
          gloss:    'Quizás, tal vez.',
          example:  'Maybe promises are messages.',
          notice:   'In English, "maybe" at the start = "quizás". It is NOT the same as "may be" (two words = may + be).',
        },
      ],
    },

    // ─── Step 7 · Controlled practice ────────────────────────
    {
      kind:  'controlled-practice',
      title: 'Guided practice',
      intro: 'Use the pieces you just saw in short, A2-level sentences.',
      activities: [
        {
          kind:     'gap-fill', id: 'cp1',
          sentence: 'When I ___ eighteen, I lived with my parents.',
          answers:  ['was'],
          hint:     'Past of "to be" with "I".',
        },
        {
          kind:     'gap-fill', id: 'cp2',
          sentence: 'Last year, I ___ a promise to study more English.',
          answers:  ['made'],
          hint:     'The verb we use with "a promise".',
        },
        {
          kind: 'mcq', id: 'cp3',
          prompt: 'Which one is correct?',
          options: [
            { id: 'a', text: 'I was not ready start.' },
            { id: 'b', text: 'I was not ready to start.' },
            { id: 'c', text: 'I was not ready for to start.' }
          ],
          correct: 'b',
          explain: '"ready" + "to + verb". No "for" between them.',
        },
        {
          kind:     'gap-fill', id: 'cp4',
          sentence: '"I don\'t know what happened — I ___ forgot."',
          answers:  ['just'],
          hint: 'One short word that means "simply, with no big reason".',
        },
        {
          kind: 'mcq', id: 'cp5',
          prompt: 'Which word fits at the start of the sentence? "___ it is a good idea to call her tonight."',
          options: [
            { id: 'a', text: 'Maybe' },
            { id: 'b', text: 'May be' },
            { id: 'c', text: 'Can' }
          ],
          correct: 'a',
          explain: '"Maybe" (one word) at the start = "quizás".',
        },
        {
          kind:     'gap-fill', id: 'cp6',
          sentence: 'Yesterday, I ___ my friend and we talked for one hour.',
          answers:  ['called'],
          hint:     'Past simple (regular verb) of "to call".',
        },
      ],
    },

    // ─── Step 8 · Production ─────────────────────────────────
    {
      kind:         'production',
      title:        'Now you',
      intro:        'Write a short message (about 60 words) to yourself in the future. Make three small promises. Use "I will + verb" and simple words.',
      mode:         'writing',
      prompt:       'Write a short note to yourself for next year. Make three small promises — one easy, one difficult, one strange. For each one, write ONE sentence. Use simple words. Start with: "Dear me,"',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minWords:     60,
    },
  ],
};
