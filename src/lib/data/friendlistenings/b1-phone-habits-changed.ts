// Friendlistenings® — B1 · How my phone habits changed
//
// A ~2:00 casual conversation. Two friends at lunch — Diego used to be
// on his phone constantly; six months ago he set three rules and his
// girlfriend forced him to keep them. B1 — present perfect + 1st
// conditional + used to + phrasal verbs.

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB1PhoneHabitsChanged: FLLesson = {
  id:           'b1-phone-habits-changed',
  title:        'How my phone habits changed',
  subtitle:     'Two friends at lunch, six months into a quiet experiment',
  level:        'B1',
  topic:        'Digital habits · attention · relationships',
  scenario:     'Diego used to check his phone every 5 minutes. Six months ago, his girlfriend set three rules with him — and held him to them. He tells Mariana over lunch what actually changed, and what he learned about himself.',
  estimatedMin: 35,
  tags:         ['digital-habits', 'reflection', 'present-perfect', 'used-to', 'phrasal-verbs'],
  createdAt:    '2026-12-19',

  cover: { accent: '#5A7B9E', emoji: '📱' },

  audio: {
    speed: 0.92,
    durationSec: 95,
    speakers: [
      { id: 'mariana', displayName: 'Mariana', accent: 'US', gender: 'f',
        suggestedVoice: { voiceId: 'FGY2WhTYpPnrIDTdsKH5', name: 'Laura', note: 'ElevenLabs · sunny US female — reads as a curious friend who notices small changes.' } },
      { id: 'diego',   displayName: 'Diego',   accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'nPczCjzI2devNBz1zQrb', name: 'Brian', note: 'ElevenLabs · deep US male — reads as a guy honest about an old bad habit.' } },
    ],
    script: [
      { speakerId: 'mariana', approxStartSec:  0, text: 'Diego, you haven\'t touched your phone in the last twenty minutes. What\'s going on with you?' },
      { speakerId: 'diego',   approxStartSec:  8, text: 'Ha. You noticed. It\'s been six months. I used to check it maybe every five minutes. Now it\'s… I actually don\'t know when I last looked.' },
      { speakerId: 'mariana', approxStartSec: 19, text: 'What happened? You went to a retreat or something?' },
      { speakerId: 'diego',   approxStartSec: 24, text: 'No. Sofía. She said one night: "You\'re here, but you\'re not here." And she suggested three small rules. Nothing dramatic. No phone in the bedroom. No phone during dinner. No phone for the first hour after I wake up.' },
      { speakerId: 'mariana', approxStartSec: 42, text: 'That doesn\'t sound radical.' },
      { speakerId: 'diego',   approxStartSec: 46, text: 'It isn\'t. But I broke the rules twice in the first week. Three times in the second. She didn\'t fight me. She just said: "Okay. Then I\'m going to stop checking mine too, and we\'ll see what happens." Suddenly it felt serious.' },
      { speakerId: 'mariana', approxStartSec: 63, text: 'And then?' },
      { speakerId: 'diego',   approxStartSec: 66, text: 'Then it got weird. The first week without the phone in the morning, I didn\'t know what to do. I got up. I stood in the kitchen. I thought: "This is boring." And I realised I\'d been using the phone to avoid my own boredom for years.' },
      { speakerId: 'mariana', approxStartSec: 85, text: 'That\'s a big thing to find out.' },
      { speakerId: 'diego',   approxStartSec: 89, text: 'It is. And the second thing — and this is the honest part — I\'ve been thinking more. Not about anything special. Just… thoughts. Memories. Small plans. My head used to be loud. Now it\'s quieter. If I go back to the old habit, I\'ll lose that again.' },
      { speakerId: 'mariana', approxStartSec: 109, text: 'Will you?' },
      { speakerId: 'diego',   approxStartSec: 111, text: 'I don\'t know. But for the first time, I want to find out.' },
    ],
  },

  steps: [
    {
      kind: 'lead-in', title: 'Before we start', hookEmoji: '📱',
      intro: 'A lot of us have tried to use our phone less, and failed. Today Diego tells Mariana what actually worked for him — not an app, not a retreat, but three small rules his girlfriend held him to. The interesting part is what he found when he stopped.',
      openQuestions: [
        { id: 'li1', prompt: 'How often do you check your phone? Have you ever tried to use it less?' },
        { id: 'li2', prompt: 'Have you ever "given up" something small for a few weeks? What did you learn?' },
        { id: 'li3', prompt: 'Diego says his head is "quieter" now. Does that sound good or empty to you?' },
      ],
    },
    {
      kind: 'vocab', title: 'Key vocabulary', intro: '9 B1 items.',
      items: [
        { id: 'v1', word: 'to check (one\'s phone)',     pos: 'verb',         translation: 'Revisar (el celular).',       example: 'I used to check it every five minutes.',       definition: 'to look at something quickly for new information' },
        { id: 'v2', word: 'a rule',                      pos: 'noun',         translation: 'Una regla.',                  example: 'She suggested three small rules.',              definition: 'something you must or must not do' },
        { id: 'v3', word: 'dramatic',                    pos: 'adjective',    translation: 'Dramático/a, exagerado/a.',   example: 'Nothing dramatic.',                              definition: 'big and emotional; very serious or showy' },
        { id: 'v4', word: 'to break (a rule / a promise)', pos: 'verb',       translation: 'Romper (una regla / una promesa).', example: 'I broke the rules twice in the first week.', definition: 'to fail to keep a rule or promise' },
        { id: 'v5', word: 'weird',                       pos: 'adjective',    translation: 'Raro/a, extraño/a.',          example: 'Then it got weird.',                              definition: 'strange, not normal' },
        { id: 'v6', word: 'to avoid (something)',        pos: 'verb',         translation: 'Evitar (algo).',              example: 'I\'d been using the phone to avoid my own boredom.', definition: 'to stay away from something' },
        { id: 'v7', word: 'boredom',                     pos: 'noun',         translation: 'Aburrimiento.',               example: 'To avoid my own boredom.',                       definition: 'the feeling of having nothing interesting to do' },
        { id: 'v8', word: 'loud / quiet (a head)',       pos: 'phrase',       translation: 'Ruidosa / tranquila (la cabeza).', example: 'My head used to be loud. Now it\'s quieter.',     definition: 'metaphor for a busy mind full of thoughts' },
        { id: 'v9', word: 'to go back (to a habit)',     pos: 'phrasal-verb', translation: 'Volver (a un hábito).',       example: 'If I go back to the old habit…',                 definition: 'to return to a previous behaviour' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: 'If something is "dramatic", it is…',
          options: [
            { id: 'a', text: 'small and quiet' },
            { id: 'b', text: 'big and emotional' },
            { id: 'c', text: 'always boring' }
          ],
          correct: 'b', explain: 'Diego says the rules were "Nothing dramatic": small, with no big emotions.' },
        { kind: 'mcq', id: 'vq2', prompt: 'If you "avoid" something, you…',
          options: [
            { id: 'a', text: 'stay away from it' },
            { id: 'b', text: 'buy it quickly' },
            { id: 'c', text: 'walk toward it' }
          ],
          correct: 'a', explain: 'Diego used the phone "to avoid my own boredom", so he did not have to feel it.' },
        { kind: 'mcq', id: 'vq3', prompt: 'When Diego says "my head used to be loud", he means…',
          options: [
            { id: 'a', text: 'he played loud music all day' },
            { id: 'b', text: 'he screamed at people a lot' },
            { id: 'c', text: 'he had too many thoughts' }
          ],
          correct: 'c', explain: 'B1 metaphor for a busy mind.' },
        { kind: 'mcq', id: 'vq4', prompt: 'To "go back to" a habit means to…',
          options: [
            { id: 'a', text: 'start doing it again after stopping' },
            { id: 'b', text: 'remember when you started it' },
            { id: 'c', text: 'walk backwards' }
          ],
          correct: 'a', explain: 'Diego is afraid of this: "If I go back to the old habit, I\'ll lose that again."' },
      ],
    },
    {
      kind: 'prediction', title: 'What will you hear?', intro: 'Guess.',
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'What are Diego\'s three rules probably?',
          options: [
            { id: 'a', text: 'only use the phone at the office' },
            { id: 'b', text: 'delete all apps, change the phone number, buy a Nokia' },
            { id: 'c', text: 'no phone in the bedroom, no phone at dinner, no phone the first hour after waking' }
          ],
          correct: 'c', explain: 'The teacher hint suggests small, specific rules.' },
        { kind: 'mcq', id: 'p2', prompt: 'What will Diego discover about himself?',
          options: [
            { id: 'a', text: 'he was using the phone to avoid boredom for years' },
            { id: 'b', text: 'his phone was broken' },
            { id: 'c', text: 'he hates his girlfriend' }
          ],
          correct: 'a', explain: 'Without the phone he feels bored in the kitchen, and then he understands why he used it so much.' },
      ],
    },
    {
      kind: 'gist', title: 'Listen for the big picture', intro: 'First listen.',
      listenFor: ['The three rules', 'What Sofía said that made it serious', 'What Diego found inside himself'],
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'What are the three rules?',
          options: [
            { id: 'a', text: 'no phone at work / on weekends / at family lunches' },
            { id: 'b', text: 'no messaging / no social media / no games' },
            { id: 'c', text: 'no phone in the bedroom / at dinner / the first hour after waking' }
          ],
          correct: 'c', explain: 'Diego lists them: "No phone in the bedroom. No phone during dinner. No phone for the first hour after I wake up."' },
        { kind: 'mcq', id: 'g2', prompt: 'What made Diego take the rules seriously?',
          options: [
            { id: 'a', text: 'Sofía decided to change with him' },
            { id: 'b', text: 'his boss asked him to do it' },
            { id: 'c', text: 'his old phone finally broke' }
          ],
          correct: 'a', explain: 'Sofía said "I\'m going to stop checking mine too", and "Suddenly it felt serious."' },
        { kind: 'true-false', id: 'g3', prompt: 'Diego says his head "used to be loud" and is now "quieter".',
          correct: 'T', explain: 'Verbatim.' },
        { kind: 'mcq', id: 'g4', prompt: 'When Mariana asks "will you go back to the old habit?", Diego says…',
          options: [
            { id: 'a', text: '"Never. I\'ve beaten it, and I feel great."' },
            { id: 'b', text: '"I don\'t know. But I want to find out."' },
            { id: 'c', text: '"Definitely yes. I\'m sorry about that."' }
          ],
          correct: 'b', explain: 'He is honest: he can\'t promise, but he is curious about the answer.' },
      ],
      allowTranscript: false,
    },
    {
      kind: 'detail', title: 'Listen for the details', intro: 'Second listen.', allowTranscript: true,
      questions: [
        { kind: 'gap-fill', id: 'd1', sentence: 'Diego used to check his phone every ___ minutes.',
          answers: ['five'], alts: [['5']], hint: 'Exact number.' },
        { kind: 'gap-fill', id: 'd2', sentence: 'He broke the rules ___ times in the first week.',
          answers: ['two'], alts: [['2']], hint: 'A small number.' },
        { kind: 'mcq', id: 'd3', prompt: 'When Diego stood in the kitchen in the morning with no phone, he thought…',
          options: [
            { id: 'a', text: '"I need breakfast."' },
            { id: 'b', text: '"This is boring."' },
            { id: 'c', text: '"Sofía is wrong."' }
          ],
          correct: 'b', explain: 'Diego says "I stood in the kitchen. I thought: \'This is boring.\'"' },
        { kind: 'true-false', id: 'd4', prompt: 'Diego says he realised he had been using the phone to avoid his own boredom for years.',
          correct: 'T', explain: 'Verbatim.' },
        { kind: 'mcq', id: 'd5', prompt: 'When Diego uses "I\'d been using", that\'s…',
          options: [
            { id: 'a', text: 'the present perfect, for something that is still true today' },
            { id: 'b', text: 'the past perfect continuous, for a long activity in the past' },
            { id: 'c', text: 'the simple past, for one short action that finished quickly' }
          ],
          correct: 'b', explain: 'The form is had + been + -ing. He used the phone like that for years before he realised it.' },
        { kind: 'true-false', id: 'd6', prompt: 'In the first week, Diego broke the three phone rules twice.',
          correct: 'T', explain: '"I broke the rules twice in the first week."' },
      ],
    },
    {
      kind: 'language-awareness', title: 'Notice these expressions', intro: 'Five expressions from the conversation that you can reuse.',
      chunks: [
        { id: 'c4', chunk: 'then it got weird', category: 'collocation', gloss: 'Ahí se puso raro.', example: 'Then it got weird.', notice: 'B1 narrative turn. "Then it got + adjective" marks a shift in the story.' },
        { id: 'c5', chunk: 'for the first time', category: 'collocation', gloss: 'Por primera vez.', example: 'But for the first time, I want to find out.', notice: 'Common B1 closer when a change makes something new possible.' },
        {
          id:       'c11',
          chunk:    'What\'s going on with you?',
          category: 'collocation',
          gloss:    '¿Qué pasa contigo?',
          example:  'What\'s going on with you?',
          notice:   'Friendly and informal. You ask it when someone is acting differently, and you want to know why.',
        },
        {
          id:       'c12',
          chunk:    'to break a rule',
          category: 'collocation',
          gloss:    'Romper una regla',
          example:  'I broke the rules twice in the first week.',
          notice:   'You make a rule, follow a rule and break a rule. Also: "break a promise", "break a habit".',
        },
        {
          id:       'c13',
          chunk:    'to go back to an old habit',
          category: 'collocation',
          gloss:    'Volver a un viejo hábito',
          example:  'If I go back to the old habit, I\'ll lose that again.',
          notice:   '"Go back to" + noun: "go back to sugar", "go back to my old job".',
        },
      ],
    },
    {
      kind: 'controlled-practice', title: 'Guided practice', intro: 'Use the expressions from Step 6 in short tasks.',
      activities: [
        { kind: 'mcq', id: 'cp4', prompt: 'Which sentence uses the narrative turn correctly?',
          options: [
            { id: 'a', text: 'Then it got weird because her phone was.' },
            { id: 'b', text: 'Then it got weird her phone was ringing.' },
            { id: 'c', text: 'Then it got weird. Her phone rang alone.' }
          ],
          correct: 'c', explain: '"Then it got + adjective" + what happened next.' },
        { kind: 'mcq', id: 'cp6', prompt: 'A friend tells you about a new hobby. Which sentence is a good closer?',
          options: [
            { id: 'a', text: 'The first time I enjoy exercise is now.' },
            { id: 'b', text: 'For the first time, I enjoy exercise.' },
            { id: 'c', text: 'First time I enjoy exercise in my life.' }
          ],
          correct: 'b', explain: '"For the first time" goes at the beginning, with a comma, and shows that something has changed.' },
        {
          kind:     'gap-fill',
          id:       'cp8',
          sentence: 'We made one rule: no phones at dinner. My dad ___ it on the first night.',
          answers:  ['broke'],
          hint:     'He didn\'t follow it.',
        },
        {
          kind:     'gap-fill',
          id:       'cp9',
          sentence: 'I stopped smoking in May, and I don\'t want to go ___ to it.',
          answers:  ['back'],
          hint:     'Return to something from before.',
        },
        {
          kind: 'mcq',
          id: 'cp10',
          prompt: 'Your friend is always late, but this week they arrive early every day. What do you say?',
          options: [
            { id: 'a', text: '"What\'s going on with you?"' },
            { id: 'b', text: '"What are you going with?"' },
            { id: 'c', text: '"What goes on you there?"' }
          ],
          correct: 'a',
          explain: 'This question shows friendly surprise at a change.',
        },
        {
          kind:     'gap-fill',
          id:       'cp11',
          sentence: 'I turned off my phone, and for the ___ ___ in years, I was bored.',
          answers:  ['first', 'time'],
          hint:     'It never happened before in that period.',
        },
      ],
    },
    {
      kind: 'production', title: 'Now you',
      intro: '90 seconds speaking or 100 words writing.',
      mode: 'speaking',
      prompt: 'Think of a phone habit of yours. Describe it. Then invent, or borrow from Diego, three small rules for one month. What would be hard? What would you probably find? Use at least 3 of: "break a rule", "go back to the old habit", "then it got weird", "for the first time", "what\'s going on with…?".',
      targetChunks: ['c4', 'c5', 'c11', 'c12', 'c13'],
      minSeconds: 90,
    },
  ],
};
