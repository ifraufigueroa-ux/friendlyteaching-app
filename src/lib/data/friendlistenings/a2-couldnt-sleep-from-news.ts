// Friendlistenings® — A2 · The night I couldn't sleep from the news
//
// A ~1:30 monologue. Daniel tells us about one specific news story that
// kept him awake — a photo of a kid somewhere he doesn't live, and how
// that one photo stayed with him. A2 — past simple + couldn't + going to.

import type { FLLesson } from '@/types/friendlistenings';

export const lessonA2CouldntSleepFromNews: FLLesson = {
  id:           'a2-couldnt-sleep-from-news',
  title:        'The night I couldn\'t sleep from the news',
  subtitle:     'One photo, one night, one person three thousand miles away',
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
      intro: 'A lot of people say the same thing: "I open the phone for one minute before I sleep, and then I can\'t sleep." Today Daniel tells us about one photo that stayed with him all night.',
      openQuestions: [
        { id: 'li1', prompt: 'Do you look at the news on your phone before you sleep? How do you feel after?' },
        { id: 'li2', prompt: 'Has a photo or a news story stayed with you for days? Which one?' },
        { id: 'li3', prompt: 'Is it good to feel sad for people we don\'t know, far from us? Why?' },
      ],
    },
    {
      kind: 'vocab', title: 'Key vocabulary', intro: '9 A2 items.',
      items: [
        { id: 'v1', word: 'to turn off (the light)', pos: 'phrasal-verb', translation: 'Apagar (la luz).', example: 'I turned off the light.', definition: 'to stop the light' },
        { id: 'v2', word: 'a headline', pos: 'noun', translation: 'Un titular.', example: 'Just the headlines.', definition: 'the big words at the top of a news story' },
        { id: 'v3', word: 'dust', pos: 'noun', translation: 'Polvo.', example: 'There was a lot of dust.', definition: 'small grey pieces that come from dry earth' },
        { id: 'v4', word: 'to be awake', pos: 'phrase', translation: 'Estar despierto/a.', example: 'I was still awake at four.', definition: 'not sleeping' },
        { id: 'v5', word: 'to close one\'s eyes', pos: 'phrase', translation: 'Cerrar los ojos.', example: 'I closed my eyes.', definition: 'to put your eyes down to try to sleep' },
        { id: 'v6', word: 'to be in your head', pos: 'phrase', translation: 'Estar en la cabeza.', example: 'The photo was in my head.', definition: 'to be a thought you cannot stop' },
        { id: 'v7', word: 'far away', pos: 'phrase', translation: 'Lejos.', example: 'He was far away.', definition: 'not near you' },
        { id: 'v8', word: 'to have a good answer', pos: 'phrase', translation: 'Tener una buena respuesta.', example: 'I don\'t have a good answer.', definition: 'to know what to say or think about a question' },
        { id: 'v9', word: 'since then', pos: 'phrase', translation: 'Desde entonces.', example: 'Since then, no phone after ten.', definition: 'from that moment to now' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: 'If you are "awake", you are…',
          options: [{ id: 'a', text: 'in bed, sleeping' },
{ id: 'b', text: 'walking very fast' },
{ id: 'c', text: 'not sleeping' }
          ],
          correct: 'c', explain: 'At four in the morning Daniel "was still awake". He couldn\'t sleep.' },
        { kind: 'mcq', id: 'vq2', prompt: 'If a photo "is in your head", it…',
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
      kind: 'prediction', title: 'What will you hear?', intro: 'Guess.',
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
        { kind: 'gap-fill', id: 'd6', sentence: 'At four in the morning, Daniel was still ___.',
          answers: ['awake'], hint: 'Not sleeping.' },
      ],
    },
    {
      kind: 'language-awareness', title: 'Notice these expressions', intro: '5 A2 pieces from the story.',
      chunks: [
        { id: 'c1', chunk: 'to go to bed at (time)', category: 'collocation', gloss: 'Irse a la cama a las (hora).', example: 'I went to bed at ten.', notice: '"Go to bed" (no article). "At" + exact time.' },
        { id: 'c2', chunk: 'I couldn\'t + base verb', category: 'grammar-pattern', gloss: 'No pude / no podía + verbo.', example: 'I couldn\'t sleep.', notice: '"Couldn\'t" = past negative of "can". Base verb after it (couldn\'t SLEEP, not couldn\'t to sleep).' },
        { id: 'c3', chunk: 'to be thinking about', category: 'grammar-pattern', gloss: 'Estar pensando en.', example: 'I was thinking about the boy.', notice: 'Past continuous: "was / were" + verb-ing. For actions that were in progress at that moment.' },
        { id: 'c4', chunk: 'to be far away (from)', category: 'collocation', gloss: 'Estar lejos (de).', example: 'He was far away. Three thousand miles from my house.', notice: '"Far away" + "from" + place.' },
        { id: 'c5', chunk: 'since then', category: 'discourse-marker', gloss: 'Desde entonces.', example: 'Since then, no phone after ten.', notice: 'Good A2 way to connect a past event with a present rule you made for yourself.' },
      ],
    },
    {
      kind: 'controlled-practice', title: 'Guided practice', intro: '7 drills.',
      activities: [
        { kind: 'gap-fill', id: 'cp1', sentence: 'Last night I ___ sleep. I was too worried.',
          answers: ['couldn\'t'], alts: [['could not']], hint: 'Past negative of "can".' },
        { kind: 'mcq', id: 'cp2', prompt: 'Which is correct?',
          options: [{ id: 'a', text: 'I went to the bed at eleven.' },
{ id: 'b', text: 'I went bed at eleven.' },
{ id: 'c', text: 'I went to bed at eleven.' }
          ],
          correct: 'c', explain: '"Go to bed" — no article "the".' },
        { kind: 'gap-fill', id: 'cp3', sentence: 'When you called, I ___ cooking dinner.',
          answers: ['was'], hint: 'Past continuous with "I".' },
        { kind: 'gap-fill', id: 'cp4', sentence: 'My cousin lives far ___ from here — three hours by plane.',
          answers: ['away'], hint: 'Completes "far ___".' },
        { kind: 'mcq', id: 'cp5', prompt: 'Your mom was in your thoughts all night. Which is correct?',
          options: [{ id: 'a', text: 'I was think about my mom.' },
{ id: 'b', text: 'I was thought my mom.' },
{ id: 'c', text: 'I was thinking about my mom.' }
          ],
          correct: 'c', explain: 'Use was + verb with -ing: "I was thinking about the boy."' },
        { kind: 'gap-fill', id: 'cp6', sentence: 'I broke my phone last year. ___ then, I only use a very simple one.',
          answers: ['Since'], hint: 'From that moment to now.' },
        { kind: 'mcq', id: 'cp7', prompt: 'You looked for your keys, but no luck. Which is correct?',
          options: [{ id: 'a', text: 'I couldn\'t finding my keys.' },
{ id: 'b', text: 'I couldn\'t to find my keys.' },
{ id: 'c', text: 'I couldn\'t find my keys.' }
          ],
          correct: 'c', explain: '"Couldn\'t" + base verb (no "to", no -ing).' },
      ],
    },
    {
      kind: 'production', title: 'Now you',
      intro: 'Write about 70 words.',
      mode: 'writing',
      prompt: 'Think of one night you couldn\'t sleep. What time did you go to bed? What were you thinking about? What is your rule since then? Use "couldn\'t + verb" and "since then".',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minWords: 70,
    },
  ],
};
