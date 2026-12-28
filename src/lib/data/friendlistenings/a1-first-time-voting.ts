// Friendlistenings® — A1 · My first time voting
//
// A ~1:00 monologue. Lucía, 18, tells us what she felt the first time
// she voted. Simple present, simple past. No politics, just the feeling.
// CEFR: A1 — present simple + past of "to be" + one small list of
// irregular past (went, was, had, saw). Short sentences.

import type { FLLesson } from '@/types/friendlistenings';

export const lessonA1FirstTimeVoting: FLLesson = {
  id:           'a1-first-time-voting',
  title:        'My first time voting',
  subtitle:     'A young woman tells us what she felt in the booth',
  level:        'A1',
  topic:        'Civic life · rites of passage · firsts',
  scenario:     'Lucía, 18, voted for the first time last Sunday. She tells us what she saw, what she felt, and who was waiting outside.',
  estimatedMin: 25,
  tags:         ['civic', 'reflection', 'firsts', 'past-of-to-be'],
  createdAt:    '2026-12-18',

  cover: { accent: '#9C7ECC', emoji: '🗳' },

  audio: {
    speed: 0.74,
    durationSec: 49,
    speakers: [
      { id: 'lucia', displayName: 'Lucía', accent: 'US', gender: 'f',
        suggestedVoice: { voiceId: 'XrExE9yKIg1WjnnlVkGX', name: 'Matilda', note: 'ElevenLabs · warm friendly US female — reads as an 18-year-old telling a small story. Clear A1 pace.' } },
    ],
    script: [
      { speakerId: 'lucia', approxStartSec:  0, text: 'Hi. My name is Lucía. I am eighteen years old. Last Sunday, I voted. It was my first time.' },
      { speakerId: 'lucia', approxStartSec: 12, text: 'I went to the school with my mom. There was a long line. Many people. Old people. Young people. Everyone was there.' },
      { speakerId: 'lucia', approxStartSec: 25, text: 'I was nervous. Very nervous. My hands were cold. A woman was next to me. She was nervous too. She smiled.' },
      { speakerId: 'lucia', approxStartSec: 38, text: 'In the box, I was alone. Only me and the paper. I thought about my grandmother. She could not vote for many years.' },
      { speakerId: 'lucia', approxStartSec: 50, text: 'When I left, my mom was outside. She was crying. I was crying too. It was a good day.' },
    ],
  },

  steps: [
    {
      kind: 'lead-in', title: 'Before we start', hookEmoji: '🗳',
      intro: 'Lucía is eighteen. Last Sunday, for the first time in her life, she voted. She tells us a short story about that day.',
      openQuestions: [
        { id: 'li1', prompt: 'In your country, how old are you when you can vote?' },
        { id: 'li2', prompt: 'Do you remember your first time doing something important? What was it?' },
        { id: 'li3', prompt: 'Is voting important for you? Why or why not?' },
      ],
    },
    {
      kind: 'vocab', title: 'Key vocabulary',
      intro: '8 simple words from the story.',
      items: [
        { id: 'v1', word: 'to vote',   pos: 'verb',      translation: 'Votar.',                              example: 'I voted last Sunday.',                 soundsLike: 'VOTE', definition: 'to say with a paper who you want to lead' },
        { id: 'v2', word: 'first time', pos: 'phrase',    translation: 'Primera vez.',                       example: 'It was my first time.',                definition: 'the first moment you do something' },
        { id: 'v3', word: 'a line',    pos: 'noun',      translation: 'Una fila.',                           example: 'There was a long line.',               definition: 'people standing one behind the other, waiting' },
        { id: 'v4', word: 'nervous',   pos: 'adjective', translation: 'Nervioso/a.',                         example: 'I was nervous.',                       soundsLike: 'NUR-vus', definition: 'with a strange feeling before something important' },
        { id: 'v5', word: 'alone',     pos: 'adjective', translation: 'Solo/a.',                             example: 'I was alone.',                          definition: 'without other people' },
        { id: 'v6', word: 'to smile',  pos: 'verb',      translation: 'Sonreír.',                            example: 'She smiled.',                           definition: 'to make a happy face with your mouth' },
        { id: 'v7', word: 'to cry',    pos: 'verb',      translation: 'Llorar.',                             example: 'My mom was crying.',                    definition: 'to make water come out of your eyes' },
        { id: 'v8', word: 'a grandmother', pos: 'noun',  translation: 'Una abuela.',                         example: 'I thought about my grandmother.',       definition: 'the mother of your mother or father' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: 'If you are "nervous", you feel…',
          options: [{ id: 'a', text: 'very hungry and tired' },
{ id: 'b', text: 'afraid, with a fast heart' },
{ id: 'c', text: 'very cold in the morning' }
          ],
          correct: 'b', explain: 'Nervous = strange feeling before something important.' },
        { kind: 'mcq', id: 'vq2', prompt: '"Alone" means…',
          options: [{ id: 'a', text: 'with many people' },
{ id: 'b', text: 'with one friend' },
{ id: 'c', text: 'without other people' }
          ],
          correct: 'c', explain: 'In the box, Lucía says "Only me and the paper."' },
        { kind: 'mcq', id: 'vq3', prompt: 'When you "vote", you…',
          options: [{ id: 'a', text: 'buy food and drinks' },
{ id: 'b', text: 'choose a leader' },
{ id: 'c', text: 'dance with people' }
          ],
          correct: 'b', explain: 'Vote = choose with a paper.' },
      ],
    },
    {
      kind: 'prediction', title: 'What will you hear?', intro: 'Guess before you listen.',
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'How does Lucía probably feel in the voting box?',
          options: [{ id: 'a', text: 'angry' },
{ id: 'b', text: 'bored' },
{ id: 'c', text: 'nervous and emotional' }
          ],
          correct: 'c', explain: 'It is her first time, and she is alone. First times often feel big.' },
        { kind: 'mcq', id: 'p2', prompt: 'Who goes with Lucía?',
          options: [{ id: 'a', text: 'her mom' },
{ id: 'b', text: 'she goes alone' },
{ id: 'c', text: 'her best friend' }
          ],
          correct: 'a', explain: 'She says "I went with my mom".' },
      ],
    },
    {
      kind: 'gist', title: 'Listen for the big picture',
      intro: 'One listen.', listenFor: ['Her age', 'What she felt', 'Her mom at the end'],
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'Lucía is…',
          options: [{ id: 'a', text: '25' },
{ id: 'b', text: '18' },
{ id: 'c', text: '16' }
          ],
          correct: 'b', explain: 'She says "I am eighteen years old."' },
        { kind: 'mcq', id: 'g2', prompt: 'In the voting box, Lucía thinks about…',
          options: [{ id: 'a', text: 'what to eat' },
{ id: 'b', text: 'her phone' },
{ id: 'c', text: 'her grandmother' }
          ],
          correct: 'c', explain: 'She says "I thought about my grandmother. She could not vote for many years."' },
        { kind: 'true-false', id: 'g3', prompt: 'At the end, Lucía and her mom are crying.',
          correct: 'T', explain: '"She was crying. I was crying too."' },
      ],
      allowTranscript: false,
    },
    {
      kind: 'detail', title: 'Listen for the details',
      intro: 'Second listen.', allowTranscript: true,
      questions: [
        { kind: 'gap-fill', id: 'd1', sentence: 'Lucía voted last ___.',
          answers: ['Sunday'], hint: 'A day of the week.' },
        { kind: 'mcq', id: 'd2', prompt: 'The line was…',
          options: [{ id: 'a', text: 'empty' },
{ id: 'b', text: 'long' },
{ id: 'c', text: 'short' }
          ],
          correct: 'b', explain: 'She says "There was a long line. Many people."' },
        { kind: 'mcq', id: 'd3', prompt: 'How were Lucía\'s hands?',
          options: [{ id: 'a', text: 'cold' },
{ id: 'b', text: 'hot' },
{ id: 'c', text: 'dirty' }
          ],
          correct: 'a', explain: 'She says "My hands were cold", because she was very nervous.' },
        { kind: 'true-false', id: 'd4', prompt: 'Lucía\'s grandmother voted many times.',
          correct: 'F', explain: '"She could not vote for many years."' },
        { kind: 'mcq', id: 'd5', prompt: 'Who did Lucía go to the school with?',
          options: [{ id: 'a', text: 'her brother' },
            { id: 'b', text: 'her grandmother' },
            { id: 'c', text: 'her mom' }
          ],
          correct: 'c', explain: '"I went to the school with my mom."' },
        { kind: 'gap-fill', id: 'd6', sentence: 'When Lucía left, her mom was ___.',
          answers: ['crying'], hint: 'Something you do when you are very happy or very sad.' },
      ],
    },
    {
      kind: 'language-awareness', title: 'Notice these expressions',
      intro: '5 A1 pieces from the story.',
      chunks: [
        { id: 'c1', chunk: 'I am (number) years old', category: 'collocation', gloss: 'Tengo (número) años.', example: 'I am eighteen years old.', notice: 'In English, we use "to be" (I AM) + age + "years old". Not "I have X years".' },
        { id: 'c2', chunk: 'last Sunday / last week / last year', category: 'collocation', gloss: 'El domingo pasado / la semana pasada / el año pasado.', example: 'Last Sunday, I voted.', notice: '"Last" + day / week / month / year = the one before now.' },
        { id: 'c3', chunk: 'first time', category: 'collocation', gloss: 'Primera vez.', example: 'It was my first time.', notice: '"First time" is one of the most common A1 phrases. Also: "the second time", "the third time".' },
        { id: 'c4', chunk: 'I was / he was / she was', category: 'grammar-pattern', gloss: 'Yo estaba / él estaba / ella estaba. (pasado de "to be")', example: 'I was nervous. She was crying.', notice: 'Past of "to be" for I / he / she / it = WAS. For you / we / they = WERE.' },
        { id: 'c5', chunk: 'to think about (someone)', category: 'collocation', gloss: 'Pensar en (alguien).', example: 'I thought about my grandmother.', notice: 'In English, "to think" + "about" + person. Not "to think in".' },
      ],
    },
    {
      kind: 'controlled-practice', title: 'Guided practice', intro: 'Short A1 drills.',
      activities: [
        { kind: 'gap-fill', id: 'cp1', sentence: 'I ___ twenty years old.',
          answers: ['am'], hint: '"To be" with "I".' },
        { kind: 'mcq', id: 'cp2', prompt: 'Which is correct?',
          options: [{ id: 'a', text: 'I have twenty old.' },
{ id: 'b', text: 'I have twenty years.' },
{ id: 'c', text: 'I am twenty years old.' }
          ],
          correct: 'c', explain: 'English uses "to be" + "years old".' },
        { kind: 'gap-fill', id: 'cp3', sentence: 'Yesterday, I ___ very tired.',
          answers: ['was'], hint: 'Past of "to be" with "I".' },
        { kind: 'gap-fill', id: 'cp4', sentence: 'My friends ___ at the party last night.',
          answers: ['were'], hint: 'Past of "to be" with "they".' },
        { kind: 'mcq', id: 'cp5', prompt: 'Your mom is in your mind every day. Which is correct?',
          options: [{ id: 'a', text: 'I think in my mom every day.' },
{ id: 'b', text: 'I think about my mom every day.' },
{ id: 'c', text: 'I think my mom every day.' }
          ],
          correct: 'b', explain: 'We say "think about" a person: I thought about my grandmother.' },
        { kind: 'gap-fill', id: 'cp6', sentence: '___ week, I went to the dentist.',
          answers: ['Last'], hint: 'The week before now.' },
      ],
    },
    {
      kind: 'production', title: 'Now you',
      intro: 'Write about 40 words.',
      mode: 'writing',
      prompt: 'Write about one "first time" in your life — your first day at school, your first time in a plane, your first time cooking. Where were you? How were you? Use "I was" and "last".',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minWords: 40,
    },
  ],
};
