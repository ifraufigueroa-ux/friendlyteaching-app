// Friendlistenings® — A2 · What I miss about my hometown
//
// A ~1:30 monologue. Fer, 30, lives in Madrid now but grew up in a
// small town. She tells us three specific things she misses — none of
// them are what strangers expect. A2.

import type { FLLesson } from '@/types/friendlistenings';

export const lessonA2MissAboutHometown: FLLesson = {
  id:           'a2-miss-about-hometown',
  title:        'What I miss about my hometown',
  subtitle:     "A woman in Madrid talks about home",
  level:        'A2',
  topic:        'Home · identity · small things',
  scenario:     'Fer moved to Madrid five years ago. She misses her hometown, but not the beach or the food that tourists expect — three very specific small things.',
  estimatedMin: 30,
  tags:         ['reflection', 'home', 'past-simple', 'contrast'],
  createdAt:    '2026-12-19',

  cover: { accent: '#C78577', emoji: '🌆' },

  audio: {
    speed: 0.85,
    durationSec: 68,
    speakers: [
      { id: 'fer', displayName: 'Fer', accent: 'US', gender: 'f',
        suggestedVoice: { voiceId: 'XrExE9yKIg1WjnnlVkGX', name: 'Matilda', note: 'ElevenLabs · warm friendly US female — reads as a 30-year-old with a gentle reflective tone.' } },
    ],
    script: [
      { speakerId: 'fer', approxStartSec:  0, text: 'I moved to Madrid five years ago. My hometown is small. On the coast, in the south. When people ask me what I miss, they expect me to say "the beach" or "the food". No. I miss three small things.' },
      { speakerId: 'fer', approxStartSec: 20, text: 'First: the sound of my neighbours in the morning. In my building here, I don\'t know anyone. In my hometown, I knew every sound. Mrs. Ana opened her window at seven. Mr. Luis coughed at eight. The world was full of my people.' },
      { speakerId: 'fer', approxStartSec: 42, text: 'Second: the bakery smell on Sunday. One street, one bakery, one time. Here I can buy bread every day. But that specific Sunday morning smell — I can\'t find it anywhere.' },
      { speakerId: 'fer', approxStartSec: 62, text: 'Third: the quiet. I never thought I would miss the quiet. But I do. At night, Madrid talks all the time. In my town, at midnight, you could hear the ocean. Even now, when I close my eyes, I can hear it.' },
    ],
  },

  steps: [
    {
      kind: 'lead-in', title: 'Before we start', hookEmoji: '🌆',
      slideIntro: "Fer moved from a small town on the coast to Madrid. People always ask her, \"What do you miss?\" Today she answers.",
      intro: "Fer moved from a small town on the coast to Madrid. People always ask her, \"What do you miss?\" Today she answers. She tells us about the town she left.",
      openQuestions: [
        { id: 'li1', prompt: 'Do you live in the same town where you were born? If not, what do you miss?' },
        { id: 'li2', prompt: "Think of a place from your childhood. What do you remember first?" },
        { id: 'li3', prompt: "Is it easy or difficult to move to a big city? Why?" },
      ],
    },
    {
      kind: 'vocab', title: 'Key vocabulary', intro: '8 A2 items.',
      items: [
        { id: 'v1', word: 'a hometown',      pos: 'noun',         translation: 'Ciudad natal.',             example: "My hometown has one cinema.",                         definition: 'the town where you were born or grew up' },
        { id: 'v2', word: 'the coast',       pos: 'noun',         translation: 'La costa (del mar).',       example: "We drove along the coast.",                    definition: "the part of a country where the land ends and the beaches begin" },
        { id: 'v3', word: 'to miss (someone/something)', pos: 'verb', translation: 'Extrañar.',             example: "I miss my brother.",                 definition: 'to feel sad because something is not with you anymore' },
        { id: 'v4', word: 'a neighbour',     pos: 'noun',         translation: 'Un vecino/a.',              example: "My neighbour has two cats.",     definition: 'a person who lives next to or near you' },
        { id: 'v5', word: "a building",        pos: 'noun',         translation: "Un edificio.",            example: "My building has six floors.",                    definition: "a place with walls and a roof, like a school or a block of flats" },
        { id: 'v6', word: 'a smell',         pos: 'noun',         translation: 'Un olor.',                  example: "I love the smell of coffee.",                              definition: 'what your nose feels' },
        { id: 'v7', word: 'the quiet',       pos: 'noun',         translation: 'El silencio.',              example: "I love the quiet of the mountains.",                              definition: 'the absence of sound' },
        { id: 'v8', word: "midnight",       pos: 'noun',         translation: "La medianoche.",                example: "The last bus leaves at midnight.",                       definition: "twelve o'clock at night" },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: '"The quiet" is…',
          options: [
            { id: 'a', text: 'a dark place' },
            { id: 'b', text: 'no noise' },
            { id: 'c', text: 'lots of noise' }
          ],
          correct: 'b', explain: "\"The quiet\" is a noun here: a time or place with no noise." },
        { kind: 'mcq', id: 'vq2', prompt: "\"Midnight\" is…",
          options: [
            { id: 'a', text: "time for lunch" },
            { id: 'b', text: "five in the afternoon" },
            { id: 'c', text: "the middle of the night" }
          ],
          correct: 'c', explain: "Midnight is twelve o'clock at night. The opposite is midday." },
        { kind: 'mcq', id: 'vq3', prompt: '"To miss" something means…',
          options: [
            { id: 'a', text: 'remember to buy it again' },
            { id: 'b', text: 'feel sad without it' },
            { id: 'c', text: 'throw it in the bin' }
          ],
          correct: 'b', explain: "You miss people, places and things that are far away." },
      ],
    },
    {
      kind: 'prediction', title: 'What will you hear?', intro: "Fer is going to tell us what she misses about her town. Make a guess.",
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'Will Fer say she misses the beach and the food?',
          options: [
            { id: 'a', text: 'no, she will miss smaller specific things' },
            { id: 'b', text: 'yes, both' },
            { id: 'c', text: 'she will not answer' }
          ],
          correct: 'a', explain: 'The scenario hints at specific small things.' },
        { kind: 'mcq', id: 'p2', prompt: 'How many specific things will she list?',
          options: [
            { id: 'a', text: 'three' },
            { id: 'b', text: 'seven' },
            { id: 'c', text: 'one' }
          ],
          correct: 'a', explain: 'Listen for "First", "Second" and "Third". They help you to follow her list.' },
      ],
    },
    {
      kind: 'gist', title: 'Listen for the big picture', intro: 'One listen.',
      listenFor: ["The things she misses", 'What people expect her to say', 'What she can still hear when she closes her eyes'],
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'What are her three things?',
          options: [
            { id: 'a', text: 'her neighbours, the bakery smell and the quiet' },
            { id: 'b', text: 'her family, her best friends and her school' },
            { id: 'c', text: 'the beach, the food and the warm weather' }
          ],
          correct: 'a', explain: 'She counts them: "the sound of my neighbours", "the bakery smell on Sunday" and "the quiet".' },
        { kind: 'mcq', id: 'g2', prompt: 'What do people expect her to say she misses?',
          options: [
            { id: 'a', text: 'her old job and her boss' },
            { id: 'b', text: 'the warm, sunny weather' },
            { id: 'c', text: 'the beach or the food' }
          ],
          correct: 'c', explain: 'She says "they expect me to say \'the beach\' or \'the food\'. No."' },
        { kind: 'true-false', id: 'g3', prompt: 'At night in Madrid, Fer can hear the ocean.',
          correct: 'F', explain: 'Madrid "talks all the time". Only when she closes her eyes does she still hear the ocean.' },
      ],
      allowTranscript: false,
    },
    {
      kind: 'detail', title: 'Listen for the details', intro: 'Second listen.', allowTranscript: true,
      questions: [
        { kind: 'gap-fill', id: 'd1', sentence: 'Fer moved to Madrid ___ years ago.',
          answers: ['five'], alts: [['5']], hint: 'Exact number.' },
        { kind: 'mcq', id: 'd2', prompt: 'Mrs. Ana opened her window at…',
          options: [
            { id: 'a', text: 'six' },
            { id: 'b', text: 'eight' },
            { id: 'c', text: 'seven' }
          ],
          correct: 'c', explain: '"Mrs. Ana opened her window at seven."' },
        { kind: 'gap-fill', id: 'd3', sentence: 'Fer misses the ___ smell on Sunday.',
          answers: ['bakery'], hint: 'Where bread is made.' },
        { kind: 'true-false', id: 'd4', prompt: 'Fer never thought she would miss the quiet.',
          correct: 'T', explain: 'Verbatim.' },
        { kind: 'mcq', id: 'd5', prompt: 'When people ask Fer what she misses, she does NOT say…',
          options: [
            { id: 'a', text: 'the beach or the food' },
            { id: 'b', text: 'the bakery smell on Sunday' },
            { id: 'c', text: 'the sound of her neighbours' }
          ],
          correct: 'a', explain: 'She says they expect her to say that, but she says three small things instead.' },
        { kind: 'gap-fill', id: 'd6', sentence: 'In her town, at midnight you could hear the ___.',
          answers: ['ocean'], alts: [['sea']], hint: 'A very big body of salt water.' },
      ],
    },
    {
      kind: 'language-awareness', title: 'Notice these expressions', intro: 'Five expressions from the conversation that you can reuse.',
      chunks: [
        { id: 'c1', chunk: 'first / second / third (listing)', category: 'discourse-marker', gloss: 'Primero / segundo / tercero.', example: 'First: the sound. Second: the bakery smell. Third: the quiet.', notice: 'A2 list opener. Use at the start of each item with a colon or comma after.' },
        { id: 'c2', chunk: 'the sound of (something)', category: 'collocation', gloss: 'El sonido de (algo).', example: 'The sound of my neighbours in the morning.', notice: '"Sound" + "of" + noun. Use for specific audible memories.' },
        {
          id:       'c3',
          chunk:    'I never thought I would miss…',
          category: 'collocation',
          gloss:    'Nunca pensé que extrañaría X.',
          example:  'I never thought I would miss the quiet.',
          notice:   'A2 surprise structure. "Never thought" + "I would" + base verb.',
        },
        { id: 'c4', chunk: 'at night / at midnight / in the morning', category: 'collocation', gloss: 'De noche / a medianoche / en la mañana.', example: 'At night, Madrid talks all the time.', notice: '"At" for specific moments (night, noon, midnight); "in" for larger blocks (the morning, the afternoon).' },
        { id: 'c5', chunk: 'when I close my eyes', category: 'collocation', gloss: 'Cuando cierro los ojos.', example: 'When I close my eyes, I can hear it.', notice: 'A2 memory trigger phrase. Pair with "I can hear / see / smell".' },
      ],
    },
    {
      kind: 'controlled-practice', title: 'Guided practice', intro: 'Use the expressions from Step 6 in short tasks.',
      activities: [
        { kind: 'gap-fill', id: 'cp1', sentence: '___, I need coffee. Second, I need breakfast.',
          answers: ['First'], hint: 'List opener.' },
        { kind: 'gap-fill', id: 'cp2', sentence: 'I love the sound ___ rain on the roof.',
          answers: ['of'], hint: '"The sound ___ X".' },
        { kind: 'mcq', id: 'cp3', prompt: 'Which sentence is correct?',
          options: [
            { id: 'a', text: 'I never thought I will miss my old school.' },
            { id: 'b', text: 'I never thought I would miss my old school.' },
            { id: 'c', text: 'I never think I would miss my old school.' }
          ],
          correct: 'b', explain: '"Never thought" (past) + "I would".' },
        { kind: 'gap-fill', id: 'cp4', sentence: '___ midnight, the city is quiet.',
          answers: ['At'], hint: 'Preposition for a specific moment.' },
        { kind: 'mcq', id: 'cp5', prompt: 'Which preposition fits? "___ the morning, I drink tea."',
          options: [
            { id: 'a', text: 'on' },
            { id: 'b', text: 'at' },
            { id: 'c', text: 'in' }
          ],
          correct: 'c', explain: '"In the morning" for big time blocks.' },
        { kind: 'gap-fill', id: 'cp6', sentence: 'When I close my eyes, I can ___ my grandmother\'s voice.',
          answers: ['hear'], hint: 'Verb for sound.' },
      ],
    },
    {
      kind: 'production', title: 'Now you',
      intro: 'Write about 70 words.',
      mode: 'writing',
      prompt: 'Think of a place you miss (your hometown, a grandparent\'s house, your old school). List THREE small things you miss. Not the obvious ones. Use "First… Second… Third…" and "I never thought I would miss…".',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minWords: 70,
    },
  ],
};
