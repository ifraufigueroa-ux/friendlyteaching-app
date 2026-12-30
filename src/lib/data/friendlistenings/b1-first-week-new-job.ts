// Friendlistenings® — B1 · My first week at a new job
//
// A ~2:30 café catch-up. Leila tells her friend Oscar how her first week at
// a new job went — the team, the open-plan office, the awful first commute,
// an embarrassing moment with the CEO, and a clear "no regrets" verdict.
//
// B1 targets the move from isolated vocabulary to short connected
// narrative. The script leans on past-simple storytelling + present perfect
// for recent experience ("I've been cycling", "I've met everyone"), with
// natural chunks the student will reuse all the time: "make the right
// call", "turns out", "a bit worried about", "figure out", "I should have".
//
// 8-step arc, ~45 minute class slot:
//   1. Lead-in     · 4 min  — new-job schema + opinion warm-up
//   2. Vocab       · 6 min  — 8 workplace items + 3-question check
//   3. Prediction  · 3 min  — guess the arc from the title
//   4. Gist        · 6 min  — overall verdict + relationship with manager
//   5. Detail      · 10 min — specific numbers, names, decisions
//   6. Awareness   · 7 min  — notice-the-gap on 5 B1 chunks
//   7. Controlled  · 5 min  — reuse the chunks in short tasks
//   8. Production  · 4 min  — 60-sec speaking: a "first week" story

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB1FirstWeekNewJob: FLLesson = {
  id:           'b1-first-week-new-job',
  title:        'My first week at a new job',
  subtitle:     'A café catch-up with a friend',
  level:        'B1',
  topic:        'Work · new beginnings · routines',
  scenario:     'Leila meets her friend Oscar for coffee after her first week at a new job and tells him how it went.',
  estimatedMin: 45,
  tags:         ['work', 'past-narratives', 'present-perfect', 'chunks'],
  createdAt:    '2026-11-12',

  cover: {
    accent: '#E8906A',
    emoji:  '💼',
  },

  audio: {
    durationSec: 97,
    speakers: [
      {
        id: 'oscar', displayName: 'Oscar', accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'TxGEqnHWrfWFTfGW9XjX', name: 'Josh', note: 'ElevenLabs · young US male, mid-20s — bright, casual, catch-up energy; same voice as Leo in b1-bakery-catch-up per teacher preference. Replaces Adam which read too mature/flat for an excited first-week-on-the-job catch-up.' },
      },
      {
        id: 'leila', displayName: 'Leila', accent: 'US', gender: 'f',
        suggestedVoice: { voiceId: 'cgSgspJ2msm6clMCkdW9', name: 'Jessica', note: 'ElevenLabs · young expressive female, animated storyteller — fits café chat' },
      },
    ],
    script: [
      { speakerId: 'oscar', approxStartSec:   0, text: 'So, how was your first week? You look tired.' },
      { speakerId: 'leila', approxStartSec:   5, text: 'Yeah, I am. But in a good way. Honestly, I think I made the right call switching jobs.' },
      { speakerId: 'oscar', approxStartSec:  13, text: 'Yeah? Tell me about the team.' },
      { speakerId: 'leila', approxStartSec:  17, text: 'They\'re great, actually. The team\'s smaller than I expected — just six of us. My manager, Zara, picked me up from reception on Monday and walked me through everything. She\'s really hands-on, but not in a micromanaging way.' },
      { speakerId: 'oscar', approxStartSec:  36, text: 'That\'s a good sign. What about the office itself?' },
      { speakerId: 'leila', approxStartSec:  41, text: 'Open-plan, which I was a bit worried about — I\'m not great with noise — but they gave everyone noise-cancelling headphones, so it works. The coffee machine is better than the one at my old place, which already tells you everything.' },
      { speakerId: 'oscar', approxStartSec:  59, text: 'Ha! Priorities. And the commute?' },
      { speakerId: 'leila', approxStartSec:  63, text: 'Awful at first. I took the bus on Monday and it was packed. By Tuesday I\'d figured out I could cycle in thirty minutes — much better. I\'ve been cycling the rest of the week.' },
      { speakerId: 'oscar', approxStartSec:  80, text: 'Nice. Any embarrassing moments?' },
      { speakerId: 'leila', approxStartSec:  84, text: 'Oh, one. On day two I called the CEO "Miguel" in the kitchen. Super casual — "hey Miguel, mind if I grab the oat milk?" Turns out he\'s the CEO. He was really chill about it, but I wanted to disappear.' },
      { speakerId: 'oscar', approxStartSec: 103, text: 'That\'s actually hilarious.' },
      { speakerId: 'leila', approxStartSec: 106, text: 'Easy for you to say. Anyway — overall, it\'s been a great week. I\'ve learned a lot already, I\'ve met everyone on my floor, and nobody has given me the feeling I don\'t belong there.' },
      { speakerId: 'oscar', approxStartSec: 123, text: 'So no regrets about leaving the old job?' },
      { speakerId: 'leila', approxStartSec: 127, text: 'Zero. I should have done it a year ago.' },
    ],
  },

  steps: [
    // ─── Step 1 · Lead-in ─────────────────────────────────────
    {
      kind:      'lead-in',
      title:     'Before we start',
      slideIntro: "Leila has just finished her first week at a new job. She meets her friend Oscar for coffee, and he wants to hear all about it.",
      intro:     "Leila has just finished her first week at a new job. She meets her friend Oscar for coffee, and he wants to hear all about it. Her manager, her team, the office: a lot can happen in five days.",
      hookEmoji: '💼',
      openQuestions: [
        { id: 'li1', prompt: 'Have you ever started a new job or a new school? How was the first week?' },
        { id: 'li2', prompt: 'What would be the hardest part of a new workplace for you: the people, the work, or the commute?' },
        { id: 'li3', prompt: 'Would you prefer a strict manager, a hands-on manager, or a very distant one? Why?', hint: 'A "hands-on" manager is involved day-to-day — but not always a micromanager.' },
      ],
    },

    // ─── Step 2 · Vocab ───────────────────────────────────────
    {
      kind:  'vocab',
      title: 'Key vocabulary',
      slideIntro: "Eight workplace words and phrases from the conversation. You will meet them all the time in real jobs.",
      intro: 'These 8 items come up in the conversation. They\'re the kind of workplace vocabulary B1 speakers meet all the time at real jobs — worth owning.',
      items: [
        { id: 'v1', word: 'to switch jobs',        pos: 'phrase',    translation: 'Cambiar de trabajo.',                                                   example: "She switched jobs twice last year.", soundsLike: 'SWITCH jobs',   definition: 'to change from one job to another' },
        { id: 'v2', word: 'hands-on',              pos: 'adjective', translation: 'Involucrado/a, muy presente (manager o rol).',                           example: "Our coach is very hands-on.",                      definition: 'closely involved in the work, not distant' },
        { id: 'v3', word: 'to micromanage',        pos: 'verb',      translation: 'Microgestionar — controlar cada detalle del trabajo de otro/a.',         example: "My old boss micromanaged everyone.",                  definition: 'to control every small detail of someone\'s work' },
        { id: 'v4', word: 'open-plan',             pos: 'adjective', translation: 'De planta abierta (una oficina sin paredes internas).',                  example: "Many modern offices are open-plan.",                     definition: 'with few or no internal walls' },
        { id: 'v5', word: 'the commute',           pos: 'noun',      translation: 'El trayecto diario al trabajo.',                                         example: "My commute takes an hour.",                             soundsLike: 'kuh-MYOOT',     definition: 'the daily journey from home to work' },
        { id: 'v6', word: 'packed',                pos: 'adjective', translation: 'Lleno hasta el tope.',                                                   example: "The stadium was packed.",                          definition: 'very full of people' },
        { id: 'v7', word: 'to figure (sth) out',   pos: 'phrase',    translation: 'Darse cuenta de algo / resolver algo.',                                  example: "I finally figured out how to use the printer.",              definition: 'to understand or solve something' },
        { id: 'v8', word: "to belong",                 pos: 'verb', translation: "Pertenecer / sentirse parte de un grupo.",                                            example: "After a year in this city, I feel I belong here.",                definition: "to feel that you are part of a place or group" },
      ],
      quiz: [
        {
          kind: 'mcq',
          id: 'vq1',
          prompt: 'A "hands-on" manager is one who…',
          options: [
            { id: 'a', text: 'only sends emails' },
            { id: 'b', text: 'is almost never in the office' },
            { id: 'c', text: 'is involved in the work day-to-day' },
          ],
          correct: 'c',
          explain: 'Hands-on = closely involved. Different from "micromanaging", which is negative.',
        },
        {
          kind: 'mcq',
          id: 'vq2',
          prompt: '"The train was packed" means it was…',
          options: [
            { id: 'a', text: 'almost empty, with free seats' },
            { id: 'b', text: 'very full of people' },
            { id: 'c', text: 'broken' },
          ],
          correct: 'b',
          explain: 'Packed is a very common informal way to say "extremely full".',
        },
        {
          kind: 'mcq',
          id: 'vq3',
          prompt: '"I figured out a shortcut" means that…',
          options: [
            { id: 'a', text: 'I worked it out by myself' },
            { id: 'b', text: 'someone told me about it' },
            { id: 'c', text: 'I couldn\'t find it again' },
          ],
          correct: 'a',
          explain: '"Figure out" = work something out for yourself.',
        },
      ],
    },

    // ─── Step 3 · Prediction ─────────────────────────────────
    {
      kind:  'prediction',
      title: 'What will you hear?',
      intro: 'Leila just finished her first week at a new job and is meeting a friend for coffee. Make some guesses before pressing play.',
      questions: [
        {
          kind: 'mcq',
          id: 'p1',
          prompt: 'Overall, how do you think Leila will describe the week?',
          options: [
            { id: 'a', text: 'A terrible disaster — she wants to quit' },
            { id: 'b', text: 'Completely boring' },
            { id: 'c', text: 'Tiring but positive — she made the right choice' },
          ],
          correct: 'c',
        },
        {
          kind: 'mcq',
          id: 'p2',
          prompt: 'Which of these do you think will come up in the story?',
          options: [
            { id: 'a', text: 'her grandmother' },
            { id: 'b', text: 'her manager' },
            { id: 'c', text: 'a political meeting' },
          ],
          correct: 'b',
        },
        {
          kind: 'mcq',
          id: 'p3',
          prompt: 'What kind of embarrassing moment is most likely in a first week?',
          options: [
            { id: 'a', text: 'calling someone by the wrong name or title' },
            { id: 'b', text: 'getting lost in the building' },
            { id: 'c', text: 'winning a prize' },
          ],
          correct: 'a',
        },
      ],
    },

    // ─── Step 4 · Gist ───────────────────────────────────────
    {
      kind:      'gist',
      title:     'Listen for the gist',
      intro:     'Press play and listen to the whole conversation ONCE. Don\'t pause. Catch the big picture — details come next.',
      listenFor: [
        'Leila\'s overall verdict on the new job',
        'Her relationship with her manager',
        'Whether she regrets leaving the old job',
      ],
      allowTranscript: false,
      questions: [
        {
          kind: 'mcq',
          id: 'g1',
          prompt: 'How does Leila describe her first week overall?',
          options: [
            { id: 'a', text: 'Awful, and she regrets switching' },
            { id: 'b', text: 'Slow, and a little boring' },
            { id: 'c', text: 'Tiring, but the right decision' },
          ],
          correct: 'c', explain: 'Leila is tired "but in a good way" and thinks she "made the right call".',
        },
        {
          kind: 'mcq',
          id: 'g2',
          prompt: 'Her manager Zara is…',
          options: [
            { id: 'a', text: 'friendly but never in the office' },
            { id: 'b', text: 'involved without controlling' },
            { id: 'c', text: 'strict and quite distant' },
          ],
          correct: 'b', explain: 'Leila calls her "really hands-on, but not in a micromanaging way".',
        },
        {
          kind:    'true-false',
          id:      'g3',
          prompt:  'Leila regrets leaving her old job.',
          correct: 'F',
          explain: 'She says "zero regrets" and even that she should have done it a year ago.',
        },
      ],
    },

    // ─── Step 5 · Detail ─────────────────────────────────────
    {
      kind:             'detail',
      title:            'Listen for detail',
      intro:            'Now listen again, and pause when you need to. You can open the transcript to help.',
      allowTranscript:  true,
      questions: [
        {
          kind:     'gap-fill',
          id:       'd1',
          sentence: 'The team is smaller than Leila expected — just ___ of them.',
          answers:  ['six'],
          alts:     [['6']],
        },
        {
          kind: 'mcq',
          id: 'd2',
          prompt: 'Who is Zara?',
          options: [
            { id: 'a', text: 'Leila\'s manager' },
            { id: 'b', text: 'a colleague on the same level as Leila' },
            { id: 'c', text: 'the CEO' },
          ],
          correct: 'a', explain: 'Leila says "My manager, Zara, picked me up from reception on Monday."',
        },
        {
          kind: 'mcq',
          id: 'd3',
          prompt: 'What did Leila worry about regarding the office?',
          options: [
            { id: 'a', text: 'the lighting near her desk' },
            { id: 'b', text: 'the temperature in the room' },
            { id: 'c', text: 'the noise in the open space' },
          ],
          correct: 'c', explain: 'She was worried about the open-plan office because she is "not great with noise".',
        },
        {
          kind: 'mcq',
          id: 'd4',
          prompt: 'How did the office solve that problem?',
          options: [
            { id: 'a', text: 'It built private offices for the team' },
            { id: 'b', text: 'It gave everyone special headphones' },
            { id: 'c', text: 'It asked people to work from home' },
          ],
          correct: 'b', explain: 'Leila says "they gave everyone noise-cancelling headphones, so it works."',
        },
        {
          kind:     'gap-fill',
          id:       'd5',
          sentence: 'By Tuesday Leila had figured out she could cycle to work in ___ minutes.',
          answers:  ['thirty'],
          alts:     [['30']],
        },
        {
          kind: 'mcq',
          id: 'd6',
          prompt: 'What happened on day two in the kitchen?',
          options: [
            { id: 'a', text: 'Leila called the CEO by the wrong name' },
            { id: 'b', text: 'Leila spilled coffee on her laptop' },
            { id: 'c', text: 'Leila forgot her lunch' },
          ],
          correct: 'a', explain: 'She said "hey Miguel" very casually, without knowing that he was the CEO.',
        },
        {
          kind: 'mcq',
          id: 'd7',
          prompt: 'How did the CEO react?',
          options: [
            { id: 'a', text: 'He was angry' },
            { id: 'b', text: 'He walked away' },
            { id: 'c', text: 'He was relaxed' },
          ],
          correct: 'c', explain: 'Leila says "He was really chill about it, but I wanted to disappear."',
        },
        {
          kind:    'true-false',
          id:      'd8',
          prompt:  'Leila says she should have switched jobs a year ago.',
          correct: 'T',
          explain: 'Direct quote: "I should have done it a year ago."',
        },
      ],
    },

    // ─── Step 6 · Language Awareness ─────────────────────────
    {
      kind:  'language-awareness',
      title: 'Present perfect or past simple?',
      intro: 'Leila talks about her week. Sometimes she gives the general result, and sometimes she tells us about one day.',
      chunks: [
        {
          id:       'c1',
          chunk:    'have / has + past participle',
          category: 'grammar-pattern',
          gloss:    'El balance hasta ahora, sin decir cuándo',
          example:  'It\'s been a great week. I\'ve learned a lot already, I\'ve met everyone on my floor.',
          notice:   'The week still matters now and she doesn\'t say when each thing happened. Learn → learned, meet → met, be → been.',
        },
        {
          id:       'c2',
          chunk:    'past simple + finished time',
          category: 'grammar-pattern',
          gloss:    'Un momento terminado: el lunes, el segundo día',
          example:  'I took the bus on Monday and it was packed.',
          notice:   '"On Monday" and "on day two" are finished times, so she changes to the past simple.',
        },
        {
          id:       'c3',
          chunk:    'nobody has + past participle',
          category: 'grammar-pattern',
          gloss:    'Forma negativa con "nobody"',
          example:  'Nobody has given me the feeling I don\'t belong there.',
          notice:   '"Nobody" is already negative, so the verb is positive: nobody has given, not "nobody hasn\'t given".',
        },
        {
          id:       'c4',
          chunk:    'have been + -ing',
          category: 'grammar-pattern',
          gloss:    'Una actividad que sigue o se repite hasta ahora',
          example:  'I\'ve been cycling the rest of the week.',
          notice:   'Use have been + -ing for an activity that started before and continues.',
        },
      ],
    },

    // ─── Step 7 · Controlled Practice ────────────────────────
    {
      kind:  'controlled-practice',
      title: 'Guided practice',
      intro: 'Use the structure from Step 6. When you see a verb in brackets, change its form.',
      activities: [
        {
          kind:     'gap-fill',
          id:       'cp1',
          sentence: 'I ___ (meet) all my new colleagues already.',
          answers:  ['have met'], alts: [['\'ve met']],
          hint:     'No finished time. Two words.',
        },
        {
          kind:     'gap-fill',
          id:       'cp2',
          sentence: 'I ___ (meet) my manager on Monday.',
          answers:  ['met'],
          hint:     'Look at the time expression.',
        },
        {
          kind:     'gap-fill',
          id:       'cp3',
          sentence: 'Nobody ___ (tell) me the wifi password yet.',
          answers:  ['has told'],
          hint:     '"Yet" connects the past with now. Two words.',
        },
        {
          kind: 'mcq',
          id: 'cp4',
          prompt: 'Which sentence is correct?',
          options: [
            { id: 'a', text: 'She started her job last week.' },
            { id: 'b', text: 'She has started her job last week.' },
            { id: 'c', text: 'She has start her job last week.' }
          ],
          correct: 'a',
          explain: '"Last week" is finished, so use the past simple.',
        },
        {
          kind: 'mcq',
          id: 'cp5',
          prompt: 'Choose the correct sentence.',
          options: [
            { id: 'a', text: 'I\'ve learn a lot this week.' },
            { id: 'b', text: 'I\'ve learned a lot this week.' },
            { id: 'c', text: 'I\'m learned a lot this week.' }
          ],
          correct: 'b',
          explain: 'This week is not finished, so use have + past participle.',
        },
        {
          kind:     'gap-fill',
          id:       'cp6',
          sentence: 'We ___ (have) two meetings so far today.',
          answers:  ['have had'], alts: [['\'ve had']],
          hint:     '"So far today" is still open. Two words.',
        },
      ],
    },

    // ─── Step 8 · Production ─────────────────────────────────
    {
      kind:         'production',
      title:        'Now you',
      intro:        'Your turn to tell a story like Leila: a job, a school, a course, a gym or a new city.',
      mode:         'speaking',
      prompt:       'Tell a 60-second story about your first week at a new job, school or activity. Start with the general result ("I\'ve learned…", "It\'s been…"), then tell us about two specific days in the past simple. Use the present perfect at least three times.',
      targetChunks: ['c1', 'c2', 'c3', 'c4'],
      minSeconds:   60,
    },
  ],
};
