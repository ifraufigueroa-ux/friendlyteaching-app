// Friendlistenings® — B1 · What was happening when I was born
//
// A ~2:00 conversation. Camila (28) asks her uncle Jorge (62) what the
// world was like in the exact year of her birth — 1998. His answer is
// not the obvious one. B1 — past continuous + past simple + used to +
// present perfect contrast.

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB1WhatWasHappeningWhenIWasBorn: FLLesson = {
  id:           'b1-what-was-happening-when-i-was-born',
  title:        'What was happening when I was born',
  subtitle:     'A niece asks her uncle about 1998',
  level:        'B1',
  topic:        'Generations · history · perspective',
  scenario:     'Camila turns 28. She asks her uncle Jorge, over coffee in his kitchen, what the world was like in May 1998, the month she was born. His three answers surprise her.',
  estimatedMin: 35,
  tags:         ['history', 'reflection', 'past-continuous', 'past-simple', 'generations'],
  createdAt:    '2026-12-19',

  cover: { accent: '#9B7B5F', emoji: '📻' },

  audio: {
    durationSec: 89,
    speakers: [
      { id: 'camila', displayName: 'Camila', accent: 'US', gender: 'f',
        suggestedVoice: { voiceId: '9BWtsMINqrJLrRacOk9x', name: 'Aria', note: 'ElevenLabs · conversational US female — reads as a curious 28-year-old asking an honest question.' } },
      { id: 'jorge',  displayName: 'Jorge',  accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'cjVigY5qzO86Huf0OWal', name: 'Eric', note: 'ElevenLabs · mature US male — reads as an uncle in his sixties with a slow, reflective tone.' } },
    ],
    script: [
      { speakerId: 'camila', approxStartSec:  0, text: 'Tío Jorge, I turn twenty-eight next week. And I realised I know almost nothing about 1998. What was happening in the world the month I was born? Not the famous stuff — the normal stuff.' },
      { speakerId: 'jorge',  approxStartSec: 14, text: 'Hmm. May 1998. Let me think. Well — the first thing I remember is that nobody had the internet at home yet. Not in our family. If you wanted to find something, you went to the library or you asked your uncle. Which was me.' },
      { speakerId: 'camila', approxStartSec: 29, text: 'So you were the Google.' },
      { speakerId: 'jorge',  approxStartSec: 32, text: 'I was the Google. Second thing — your mother was learning how to drive. I was teaching her, because she didn\'t trust your grandfather. Every Sunday we went to that empty parking lot near the stadium. She used to cry after every class.' },
      { speakerId: 'camila', approxStartSec: 50, text: 'Mom never told me that.' },
      { speakerId: 'jorge',  approxStartSec: 53, text: 'Mothers don\'t tell their kids they used to cry at twenty-six. And the third thing — this is the one that surprises people — we weren\'t afraid. Not like now. In 1998, people believed things would keep getting better. Nobody thought: "What if the climate breaks?" or "What if the internet eats everything?" We just — assumed the future would be okay.' },
      { speakerId: 'camila', approxStartSec: 81, text: 'That\'s a strange thing to miss.' },
      { speakerId: 'jorge',  approxStartSec: 85, text: 'It\'s not strange. The future used to be a friend. Now it\'s a question. That\'s the biggest difference between your year and mine.' },
      { speakerId: 'camila', approxStartSec: 97, text: 'Do you think the future can be a friend again?' },
      { speakerId: 'jorge',  approxStartSec: 101, text: 'I don\'t know. But I think your generation gets to decide that. We didn\'t have to think about it. You do. And that\'s a harder job than mine was.' },
    ],
  },

  steps: [
    {
      kind: 'lead-in', title: 'Before we start', hookEmoji: '📻',
      intro: 'Everyone has a "year they were born" that they know almost nothing about. Today Camila asks her uncle Jorge what the normal, daily world looked like in May 1998. His answer is not about famous events — it\'s about how the FUTURE felt to people then.',
      openQuestions: [
        { id: 'li1', prompt: 'What year were you born? Do you know anything about what daily life was like that year?' },
        { id: 'li2', prompt: 'Have you ever asked a parent or grandparent what the world was like when they were your age?' },
        { id: 'li3', prompt: 'Jorge says "the future used to be a friend". Do you think the future feels like a friend or a question to your generation?' },
      ],
    },
    {
      kind: 'vocab', title: 'Key vocabulary', intro: '10 B1 items.',
      items: [
        { id: 'v1', word: 'the famous stuff / the normal stuff', pos: 'phrase', translation: 'Lo famoso / lo cotidiano.', example: 'Not the famous stuff — the normal stuff.', definition: 'a casual B1 pair to distinguish headline events from daily life' },
        { id: 'v2', word: 'a library',                       pos: 'noun',         translation: 'Una biblioteca.',            example: 'You went to the library or you asked your uncle.', definition: 'a public building full of books' },
        { id: 'v3', word: 'a parking lot',                   pos: 'noun',         translation: 'Un estacionamiento.',        example: 'That empty parking lot near the stadium.', definition: 'an open flat area for leaving cars' },
        { id: 'v4', word: 'to trust (someone)',              pos: 'verb',         translation: 'Confiar en alguien.',         example: 'She didn\'t trust your grandfather.',     definition: 'to believe someone is safe or reliable' },
        { id: 'v5', word: 'to assume',                       pos: 'verb',         translation: 'Suponer, dar por hecho.',    example: 'We just assumed the future would be okay.', definition: 'to think something is true without checking' },
        { id: 'v6', word: 'to keep getting + comparative',   pos: 'phrase',       translation: 'Seguir siendo cada vez más (algo).', example: 'People believed things would keep getting better.', definition: 'B1 continuous-improvement structure' },
        { id: 'v7', word: 'strange',                         pos: 'adjective',    translation: 'Extraño/a.',                  example: 'That\'s a strange thing to miss.',       definition: 'unusual, not what you would expect' },
        { id: 'v8', word: 'a generation',                    pos: 'noun',         translation: 'Una generación.',            example: 'Your generation gets to decide that.',    definition: 'all the people born around the same time' },
        { id: 'v9', word: 'a job (= responsibility)',        pos: 'noun',         translation: 'Una tarea / responsabilidad.', example: 'That\'s a harder job than mine was.',   definition: 'here: a responsibility, something someone must do' },
        { id: 'v10', word: 'the biggest difference',         pos: 'phrase',       translation: 'La mayor diferencia.',        example: 'That\'s the biggest difference between your year and mine.', definition: 'comparative B1 — superlative + "difference between X and Y"' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: 'To "assume" something is to…',
          options: [
            { id: 'a', text: 'believe it without checking' },
            { id: 'b', text: 'say that it is not true' },
            { id: 'c', text: 'check it very carefully' }
          ],
          correct: 'a', explain: 'Jorge says "We just — assumed the future would be okay." Nobody asked questions about it.' },
        { kind: 'mcq', id: 'vq2', prompt: 'If you "trust" someone, you believe they are…',
          options: [
            { id: 'a', text: 'taller' },
            { id: 'b', text: 'funny' },
            { id: 'c', text: 'reliable' }
          ],
          correct: 'c', explain: 'Trust = believe in their reliability.' },
        { kind: 'mcq', id: 'vq3', prompt: '"Your generation" refers to…',
          options: [
            { id: 'a', text: 'the people in your close family' },
            { id: 'b', text: 'the classmates you had at school' },
            { id: 'c', text: 'people born around the same time' }
          ],
          correct: 'c', explain: 'Generation = people of the same era.' },
      ],
    },
    {
      kind: 'prediction', title: 'What will you hear?', intro: 'Guess.',
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'Which THREE things will Jorge probably talk about?',
          options: [
            { id: 'a', text: 'famous people who died that year' },
            { id: 'b', text: 'no home internet, Camila\'s mother learning to drive, people not being afraid of the future' },
            { id: 'c', text: 'the weather, the prices, the music' }
          ],
          correct: 'b', explain: 'The teacher hint — small specific things.' },
        { kind: 'mcq', id: 'p2', prompt: 'What will Jorge\'s "biggest difference" be?',
          options: [
            { id: 'a', text: 'the cost of coffee' },
            { id: 'b', text: 'the weather' },
            { id: 'c', text: 'how the future felt — a friend then, a question now' }
          ],
          correct: 'c', explain: 'Jorge compares the feeling of the two times, not only prices or facts.' },
      ],
    },
    {
      kind: 'gist', title: 'Listen for the big picture', intro: 'First listen.',
      listenFor: ['The three things Jorge remembers', 'Why Camila\'s mother cried', 'Jorge\'s biggest difference between then and now'],
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'When Jorge says "I was the Google", he means…',
          options: [
            { id: 'a', text: 'he worked for the company' },
            { id: 'b', text: 'people asked him things' },
            { id: 'c', text: 'he had a perfect memory' }
          ],
          correct: 'b', explain: 'Context clue about 1998 before home internet.' },
        { kind: 'mcq', id: 'g2', prompt: 'Why does Jorge say Camila\'s mother cried after driving lessons?',
          options: [
            { id: 'a', text: 'she was learning something stressful' },
            { id: 'b', text: 'she wanted to have a different car' },
            { id: 'c', text: 'she was angry with her brother' }
          ],
          correct: 'a', explain: '"Mothers don\'t tell their kids they used to cry at twenty-six."' },
        { kind: 'true-false', id: 'g3', prompt: 'Jorge says people in 1998 were afraid of the climate and the internet.',
          correct: 'F', explain: 'He says the opposite — people weren\'t afraid.' },
        { kind: 'mcq', id: 'g4', prompt: 'What is Jorge\'s closing message?',
          options: [
            { id: 'a', text: 'The future is already decided for everybody.' },
            { id: 'b', text: 'People should live as they did in 1998.' },
            { id: 'c', text: 'Camila\'s generation can decide the future.' }
          ],
          correct: 'c', explain: 'Jorge says "I think your generation gets to decide that" and calls it "a harder job than mine was".' },
      ],
      allowTranscript: false,
    },
    {
      kind: 'detail', title: 'Listen for the details', intro: 'Second listen.', allowTranscript: true,
      questions: [
        { kind: 'gap-fill', id: 'd1', sentence: 'Camila turns ___ next week.',
          answers: ['28'], alts: [['twenty-eight']], hint: 'Exact age.' },
        { kind: 'mcq', id: 'd2', prompt: 'Where did Jorge teach Camila\'s mother to drive?',
          options: [
            { id: 'a', text: 'in an empty parking lot' },
            { id: 'b', text: 'at a driving school' },
            { id: 'c', text: 'on a road by the sea' }
          ],
          correct: 'a', explain: 'Jorge says "Every Sunday we went to that empty parking lot near the stadium."' },
        { kind: 'gap-fill', id: 'd3', sentence: 'Jorge says: "The future used to be a ___. Now it\'s a question."',
          answers: ['friend'], hint: 'Opposite of a stranger or an enemy.' },
        { kind: 'true-false', id: 'd4', prompt: 'Camila\'s mother told her about the crying when she was growing up.',
          correct: 'F', explain: '"Mothers don\'t tell their kids they used to cry at twenty-six."' },
        { kind: 'mcq', id: 'd5', prompt: 'When Jorge says "we were learning", he\'s using…',
          options: [
            { id: 'a', text: 'the past perfect, for an earlier action' },
            { id: 'b', text: 'the past continuous, for an action in progress' },
            { id: 'c', text: 'the present perfect, for a life experience' }
          ],
          correct: 'b', explain: 'B1 past continuous with "to be + verb-ing".' },
        { kind: 'gap-fill', id: 'd6', sentence: 'Jorge was teaching Patricia how to ___.',
          answers: ['drive'], hint: 'Something you do with a car.' },
      ],
    },
    {
      kind: 'language-awareness', title: 'Notice these expressions', intro: '5 B1 pieces.',
      chunks: [
        { id: 'c1', chunk: 'was / were + verb-ing', category: 'grammar-pattern', gloss: 'Estaba / estábamos + verbo-ando.', example: 'Your mother was learning how to drive. I was teaching her.', notice: 'Past continuous. For actions in progress at a specific past moment.' },
        { id: 'c2', chunk: 'she used to cry (past habit)', category: 'grammar-pattern', gloss: 'Ella solía llorar.', example: 'She used to cry after every class.', notice: '"Used to + base verb" for past habits that aren\'t true now.' },
        { id: 'c3', chunk: 'to keep getting + comparative', category: 'grammar-pattern', gloss: 'Seguir siendo cada vez más + (comparativo).', example: 'Things would keep getting better.', notice: 'Continuous improvement (or decline). Structure: "keep + verb-ing + comparative adjective".' },
        { id: 'c4', chunk: 'that\'s the biggest difference between X and Y', category: 'collocation', gloss: 'Esa es la mayor diferencia entre X y Y.', example: 'That\'s the biggest difference between your year and mine.', notice: 'B1 comparison closer. Superlative + "difference between" + two things.' },
        { id: 'c5', chunk: 'your generation gets to + base verb', category: 'collocation', gloss: 'A tu generación le toca + verbo.', example: 'Your generation gets to decide that.', notice: '"Get to + base verb" = have the chance / responsibility to. B1 register for a soft handover.' },
      ],
    },
    {
      kind: 'controlled-practice', title: 'Guided practice', intro: '7 drills.',
      activities: [
        { kind: 'gap-fill', id: 'cp1', sentence: 'When you called, I ___ cooking dinner.',
          answers: ['was'], hint: 'Past continuous with "I".' },
        { kind: 'mcq', id: 'cp2', prompt: 'Which sentence uses past continuous correctly?',
          options: [
            { id: 'a', text: 'They were wait for the bus when it started to rain.' },
            { id: 'b', text: 'They were waiting for the bus when it started to rain.' },
            { id: 'c', text: 'They was waiting for the bus when it started to rain.' }
          ],
          correct: 'b', explain: '"Was / were + verb-ING". And "they" takes "were".' },
        { kind: 'gap-fill', id: 'cp3', sentence: 'My father ___ to drive me to school every morning.',
          answers: ['used'], hint: 'Past habit.' },
        { kind: 'mcq', id: 'cp4', prompt: 'Which sentence uses "keep getting + comparative" correctly?',
          options: [
            { id: 'a', text: 'The weather keeps be colder every week.' },
            { id: 'b', text: 'The weather keeps colder every week.' },
            { id: 'c', text: 'The weather keeps getting colder every week.' }
          ],
          correct: 'c', explain: 'The pattern is keep + getting + comparative: "things would keep getting better".' },
        { kind: 'gap-fill', id: 'cp5', sentence: 'That\'s the biggest ___ between my old job and my new one.',
          answers: ['difference'], hint: 'B1 comparison noun.' },
        { kind: 'mcq', id: 'cp6', prompt: 'Which is a correct use of "get to + base verb"?',
          options: [
            { id: 'a', text: 'We get choose where to go for lunch.' },
            { id: 'b', text: 'We get to choose where to go today.' },
            { id: 'c', text: 'We get choosing where to go today.' }
          ],
          correct: 'b', explain: '"Get to + base verb" = have the chance to.' },
        { kind: 'gap-fill', id: 'cp7', sentence: '"I wasn\'t listening." / "You never ___ listening."',
          answers: ['are'], hint: 'The verb "to be" in the present, for "you".' },
      ],
    },
    {
      kind: 'production', title: 'Now you',
      intro: '90 seconds speaking or 100 words writing.',
      mode: 'speaking',
      prompt: 'Think of the year you were born. Ask yourself: what was normal daily life like that year? Which TECHNOLOGY didn\'t exist yet at home? What was the ONE thing people worried about then that we don\'t worry about now (or the other way around)? Use at least one past continuous ("my parents were…"), one "used to", and one "the biggest difference between X and Y".',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minSeconds: 90,
    },
  ],
};
