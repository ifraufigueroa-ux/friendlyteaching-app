// Friendlistenings® — B1+ · The semester I studied abroad
//
// A ~2:15 conversation. Pablo (26) tells Agus (25) about his semester
// in Lisbon five years ago — not the postcard version. B1+ — present
// perfect + 2nd/3rd conditional + phrasal verbs + mind you + although.

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB1PlusSemesterAbroad: FLLesson = {
  id:           'b1plus-semester-abroad',
  title:        'The semester I studied abroad',
  subtitle:     'Two friends unpack Pablo\'s Lisbon exchange, five years later',
  level:        'B1+',
  topic:        'Study abroad · perspective · loneliness',
  scenario:     'Agus is about to apply for an exchange programme. She asks Pablo over coffee what Lisbon was really like for him five years ago. He gives her the honest version — including the two months when he nearly came home.',
  estimatedMin: 40,
  tags:         ['study-abroad', 'reflection', 'present-perfect-continuous', '3rd-conditional', 'phrasal-verbs'],
  createdAt:    '2026-12-19',

  cover: { accent: '#5A8D9B', emoji: '🌍' },

  audio: {
    durationSec: 100,
    speakers: [
      { id: 'agus',  displayName: 'Agus',  accent: 'US', gender: 'f',
        suggestedVoice: { voiceId: 'cgSgspJ2msm6clMCkdW9', name: 'Jessica', note: 'ElevenLabs · expressive US female — asks the question she actually wants answered.' } },
      { id: 'pablo', displayName: 'Pablo', accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'iP95p4xoKVk53GoZ742B', name: 'Chris', note: 'ElevenLabs · casual US male — reads as someone looking back honestly at a complicated six months.' } },
    ],
    script: [
      { speakerId: 'agus',  approxStartSec:   0, text: 'Pablo, I\'m about to apply for the Lisbon exchange. Can I ask you the honest question? Was it worth it?' },
      { speakerId: 'pablo', approxStartSec:   9, text: 'Yes. But not for the reasons you\'ll see on the website. Let me tell you both parts, and you decide.' },
      { speakerId: 'agus',  approxStartSec:  18, text: 'Deal.' },
      { speakerId: 'pablo', approxStartSec:  20, text: 'The first six weeks were a postcard. New apartment with a tiny balcony. Classes in a language I half-spoke. Trips to Sintra on Sundays. I was walking around smiling at nothing. I thought: "This is it, this is why people do this."' },
      { speakerId: 'agus',  approxStartSec:  38, text: 'Then what?' },
      { speakerId: 'pablo', approxStartSec:  40, text: 'Then October. The weather changed. My Portuguese didn\'t improve as fast as I thought it would. I was always a little outside every conversation. And I missed my sister. I\'ve never missed anyone that much. It sounds small, but it wasn\'t.' },
      { speakerId: 'agus',  approxStartSec:  58, text: 'Did you think about coming home?' },
      { speakerId: 'pablo', approxStartSec:  62, text: 'Twice. I bought a flight for December that I didn\'t take. If I had taken it, I probably wouldn\'t have finished the semester. Although I want to be honest — nobody would have called me a coward for that. Not really. The loneliness was real.' },
      { speakerId: 'agus',  approxStartSec:  82, text: 'What changed?' },
      { speakerId: 'pablo', approxStartSec:  85, text: 'Not a big thing. A Portuguese classmate, Inês, invited me to her grandmother\'s house for Christmas. I went. Her grandmother didn\'t speak English and I didn\'t speak enough Portuguese. We mostly nodded at each other. But I stopped being outside something. I was in a kitchen. With a family that wasn\'t mine, yes, but IN a kitchen.' },
      { speakerId: 'agus',  approxStartSec: 110, text: 'And the last two months?' },
      { speakerId: 'pablo', approxStartSec: 113, text: 'The last two months were quiet. Not postcard, not crisis. Just — my life, over there. Mind you, that\'s probably the real thing. Not the first six weeks. I wouldn\'t do it again as a tourist. But I\'d do it again to have that quiet version of myself for two months.' },
    ],
  },

  steps: [
    {
      kind: 'lead-in', title: 'Before we start', hookEmoji: '🌍',
      intro: 'Study-abroad stories usually come in postcard form: trips, photos, friends. The real thing often has a quieter and harder middle chapter. Today Pablo gives Agus the honest version of his five-year-old Lisbon semester — including the two months he nearly came home.',
      openQuestions: [
        { id: 'li1', prompt: 'Have you ever lived in another country or city for more than a month? Did it have a hard middle chapter?' },
        { id: 'li2', prompt: 'Pablo says "I stopped being outside something". What does that mean to you?' },
        { id: 'li3', prompt: 'If a friend is considering a study-abroad programme, is it kinder to tell them the postcard version or the honest version?' },
      ],
    },
    {
      kind: 'vocab', title: 'Key vocabulary', intro: '10 B1+ items.',
      items: [
        { id: 'v1', word: 'an exchange (programme)',   pos: 'noun',         translation: 'Un intercambio (programa de estudios).', example: 'I\'m about to apply for the Lisbon exchange.', definition: 'a program where you study abroad for a semester or a year' },
        { id: 'v2', word: 'to be worth it',             pos: 'phrase',      translation: 'Valer la pena.',                     example: 'Was it worth it?',                               definition: 'to be a good decision given the cost' },
        { id: 'v3', word: 'a postcard (= idealised image)', pos: 'noun',   translation: 'Una postal (imagen idealizada).',     example: 'The first six weeks were a postcard.',           definition: 'B1+ metaphor for a beautiful, simplified version of something' },
        { id: 'v4', word: 'to half-speak (a language)', pos: 'verb',        translation: 'Hablar a medias (un idioma).',       example: 'Classes in a language I half-spoke.',             definition: 'to understand and speak partially, not fluently' },
        { id: 'v5', word: 'to be outside (a conversation)', pos: 'phrase', translation: 'Quedar afuera (de una conversación).', example: 'I was always a little outside every conversation.', definition: 'B1+ metaphor for feeling socially excluded despite being present' },
        { id: 'v6', word: 'loneliness',                 pos: 'noun',        translation: 'Soledad (como sensación dolorosa).', example: 'The loneliness was real.',                        definition: 'the painful feeling of being alone' },
        { id: 'v7', word: 'a coward',                   pos: 'noun',        translation: 'Un/a cobarde.',                      example: 'Nobody would have called me a coward.',           definition: 'a person without courage to face something difficult' },
        { id: 'v8', word: 'to nod at (someone)',        pos: 'phrasal-verb', translation: 'Asentir con la cabeza a alguien.',   example: 'We mostly nodded at each other.',                 definition: 'to move your head up and down to show agreement or hello' },
        { id: 'v9', word: 'mind you',                   pos: 'phrase',      translation: 'Eso sí / dicho esto.',               example: 'Mind you, that\'s probably the real thing.',      definition: 'B1+ qualifier that adds an important "but" without changing direction' },
        { id: 'v10', word: 'quiet (as a period of life)', pos: 'adjective',  translation: 'Tranquilo (como etapa de la vida).', example: 'The last two months were quiet.',                 definition: 'B1+ metaphor: calm, without drama, neither bad nor exciting' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: '"Mind you" is used to…',
          options: [
            { id: 'a', text: 'ask the other person a question' },
            { id: 'b', text: 'add a point that limits the last one' },
            { id: 'c', text: 'close the conversation politely' }
          ],
          correct: 'b', explain: 'Pablo first says the last months were quiet, and then adds "that\'s probably the real thing".' },
        { kind: 'mcq', id: 'vq2', prompt: 'If someone "half-speaks" a language, they…',
          options: [
            { id: 'a', text: 'can speak it only in part' },
            { id: 'b', text: 'can write it but not speak it' },
            { id: 'c', text: 'can speak it like a local' }
          ],
          correct: 'a', explain: 'Pablo took "Classes in a language I half-spoke", so he understood only some of it.' },
        { kind: 'mcq', id: 'vq3', prompt: 'When Pablo says he was "outside every conversation", he means…',
          options: [
            { id: 'a', text: 'he refused to talk to the other students' },
            { id: 'b', text: 'he was standing outdoors most of the time' },
            { id: 'c', text: 'he was present but did not feel included' }
          ],
          correct: 'c', explain: 'His Portuguese was slow to improve, so he could not really take part.' },
      ],
    },
    {
      kind: 'prediction', title: 'What will you hear?', intro: 'Guess.',
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'Which version of Lisbon will Pablo give Agus?',
          options: [
            { id: 'a', text: 'postcard only' },
            { id: 'b', text: 'he will refuse to answer' },
            { id: 'c', text: 'honest — both the postcard chapter AND the hard middle one' }
          ],
          correct: 'c', explain: 'Agus asks for "the honest question", so Pablo tells the good part and the bad part.' },
        { kind: 'mcq', id: 'p2', prompt: 'How will Pablo answer "was it worth it?"',
          options: [
            { id: 'a', text: '"I don\'t know"' },
            { id: 'b', text: '"Yes, but not for the reasons you\'ll see on the website"' },
            { id: 'c', text: '"No, don\'t go"' }
          ],
          correct: 'b', explain: 'He says yes, but with conditions, because the experience was not simple.' },
      ],
    },
    {
      kind: 'gist', title: 'Listen for the big picture', intro: 'First listen.',
      listenFor: ['The postcard chapter', 'The hard middle', 'What finally changed'],
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'What happened in October (his hard middle)?',
          options: [
            { id: 'a', text: 'he lost his scholarship and had no money' },
            { id: 'b', text: 'he felt lonely and his language was slow' },
            { id: 'c', text: 'his bike was stolen outside his flat' }
          ],
          correct: 'b', explain: 'Pablo mentions the weather, his Portuguese and his sister: "I\'ve never missed anyone that much."' },
        { kind: 'mcq', id: 'g2', prompt: 'What finally shifted things for him?',
          options: [
            { id: 'a', text: 'a Christmas invitation to a family home' },
            { id: 'b', text: 'a group of Chileans who lived near him' },
            { id: 'c', text: 'a new job in a restaurant in the centre' }
          ],
          correct: 'a', explain: 'Inês invited him to her grandmother\'s house, and he says "I stopped being outside something."' },
        { kind: 'true-false', id: 'g3', prompt: 'Pablo says the real thing from the whole semester was probably the last two quiet months, not the first six postcard weeks.',
          correct: 'T', explain: 'Verbatim.' },
        { kind: 'mcq', id: 'g4', prompt: 'Would Pablo do it again?',
          options: [
            { id: 'a', text: 'only if somebody else paid for it' },
            { id: 'b', text: 'yes, for the quiet last two months' },
            { id: 'c', text: 'no, he would never do it again' }
          ],
          correct: 'b', explain: 'Pablo says he would do it again "to have that quiet version of myself for two months".' },
      ],
      allowTranscript: false,
    },
    {
      kind: 'detail', title: 'Listen for the details', intro: 'Second listen.', allowTranscript: true,
      questions: [
        { kind: 'gap-fill', id: 'd1', sentence: 'Pablo bought a flight home for ___ that he didn\'t take.',
          answers: ['December'], hint: 'A month.' },
        { kind: 'mcq', id: 'd2', prompt: 'When Pablo says "If I had taken it, I probably wouldn\'t have finished the semester", he is using…',
          options: [
            { id: 'a', text: 'the third conditional, for an imagined past' },
            { id: 'b', text: 'the past simple, for a finished action' },
            { id: 'c', text: 'the first conditional, for a possible future' }
          ],
          correct: 'a', explain: 'If + had taken, wouldn\'t have finished. He did not take the flight, so it is not real.' },
        { kind: 'gap-fill', id: 'd3', sentence: 'His classmate\'s name was ___.',
          answers: ['Inês'], alts: [['Ines']], hint: 'A Portuguese name.' },
        { kind: 'true-false', id: 'd4', prompt: 'Pablo could speak enough Portuguese to have a full conversation with Inês\'s grandmother.',
          correct: 'F', explain: '"We mostly nodded at each other."' },
        { kind: 'mcq', id: 'd5', prompt: 'When Pablo says "mind you, that\'s probably the real thing", he is…',
          options: [
            { id: 'a', text: 'closing the conversation because he is tired' },
            { id: 'b', text: 'saying that he has changed his mind about it' },
            { id: 'c', text: 'adding a thought that changes the picture' }
          ],
          correct: 'c', explain: '"Quiet" could sound negative, so he adds that this part was the most real.' },
        { kind: 'true-false', id: 'd6', prompt: 'Pablo spent Christmas at the home of a Portuguese classmate\'s grandmother.',
          correct: 'T', explain: '"A Portuguese classmate, Inês, invited me to her grandmother\'s house for Christmas."' },
      ],
    },
    {
      kind: 'language-awareness', title: 'Notice these expressions', intro: '5 B1+ pieces.',
      chunks: [
        { id: 'c1', chunk: 'was it worth it?', category: 'collocation', gloss: '¿Valió la pena?', example: 'Was it worth it?', notice: 'B1+ core question. Also: "it\'s worth X" ("it\'s worth the risk").' },
        { id: 'c2', chunk: 'didn\'t improve as fast as I thought it would', category: 'grammar-pattern', gloss: 'No mejoró tan rápido como pensé que lo haría.', example: 'My Portuguese didn\'t improve as fast as I thought it would.', notice: 'B1+ comparison "as + adj + as + clause". Classic expectation-vs-reality structure.' },
        { id: 'c3', chunk: 'if I had X, I would have Y', category: 'grammar-pattern', gloss: 'Si hubiera X, habría Y. — condicional 3.', example: 'If I had taken it, I probably wouldn\'t have finished.', notice: 'Third conditional for imagined past outcomes. "If + past perfect" + "would have + past participle".' },
        { id: 'c4', chunk: 'although / mind you', category: 'discourse-marker', gloss: 'Aunque / eso sí.', example: 'Although I want to be honest… Mind you, that\'s probably the real thing.', notice: 'B1+ qualifiers. "Although" hedges an admission; "mind you" adds an important "but" without changing direction.' },
        { id: 'c5', chunk: 'I wouldn\'t do it again as X, but I\'d do it again to Y', category: 'grammar-pattern', gloss: 'No volvería a hacerlo como X, pero sí lo haría para Y.', example: 'I wouldn\'t do it again as a tourist. But I\'d do it again to have that quiet version of myself for two months.', notice: 'B1+ nuanced closer: reject one frame, accept another.' },
      ],
    },
    {
      kind: 'controlled-practice', title: 'Guided practice', intro: '8 drills.',
      activities: [
        { kind: 'mcq', id: 'cp1', prompt: 'Which sentence uses the third conditional correctly?',
          options: [
            { id: 'a', text: 'If I studied harder, I would have passed.' },
            { id: 'b', text: 'If I would have studied, I passed.' },
            { id: 'c', text: 'If I had studied harder, I would have passed.' }
          ],
          correct: 'c', explain: '"If + had + past participle, would have + past participle".' },
        { kind: 'gap-fill', id: 'cp2', sentence: 'My new job isn\'t as hard ___ I thought it would be.',
          answers: ['as'], hint: 'Comparison structure.' },
        { kind: 'mcq', id: 'cp3', prompt: 'Which sentence uses "mind you" correctly?',
          options: [
            { id: 'a', text: 'I loved the film. Mind you, the ending was a mess.' },
            { id: 'b', text: 'The film mind you ending was a mess, but I loved it.' },
            { id: 'c', text: 'Mind you I loved the film and also the ending of it.' }
          ],
          correct: 'a', explain: 'It starts a new sentence, with a comma, and limits what you said before.' },
        { kind: 'gap-fill', id: 'cp4', sentence: 'Honestly, Rome was beautiful, but it wasn\'t ___ it. The crowds were impossible.',
          answers: ['worth'], hint: 'An adjective about value: was the result good enough for the effort?' },
        { kind: 'mcq', id: 'cp5', prompt: 'Which third-conditional sentence is grammatically correct?',
          options: [
            { id: 'a', text: 'If she hadn\'t called, I wouldn\'t known.' },
            { id: 'b', text: 'If she hadn\'t called, I wouldn\'t have known.' },
            { id: 'c', text: 'If she had not called, I would not know.' }
          ],
          correct: 'b', explain: '"had + past participle" + "would have + past participle".' },
        { kind: 'gap-fill', id: 'cp6', sentence: 'The train wasn\'t ___ crowded as I thought it would be.',
          answers: ['as'], hint: '"As + adj + as" with a comparison.' },
        { kind: 'mcq', id: 'cp7', prompt: 'Which phrase is a classic B1+ nuanced closer?',
          options: [
            { id: 'a', text: 'I don\'t know if I would do it again or not, to be honest with you.' },
            { id: 'b', text: 'I would do it only once in my life, and then never do it again.' },
            { id: 'c', text: 'I wouldn\'t do it again as a tourist, but I would do it to learn.' }
          ],
          correct: 'c', explain: 'The "reject one frame, accept another" structure.' },
        { kind: 'gap-fill', id: 'cp8', sentence: 'Although the trip was hard, ___ probably one of the most important things I\'ve done.',
          answers: ['it\'s'], alts: [['it is']], hint: 'Contraction of "it is".' },
      ],
    },
    {
      kind: 'production', title: 'Now you',
      intro: '90–120 seconds speaking or 130 words writing.',
      mode: 'speaking',
      prompt: 'Think of a place or experience you spent time in for 3+ months — an exchange, a long trip, a first job, a new city. Give the honest version: the postcard chapter, the hard middle, and what (if anything) changed in you. Use: at least one third conditional ("If I had X, I would have Y"), one "mind you" qualifier, and one "I wouldn\'t do it again as X, but I\'d do it again to Y".',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minSeconds: 90,
    },
  ],
};
