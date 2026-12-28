// Friendlistenings® — A1 · The day the river came back
//
// A ~1:00 monologue. Don Pedro, rural resident of a valley in the Andes,
// tells us about the first day the river came back after three dry years.
// CEFR: A1 — present simple + "to be / to have", "there is / there are",
// concrete nouns. NO past perfect, NO conditionals.

import type { FLLesson } from '@/types/friendlistenings';

export const lessonA1RiverCameBack: FLLesson = {
  id:           'a1-river-came-back',
  title:        'The day the river came back',
  subtitle:     'A rural neighbour talks about the water returning',
  level:        'A1',
  topic:        'Nature · community · climate',
  scenario:     'Don Pedro lives in a small town in the Andes. The river was dry for three years. One morning in September, he hears a sound he had forgotten.',
  estimatedMin: 25,
  tags:         ['nature', 'climate', 'reflection', 'present-simple'],
  createdAt:    '2026-12-18',

  cover: { accent: '#4A8DA6', emoji: '🌊' },

  audio: {
    speed: 0.7,
    durationSec: 43,
    speakers: [
      { id: 'pedro', displayName: 'Don Pedro', accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'nPczCjzI2devNBz1zQrb', name: 'Brian', note: 'ElevenLabs · deep US male — reads as an older rural neighbour telling a short, simple story. Clear and slow for A1.' } },
    ],
    script: [
      { speakerId: 'pedro', approxStartSec:  0, text: 'My name is Pedro. I live in a small town. In the mountains. There is a river next to my house.' },
      { speakerId: 'pedro', approxStartSec: 12, text: 'For three years, the river is dry. No water. No birds. Only stones. Only dust.' },
      { speakerId: 'pedro', approxStartSec: 22, text: 'One morning, in September, I wake up early. I hear a sound. It is not the wind.' },
      { speakerId: 'pedro', approxStartSec: 32, text: 'I run to the window. There is water. The river is back.' },
      { speakerId: 'pedro', approxStartSec: 40, text: 'My wife comes. My dog comes. We stand there. We do not talk. We just listen.' },
      { speakerId: 'pedro', approxStartSec: 52, text: 'It is a very good day. I am happy. The river is happy too.' },
    ],
  },

  steps: [
    {
      kind: 'lead-in', title: 'Before we start', hookEmoji: '🌊',
      intro: 'Pedro lives in a small town in the mountains. For three years, the river next to his house is dry. Today, he tells us about one special morning.',
      openQuestions: [
        { id: 'li1', prompt: 'Is there a river, a lake or the sea near your house?' },
        { id: 'li2', prompt: 'What is a sound from nature that makes you feel happy?' },
        { id: 'li3', prompt: 'In your city, is it very dry or does it rain a lot?' },
      ],
    },
    {
      kind: 'vocab', title: 'Key vocabulary',
      intro: '8 very simple words. You will hear all of them.',
      items: [
        { id: 'v1', word: 'a river',   pos: 'noun', translation: 'Un río.',            example: 'There is a river next to my house.', soundsLike: 'RI-ver', definition: 'a long line of water that flows across land' },
        { id: 'v2', word: 'a mountain',pos: 'noun', translation: 'Una montaña.',       example: 'I live in the mountains.',           definition: 'a very high area of land' },
        { id: 'v3', word: 'dry',       pos: 'adjective', translation: 'Seco/a.',       example: 'The river is dry.',                   soundsLike: 'DRYE', definition: 'without water' },
        { id: 'v4', word: 'a stone',   pos: 'noun', translation: 'Una piedra.',       example: 'Only stones. Only dust.',             definition: 'a small hard piece of rock' },
        { id: 'v5', word: 'to hear',   pos: 'verb', translation: 'Oír, escuchar.',    example: 'I hear a sound.',                      definition: 'to receive sound with your ears' },
        { id: 'v6', word: 'the wind',  pos: 'noun', translation: 'El viento.',        example: 'It is not the wind.',                  definition: 'air that moves outside' },
        { id: 'v7', word: 'back',      pos: 'adverb', translation: 'De vuelta.',      example: 'The river is back.',                   definition: 'returned to a place where it was before' },
        { id: 'v8', word: 'happy',     pos: 'adjective', translation: 'Feliz, contento/a.', example: 'I am happy. The river is happy too.', definition: 'feeling good' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: '"Dry" is the opposite of…',
          options: [{ id: 'a', text: 'wet' },
{ id: 'b', text: 'big' },
{ id: 'c', text: 'hot' }
          ],
          correct: 'a', explain: 'Dry = no water. Wet = with water.' },
        { kind: 'mcq', id: 'vq2', prompt: 'A river is…',
          options: [{ id: 'a', text: 'a line of water' },
{ id: 'b', text: 'a type of tree' },
{ id: 'c', text: 'a car' }
          ],
          correct: 'a', explain: 'A river = water that flows.' },
        { kind: 'mcq', id: 'vq3', prompt: '"The river is back" means…',
          options: [{ id: 'a', text: 'the river is new' },
{ id: 'b', text: 'the river is behind the house' },
{ id: 'c', text: 'the river returned' }
          ],
          correct: 'c', explain: '"Back" means here again. First there is no water, then there is water.' },
      ],
    },
    {
      kind: 'prediction', title: 'What will you hear?',
      intro: 'You know Pedro lives near a dry river. Guess.',
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'What is the special sound?',
          options: [{ id: 'a', text: 'the wind' },
{ id: 'b', text: 'the water of the river' },
{ id: 'c', text: 'a car' }
          ],
          correct: 'b', explain: 'The title helps: the river came back, so there is water again.' },
        { kind: 'mcq', id: 'p2', prompt: 'How does Pedro probably feel?',
          options: [{ id: 'a', text: 'happy' },
{ id: 'b', text: 'sad' },
{ id: 'c', text: 'angry' }
          ],
          correct: 'a', explain: 'Water is good news in a dry valley.' },
      ],
    },
    {
      kind: 'gist', title: 'Listen for the big picture',
      intro: 'One listen. Just focus on the main story.',
      listenFor: ['The river', 'The sound', 'How Pedro feels'],
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'How many years is the river dry?',
          options: [{ id: 'a', text: '1 year' },
{ id: 'b', text: '3 years' },
{ id: 'c', text: '10 years' }
          ],
          correct: 'b', explain: 'Pedro says: "For three years, the river is dry."' },
        { kind: 'mcq', id: 'g2', prompt: 'When Pedro hears the sound, he…',
          options: [{ id: 'a', text: 'goes to the shop' },
{ id: 'b', text: 'runs to the window' },
{ id: 'c', text: 'closes his eyes' }
          ],
          correct: 'b', explain: 'Pedro says "I run to the window. There is water."' },
        { kind: 'true-false', id: 'g3', prompt: 'At the end, Pedro is happy.',
          correct: 'T', explain: '"I am happy."' },
      ],
      allowTranscript: false,
    },
    {
      kind: 'detail', title: 'Listen for the details',
      intro: 'Second listen. Focus on small words.', allowTranscript: true,
      questions: [
        { kind: 'gap-fill', id: 'd1', sentence: 'For ___ years, the river is dry.',
          answers: ['three'], alts: [['3']], hint: 'A small number.' },
        { kind: 'mcq', id: 'd2', prompt: 'In which month does the river come back?',
          options: [{ id: 'a', text: 'May' },
{ id: 'b', text: 'January' },
{ id: 'c', text: 'September' }
          ],
          correct: 'c', explain: '"One morning, in September, I wake up early."' },
        { kind: 'gap-fill', id: 'd3', sentence: 'Pedro, his wife and his ___ stand at the window.',
          answers: ['dog'], hint: 'An animal.' },
        { kind: 'true-false', id: 'd4', prompt: 'Pedro and his wife talk a lot at the window.',
          correct: 'F', explain: '"We do not talk. We just listen."' },
        { kind: 'mcq', id: 'd5', prompt: 'Where does Pedro live?',
          options: [{ id: 'a', text: 'in a small town, in the mountains' },
            { id: 'b', text: 'in a big city by the sea' },
            { id: 'c', text: 'on a farm in the desert' }
          ],
          correct: 'a', explain: '"I live in a small town. In the mountains."' },
        { kind: 'gap-fill', id: 'd6', sentence: 'For three years there were no birds, only stones and ___.',
          answers: ['dust'], hint: 'Small, dry powder on dry ground.' },
      ],
    },
    {
      kind: 'language-awareness', title: 'Notice these expressions',
      intro: '5 simple A1 pieces from the story.',
      chunks: [
        { id: 'c1', chunk: 'there is / there are', category: 'grammar-pattern', gloss: 'Hay.', example: 'There is a river. There are birds.', notice: 'Use "there is" for ONE thing, "there are" for more than one.' },
        { id: 'c2', chunk: 'for (number) years', category: 'collocation', gloss: 'Durante (número) años.', example: 'For three years, the river is dry.', notice: 'Use "for" + a number of years, months, or days.' },
        { id: 'c3', chunk: 'to wake up', category: 'phrasal-verb', gloss: 'Despertarse.', example: 'I wake up early.', notice: 'Two words: wake + up.' },
        { id: 'c4', chunk: 'to run to (a place)', category: 'collocation', gloss: 'Correr a (un lugar).', example: 'I run to the window.', notice: '"To run" + "to" + a place.' },
        { id: 'c5', chunk: 'to be back', category: 'collocation', gloss: 'Estar de vuelta.', example: 'The river is back.', notice: '"To be back" = returned.' },
      ],
    },
    {
      kind: 'controlled-practice', title: 'Guided practice',
      intro: 'Short A1 drills.',
      activities: [
        { kind: 'gap-fill', id: 'cp1', sentence: '___ is a river in my town.',
          answers: ['There'], hint: 'ONE river.' },
        { kind: 'gap-fill', id: 'cp2', sentence: '___ are two dogs in the house.',
          answers: ['There'], hint: 'More than one.' },
        { kind: 'mcq', id: 'cp3', prompt: 'Which is correct?',
          options: [{ id: 'a', text: 'I wake up at seven.' },
{ id: 'b', text: 'I wake at seven up.' },
{ id: 'c', text: 'I up wake at seven.' }
          ],
          correct: 'a', explain: 'Wake + up. Then the rest of the sentence.' },
        { kind: 'gap-fill', id: 'cp4', sentence: '___ five years, I live in the same house.',
          answers: ['For'], hint: 'Used with a number of years.' },
        { kind: 'gap-fill', id: 'cp5', sentence: 'My friend is ___! He went to Spain, but now he is here.',
          answers: ['back'], hint: 'He returned.' },
        { kind: 'mcq', id: 'cp6', prompt: 'You need bread. You go quickly. Which is correct?',
          options: [{ id: 'a', text: 'I run at the shop.' },
{ id: 'b', text: 'I run with the shop.' },
{ id: 'c', text: 'I run to the shop.' }
          ],
          correct: 'c', explain: 'Use "to" for the place where you go: run to the window, run to the shop.' },
      ],
    },
    {
      kind: 'production', title: 'Now you',
      intro: 'Write a short note (40 words) or speak for 30 seconds.',
      mode: 'writing',
      prompt: 'Write about a place with water you remember — a river, a lake, the sea, a pool. Where is it? How is it? Do you go there? Use "There is" and "there are".',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minWords: 40,
    },
  ],
};
