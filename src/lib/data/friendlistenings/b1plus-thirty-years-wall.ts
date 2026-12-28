// Friendlistenings® — B1+ · Thirty years after the wall came down
//
// A ~2:15 conversation between a twenty-eight-year-old, Valeria, and
// her friend's grandmother Helga, who crossed the Berlin Wall in the
// first hours after it opened. Helga's version is nothing like the
// grand narrative Valeria learned at school.
//
// CEFR: B1+ — past simple + past perfect, used to / would (past habit),
// reported speech, passive simple, modals of speculation (must have /
// might have), discourse markers (whereas, although, in fact).

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB1PlusThirtyYearsWall: FLLesson = {
  id:           'b1plus-thirty-years-wall',
  title:        'Thirty years after the wall came down',
  subtitle:     'A twenty-eight-year-old and the woman who crossed on night one',
  level:        'B1+',
  topic:        'Oral history · Berlin Wall · lived experience',
  scenario:     'Valeria, 28, has been reading a book about the fall of the Berlin Wall. Her friend\'s grandmother, Helga, crossed it on 9 November 1989 — four hours after the border guards stopped checking. Over coffee in Helga\'s small kitchen, Valeria asks her what the grand story got wrong.',
  estimatedMin: 40,
  tags:         ['history', 'oral-history', 'past-perfect', 'reported-speech', 'modals-of-speculation'],
  createdAt:    '2026-12-18',

  cover: { accent: '#4F4A6B', emoji: '🧱' },

  audio: {
    durationSec: 112,
    speakers: [
      { id: 'valeria', displayName: 'Valeria', accent: 'US', gender: 'f',
        suggestedVoice: { voiceId: '9BWtsMINqrJLrRacOk9x', name: 'Aria', note: 'ElevenLabs · conversational US female, late-twenties, respectful and curious.' } },
      { id: 'helga',   displayName: 'Helga',   accent: 'UK', gender: 'f',
        suggestedVoice: { voiceId: 'pFZP5JQG7iQjIQuC4Bku', name: 'Lily', note: 'ElevenLabs · warm UK female, calm — reads as a woman in her late seventies telling a story she has told many times but still feels.' } },
    ],
    script: [
      { speakerId: 'valeria', approxStartSec:   0, text: 'Helga, I\'ve been reading this book about the Wall. It\'s a big anniversary this month — thirty-six years. And the way the book tells it, it\'s all champagne and hammers on the concrete. Was it like that for you?' },
      { speakerId: 'helga',   approxStartSec:  14, text: 'That came later. The night it actually opened, it was quieter than you think. We had heard a rumour on the radio — a journalist at a press conference had misread a note. By the time we got to the crossing, nobody really knew if the guards would let us through.' },
      { speakerId: 'helga',   approxStartSec:  35, text: 'I\'d been living in that neighbourhood for twenty-two years. I used to walk past the Wall every morning to work. On that night, I walked the same route. And at the checkpoint, nothing happened. They just… stopped checking.' },
      { speakerId: 'valeria', approxStartSec:  53, text: 'What did you do first?' },
      { speakerId: 'helga',   approxStartSec:  57, text: 'I crossed. I walked three blocks. I turned around. I walked back. I wanted to know I could. And then I went home. I didn\'t drink champagne until the following Saturday. The hammer-on-concrete pictures — those were tourists, mostly, by December.' },
      { speakerId: 'valeria', approxStartSec:  75, text: 'What does the big story get wrong, in your view?' },
      { speakerId: 'helga',   approxStartSec:  80, text: 'It skips what happened the morning after, and the year after. The book you\'re reading probably ends in November. My friends were still trying to figure out which doctor to see, whether their factory would still be open, whether the money in the bank was real money. In fact, half of them lost their jobs within two years. The concrete came down, whereas the lives people had built around it took much longer.' },
      { speakerId: 'valeria', approxStartSec: 108, text: 'That\'s not in the book.' },
      { speakerId: 'helga',   approxStartSec: 111, text: 'It never is. Although I will say — I don\'t want to be the woman who takes the good moment away from you. It WAS a good moment. It must have been one of the three or four times in my life I felt the air change. Just — the air changed, and then the rest of life slowly moved to match it.' },
    ],
  },

  steps: [
    {
      kind: 'lead-in', title: 'Before we start', hookEmoji: '🧱',
      intro: 'Big historical moments — the fall of a wall, the end of a war, the first vote after a dictatorship — get told, inside a generation, as neat stories. The people who actually lived them often remember something messier. Today, Helga, who crossed the Berlin Wall on the night of 9 November 1989, tells Valeria what the grand story leaves out.',
      openQuestions: [
        { id: 'li1', prompt: 'Is there a big historical event in your country that your grandparents lived through? Have you asked them what it was really like?' },
        { id: 'li2', prompt: 'Why do you think "big stories" simplify complicated events? Who gains from the simpler version?' },
        { id: 'li3', prompt: 'If someone you love lived through a historical moment and told you a version very different from the book version, which one would you believe — and why?' },
      ],
    },
    {
      kind: 'vocab', title: 'Key vocabulary', intro: '10 B1+ items.',
      items: [
        { id: 'v1', word: 'an anniversary',  pos: 'noun', translation: 'Un aniversario.', example: 'It\'s a big anniversary this month.', definition: 'the date each year when an event is remembered' },
        { id: 'v2', word: 'a rumour',        pos: 'noun', translation: 'Un rumor.', example: 'We had heard a rumour on the radio.', definition: 'information shared between people that may or may not be true' },
        { id: 'v3', word: 'a checkpoint',    pos: 'noun', translation: 'Un puesto de control.', example: 'At the checkpoint, nothing happened.', definition: 'a place where documents are checked, often at a border' },
        { id: 'v4', word: 'to turn around',  pos: 'phrasal-verb', translation: 'Darse vuelta, volverse.', example: 'I walked three blocks. I turned around.', definition: 'to change the direction you were walking in' },
        { id: 'v5', word: 'to figure out',   pos: 'phrasal-verb', translation: 'Resolver, descifrar.', example: 'My friends were still trying to figure out which doctor to see.', definition: 'to find the answer through thought' },
        { id: 'v6', word: 'the following (day/week)', pos: 'phrase', translation: 'El día / la semana siguiente.', example: 'I didn\'t drink champagne until the following Saturday.', definition: 'the one that comes after' },
        { id: 'v7', word: 'in your view',    pos: 'phrase', translation: 'Según tu opinión / a tu modo de ver.', example: 'What does the big story get wrong, in your view?', definition: 'according to how you personally see things' },
        { id: 'v8', word: 'in fact',         pos: 'phrase', translation: 'De hecho.', example: 'In fact, half of them lost their jobs within two years.', definition: 'adds a stronger, often surprising, piece of evidence' },
        { id: 'v9', word: 'to take (something) away from (someone)', pos: 'phrase', translation: 'Quitarle algo (a alguien).', example: 'I don\'t want to be the woman who takes the good moment away from you.', definition: 'to remove something valuable someone had' },
        { id: 'v10', word: 'to match (something)', pos: 'verb', translation: 'Coincidir con (algo).', example: 'The rest of life slowly moved to match it.', definition: 'to become the same as; to fit' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: 'A "rumour" is…',
          options: [{ id: 'a', text: 'an old song about a city' },
{ id: 'b', text: 'an official announcement' },
{ id: 'c', text: 'news that may not be true' }
          ],
          correct: 'c', explain: 'Helga heard it before anyone knew the truth: "nobody really knew if the guards would let us through".' },
        { kind: 'mcq', id: 'vq2', prompt: '"In fact" at the start of a sentence signals…',
          options: [{ id: 'a', text: 'a complete change of topic' },
{ id: 'b', text: 'stronger evidence for the point' },
{ id: 'c', text: 'a joke about what was said' }
          ],
          correct: 'b', explain: 'Helga says "In fact, half of them lost their jobs" to support her idea that life was hard afterwards.' },
        { kind: 'mcq', id: 'vq3', prompt: 'If you "figure out" a problem, you…',
          options: [{ id: 'a', text: 'draw a picture of it' },
{ id: 'b', text: 'find the answer to it' },
{ id: 'c', text: 'decide to ignore it' }
          ],
          correct: 'b', explain: 'Figure out = work out / solve mentally.' },
      ],
    },
    {
      kind: 'prediction', title: 'What will you hear?', intro: 'Guess.',
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'Helga\'s version of the night will probably be…',
          options: [
            { id: 'a', text: 'louder and more dramatic than the book' },
            { id: 'b', text: 'quieter and more uncertain than the book' },
            { id: 'c', text: 'exactly the same as the book' }
          ],
          correct: 'b', explain: 'That\'s the whole point of the conversation.' },
        { kind: 'mcq', id: 'p2', prompt: 'When asked what the big story gets wrong, Helga will point at…',
          options: [
            { id: 'a', text: 'the year of the event' },
            { id: 'b', text: 'what happened the MORNING AFTER — jobs, money, health care' },
            { id: 'c', text: 'who was in the government' }
          ],
          correct: 'b', explain: 'The real aftermath lasts much longer than the moment.' },
      ],
    },
    {
      kind: 'gist', title: 'Listen for the big picture', intro: 'First listen.',
      listenFor: ['How Helga describes the first night', 'What she did first', 'What the "big story" leaves out, in her view'],
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'Helga says the night the Wall actually opened was…',
          options: [
            { id: 'a', text: 'quieter than people think today' },
            { id: 'b', text: 'full of champagne and loud music' },
            { id: 'c', text: 'a night she can\'t remember well' }
          ],
          correct: 'a', explain: 'She explicitly reframes the famous image.' },
        { kind: 'mcq', id: 'g2', prompt: 'The very first thing Helga did after crossing was…',
          options: [
            { id: 'a', text: 'hug a stranger and then sing with the crowd' },
            { id: 'b', text: 'break off a small piece of the Wall to keep' },
            { id: 'c', text: 'walk three blocks, turn around and walk back' }
          ],
          correct: 'c', explain: 'Helga says "I walked three blocks. I turned around. I walked back. I wanted to know I could."' },
        { kind: 'true-false', id: 'g3', prompt: 'Helga says half of her friends lost their jobs within two years of the Wall opening.',
          correct: 'T', explain: 'Verbatim.' },
        { kind: 'mcq', id: 'g4', prompt: 'Helga ends by…',
          options: [
            { id: 'a', text: 'saying that it was a good moment, but only a beginning' },
            { id: 'b', text: 'refusing to answer the last question that Valeria asks' },
            { id: 'c', text: 'saying that the moment was not important in her life' }
          ],
          correct: 'a', explain: 'Helga says "the air changed, and then the rest of life slowly moved to match it".' },
      ],
      allowTranscript: false,
    },
    {
      kind: 'detail', title: 'Listen for the details', intro: 'Second listen, transcript on.', allowTranscript: true,
      questions: [
        { kind: 'gap-fill', id: 'd1', sentence: 'Helga had been living in that neighbourhood for ___ years.',
          answers: ['twenty-two'], alts: [['22']], hint: 'She says the exact number.' },
        { kind: 'mcq', id: 'd2', prompt: 'How did the news about the border reach Helga?',
          options: [
            { id: 'a', text: 'an official announcement by the government' },
            { id: 'b', text: 'a rumour that she heard on the radio' },
            { id: 'c', text: 'a neighbour who knocked on her door' }
          ],
          correct: 'b', explain: 'Helga says "We had heard a rumour on the radio". A journalist had misread a note.' },
        { kind: 'gap-fill', id: 'd3', sentence: 'Helga didn\'t drink champagne until the ___ Saturday.',
          answers: ['following'], hint: 'The next one.' },
        { kind: 'true-false', id: 'd4', prompt: 'Helga says the concrete came down quickly, whereas the lives people had built around it took much longer.',
          correct: 'T', explain: 'Verbatim contrast.' },
        { kind: 'mcq', id: 'd5', prompt: 'When Helga says "it must have been one of the three or four times in my life I felt the air change", she is using…',
          options: [
            { id: 'a', text: 'the present perfect, for her whole life' },
            { id: 'b', text: 'a modal verb, to guess about the past' },
            { id: 'c', text: 'the simple past, for a finished action' }
          ],
          correct: 'b', explain: '"Must have been" = speculation about the past.' },
        { kind: 'gap-fill', id: 'd6', sentence: 'When the Wall opened, Helga had lived near it for ___ years.',
          answers: ['twenty-two'], alts: [['22']], hint: 'The exact number of years.' },
      ],
    },
    {
      kind: 'language-awareness', title: 'Past perfect: the past before the past', intro: 'Helga tells the story of one night, and sometimes she goes back to what happened before it.',
      chunks: [
        {
          id:       'c1',
          chunk:    '(+) had + past participle',
          category: 'grammar-pattern',
          gloss:    'Lo que ya había pasado antes de otro momento del pasado',
          example:  'We had heard a rumour on the radio — a journalist at a press conference had misread a note.',
          notice:   'The story is that night. The rumour and the mistake came first, so they take had. The form is the same for every person.',
        },
        {
          id:       'c2',
          chunk:    'had been + -ing + for',
          category: 'grammar-pattern',
          gloss:    'Cuánto tiempo llevaba pasando algo hasta ese momento',
          example:  'I\'d been living in that neighbourhood for twenty-two years.',
          notice:   '\'d = had. Use had been + -ing for an activity that was in progress until that point.',
        },
        {
          id:       'c3',
          chunk:    'past simple for the main story',
          category: 'grammar-pattern',
          gloss:    'Los hechos de esa noche, en orden',
          example:  'I crossed. I walked three blocks. I turned around.',
          notice:   'When events are in order, the past simple is enough. Only use had to jump back.',
        },
        {
          id:       'c4',
          chunk:    'relative clause + had',
          category: 'grammar-pattern',
          gloss:    'Dar contexto anterior sobre algo',
          example:  'The lives people had built around it took much longer.',
          notice:   'People built those lives before the Wall came down, so: had built.',
        },
      ],
    },
    {
      kind: 'controlled-practice', title: 'Guided practice', intro: 'Use the structure from Step 6. When you see a verb in brackets, change its form.',
      activities: [
        {
          kind:     'gap-fill',
          id:       'cp1',
          sentence: 'When we arrived, the film ___ (start). We missed ten minutes.',
          answers:  ['had started'], alts: [['\'d started']],
          hint:     'It happened before we arrived. Two words.',
        },
        {
          kind:     'gap-fill',
          id:       'cp2',
          sentence: 'I was tired because I ___ (work) since six.',
          answers:  ['had been working'], alts: [['\'d been working']],
          hint:     'An activity until that moment. Three words.',
        },
        {
          kind:     'gap-fill',
          id:       'cp3',
          sentence: 'She recognised him because they ___ (meet) once before.',
          answers:  ['had met'], alts: [['\'d met']],
          hint:     'First they met. Two words.',
        },
        {
          kind: 'mcq',
          id: 'cp4',
          prompt: '"By the time the guards opened the gate, hundreds of people ___."',
          options: [
            { id: 'a', text: 'had gathered' },
            { id: 'b', text: 'have gathered' },
            { id: 'c', text: 'gather' }
          ],
          correct: 'a',
          explain: 'The people came first, before another past moment, so use had + participle.',
        },
        {
          kind: 'mcq',
          id: 'cp5',
          prompt: 'Which sentence means the train left BEFORE we got there?',
          options: [
            { id: 'a', text: 'When we got there, the train left.' },
            { id: 'b', text: 'When we got there, the train was leaving.' },
            { id: 'c', text: 'When we got there, the train had left.' }
          ],
          correct: 'c',
          explain: 'Had left puts the train before our arrival.',
        },
        {
          kind:     'gap-fill',
          id:       'cp6',
          sentence: 'Nobody knew what to do because nobody ___ (see) anything like it before.',
          answers:  ['had seen'],
          hint:     'Before that moment. Two words.',
        },
      ],
    },
    {
      kind: 'production', title: 'Now you',
      intro: '90 seconds speaking or 130 words writing.',
      mode: 'speaking',
      prompt: 'Tell the story of a big moment that someone in your family lived through, or a day you remember well. Speak for 90 seconds. Tell the main events in the past simple, and jump back at least three times with the past perfect to explain what had happened before.',
      targetChunks: ['c1', 'c2', 'c3', 'c4'],
      minSeconds: 90,
    },
  ],
};
