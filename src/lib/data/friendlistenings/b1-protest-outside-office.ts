// Friendlistenings® — B1 · The protest outside my office
//
// A ~2:00 casual conversation. Nico tells Pau about a protest that passed
// under his office window today. Neither of them joins it, but the
// conversation keeps circling back to why. B1 — past simple + present
// perfect, first conditional, modals (would, could, should), common
// phrasal verbs (go on, make up, show up, back off).

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB1ProtestOutsideOffice: FLLesson = {
  id:           'b1-protest-outside-office',
  title:        'The protest outside my office',
  subtitle:     'Two co-workers over lunch — and a march neither of them joined',
  level:        'B1',
  topic:        'Civic life · protest · urban work culture',
  scenario:     'A protest for public-transport workers passed under Nico\'s office window at 11 a.m. He watched from the third floor. At lunch, he tells Pau about it — and they both try to explain, honestly, why neither of them went down.',
  estimatedMin: 35,
  tags:         ['civic', 'reflection', 'present-perfect', 'modals', 'phrasal-verbs'],
  createdAt:    '2026-12-18',

  cover: { accent: '#C94E4E', emoji: '🪧' },

  audio: {
    durationSec: 84,
    speakers: [
      { id: 'nico', displayName: 'Nico', accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'nPczCjzI2devNBz1zQrb', name: 'Brian', note: 'ElevenLabs · deep US male — reads as a thirty-something office worker, honest about mixed feelings.' } },
      { id: 'pau',  displayName: 'Pau',  accent: 'US', gender: 'f',
        suggestedVoice: { voiceId: 'FGY2WhTYpPnrIDTdsKH5', name: 'Laura', note: 'ElevenLabs · sunny US female, mid-30s — asks the honest question with no pressure.' } },
    ],
    script: [
      { speakerId: 'nico', approxStartSec:  0, text: 'Pau, did you see the march at eleven? It went right under our building. I watched the whole thing from the window.' },
      { speakerId: 'pau',  approxStartSec:  9, text: 'I heard it, I didn\'t look. Transport workers again?' },
      { speakerId: 'nico', approxStartSec: 14, text: 'Transport workers. Third time this month. This time they were asking about the night buses — apparently the service was cut on three routes and nobody told anyone.' },
      { speakerId: 'pau',  approxStartSec: 25, text: 'How many people went?' },
      { speakerId: 'nico', approxStartSec: 28, text: 'Honestly? Maybe three hundred. Not huge, but loud. I\'ve never seen the police so chill about it — they just walked next to them.' },
      { speakerId: 'pau',  approxStartSec: 38, text: 'That\'s new. Did you think about going down?' },
      { speakerId: 'nico', approxStartSec: 43, text: 'I thought about it. For maybe thirty seconds. I had that two-o\'clock deadline, and I\'ve already used two Fridays this year for marches that didn\'t go anywhere.' },
      { speakerId: 'pau',  approxStartSec: 55, text: 'See, that\'s where I get stuck too. If I knew the march would change the decision, I\'d show up every time. But I don\'t know that.' },
      { speakerId: 'nico', approxStartSec: 66, text: 'Right. And then I feel guilty. Because somebody HAS to show up. If everyone decides to stay at the desk, nothing moves.' },
      { speakerId: 'pau',  approxStartSec: 76, text: 'Yeah. I\'ve been thinking about this for years and I don\'t have a clean answer. Maybe the honest thing is — the people who went today ARE me. Just the version of me that showed up.' },
      { speakerId: 'nico', approxStartSec: 90, text: 'That\'s one way to look at it.' },
      { speakerId: 'pau',  approxStartSec: 93, text: 'The other way is: next time, we go down for twenty minutes, then come back up. That\'s the one I keep promising myself.' },
      { speakerId: 'nico', approxStartSec: 103, text: 'Let\'s actually do that. Next transport march. Twenty minutes. Deal?' },
      { speakerId: 'pau',  approxStartSec: 112, text: 'Deal. And if we back out, we buy each other the ugly coffee from the machine for a week.' },
    ],
  },

  steps: [
    {
      kind: 'lead-in', title: 'Before we start', hookEmoji: '🪧',
      intro: 'A lot of us have watched a protest pass under our window and asked ourselves the uncomfortable question: "should I be down there?" Today Nico and Pau try to answer it honestly over lunch.',
      openQuestions: [
        { id: 'li1', prompt: 'When you see a march in your city, do you usually join it, watch from a distance, or keep walking?' },
        { id: 'li2', prompt: 'Is going to a protest a useful thing to do, or just a way to feel good about yourself? Be honest.' },
        { id: 'li3', prompt: 'If you knew for sure that joining one march would change one law, would you go? Every time?', hint: 'The honest answer is probably "yes, but I don\'t know that".' },
      ],
    },
    {
      kind: 'vocab', title: 'Key vocabulary', intro: '10 B1 items.',
      items: [
        { id: 'v1', word: 'a march / a protest', pos: 'noun', translation: 'Una marcha / una protesta.', example: 'The march at eleven.', definition: 'a group of people walking together to make a public demand' },
        { id: 'v2', word: 'a deadline', pos: 'noun', translation: 'Una fecha límite.', example: 'I had that two-o\'clock deadline.', definition: 'the latest time something must be done by' },
        { id: 'v3', word: 'chill (casual)', pos: 'adjective', translation: 'Tranquilo/a, relajado/a.', example: 'The police were chill about it.', definition: 'calm, not tense' },
        { id: 'v4', word: 'to show up', pos: 'phrasal-verb', translation: 'Aparecer / presentarse.', example: 'Somebody has to show up.', definition: 'to arrive at a place, often when you are expected' },
        { id: 'v5', word: 'to go on (something)', pos: 'phrasal-verb', translation: 'Suceder, pasar.', example: 'Honest, what\'s going on.', definition: 'to happen' },
        { id: 'v6', word: 'to feel guilty', pos: 'phrase', translation: 'Sentirse culpable.', example: 'I feel guilty.', definition: 'to feel bad because you think you did something wrong' },
        { id: 'v7', word: 'honestly', pos: 'adverb', translation: 'Sinceramente.', example: 'Honestly? Maybe three hundred.', definition: 'to say the truth, even if it is uncomfortable' },
        { id: 'v8', word: 'stuck (on something)', pos: 'adjective', translation: 'Atascado/a (en algo), sin saber qué hacer.', example: 'That\'s where I get stuck too.', definition: 'unable to decide or move forward' },
        { id: 'v9', word: 'to back out (of)', pos: 'phrasal-verb', translation: 'Echarse para atrás (de un plan).', example: 'If we back out, we buy each other the ugly coffee.', definition: 'to decide not to do something you promised' },
        { id: 'v10', word: 'Deal.', pos: 'phrase', translation: 'Trato. / Hecho.', example: 'Deal.', definition: 'spoken agreement to a short promise' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: 'If a friend says "I feel guilty", they…',
          options: [{ id: 'a', text: 'feel tired and want to sleep early' },
{ id: 'b', text: 'feel bad about something they did' },
{ id: 'c', text: 'feel hungry after a long day at work' }
          ],
          correct: 'b', explain: 'Guilt = the feeling that you did something wrong.' },
        { kind: 'mcq', id: 'vq2', prompt: 'If you "show up" at an event, you…',
          options: [{ id: 'a', text: 'leave early' },
{ id: 'b', text: 'arrive and are present' },
{ id: 'c', text: 'post about it online' }
          ],
          correct: 'b', explain: '"Show up" = actually be there.' },
        { kind: 'mcq', id: 'vq3', prompt: 'If someone is "stuck" on a question, they…',
          options: [{ id: 'a', text: 'cannot decide or move forward' },
{ id: 'b', text: 'know the answer very well' },
{ id: 'c', text: 'love the question' }
          ],
          correct: 'a', explain: 'Pau is stuck because they don\'t know if a march "would change the decision".' },
        { kind: 'mcq', id: 'vq4', prompt: '"To back out" means…',
          options: [{ id: 'a', text: 'to walk behind someone in a march' },
{ id: 'b', text: 'to decide not to do what you promised' },
{ id: 'c', text: 'to return home earlier than planned' }
          ],
          correct: 'b', explain: 'Back out = cancel a promise.' },
      ],
    },
    {
      kind: 'prediction', title: 'What will you hear?', intro: 'Guess.',
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'Did Nico join the march?',
          options: [{ id: 'a', text: 'yes, the end only' },
{ id: 'b', text: 'yes, all of it' },
{ id: 'c', text: 'no — he watched from the window' }
          ],
          correct: 'c', explain: 'The title is "outside my OFFICE".' },
        { kind: 'mcq', id: 'p2', prompt: 'What will Nico and Pau probably agree on at the end?',
          options: [
            { id: 'a', text: 'a small specific promise — join the next march for just twenty minutes' },
            { id: 'b', text: 'never go to a protest' },
            { id: 'c', text: 'move to another country' }
          ],
          correct: 'a', explain: 'They feel guilty but they are busy, so a small promise is a realistic answer.' },
      ],
    },
    {
      kind: 'gist', title: 'Listen for the big picture', intro: 'One listen.',
      listenFor: ['Why the march was happening', 'Why Nico didn\'t go down', 'Their final deal'],
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'What was the march about?',
          options: [{ id: 'a', text: 'the higher price of bread' },
{ id: 'b', text: 'cuts to the night buses' },
{ id: 'c', text: 'the cost of school fees' }
          ],
          correct: 'b', explain: '"The service was cut on three routes."' },
        { kind: 'mcq', id: 'g2', prompt: 'Nico didn\'t go down because…',
          options: [
            { id: 'a', text: 'the police told people to stay inside the building' },
            { id: 'b', text: 'he does not agree with the transport workers at all' },
            { id: 'c', text: 'he had a deadline and doubted that it would help' }
          ],
          correct: 'c', explain: 'Nico mentions "that two-o\'clock deadline" and earlier marches "that didn\'t go anywhere".' },
        { kind: 'true-false', id: 'g3', prompt: 'Both Nico and Pau feel a little guilty for not going down.',
          correct: 'T', explain: 'Nico says "I feel guilty". Pau is also "stuck".' },
        { kind: 'mcq', id: 'g4', prompt: 'What is their final deal?',
          options: [
            { id: 'a', text: 'they will write a letter to the mayor' },
            { id: 'b', text: 'they will skip every future march together' },
            { id: 'c', text: 'next transport march, they both go down for 20 minutes' }
          ],
          correct: 'c', explain: '"Next transport march. Twenty minutes. Deal?"' },
      ],
      allowTranscript: false,
    },
    {
      kind: 'detail', title: 'Listen for the details', intro: 'Second listen, transcript on.', allowTranscript: true,
      questions: [
        { kind: 'gap-fill', id: 'd1', sentence: 'Nico says about ___ people joined the march.',
          answers: ['300'], alts: [['three hundred']], hint: 'A number with "hundred".' },
        { kind: 'gap-fill', id: 'd2', sentence: 'Nico\'s deadline was at ___ o\'clock.',
          answers: ['two'], alts: [['2']], hint: 'The exact time.' },
        { kind: 'mcq', id: 'd3', prompt: 'How did the police behave?',
          options: [{ id: 'a', text: 'They stopped the march at the second block.' },
{ id: 'b', text: 'They were calm and walked next to it.' },
{ id: 'c', text: 'They did not come to the march at all.' }
          ],
          correct: 'b', explain: '"I\'ve never seen the police so chill about it."' },
        { kind: 'true-false', id: 'd4', prompt: 'Pau says the people who went today are "just the version of me that showed up".',
          correct: 'T', explain: 'Memorable line.' },
        { kind: 'mcq', id: 'd5', prompt: 'If one of them backs out, the cost is…',
          options: [{ id: 'a', text: 'ugly coffee for the other, for a week' },
{ id: 'b', text: 'an extra Friday of work in the office' },
{ id: 'c', text: 'lunch for the whole team, for a month' }
          ],
          correct: 'a', explain: 'The small, funny penalty they set.' },
        { kind: 'gap-fill', id: 'd6', sentence: 'They are eating lunch when the ___ starts outside the office.',
          answers: ['march'], alts: [['protest']], hint: 'What the people are doing on the street.' },
      ],
    },
    {
      kind: 'language-awareness', title: 'Notice these expressions', intro: 'Five expressions from the conversation that you can reuse.',
      chunks: [
        { id: 'c3', chunk: 'to show up / to back out', category: 'phrasal-verb', gloss: 'Presentarse / echarse para atrás.', example: 'Somebody has to show up. If we back out…', notice: 'Opposite-pair B1 phrasal verbs. Both are intransitive — no object needed.' },
        { id: 'c4', chunk: 'that\'s where I get stuck', category: 'collocation', gloss: 'Ahí me quedo atascado/a.', example: 'That\'s where I get stuck too.', notice: 'B1 way to admit you don\'t have a clean answer. Honest, not weak.' },
        { id: 'c5', chunk: 'Deal.', category: 'register', gloss: 'Trato. / Hecho.', example: 'Deal.', notice: 'One-word informal agreement. Common in friends and small professional conversations. Followed by a short promise.' },
        {
          id:       'c11',
          chunk:    'a clean answer',
          category: 'collocation',
          gloss:    'Una respuesta clara y simple',
          example:  'I\'ve been thinking about this for years and I don\'t have a clean answer.',
          notice:   '"Clean" means simple, without contradictions. Say "I don\'t have a clean answer" when you are being honest about a difficult question.',
        },
        {
          id:       'c12',
          chunk:    'That\'s one way to look at it',
          category: 'discourse-marker',
          gloss:    'Es una forma de verlo',
          example:  'That\'s one way to look at it. The other way is: next time, we go down for twenty minutes.',
          notice:   'It accepts an opinion without agreeing completely. Then you can add your own: "The other way is…"',
        },
      ],
    },
    {
      kind: 'controlled-practice', title: 'Guided practice', intro: 'Use the expressions from Step 6 in short tasks.',
      activities: [
        { kind: 'gap-fill', id: 'cp3', sentence: 'The whole band ___ up on time for the rehearsal yesterday.',
          answers: ['showed'], hint: 'Past of "show up".' },
        { kind: 'mcq', id: 'cp4', prompt: '"To back out of a promise" means to…',
          options: [{ id: 'a', text: 'walk backwards out of it' },
{ id: 'b', text: 'make it a second time' },
{ id: 'c', text: 'decide not to keep it' }
          ],
          correct: 'c', explain: '"Back out" means that you agreed to something first and then you don\'t do it.' },
        { kind: 'gap-fill', id: 'cp5', sentence: 'That\'s where I ___ stuck every time I try to answer this question.',
          answers: ['get'], hint: 'B1 collocation with "stuck".' },
        { kind: 'mcq', id: 'cp6', prompt: 'A friend offers you a simple plan. Which one-word reply agrees?',
          options: [{ id: 'a', text: 'See.' },
{ id: 'b', text: 'Deal.' },
{ id: 'c', text: 'Right.' }
          ],
          correct: 'b', explain: '"Deal" accepts a specific small promise.' },
        { kind: 'mcq', id: 'cp8', prompt: 'Which sentence uses "show up" correctly?',
          options: [
            { id: 'a', text: 'He shown up the meeting ten minutes late.' },
            { id: 'b', text: 'He showed up the meeting ten minutes late.' },
            { id: 'c', text: 'He showed up to the meeting ten minutes late.' }
          ],
          correct: 'c', explain: '"Show up" + "to" + event.' },
        {
          kind:     'gap-fill',
          id:       'cp9',
          sentence: 'I\'ve read a lot about it, but there isn\'t a ___ answer.',
          answers:  ['clean'], alts: [['clear', 'simple']],
          hint:     'It means simple and without contradictions.',
        },
        {
          kind: 'mcq',
          id: 'cp10',
          prompt: 'Your friend says the march was useless. You see it differently, but you want to be polite. What do you say?',
          options: [
            { id: 'a', text: '"That\'s one way to look at it."' },
            { id: 'b', text: '"Deal. The march was useless."' },
            { id: 'c', text: '"That\'s where you back out of it."' }
          ],
          correct: 'a',
          explain: 'It shows respect for the opinion and prepares a different one.',
        },
        {
          kind:     'gap-fill',
          id:       'cp11',
          sentence: 'She promised to help, but she backed ___ at the last minute.',
          answers:  ['out'],
          hint:     'She decided not to do it.',
        },
      ],
    },
    {
      kind: 'production', title: 'Now you',
      intro: '90 seconds speaking or 120 words writing.',
      mode: 'speaking',
      prompt: 'Think of a cause: climate, transport, school fees, workers\' rights. Would you go to a march about it on a work day? Tell us what stops you and what would make you go. Use at least 3 of: "show up", "back out", "that\'s where I get stuck", "a clean answer", "that\'s one way to look at it".',
      targetChunks: ['c3', 'c4', 'c5', 'c11', 'c12'],
      minSeconds: 90,
    },
  ],
};
