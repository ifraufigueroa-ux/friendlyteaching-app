// Friendlistenings® — A2 · The night I couldn't sleep from the news
//
// A ~1:30 monologue. Daniel tells us about one specific news story that
// kept him awake — a photo of a kid somewhere he doesn't live, and how
// that one photo stayed with him. A2 — past simple + couldn't + going to.

import type { FLLesson } from '@/types/friendlistenings';

export const lessonA2CouldntSleepFromNews: FLLesson = {
  id:           'a2-couldnt-sleep-from-news',
  title:        'The night I couldn\'t sleep from the news',
  subtitle:     "Daniel looked at the news before bed",
  level:        'A2',
  topic:        'Media · empathy · distance',
  scenario:     'Daniel saw one photo on his phone at 10 p.m. He didn\'t sleep until morning. He tells us why one image from far away took the whole night.',
  estimatedMin: 30,
  tags:         ['media', 'empathy', 'past-simple', 'couldnt'],
  createdAt:    '2026-12-18',

  cover: { accent: '#5A6274', emoji: '🌙' },

  audio: {
    speed: 0.7,
    durationSec: 63,
    speakers: [
      { id: 'daniel', displayName: 'Daniel', accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'iP95p4xoKVk53GoZ742B', name: 'Chris', note: 'ElevenLabs · casual US male — reads as a thirty-something talking about a bad night. Honest, a little tired.' } },
    ],
    script: [
      { speakerId: 'daniel', approxStartSec:  0, text: 'Last Tuesday, I went to bed at ten. I had work the next day. I was tired.' },
      { speakerId: 'daniel', approxStartSec:  9, text: 'But before I turned off the light, I opened my phone. Just one minute, I said. Just the headlines.' },
      { speakerId: 'daniel', approxStartSec: 20, text: 'And then I saw it. One photo. A boy, maybe five years old. He was sitting on a street. There was a lot of dust. His eyes were open, but he was not crying. He was just looking.' },
      { speakerId: 'daniel', approxStartSec: 40, text: 'I closed the phone. I closed my eyes. But I couldn\'t sleep. I was thinking about the boy.' },
      { speakerId: 'daniel', approxStartSec: 52, text: 'He was far away. Three thousand miles from my house. I will never meet him. I probably couldn\'t help him from here. But the photo was in my head.' },
      { speakerId: 'daniel', approxStartSec: 68, text: 'At four in the morning, I was still awake. I thought: is this the right way to use the news? Am I going to sleep tomorrow?' },
      { speakerId: 'daniel', approxStartSec: 80, text: 'I don\'t have a good answer. But since then, no phone after ten.' },
    ],
  },

  steps: [
    {
      kind: 'lead-in', title: 'Before we start', hookEmoji: '🌙',
      slideIntro: "It's late, and Daniel is tired. He opens his phone for just one minute, and then he can't sleep.",
      intro: "It's late, and Daniel is tired. He opens his phone for just one minute, and then he can't sleep. He tells us what he saw, and what he thought about all night.",
      openQuestions: [
        { id: 'li1', prompt: 'Do you look at the news on your phone before you sleep? How do you feel after?' },
        { id: 'li2', prompt: "Has a story in the news stayed with you for days? Which one?" },
        { id: 'li3', prompt: "What helps you when you can't sleep?" },
      ],
    },
    {
      kind: 'vocab', title: 'Key vocabulary', intro: 'Eight words and phrases from the story. Read them before you listen.',
      items: [
        { id: 'v1', word: 'to turn off (the light)', pos: 'phrasal-verb', translation: 'Apagar (la luz).', example: "Please turn off the light.", definition: 'to stop the light' },
        { id: 'v2', word: 'a headline', pos: 'noun', translation: 'Un titular.', example: "I only read the headline.", definition: 'the big words at the top of a news story' },
        { id: 'v3', word: 'dust', pos: 'noun', translation: 'Polvo.', example: "There is dust on the books.", definition: 'small grey pieces that come from dry earth' },
        { id: 'v4', word: "tired", pos: 'adjective', translation: "Cansado/a.", example: "I'm always tired after work.", definition: "needing to rest or sleep" },
        { id: 'v6', word: 'to be in your head', pos: 'phrase', translation: 'Estar en la cabeza.', example: "That song is in my head all day.", definition: 'to be a thought you cannot stop' },
        { id: 'v7', word: 'far away', pos: 'phrase', translation: 'Lejos.', example: "My school is far away.", definition: 'not near you' },
        { id: 'v8', word: 'to have a good answer', pos: 'phrase', translation: 'Tener una buena respuesta.', example: "She had a good answer for every question.", definition: 'to know what to say or think about a question' },
        { id: 'v9', word: 'since then', pos: 'phrase', translation: 'Desde entonces.', example: "We moved in May. Since then, I walk to work.", definition: 'from that moment to now' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: "If you are \"tired\", you…",
          options: [{ id: 'a', text: "want to eat" },
{ id: 'b', text: "want to run" },
{ id: 'c', text: "want to rest" }
          ],
          correct: 'c', explain: "You feel tired after a long day or a lot of exercise." },
        { kind: 'mcq', id: 'vq2', prompt: "If a song \"is in your head\", it…",
          options: [{ id: 'a', text: 'stays in your thoughts' },
{ id: 'b', text: 'is saved on your phone' },
{ id: 'c', text: 'is a drawing of you' }
          ],
          correct: 'a', explain: 'In your head = inside your mind.' },
        { kind: 'mcq', id: 'vq3', prompt: '"Since then" means…',
          options: [{ id: 'a', text: 'from that day to now' },
{ id: 'b', text: 'only before that day' },
{ id: 'c', text: 'never again after now' }
          ],
          correct: 'a', explain: 'Since then = from that moment forward.' },
      ],
    },
    {
      kind: 'prediction', title: 'What will you hear?', intro: "Daniel looks at his phone before bed, and then he can't sleep. Why? Make a guess.",
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'What does Daniel see that keeps him awake?',
          options: [{ id: 'a', text: 'a photo of a child far away' },
{ id: 'b', text: 'an email from work' },
{ id: 'c', text: 'a video about cats' }
          ],
          correct: 'a', explain: 'The title talks about the news, so an email or a video of cats is not likely.' },
        { kind: 'mcq', id: 'p2', prompt: 'At the end, Daniel probably decides…',
          options: [{ id: 'a', text: 'to buy a new phone' },
{ id: 'b', text: 'no phone at night' },
{ id: 'c', text: 'only news for one hour at night' }
          ],
          correct: 'b', explain: 'The phone was the problem that night, so he changes that habit.' },
      ],
    },
    {
      kind: 'gist', title: 'Listen for the big picture', intro: 'One listen.',
      listenFor: ['What time Daniel went to bed', 'What he saw', 'When he was still awake'],
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'What time did Daniel go to bed?',
          options: [{ id: 'a', text: '10 p.m.' },
{ id: 'b', text: '8 p.m.' },
{ id: 'c', text: 'midnight' }
          ],
          correct: 'a', explain: '"I went to bed at ten."' },
        { kind: 'mcq', id: 'g2', prompt: 'In the photo, there was…',
          options: [{ id: 'a', text: 'a dog in an old car' },
{ id: 'b', text: 'a boy on a street' },
{ id: 'c', text: 'a crowd in a city' }
          ],
          correct: 'b', explain: '"A boy, maybe five years old. He was sitting on a street."' },
        { kind: 'mcq', id: 'g3', prompt: 'At four in the morning, Daniel was…',
          options: [{ id: 'a', text: 'still awake' },
{ id: 'b', text: 'sleeping well' },
{ id: 'c', text: 'at the hospital' }
          ],
          correct: 'a', explain: '"At four in the morning, I was still awake."' },
        { kind: 'true-false', id: 'g4', prompt: 'At the end, Daniel has a clear answer about the right way to use the news.',
          correct: 'F', explain: '"I don\'t have a good answer."' },
      ],
      allowTranscript: false,
    },
    {
      kind: 'detail', title: 'Listen for the details', intro: 'Second listen.', allowTranscript: true,
      questions: [
        { kind: 'gap-fill', id: 'd1', sentence: 'The boy was maybe ___ years old.',
          answers: ['five'], alts: [['5']], hint: 'A small number.' },
        { kind: 'mcq', id: 'd2', prompt: 'How far away was the boy from Daniel\'s house?',
          options: [{ id: 'a', text: '3 miles' },
{ id: 'b', text: '3,000 miles' },
{ id: 'c', text: '300 miles' }
          ],
          correct: 'b', explain: '"Three thousand miles from my house."' },
        { kind: 'gap-fill', id: 'd3', sentence: 'The boy was not crying — he was just ___.',
          answers: ['looking'], hint: 'Using his eyes.' },
        { kind: 'true-false', id: 'd4', prompt: 'Since that night, Daniel uses his phone after 10 p.m.',
          correct: 'F', explain: '"Since then, no phone after ten."' },
        { kind: 'mcq', id: 'd5', prompt: 'What time did Daniel go to bed on Tuesday?',
          options: [{ id: 'a', text: 'at ten' },
            { id: 'b', text: 'at midnight' },
            { id: 'c', text: 'at eight' }
          ],
          correct: 'a', explain: '"Last Tuesday, I went to bed at ten."' },
        { kind: "gap-fill", id: "d6", sentence: "Daniel said he would look at his phone for just one ___.", answers: ["minute"], hint: "A short time."},
      ],
    },
    {
      kind: 'language-awareness', title: 'Past continuous and past simple', intro: 'The story has a photo in it. Look at how the speaker describes the photo, and how that is different from the actions.',
      chunks: [
        {
          id:       'c1',
          chunk:    '(+) was / were + verb-ing',
          category: 'grammar-pattern',
          gloss:    'Algo que estaba pasando en ese momento',
          example:  'He was sitting on a street. · I was thinking about the boy.',
          notice:   'Use it for the picture: what was in progress. I / he / she / it was, you / we / they were.',
        },
        {
          id:       'c2',
          chunk:    '(–) wasn\'t / weren\'t + verb-ing',
          category: 'grammar-pattern',
          gloss:    'Forma negativa: no estaba…',
          example:  'His eyes were open, but he was not crying.',
          notice:   'was not = wasn\'t. The -ing form does not change.',
        },
        {
          id:       'c3',
          chunk:    'past simple for the next action',
          category: 'grammar-pattern',
          gloss:    'Las acciones que avanzan la historia',
          example:  'I closed the phone. I closed my eyes.',
          notice:   'Past simple: one action, then the next. Past continuous: the scene around the actions.',
        },
      ],
    },
    {
      kind: 'controlled-practice', title: 'Guided practice', intro: 'Use the structure from Step 6. When you see a verb in brackets, change its form.',
      activities: [
        {
          kind:     'gap-fill',
          id:       'cp1',
          sentence: 'When I opened the door, my son ___ (sleep).',
          answers:  ['was sleeping'],
          hint:     'Two words. In progress at that moment.',
        },
        {
          kind:     'gap-fill',
          id:       'cp2',
          sentence: 'They ___ (not / listen), so the teacher stopped.',
          answers:  ['weren\'t listening'], alts: [['were not listening']],
          hint:     'Negative. In progress.',
        },
        {
          kind:     'gap-fill',
          id:       'cp3',
          sentence: 'I ___ (close) the book and turned off the light.',
          answers:  ['closed'],
          hint:     'One finished action, then another.',
        },
        {
          kind: 'mcq',
          id: 'cp4',
          prompt: 'Describe a photo from last year. Which is best?',
          options: [
            { id: 'a', text: 'We eating on the beach.' },
            { id: 'b', text: 'We are ate on the beach.' },
            { id: 'c', text: 'We were eating on the beach.' }
          ],
          correct: 'c',
          explain: 'For a scene in progress in the past, use were + -ing.',
        },
        {
          kind: 'mcq',
          id: 'cp5',
          prompt: 'Complete: "I was walking home when I ___ a loud noise."',
          options: [
            { id: 'a', text: 'was hearing' },
            { id: 'b', text: 'hear' },
            { id: 'c', text: 'heard' }
          ],
          correct: 'c',
          explain: 'The noise is one short action, so use the past simple.',
        },
        {
          kind:     'gap-fill',
          id:       'cp6',
          sentence: 'What ___ you doing at ten o\'clock last night?',
          answers:  ['were'],
          hint:     'Question about an action in progress.',
        },
      ],
    },
    {
      kind: 'production', title: 'Now you',
      intro: 'Write about 70 words.',
      mode: 'writing',
      prompt: 'Write about one night you couldn\'t sleep, or about a photo you remember. First describe the scene: what was happening? Then say what you did. Use three verbs in the past continuous and three in the past simple.',
      targetChunks: ['c1', 'c2', 'c3'],
      minWords: 70,
    },
  ],
};
