// Friendlistenings® — A2 · The teacher who changed me
//
// A ~1:30 monologue. Álvaro, 40, remembers Mr. Gálvez, his tenth-grade
// physics teacher, who gave him a small notebook with one instruction
// that he still follows twenty-five years later. A2.

import type { FLLesson } from '@/types/friendlistenings';

export const lessonA2TeacherWhoChangedMe: FLLesson = {
  id:           'a2-teacher-who-changed-me',
  title:        'The teacher who changed me',
  subtitle:     'A man remembers one small notebook from high school',
  level:        'A2',
  topic:        'School · mentors · small gifts',
  scenario:     'Álvaro was a quiet, bored student until Mr. Gálvez, his tenth-grade physics teacher, handed him an empty notebook with one instruction inside. Twenty-five years later, he still uses the method.',
  estimatedMin: 30,
  tags:         ['reflection', 'teachers', 'past-simple', 'memory'],
  createdAt:    '2026-12-19',

  cover: { accent: '#5D7DA8', emoji: '👨‍🏫' },

  audio: {
    speed: 0.78,
    durationSec: 60,
    speakers: [
      { id: 'alvaro', displayName: 'Álvaro', accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'nPczCjzI2devNBz1zQrb', name: 'Brian', note: 'ElevenLabs · deep US male — reads as a 40-year-old looking back warmly on a teacher.' } },
    ],
    script: [
      { speakerId: 'alvaro', approxStartSec:  0, text: 'I was fifteen. I didn\'t like school. I was quiet. I didn\'t have good friends. I was bored.' },
      { speakerId: 'alvaro', approxStartSec: 13, text: 'My physics teacher was Mr. Gálvez. He was not young. He was not funny. His voice was slow. But he was kind.' },
      { speakerId: 'alvaro', approxStartSec: 27, text: 'One day, he called me after class. He gave me a small green notebook. Empty. He said: "Write one question every day. Any question. Not the answer. Only the question."' },
      { speakerId: 'alvaro', approxStartSec: 46, text: 'I thought it was strange. But I did it. "Why is the sky blue? How do birds know where to go? Why is my sister always angry?" One question, every day.' },
      { speakerId: 'alvaro', approxStartSec: 64, text: 'Twenty-five years later, I still have the notebook. Full. I started a new one. I am a researcher now. I still write one question every day. That small notebook changed my life.' },
    ],
  },

  steps: [
    {
      kind: 'lead-in', title: 'Before we start', hookEmoji: '👨‍🏫',
      slideIntro: "A small thing from a teacher can stay with us for life. For Álvaro, it was a green notebook with one simple rule.",
      intro: 'Sometimes a small thing from a teacher stays with us for the rest of our life. Today Álvaro tells us about a small green notebook his physics teacher gave him when he was fifteen — and the one simple rule inside.',
      openQuestions: [
        { id: 'li1', prompt: 'Is there a teacher from your school years you still remember? What was special about them?' },
        { id: 'li2', prompt: 'Did any teacher give you advice that you still follow today?' },
        { id: 'li3', prompt: 'Why do you think "write one question every day" could change a person?' },
      ],
    },
    {
      kind: 'vocab', title: 'Key vocabulary', intro: '8 A2 items.',
      items: [
        { id: 'v1', word: 'quiet',       pos: 'adjective', translation: 'Callado/a, silencioso/a.', example: 'I was quiet.',                           soundsLike: 'KWY-et', definition: 'with little or no sound; not talking much' },
        { id: 'v2', word: 'bored',       pos: 'adjective', translation: 'Aburrido/a (la persona).', example: 'I was bored.',                            definition: 'feeling that nothing is interesting right now' },
        { id: 'v3', word: 'kind',        pos: 'adjective', translation: 'Amable, bondadoso/a.',    example: 'He was kind.',                            definition: 'gentle and friendly with people' },
        { id: 'v4', word: 'a notebook',  pos: 'noun',      translation: 'Un cuaderno.',             example: 'He gave me a small green notebook.',       definition: 'a book of empty pages for writing' },
        { id: 'v5', word: 'empty',       pos: 'adjective', translation: 'Vacío/a.',                 example: 'Empty.',                                   definition: 'with nothing inside' },
        { id: 'v6', word: 'strange',     pos: 'adjective', translation: 'Extraño/a, raro/a.',       example: 'I thought it was strange.',               definition: 'not normal, unusual' },
        { id: 'v7', word: 'a question',  pos: 'noun',      translation: 'Una pregunta.',           example: 'Write one question every day.',           definition: 'something you ask when you want to know' },
        { id: 'v8', word: 'a researcher',pos: 'noun',      translation: 'Un investigador / investigadora.', example: 'I am a researcher now.',       definition: 'a person whose job is to study things' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: 'If a person is "quiet", they…',
          options: [
            { id: 'a', text: 'do not talk much' },
            { id: 'b', text: 'sing loudly' },
            { id: 'c', text: 'talk a lot' }
          ],
          correct: 'a', explain: 'Álvaro says he was quiet and "didn\'t have good friends". He did not talk much.' },
        { kind: 'mcq', id: 'vq2', prompt: 'An "empty" notebook has…',
          options: [
            { id: 'a', text: 'ten pages' },
            { id: 'b', text: 'nothing inside' },
            { id: 'c', text: 'many drawings' }
          ],
          correct: 'b', explain: 'The notebook was new. Later, after many questions, it is "Full".' },
        { kind: 'mcq', id: 'vq3', prompt: 'A "researcher" is a person who…',
          options: [
            { id: 'a', text: 'studies things to learn' },
            { id: 'b', text: 'sells things in a shop' },
            { id: 'c', text: 'builds houses and roads' }
          ],
          correct: 'a', explain: 'Álvaro is a researcher now, and he still writes one question every day.' },
      ],
    },
    {
      kind: 'prediction', title: 'What will you hear?', intro: 'Guess.',
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'What will the teacher give Álvaro?',
          options: [
            { id: 'a', text: 'a notebook with an instruction' },
            { id: 'b', text: 'money' },
            { id: 'c', text: 'a book he already read' }
          ],
          correct: 'a', explain: 'The title and first part point to a notebook.' },
        { kind: 'mcq', id: 'p2', prompt: 'How does the story probably end?',
          options: [
            { id: 'a', text: 'Álvaro gave the notebook away' },
            { id: 'b', text: 'Álvaro lost the notebook' },
            { id: 'c', text: 'Álvaro still uses the method many years later' }
          ],
          correct: 'c', explain: 'The title says that the teacher "changed" him, so the effect continues today.' },
      ],
    },
    {
      kind: 'gist', title: 'Listen for the big picture', intro: 'One listen.',
      listenFor: ['Mr. Gálvez\'s instruction', 'Álvaro\'s reaction', 'Where he is now'],
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'What was Mr. Gálvez\'s instruction?',
          options: [
            { id: 'a', text: 'write one question every day' },
            { id: 'b', text: 'draw a picture every afternoon' },
            { id: 'c', text: 'read one new book every week' }
          ],
          correct: 'a', explain: 'Mr. Gálvez says "Not the answer. Only the question."' },
        { kind: 'mcq', id: 'g2', prompt: 'How did Álvaro feel about the instruction at first?',
          options: [
            { id: 'a', text: 'He was angry about it.' },
            { id: 'b', text: 'He was excited about it.' },
            { id: 'c', text: 'He thought it was strange.' }
          ],
          correct: 'c', explain: 'Álvaro says "I thought it was strange. But I did it."' },
        { kind: 'true-false', id: 'g3', prompt: 'Álvaro is a researcher today.',
          correct: 'T', explain: '"I am a researcher now."' },
        { kind: 'mcq', id: 'g4', prompt: 'How long has Álvaro been using the method?',
          options: [
            { id: 'a', text: '1 year' },
            { id: 'b', text: '5 years' },
            { id: 'c', text: '25 years' }
          ],
          correct: 'c', explain: '"Twenty-five years later, I still have the notebook."' },
      ],
      allowTranscript: false,
    },
    {
      kind: 'detail', title: 'Listen for the details', intro: 'Second listen.', allowTranscript: true,
      questions: [
        { kind: 'gap-fill', id: 'd1', sentence: 'When the story starts, Álvaro is ___ years old.',
          answers: ['fifteen'], alts: [['15']], hint: 'A teenager age.' },
        { kind: 'mcq', id: 'd2', prompt: 'What color is the notebook?',
          options: [
            { id: 'a', text: 'red' },
            { id: 'b', text: 'blue' },
            { id: 'c', text: 'green' }
          ],
          correct: 'c', explain: '"He gave me a small green notebook."' },
        { kind: 'gap-fill', id: 'd3', sentence: 'One of Álvaro\'s questions was: "Why is my sister always ___?"',
          answers: ['angry'], hint: 'Negative feeling.' },
        { kind: 'true-false', id: 'd4', prompt: 'Álvaro\'s first notebook is now full, and he started a new one.',
          correct: 'T', explain: 'Verbatim.' },
        { kind: 'mcq', id: 'd5', prompt: 'What subject did Mr. Gálvez teach?',
          options: [
            { id: 'a', text: 'history' },
            { id: 'b', text: 'physics' },
            { id: 'c', text: 'art' }
          ],
          correct: 'b', explain: '"My physics teacher was Mr. Gálvez."' },
        { kind: 'gap-fill', id: 'd6', sentence: 'Álvaro is a ___ now.',
          answers: ['researcher'], hint: 'A person who studies and asks questions for a job.' },
      ],
    },
    {
      kind: 'language-awareness', title: 'Past simple: negative sentences', intro: 'The speaker tells us what was not true and what did not happen. There are two ways to do it.',
      chunks: [
        {
          id:       'c1',
          chunk:    '(–) wasn\'t / weren\'t + adjective',
          category: 'grammar-pattern',
          gloss:    '"No era / no estaba" con adjetivos',
          example:  'He was not young. He was not funny.',
          notice:   'With "to be", just add not: was not = wasn\'t, were not = weren\'t.',
        },
        {
          id:       'c2',
          chunk:    '(–) didn\'t + verb',
          category: 'grammar-pattern',
          gloss:    '"No" + acción o gusto en pasado',
          example:  'I didn\'t like school. I didn\'t have good friends.',
          notice:   'With all other verbs, use didn\'t + base form. Not "didn\'t liked", not "didn\'t had".',
        },
        {
          id:       'c3',
          chunk:    '(+) the contrast',
          category: 'grammar-pattern',
          gloss:    'Afirmativa para mostrar el contraste',
          example:  'I thought it was strange. But I did it.',
          notice:   'Say what was not true, then use "but" and a positive sentence: "He was not young. But he was kind."',
        },
      ],
    },
    {
      kind: 'controlled-practice', title: 'Guided practice', intro: 'Use the structure from Step 6. When you see a verb in brackets, change its form.',
      activities: [
        {
          kind:     'gap-fill',
          id:       'cp1',
          sentence: 'I ___ (not / like) coffee when I was a child.',
          answers:  ['didn\'t like'], alts: [['did not like']],
          hint:     'A verb of taste, negative.',
        },
        {
          kind:     'gap-fill',
          id:       'cp2',
          sentence: 'The exam ___ (not / be) easy.',
          answers:  ['wasn\'t'], alts: [['was not']],
          hint:     'One thing + adjective.',
        },
        {
          kind:     'gap-fill',
          id:       'cp3',
          sentence: 'My cousins ___ (not / be) at the party.',
          answers:  ['weren\'t'], alts: [['were not']],
          hint:     'More than one person.',
        },
        {
          kind: 'mcq',
          id: 'cp4',
          prompt: 'Which sentence is correct?',
          options: [
            { id: 'a', text: 'She didn\'t had a phone.' },
            { id: 'b', text: 'She didn\'t have a phone.' },
            { id: 'c', text: 'She wasn\'t have a phone.' }
          ],
          correct: 'b',
          explain: 'After didn\'t, use the base form: have.',
        },
        {
          kind: 'mcq',
          id: 'cp5',
          prompt: 'Choose the correct sentence.',
          options: [
            { id: 'a', text: 'He didn\'t funny, but he was kind.' },
            { id: 'b', text: 'He wasn\'t funny, but he was kind.' },
            { id: 'c', text: 'He didn\'t was funny, but he was kind.' }
          ],
          correct: 'b',
          explain: 'Funny is an adjective, so use wasn\'t.',
        },
        {
          kind:     'gap-fill',
          id:       'cp6',
          sentence: 'I ___ (not / understand) the question, but I answered it.',
          answers:  ['didn\'t understand'], alts: [['did not understand']],
          hint:     'An action verb, negative.',
        },
      ],
    },
    {
      kind: 'production', title: 'Now you',
      intro: 'Write about 70 words.',
      mode: 'writing',
      prompt: 'Think of a teacher, grandparent or friend who changed something in you. Write about 70 words. Say two things they were not, one thing they didn\'t do, and what they gave you or told you.',
      targetChunks: ['c1', 'c2', 'c3'],
      minWords: 70,
    },
  ],
};
