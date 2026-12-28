// Friendlistenings® — A1 · My morning coffee
//
// A ~1:00 monologue. Carmen describes her morning routine around
// one small object: her cup of coffee. CEFR: A1 — present simple,
// "I like / I love", time expressions (every morning, at seven).

import type { FLLesson } from '@/types/friendlistenings';

export const lessonA1MyMorningCoffee: FLLesson = {
  id:           'a1-my-morning-coffee',
  title:        'My morning coffee',
  subtitle:     'A short story about a small daily ritual',
  level:        'A1',
  topic:        'Daily routines · habits · food & drink',
  scenario:     'Carmen gets up early every day. Before anything else happens, she makes one cup of coffee. She tells us exactly how.',
  estimatedMin: 20,
  tags:         ['routine', 'present-simple', 'food'],
  createdAt:    '2026-12-19',

  cover: { accent: '#8B5A2B', emoji: '☕' },

  audio: {
    durationSec: 60,
    speakers: [
      { id: 'carmen', displayName: 'Carmen', accent: 'UK', gender: 'f',
        suggestedVoice: { voiceId: 'FGY2WhTYpPnrIDTdsKH5', name: 'Laura', note: 'ElevenLabs · British female, warm and unhurried — reads as a woman gently describing her morning. Clear for A1.' } },
    ],
    script: [
      { speakerId: 'carmen', approxStartSec:  0, text: 'Hi. My name is Carmen. I am forty-two years old. Every morning, I get up at six. The house is quiet. My son is in his room. My husband is in bed.' },
      { speakerId: 'carmen', approxStartSec: 16, text: 'I go to the kitchen. There is one small window. The sky is dark blue. I open the window, just a little.' },
      { speakerId: 'carmen', approxStartSec: 27, text: 'I make my coffee. Always the same. Two spoons. One cup. Black. No sugar. No milk. I put it on the small table next to the window.' },
      { speakerId: 'carmen', approxStartSec: 42, text: 'And then — I don\'t do anything. I sit. I drink. I look at the sky. This is my favourite minute of the day. The day is not here yet. It is only me, and my coffee, and the window.' },
    ],
  },

  steps: [
    {
      kind: 'lead-in', title: 'Before we start', hookEmoji: '☕',
      intro: 'A lot of people have one small thing they do every morning. For Carmen, it\'s her coffee. For you, maybe it\'s something different.',
      openQuestions: [
        { id: 'li1', prompt: 'What is the first thing you do every morning?' },
        { id: 'li2', prompt: 'Do you drink coffee? Tea? Water?' },
        { id: 'li3', prompt: 'What time do you get up on a normal day?' },
      ],
    },
    {
      kind: 'vocab', title: 'Key vocabulary', intro: '8 A1 words.',
      items: [
        { id: 'v1', word: 'morning',         pos: 'noun',      translation: 'La mañana.',         example: 'Every morning, I get up at six.', definition: 'the first part of the day' },
        { id: 'v2', word: 'to get up',       pos: 'phrasal-verb', translation: 'Levantarse.',      example: 'I get up at six.',                definition: 'to leave the bed' },
        { id: 'v3', word: 'quiet',           pos: 'adjective', translation: 'Tranquilo/a, silencioso/a.', example: 'The house is quiet.',  definition: 'with no sound' },
        { id: 'v4', word: 'kitchen',         pos: 'noun',      translation: 'La cocina.',         example: 'I go to the kitchen.',             definition: 'the room where you cook' },
        { id: 'v5', word: 'window',          pos: 'noun',      translation: 'La ventana.',        example: 'There is one small window.',       definition: 'an opening in the wall with glass' },
        { id: 'v6', word: 'to make (coffee)', pos: 'verb',     translation: 'Preparar, hacer (café).', example: 'I make my coffee.',          definition: 'to prepare a drink or some food' },
        { id: 'v7', word: 'favourite',       pos: 'adjective', translation: 'Favorito/a.',        example: 'My favourite minute of the day.',  definition: 'the one you like the most' },
        { id: 'v8', word: 'sky',             pos: 'noun',      translation: 'El cielo.',          example: 'I look at the sky.',               definition: 'the space above us, where the sun and clouds are' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: '"To get up" means…',
          options: [{ id: 'a', text: 'to leave the bed in the morning' }, { id: 'b', text: 'to run' }, { id: 'c', text: 'to sleep' }],
          correct: 'a', explain: 'A1 phrasal verb.' },
        { kind: 'mcq', id: 'vq2', prompt: '"Quiet" means…',
          options: [{ id: 'a', text: 'with a lot of sound' }, { id: 'b', text: 'with no sound' }, { id: 'c', text: 'big' }],
          correct: 'b', explain: 'A1 adjective.' },
        { kind: 'mcq', id: 'vq3', prompt: 'A "kitchen" is…',
          options: [{ id: 'a', text: 'the room where you sleep' }, { id: 'b', text: 'the room where you cook' }, { id: 'c', text: 'the car' }],
          correct: 'b', explain: 'A1 room noun.' },
      ],
    },
    {
      kind: 'prediction', title: 'What will you hear?',
      intro: 'Before you listen, make a small guess.',
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'Where is Carmen at six in the morning?',
          options: [{ id: 'a', text: 'at work' }, { id: 'b', text: 'in the kitchen' }, { id: 'c', text: 'at school' }],
          correct: 'b', explain: 'Morning ritual at home.' },
        { kind: 'mcq', id: 'p2', prompt: 'What does Carmen probably drink?',
          options: [{ id: 'a', text: 'coffee' }, { id: 'b', text: 'milk' }, { id: 'c', text: 'juice' }],
          correct: 'a', explain: 'The title is a clue.' },
      ],
    },
    {
      kind: 'gist', title: 'Listen for the big picture',
      intro: 'First listen. Focus on the general idea.',
      listenFor: ['What time Carmen gets up', 'What she makes', 'How she takes her coffee'],
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'What time does Carmen get up?',
          options: [{ id: 'a', text: 'at six' }, { id: 'b', text: 'at eight' }, { id: 'c', text: 'at nine' }],
          correct: 'a', explain: '"Every morning, I get up at six."' },
        { kind: 'mcq', id: 'g2', prompt: 'How does Carmen take her coffee?',
          options: [{ id: 'a', text: 'with milk and sugar' }, { id: 'b', text: 'black, no sugar, no milk' }, { id: 'c', text: 'with tea' }],
          correct: 'b', explain: 'Verbatim.' },
        { kind: 'true-false', id: 'g3', prompt: 'Carmen says this is her favourite minute of the day.',
          correct: 'T', explain: 'Verbatim.' },
        { kind: 'mcq', id: 'g4', prompt: 'What is the big idea of the story?',
          options: [{ id: 'a', text: 'Carmen loves a small, quiet moment before the day starts' }, { id: 'b', text: 'Carmen doesn\'t like coffee' }, { id: 'c', text: 'Carmen works in a café' }],
          correct: 'a', explain: 'The emotional core.' },
      ],
      allowTranscript: false,
    },
    {
      kind: 'detail', title: 'Listen for the details', intro: 'Second listen.', allowTranscript: true,
      questions: [
        { kind: 'gap-fill', id: 'd1', sentence: 'Carmen is ___ years old.',
          answers: ['forty-two', '42'], hint: 'Her exact age.' },
        { kind: 'mcq', id: 'd2', prompt: 'Carmen puts her coffee…',
          options: [{ id: 'a', text: 'on the small table next to the window' }, { id: 'b', text: 'on the floor' }, { id: 'c', text: 'in her bag' }],
          correct: 'a', explain: 'Verbatim.' },
        { kind: 'gap-fill', id: 'd3', sentence: 'Carmen uses ___ spoons of coffee.',
          answers: ['two', '2'], hint: 'The exact number.' },
        { kind: 'true-false', id: 'd4', prompt: 'Carmen\'s husband is in the kitchen with her.',
          correct: 'F', explain: '"My husband is in bed."' },
        { kind: 'mcq', id: 'd5', prompt: 'What colour is the sky?',
          options: [{ id: 'a', text: 'red' }, { id: 'b', text: 'dark blue' }, { id: 'c', text: 'yellow' }],
          correct: 'b', explain: '"The sky is dark blue."' },
        { kind: 'gap-fill', id: 'd6', sentence: 'There is one small ___ in the kitchen.',
          answers: ['window'], hint: 'An opening in the wall with glass.' },
      ],
    },
    {
      kind: 'language-awareness', title: 'Notice these expressions', intro: '5 A1 pieces.',
      chunks: [
        { id: 'c1', chunk: 'every morning', category: 'collocation', gloss: 'Todas las mañanas.', example: 'Every morning, I get up at six.', notice: 'A1 time expression for a daily habit.' },
        { id: 'c2', chunk: 'there is / there are', category: 'grammar-pattern', gloss: 'Hay (sg / pl).', example: 'There is one small window.', notice: 'A1 "there is + singular", "there are + plural".' },
        { id: 'c3', chunk: 'I make (coffee / breakfast)', category: 'collocation', gloss: 'Preparar (café / desayuno).', example: 'I make my coffee.', notice: 'A1 "make + food or drink".' },
        { id: 'c4', chunk: 'at + time', category: 'grammar-pattern', gloss: 'A + (hora).', example: 'I get up at six.', notice: 'A1 preposition for exact times.' },
        { id: 'c5', chunk: 'my favourite (noun)', category: 'collocation', gloss: 'Mi (sustantivo) favorito/a.', example: 'My favourite minute of the day.', notice: 'A1 way to name the one you like best.' },
      ],
    },
    {
      kind: 'controlled-practice', title: 'Guided practice', intro: '7 drills.',
      activities: [
        { kind: 'gap-fill', id: 'cp1', sentence: '___ morning, I drink coffee.',
          answers: ['Every'], hint: 'A1 time word for a daily habit.' },
        { kind: 'mcq', id: 'cp2', prompt: 'Which sentence is correct A1?',
          options: [{ id: 'a', text: 'I get up at seven.' }, { id: 'b', text: 'I get up on seven.' }, { id: 'c', text: 'I get up in seven.' }],
          correct: 'a', explain: 'A1: "at + exact time".' },
        { kind: 'gap-fill', id: 'cp3', sentence: '___ a window in the kitchen.',
          answers: ['There is'], hint: 'A1 "hay" for one thing.' },
        { kind: 'mcq', id: 'cp4', prompt: 'Which one is correct?',
          options: [{ id: 'a', text: 'There are one small table.' }, { id: 'b', text: 'There is one small table.' }, { id: 'c', text: 'There table is one.' }],
          correct: 'b', explain: 'A1 "there is + singular".' },
        { kind: 'gap-fill', id: 'cp5', sentence: 'My ___ drink is coffee.',
          answers: ['favourite', 'favorite'], hint: 'The one you like the most.' },
        { kind: 'mcq', id: 'cp6', prompt: 'How do you say "preparar café" in A1 English?',
          options: [{ id: 'a', text: 'to do coffee' }, { id: 'b', text: 'to make coffee' }, { id: 'c', text: 'to put coffee' }],
          correct: 'b', explain: 'A1 "make + drink".' },
        { kind: 'gap-fill', id: 'cp7', sentence: 'The house ___ quiet in the morning.',
          answers: ['is'], hint: 'A1 "to be" with singular subject.' },
      ],
    },
    {
      kind: 'production', title: 'Now you',
      intro: '60 seconds speaking or 80 words writing.',
      mode: 'speaking',
      prompt: 'Describe ONE thing you do every morning. Use "every morning", "I get up at…", "there is / there are", and "my favourite…". Keep it very simple. Short sentences.',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minSeconds: 60,
    },
  ],
};
