// Friendlistenings® — B1 · The neighbour I never talk to
//
// A ~2:00 casual conversation after a short elevator interaction.
// Pato has lived in the same building for seven years. He realises
// he doesn't know the name of the woman in 7D — but he knows the
// sound of her dog, when she leaves for work, when she's unwell.
// He tells Clara, and she pushes him to actually ring the bell.
//
// CEFR: B1 — present perfect (duration), past simple, first
// conditional, common phrasal verbs (bump into, say hi, drop by,
// get along). Light hedging ("I guess", "sort of"). No idioms
// opaque at B1, no inversion, no cleft.

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB1NeighbourNeverTalkTo: FLLesson = {
  id:           'b1-neighbour-never-talk-to',
  title:        'The neighbour I never talk to',
  subtitle:     'Two friends over coffee — and a quiet realisation',
  level:        'B1',
  topic:        'City anonymity · community · courage to start a conversation',
  scenario:     'Pato has lived in his building for seven years and still doesn\'t know the name of the woman across the hall. He tells Clara over coffee. She pushes him to do something about it.',
  estimatedMin: 35,
  tags:         ['community', 'reflection', 'present-perfect', 'first-conditional'],
  createdAt:    '2026-12-18',

  cover: {
    accent: '#7B9FAE',
    emoji:  '🚪',
  },

  audio: {
    durationSec: 88,
    speakers: [
      {
        id: 'pato',  displayName: 'Pato',  accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'iP95p4xoKVk53GoZ742B', name: 'Chris', note: 'ElevenLabs · casual US male — reads as a thirty-something thinking aloud at a cafe. Steady, a little self-aware.' },
      },
      {
        id: 'clara', displayName: 'Clara', accent: 'US', gender: 'f',
        suggestedVoice: { voiceId: 'XrExE9yKIg1WjnnlVkGX', name: 'Matilda', note: 'ElevenLabs · warm US female — reads as a good friend who listens then nudges. Encouraging, not pushy.' },
      },
    ],
    script: [
      { speakerId: 'pato',  approxStartSec:   0, text: 'Clara, this is going to sound strange, but — I\'ve been thinking about my neighbour. The woman in 7D.' },
      { speakerId: 'clara', approxStartSec:   8, text: 'Okay. What about her?' },
      { speakerId: 'pato',  approxStartSec:  11, text: 'I\'ve lived in that building for seven years. Seven. And I don\'t know her name. I don\'t think we\'ve ever had a real conversation.' },
      { speakerId: 'clara', approxStartSec:  22, text: 'Come on, seven years and nothing? Not even a "hi"?' },
      { speakerId: 'pato',  approxStartSec:  27, text: 'Hi, yeah. In the elevator, when we bump into each other. "Hi, how are you, cold today." That\'s it.' },
      { speakerId: 'clara', approxStartSec:  36, text: 'Then what\'s the problem? Sounds like normal city life to me.' },
      { speakerId: 'pato',  approxStartSec:  41, text: 'The problem is that I know everything about her without knowing her. I hear her dog in the morning. I know she leaves at seven-forty. I know when she\'s sick because the dog doesn\'t go out for two days.' },
      { speakerId: 'clara', approxStartSec:  56, text: 'That is a bit much, Pato.' },
      { speakerId: 'pato',  approxStartSec:  59, text: 'I\'m not spying! The walls are thin. I just notice.' },
      { speakerId: 'clara', approxStartSec:  64, text: 'Okay, okay. So what\'s stopping you from just saying "Hi, I\'m Pato, I live in 7B"?' },
      { speakerId: 'pato',  approxStartSec:  72, text: 'Seven years is what\'s stopping me. If I knock on her door now and introduce myself, she\'s going to think I\'m weird. "Why now, after seven years?"' },
      { speakerId: 'clara', approxStartSec:  85, text: 'Or maybe she\'ll say "oh, finally". You don\'t know.' },
      { speakerId: 'pato',  approxStartSec:  91, text: 'True.' },
      { speakerId: 'clara', approxStartSec:  93, text: 'Look, the dog is a start. Say something about the dog next time. "Hey, I hear your dog in the mornings — he sounds happy." Done. You\'re in.' },
      { speakerId: 'pato',  approxStartSec: 104, text: 'That\'s actually a good move.' },
      { speakerId: 'clara', approxStartSec: 107, text: 'And if it goes well, you know her name by Christmas. If it doesn\'t, you\'ve lost nothing. The elevator "hi" still works.' },
      { speakerId: 'pato',  approxStartSec: 115, text: 'Okay. Monday morning. Dog comment. I\'ll do it.' },
    ],
  },

  steps: [
    {
      kind:      'lead-in',
      title:     'Before we start',
      intro:     'In a lot of big cities, people live next to each other for years without saying anything beyond "hi" in the elevator. Pato just noticed that about his own building — and it\'s been bothering him. His friend Clara has a simple suggestion.',
      hookEmoji: '🚪',
      openQuestions: [
        { id: 'li1', prompt: 'Do you know the name of the person who lives next to you? Across the hall?' },
        { id: 'li2', prompt: 'Is it normal where you live to talk to your neighbours? What about where your parents grew up?' },
        { id: 'li3', prompt: 'If you decided to introduce yourself to a neighbour after years of just nodding, what would you say?', hint: 'Keep it small — a dog, the weather, the broken elevator.' },
      ],
    },

    {
      kind:  'vocab',
      title: 'Key vocabulary',
      intro: '8 words and phrases from the conversation.',
      items: [
        { id: 'v1', word: 'to bump into (someone)',  pos: 'phrasal-verb', translation: 'Toparse con alguien (sin planearlo).',     example: 'When we bump into each other in the elevator.', definition: 'to meet someone by chance, not planned' },
        { id: 'v2', word: 'to introduce yourself',   pos: 'phrase',       translation: 'Presentarse.',                              example: 'I\'ll introduce myself to her.',                definition: 'to tell your name to someone new' },
        { id: 'v3', word: 'to knock (on a door)',    pos: 'verb',         translation: 'Tocar / golpear (una puerta).',             example: 'I\'ll knock on her door tomorrow.',             definition: 'to hit a door gently to call attention' },
        { id: 'v4', word: 'weird',                   pos: 'adjective',    translation: 'Raro, extraño.',                            example: 'She\'ll think I\'m weird.',                     soundsLike: 'WEERD', definition: 'strange, not normal' },
        { id: 'v5', word: 'to notice',               pos: 'verb',         translation: 'Darse cuenta, notar.',                      example: 'I just notice.',                                 definition: 'to see or hear something without trying' },
        { id: 'v6', word: 'to spy (on someone)',     pos: 'verb',         translation: 'Espiar.',                                   example: 'I\'m not spying!',                               definition: 'to secretly watch what someone does' },
        { id: 'v7', word: 'to be sick / unwell',     pos: 'phrase',       translation: 'Estar enfermo/a.',                          example: 'I know when she\'s sick.',                       definition: 'to not feel well' },
        { id: 'v8', word: 'that\'s a good move',     pos: 'phrase',       translation: 'Esa es una buena jugada / idea.',           example: 'That\'s actually a good move.',                  definition: 'that\'s a smart thing to do' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: 'If you "bump into" someone, you…',
          options: [{ id: 'a', text: 'ignore them in the street' },
{ id: 'b', text: 'hit them with your bag' },
{ id: 'c', text: 'meet them by chance' }
          ],
          correct: 'c', explain: '"Bump into" = meet someone without planning it.' },
        { kind: 'mcq', id: 'vq2', prompt: '"Weird" means…',
          options: [{ id: 'a', text: 'strange' },
{ id: 'b', text: 'happy' },
{ id: 'c', text: 'lonely' }
          ],
          correct: 'a', explain: 'Pato is afraid the neighbour will think "Why now, after seven years?"' },
        { kind: 'mcq', id: 'vq3', prompt: 'If I say "that\'s a good move", I mean…',
          options: [{ id: 'a', text: 'please leave now' },
{ id: 'b', text: 'that\'s a smart idea' },
{ id: 'c', text: 'you should dance' }
          ],
          correct: 'b', explain: '"Good move" = smart decision or action.' },
      ],
    },

    {
      kind:  'prediction',
      title: 'What will you hear?',
      intro: 'You know Pato has a problem about a neighbour. Before you listen, make a guess.',
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'What is Pato probably going to tell Clara?',
          options: [{ id: 'a', text: 'he has lived next to someone for years but never really talked to her' },
{ id: 'b', text: 'his neighbour is a bad person' },
{ id: 'c', text: 'he wants to move to a new building' }
          ],
          correct: 'a', explain: 'That\'s the core of the story.' },
        { kind: 'mcq', id: 'p2', prompt: 'What will Clara probably do?',
          options: [{ id: 'a', text: 'give him a simple idea to start a conversation' },
{ id: 'b', text: 'tell him to leave his neighbour alone' },
{ id: 'c', text: 'offer to call the neighbour for him' }
          ],
          correct: 'a', explain: 'She suggests something small and specific.' },
      ],
    },

    {
      kind:  'gist',
      title: 'Listen for the big picture',
      intro: 'First listen. No pausing. Focus on the main problem and Clara\'s suggestion.',
      listenFor: ['How long Pato has lived there', 'What Pato notices about the neighbour', 'The idea Clara gives him'],
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'How long has Pato lived in the building?',
          options: [{ id: 'a', text: '7 years' },
{ id: 'b', text: '7 months' },
{ id: 'c', text: '17 years' }
          ],
          correct: 'a', explain: '"I\'ve lived in that building for seven years."' },
        { kind: 'mcq', id: 'g2', prompt: 'Why is Pato bothered about his neighbour?',
          options: [{ id: 'a', text: 'Her dog barks all night and he can\'t sleep.' },
{ id: 'b', text: 'He knows her habits, but not her.' },
{ id: 'c', text: 'She plays loud music in the mornings.' }
          ],
          correct: 'b', explain: 'He says he knows when she leaves, when she\'s sick — but not her name.' },
        { kind: 'true-false', id: 'g3', prompt: 'Clara thinks Pato should move to another building.',
          correct: 'F', explain: 'She tells him to just start a small conversation.' },
        { kind: 'mcq', id: 'g4', prompt: 'What does Pato decide to do at the end?',
          options: [{ id: 'a', text: 'write a letter to her' },
{ id: 'b', text: 'talk about her dog' },
{ id: 'c', text: 'move to a quiet flat' }
          ],
          correct: 'b', explain: '"Monday morning. Dog comment. I\'ll do it."' },
      ],
      allowTranscript: false,
    },

    {
      kind:  'detail',
      title: 'Listen for the details',
      intro: 'Second listen. Transcript on if you need it.',
      allowTranscript: true,
      questions: [
        { kind: 'gap-fill', id: 'd1', sentence: 'The neighbour lives in flat ___.',
          answers: ['7D'], alts: [['seven D', '7 D']], hint: 'Pato names her apartment at the start.' },
        { kind: 'gap-fill', id: 'd2', sentence: 'She leaves her flat at ___ every morning.',
          answers: ['7:40'], alts: [['7.40', 'seven-forty', 'seven forty']], hint: 'An exact time.' },
        { kind: 'mcq', id: 'd3', prompt: 'How does Pato know when the neighbour is sick?',
          options: [{ id: 'a', text: 'She asks him for medicine.' },
{ id: 'b', text: 'Her dog stays inside.' },
{ id: 'c', text: 'He hears her coughing.' }
          ],
          correct: 'b', explain: '"I know when she\'s sick because the dog doesn\'t go out for two days."' },
        { kind: 'true-false', id: 'd4', prompt: 'Clara says the risk is small — if it goes badly, the elevator "hi" still works.',
          correct: 'T', explain: '"If it doesn\'t, you\'ve lost nothing. The elevator \'hi\' still works."' },
        { kind: 'mcq', id: 'd5', prompt: 'What is Clara\'s exact suggestion?',
          options: [
            { id: 'a', text: 'say something about the dog next time' },
            { id: 'b', text: 'leave a friendly note under her door' },
            { id: 'c', text: 'knock on her door this same evening' }
          ],
          correct: 'a', explain: '"Say something about the dog next time."' },
        { kind: 'mcq', id: 'd6', prompt: 'According to Clara, what happens if the dog comment doesn\'t land well?',
          options: [
            { id: 'a', text: 'They will stop sharing the elevator.' },
            { id: 'b', text: 'He will have to move to another flat.' },
            { id: 'c', text: 'Nothing, because they can still say "hi".' }
          ],
          correct: 'c', explain: '"If it doesn\'t, you\'ve lost nothing. The elevator \'hi\' still works."' },
      ],
    },

    {
      kind:  'language-awareness',
      title: 'Notice these expressions',
      intro: 'Five B1 pieces that make the conversation feel natural.',
      chunks: [
        {
          id: 'c1', chunk: 'I\'ve lived (there) for (X) years',
          category: 'grammar-pattern',
          gloss: 'He vivido (ahí) durante (X) años. — hasta ahora.',
          example: 'I\'ve lived in that building for seven years.',
          notice: 'Present perfect with "for" = how long a current situation has lasted. "I\'ve worked here FOR three months."',
        },
        {
          id: 'c2', chunk: 'to bump into (someone)',
          category: 'phrasal-verb',
          gloss: 'Toparse con alguien (sin planearlo).',
          example: 'When we bump into each other in the elevator.',
          notice: 'Phrasal verb — "run into" is a direct synonym. Always about unplanned meetings.',
        },
        {
          id: 'c3', chunk: 'what\'s stopping you (from + —ing)?',
          category: 'collocation',
          gloss: '¿Qué te está frenando (de/para hacer…)?',
          example: 'What\'s stopping you from just saying "Hi, I\'m Pato"?',
          notice: 'A gentle B1 challenge: "from" + verb-ing. "What\'s stopping you FROM calling her?"',
        },
        {
          id: 'c4', chunk: 'if it goes well / if it doesn\'t',
          category: 'grammar-pattern',
          gloss: 'Si sale bien / si no sale bien.',
          example: 'If it goes well, you know her name by Christmas. If it doesn\'t, you\'ve lost nothing.',
          notice: 'First conditional pair — balance a positive and a negative outcome. Classic "low-risk pitch".',
        },
        {
          id: 'c5', chunk: 'that\'s a good move',
          category: 'discourse-marker',
          gloss: 'Buena jugada / buena idea.',
          example: 'That\'s actually a good move.',
          notice: 'Accept a suggestion without a big "yes!!". Natural for male / casual speech at B1.',
        },
      ],
    },

    {
      kind:  'controlled-practice',
      title: 'Guided practice',
      intro: '7 short items — all drill the B1 structures you just saw.',
      activities: [
        { kind: 'gap-fill', id: 'cp1', sentence: 'I\'ve ___ here for three years.',
          answers: ['lived'], alts: [['worked', 'studied', 'been']],
          hint: 'Present perfect — a verb that fits a long duration in a place.' },
        { kind: 'gap-fill', id: 'cp2', sentence: 'I ___ into my old teacher at the supermarket yesterday.',
          answers: ['bumped'], alts: [['ran']], hint: 'Phrasal verb for unplanned meetings. Past form.' },
        { kind: 'mcq', id: 'cp3', prompt: 'Which is grammatically correct?',
          options: [
            { id: 'a', text: 'What is stopping you to call her?' },
            { id: 'b', text: 'What is stopping you from call her?' },
            { id: 'c', text: 'What is stopping you from calling her?' }
          ],
          correct: 'c', explain: '"from" + verb-ing. "stopping you FROM CALLING".' },
        { kind: 'gap-fill', id: 'cp4', sentence: 'If it ___ well tomorrow, I\'ll ask her for coffee.',
          answers: ['goes'], hint: 'First conditional: "if + present simple…"' },
        { kind: 'mcq', id: 'cp5', prompt: 'A friend tells you a smart idea. Which reply fits best?',
          options: [{ id: 'a', text: 'That\'s a good moving.' },
{ id: 'b', text: 'That\'s a good move.' },
{ id: 'c', text: 'That is good move.' }
          ],
          correct: 'b', explain: '"Good move" needs the article "a".' },
        { kind: 'gap-fill', id: 'cp6', sentence: 'She\'s ___ here for two weeks. She loves the city.',
          answers: ['been'], hint: 'Present perfect of "to be" — subject is "she".' },
        { kind: 'mcq', id: 'cp7', prompt: 'Which sentence uses the first conditional correctly?',
          options: [
            { id: 'a', text: 'If it will rain, we would stay home.' },
            { id: 'b', text: 'If it rains, we\'ll stay home.' },
            { id: 'c', text: 'If it rained, we would stay home.' }
          ],
          correct: 'b', explain: 'First conditional: "if + present, will + base".' },
        { kind: 'gap-fill', id: 'cp8', sentence: 'What\'s ___ you from asking her name?',
          answers: ['stopping'], hint: 'Present continuous of "to stop".' },
      ],
    },

    {
      kind:         'production',
      title:        'Now you',
      intro:        'Your turn. 60–90 seconds of speech or 80 words of writing — pick one.',
      mode:         'speaking',
      prompt:       'Think of one person you see often but don\'t really know — a neighbour, a barista, the dog walker on your street. Describe them in 60 seconds. What do you notice about them? Would you ever introduce yourself? What would you say first? Use present perfect at least once and the first conditional at least once.',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minSeconds:   60,
    },
  ],
};
