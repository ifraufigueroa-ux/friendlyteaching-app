// Friendlistenings® — B1 · Fixing the standup (Agile coach catch-up)
//
// An A2 → B1 bridge lesson built for a working Agile Coach. Students
// sitting at solid A2 already own present/past simple and everyday
// chunks; climbing to B1 means stringing them into a short connected
// workplace narrative, with the register and discourse markers a coach
// actually uses at a daily or a retro:
//   · past simple for the story ("we ran forty minutes", "I changed")
//   · comparative intensifiers ("way better", "a lot more focused")
//   · hedging & softening ("to be honest", "to be fair", "a little")
//   · high-frequency agile phrasal verbs ("raise a blocker", "roll out",
//     "push back", "take it offline")
//
// 1:30 audio cap — a 12-turn Monday coffee-break chat between two
// coaches — so every chunk earns its place. Zero scrum jargon beyond
// the five target chunks the student will reuse on Monday morning.
//
// 8-step arc, ~40-minute slot:
//   1. Lead-in     · 3 min  — standup pain + opinion warm-up
//   2. Vocab       · 6 min  — 8 workplace items + 3 checks
//   3. Prediction  · 3 min  — guess what Mateo changed
//   4. Gist        · 5 min  — the move + whether it worked
//   5. Detail      · 9 min  — specific numbers, moments, reactions
//   6. Awareness   · 6 min  — 5 B1 chunks spotlighting the pivot
//   7. Controlled  · 5 min  — reuse the chunks
//   8. Production  · 3 min  — 60-sec speaking: a change you tried

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB1AgileStandupFix: FLLesson = {
  id:           'b1-agile-standup-fix',
  title:        'Fixing the standup',
  subtitle:     'Two agile coaches compare notes',
  level:        'B1',
  topic:        'Agile coaching · team facilitation · trying a change',
  scenario:     'Mateo and Emma, both agile coaches, grab a coffee on Monday morning. Mateo tells Emma how he changed his team\'s daily standup last week and why it worked.',
  estimatedMin: 40,
  tags:         ['a2-to-b1-bridge', 'business', 'agile', 'phrasal-verbs', 'comparatives', 'hedging'],
  createdAt:    '2026-12-12',

  cover: {
    accent: '#0E7490',
    emoji:  '🧭',
  },

  audio: {
    durationSec: 51,
    speakers: [
      {
        id: 'emma', displayName: 'Emma', accent: 'US', gender: 'f',
        suggestedVoice: { voiceId: 'FGY2WhTYpPnrIDTdsKH5', name: 'Laura', note: 'ElevenLabs · sunny US female, mid-30s — planning-friendly energy; fresh pairing for an Agile-Coach catch-up (not yet paired with Chris)' },
      },
      {
        id: 'mateo', displayName: 'Mateo', accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'iP95p4xoKVk53GoZ742B', name: 'Chris', note: 'ElevenLabs · casual conversational US male — easy pace, friendly curiosity. Reads as a mid-career Agile Coach who has clearly been in the standup trenches for a while.' },
      },
    ],
    script: [
      { speakerId: 'emma',  approxStartSec:   0, text: 'Hey Mateo. How\'s the team? Still those long standups?' },
      { speakerId: 'mateo', approxStartSec:   5, text: 'Oh, man. They were awful. Last Monday we ran forty minutes — again.' },
      { speakerId: 'emma',  approxStartSec:  13, text: 'Forty? Wow. What\'s going on?' },
      { speakerId: 'mateo', approxStartSec:  17, text: 'Everyone was giving status updates. Nobody was raising a real blocker.' },
      { speakerId: 'emma',  approxStartSec:  25, text: 'Classic. So, did you try anything?' },
      { speakerId: 'mateo', approxStartSec:  30, text: 'Yeah. On Tuesday I changed the format. Three questions only: what\'s blocking you, what do you need from the team, and what\'s your goal for today.' },
      { speakerId: 'emma',  approxStartSec:  45, text: 'Smart. And did it work?' },
      { speakerId: 'mateo', approxStartSec:  48, text: 'Way better. We finished in twelve minutes. Two people raised real blockers, and we took the rest offline.' },
      { speakerId: 'emma',  approxStartSec:  60, text: 'Twelve? That\'s a huge jump. Did anyone push back?' },
      { speakerId: 'mateo', approxStartSec:  66, text: 'A little. One of the devs said it felt rushed. But to be honest, he wasn\'t ready to share his part anyway.' },
      { speakerId: 'emma',  approxStartSec:  76, text: 'Fair. Will you roll it out to the other team?' },
      { speakerId: 'mateo', approxStartSec:  81, text: 'I think so. One more sprint to be sure, and then yes.' },
    ],
  },

  steps: [
    // ─── Step 1 · Lead-in ─────────────────────────────────────
    {
      kind:      'lead-in',
      title:     'Before we start',
      intro:     'Standups are the agile coach\'s daily thermometer. When they go well, the team knows where it is. When they drift into status reports, nobody raises what\'s really stuck. Today you\'ll listen to Mateo tell his colleague Emma how he fixed exactly that on his team.',
      hookEmoji: '🧭',
      openQuestions: [
        { id: 'li1', prompt: 'How long are your team\'s daily standups? Are they useful, or do they drift?' },
        { id: 'li2', prompt: 'When was the last time you changed something in a ceremony you facilitate? What did you try?' },
        { id: 'li3', prompt: 'If a dev keeps giving a status update instead of a blocker, what would you do as a coach?', hint: 'Think about the shape of your questions, not the person.' },
      ],
    },

    // ─── Step 2 · Vocab ───────────────────────────────────────
    {
      kind:  'vocab',
      title: 'Key vocabulary',
      intro: 'Eight items you\'ll hear in the conversation. They\'re the chunks an agile coach uses every day — worth owning cleanly in English.',
      items: [
        { id: 'v1', word: 'a blocker',             pos: 'noun',      translation: 'Un bloqueador — algo que impide avanzar en una tarea.',                 example: 'Nobody was raising a real blocker.',                         definition: 'something that is stopping your work from moving forward' },
        { id: 'v2', word: 'the standup',           pos: 'noun',      translation: 'La reunión diaria corta del equipo (daily standup).',                  example: 'How\'s the team? Still those long standups?',                soundsLike: 'STAND-up',   definition: 'a short daily team meeting, usually 10-15 minutes' },
        { id: 'v3', word: 'to run long',           pos: 'phrase',    translation: 'Extenderse más allá del tiempo previsto.',                              example: 'Last Monday we ran forty minutes.',                           definition: 'to go past the planned time of a meeting' },
        { id: 'v4', word: 'a sprint',              pos: 'noun',      translation: 'Un sprint — un bloque fijo de trabajo (1-4 semanas).',                  example: 'One more sprint to be sure.',                                 definition: 'a fixed block of work, usually one to four weeks' },
        { id: 'v5', word: 'to push back',          pos: 'phrasal-verb', translation: 'Oponerse o resistir (de forma educada) a una propuesta.',             example: 'Did anyone push back?',                                       definition: 'to resist or disagree with a proposal, often politely' },
        { id: 'v6', word: 'to roll (sth) out',     pos: 'phrasal-verb', translation: 'Desplegar o introducir algo a un grupo más amplio.',                 example: 'Will you roll it out to the other team?',                     definition: 'to deploy or introduce something to a wider group' },
        { id: 'v7', word: 'to take (sth) offline', pos: 'phrase',    translation: 'Dejar un tema fuera de la reunión para seguirlo aparte (1-a-1).',       example: 'We took the rest offline.',                                   definition: 'to continue a discussion outside the meeting, 1-to-1' },
        { id: 'v8', word: 'rushed',                pos: 'adjective', translation: 'Apresurado — con la sensación de no haber tenido tiempo.',              example: 'One of the devs said it felt rushed.',                        definition: 'hurried, with the feeling there wasn\'t enough time' },
      ],
      quiz: [
        {
          kind: 'mcq',
          id: 'vq1',
          prompt: 'If a meeting "runs long", it…',
          options: [
            { id: 'a', text: 'finishes earlier than planned' },
            { id: 'b', text: 'goes past the time you planned' },
            { id: 'c', text: 'is cancelled at the last minute' },
          ],
          correct: 'b',
          explain: '"Run long" = go over the time you set for it. The opposite would be "finish early".',
        },
        {
          kind: 'mcq',
          id: 'vq2',
          prompt: 'The engineers all like the current process. When the VP proposed the change, they…',
          options: [
            { id: 'a', text: 'pushed back' },
            { id: 'b', text: 'rolled it out' },
            { id: 'c', text: 'ran long' },
          ],
          correct: 'a',
          explain: '"Push back" = resist a proposal, often politely. Very common in work contexts.',
        },
        {
          kind: 'mcq',
          id: 'vq3',
          prompt: 'Your team wants to argue a point in detail but the meeting room is full. You say "let\'s…"',
          options: [
            { id: 'a', text: 'run it long' },
            { id: 'b', text: 'roll it out' },
            { id: 'c', text: 'take it offline' },
          ],
          correct: 'c',
          explain: '"Take it offline" = continue the discussion outside the meeting, often 1-to-1.',
        },
      ],
    },

    // ─── Step 3 · Prediction ─────────────────────────────────
    {
      kind:  'prediction',
      title: 'What will you hear?',
      intro: 'Mateo is an agile coach on a team whose standups keep running long. He\'s about to tell Emma how he fixed it. Make some guesses before pressing play.',
      questions: [
        {
          kind: 'mcq',
          id: 'p1',
          prompt: 'Why do you think Mateo\'s standups were running long?',
          options: [
            { id: 'a', text: 'The team told too many jokes.' },
            { id: 'b', text: 'People gave status updates instead of raising blockers.' },
            { id: 'c', text: 'The team was much too small.' },
          ],
          correct: 'b',
        },
        {
          kind: 'mcq',
          id: 'p2',
          prompt: 'What do you think Mateo changed?',
          options: [
            { id: 'a', text: 'He fired one of the engineers.' },
            { id: 'b', text: 'He cancelled the standup for a week.' },
            { id: 'c', text: 'He gave the team three simple questions.' },
          ],
          correct: 'c',
        },
        {
          kind: 'mcq',
          id: 'p3',
          prompt: 'How do you think the team reacted to the change?',
          options: [
            { id: 'a', text: 'Most liked it; one person said it felt too fast.' },
            { id: 'b', text: 'Everyone hated it and refused to join.' },
            { id: 'c', text: 'Nobody noticed anything was different.' },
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
        'The main problem with Mateo\'s standup',
        'What changed after he tried his idea',
        'Whether he will roll it out right away',
      ],
      allowTranscript: false,
      questions: [
        {
          kind: 'mcq',
          id: 'g1',
          prompt: 'What was the main problem Mateo had with the standup?',
          options: [
            { id: 'a', text: 'Nobody was coming to the meeting any more.' },
            { id: 'b', text: 'It was long and hid the real blockers.' },
            { id: 'c', text: 'The room was too cold to work in.' },
          ],
          correct: 'b', explain: 'Mateo says they ran forty minutes and "Nobody was raising a real blocker."',
        },
        {
          kind: 'mcq',
          id: 'g2',
          prompt: 'What was the result after he changed the format?',
          options: [
            { id: 'a', text: 'The meeting got even longer than before.' },
            { id: 'b', text: 'It got shorter and blockers came up.' },
            { id: 'c', text: 'The team refused to meet again.' },
          ],
          correct: 'b', explain: 'Mateo says "We finished in twelve minutes. Two people raised real blockers."',
        },
        {
          kind:    'true-false',
          id:      'g3',
          prompt:  'Mateo will roll the new format out to the other team right away.',
          correct: 'F',
          explain: 'He says "One more sprint to be sure, and then yes" — he wants to confirm it works first.',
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
          kind: 'mcq',
          id: 'd1',
          prompt: 'How many minutes did last Monday\'s standup take?',
          options: [
            { id: 'a', text: 'Twelve minutes' },
            { id: 'b', text: 'Twenty minutes' },
            { id: 'c', text: 'Forty minutes' },
          ],
          correct: 'c', explain: 'Mateo says "Last Monday we ran forty minutes." Twelve is the time after the change.',
        },
        {
          kind: 'mcq',
          id: 'd2',
          prompt: 'What were people doing wrong in the standup?',
          options: [
            { id: 'a', text: 'Telling jokes instead of working.' },
            { id: 'b', text: 'Speaking in different languages.' },
            { id: 'c', text: 'Giving updates, not blockers.' },
          ],
          correct: 'c', explain: 'Mateo says "Everyone was giving status updates. Nobody was raising a real blocker."',
        },
        {
          kind:     'gap-fill',
          id:       'd3',
          sentence: 'Mateo gave the team ___ questions only.',
          answers:  ['three'],
          alts:     [['3']],
        },
        {
          kind: 'mcq',
          id: 'd4',
          prompt: 'One of the three questions was about…',
          options: [
            { id: 'a', text: 'what you need from the team' },
            { id: 'b', text: 'your salary this month' },
            { id: 'c', text: 'your weekend plans' },
          ],
          correct: 'a',
          explain: 'Mateo says: "what do you need from the team".',
        },
        {
          kind:     'gap-fill',
          id:       'd5',
          sentence: 'After the change, the standup finished in ___ minutes.',
          answers:  ['twelve'],
          alts:     [['12']],
        },
        {
          kind: 'mcq',
          id: 'd6',
          prompt: 'The dev who pushed back felt the standup was…',
          options: [
            { id: 'a', text: 'rushed' },
            { id: 'b', text: 'boring' },
            { id: 'c', text: 'too quiet' },
          ],
          correct: 'a',
          explain: 'Mateo adds: "to be honest, he wasn\'t ready to share his part anyway."',
        },
        {
          kind:    'true-false',
          id:      'd7',
          prompt:  'Mateo will roll the change out to the other team next Monday without waiting.',
          correct: 'F',
          explain: 'He wants one more sprint first to be sure it works.',
        },
      ],
    },

    // ─── Step 6 · Language Awareness ─────────────────────────
    {
      kind:  'language-awareness',
      title: 'Notice these expressions',
      intro: 'Go back to the transcript and spot these five chunks. They\'re the reason the conversation sounds like two real coaches, not a textbook.',
      chunks: [
        {
          id:       'c1',
          chunk:    'to raise a blocker',
          category: 'collocation',
          gloss:    'levantar / mencionar un bloqueador en el standup',
          example:  '"Nobody was raising a real blocker."',
          notice:   'In agile English you don\'t "say" a blocker, you "raise" one. Same verb as "raise a concern" / "raise a question". Noun form: "a blocker".',
        },
        {
          id:       'c2',
          chunk:    'to take (sth) offline',
          category: 'phrasal-verb',
          gloss:    'sacar un tema de la reunión y seguirlo aparte',
          example:  '"We took the rest offline."',
          notice:   'Separable with a pronoun: "take it offline" ✓ but NOT "take offline it". With a noun both work: "take the debate offline" / "take offline the debate".',
        },
        {
          id:       'c3',
          chunk:    'to roll (sth) out',
          category: 'phrasal-verb',
          gloss:    'desplegar o introducir a un grupo más amplio',
          example:  '"Will you roll it out to the other team?"',
          notice:   'Separable like "figure out" and "take offline". "Roll it out next sprint" ✓, "roll out the new format" ✓. Noun form: "the rollout".',
        },
        {
          id:       'c4',
          chunk:    'to push back',
          category: 'phrasal-verb',
          gloss:    'oponerse o resistir una propuesta, muchas veces educadamente',
          example:  '"Did anyone push back?"',
          notice:   'Intransitive — doesn\'t take a direct object. You push back ON something: "they pushed back on the deadline". Noun form: "pushback".',
        },
        {
          id:       'c5',
          chunk:    'way + comparative',
          category: 'grammar-pattern',
          gloss:    'intensificador informal fuerte ("way better", "way faster")',
          example:  '"Way better. We finished in twelve minutes."',
          notice:   'Informal intensifier before a comparative. More natural in speech than "much better". NOT used with normal adjectives: say "way faster" ✓, not "way fast" ✗.',
        },
      ],
    },

    // ─── Step 7 · Controlled Practice ────────────────────────
    {
      kind:  'controlled-practice',
      title: 'Guided practice',
      intro: 'Reuse the chunks in short tasks a coach does every week.',
      activities: [
        {
          kind:     'gap-fill',
          id:       'cp1',
          sentence: 'The deploy pipeline is broken — I\'ll ___ it in tomorrow\'s standup.',
          answers:  ['raise'],
          hint:     'The verb a coach uses with blockers.',
        },
        {
          kind:     'gap-fill',
          id:       'cp2',
          sentence: 'That\'s a long debate for a 15-minute standup. Let\'s take it ___ with just the two of you.',
          answers:  ['offline'],
          hint:     'Continue the conversation outside the meeting.',
        },
        {
          kind: 'mcq',
          id: 'cp3',
          prompt: 'Which sentence sounds the most natural?',
          options: [
            { id: 'a', text: 'I\'ll roll out it to the other team next sprint.' },
            { id: 'b', text: 'I\'ll roll it out to the other team next sprint.' },
            { id: 'c', text: 'I\'ll out roll it to the other team next sprint.' },
          ],
          correct: 'b',
          explain: 'With a pronoun ("it"), the object goes BETWEEN "roll" and "out".',
        },
        {
          kind:     'gap-fill',
          id:       'cp4',
          sentence: 'Marketing isn\'t happy with the new logo — they\'re going to ___ back.',
          answers:  ['push'],
          hint:     'Phrasal verb for polite resistance.',
        },
        {
          kind: 'mcq',
          id: 'cp5',
          prompt: 'The new standup format is ___ better than the old one.',
          options: [
            { id: 'a', text: 'way' },
            { id: 'b', text: 'very' },
            { id: 'c', text: 'too much' },
          ],
          correct: 'a',
          explain: '"Way + comparative" is the informal intensifier. "Very better" and "too much better" aren\'t natural.',
        },
        {
          kind:     'gap-fill',
          id:       'cp6',
          sentence: 'A one-week ___ feels too short to really ship this feature.',
          answers:  ['sprint'],
          hint:     'A fixed block of work in agile.',
        },
      ],
    },

    // ─── Step 8 · Production ─────────────────────────────────
    {
      kind:         'production',
      title:        'Now you',
      intro:        'Your turn to be Mateo. Record 60 seconds about one change you\'ve made (or want to make) to a ceremony or process on your team. What was the problem, what did you try, what happened? Use at least 3 of the chunks from this lesson.',
      mode:         'speaking',
      prompt:       'Tell a 60-second story about a change you tried on your team\'s standup, retro, or planning. Include: what the problem was, what you changed, what the result was, and whether anyone pushed back. Use at least 3 of: "raise a blocker", "take it offline", "roll it out", "push back", "way better / way more focused".',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minSeconds:   60,
    },
  ],
};
