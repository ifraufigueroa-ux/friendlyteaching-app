// Friendlistenings® — B1+ · Working with my best friend didn't go well
//
// A ~2:15 conversation. Elena tells Rocío about the twelve months she
// co-founded a cafe with her best friend Nati — and why they stopped
// being best friends. B1+ — 3rd conditional + reported speech + used
// to + phrasal verbs + hedging.

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB1PlusWorkingWithBestFriend: FLLesson = {
  id:           'b1plus-working-with-best-friend',
  title:        'Working with my best friend didn\'t go well',
  subtitle:     'Twelve months, one cafe, two friendships — and what came after',
  level:        'B1+',
  topic:        'Friendship · work · boundaries',
  scenario:     'Elena and Nati were best friends since school. They opened a small cafe together. Twelve months later, the cafe survived and the friendship didn\'t. Elena tells Rocío what she wishes they had done differently.',
  estimatedMin: 40,
  tags:         ['friendship', 'work', '3rd-conditional', 'reported-speech', 'reflection'],
  createdAt:    '2026-12-19',

  cover: { accent: '#B06A6A', emoji: '🤝' },

  audio: {
    durationSec: 102,
    speakers: [
      { id: 'rocio', displayName: 'Rocío', accent: 'US', gender: 'f',
        suggestedVoice: { voiceId: '21m00Tcm4TlvDq8ikWAM', name: 'Rachel', note: 'ElevenLabs · calm reflective US female — asks slowly, listens more than she talks.' } },
      { id: 'elena', displayName: 'Elena', accent: 'US', gender: 'f',
        suggestedVoice: { voiceId: 'FGY2WhTYpPnrIDTdsKH5', name: 'Laura', note: 'ElevenLabs · sunny US female — reads as someone who has thought about this a lot.' } },
    ],
    script: [
      { speakerId: 'rocio', approxStartSec:   0, text: 'Elena, can I ask you something a bit personal? You and Nati were best friends since school. Then you opened the cafe. Then — I don\'t see you together anymore. What happened?' },
      { speakerId: 'elena', approxStartSec:  13, text: 'That\'s a fair question. We\'re okay now. Distant, but okay. And the cafe is still open. So the story is less dramatic than it sounds — but it did cost us the friendship we had.' },
      { speakerId: 'rocio', approxStartSec:  27, text: 'What went wrong?' },
      { speakerId: 'elena', approxStartSec:  30, text: 'The honest answer is: we didn\'t make the boring decisions in advance. We signed the lease on the energy of the idea. Who makes which choices when we disagree? What happens if one of us burns out? What happens if one of us wants to leave? We didn\'t write any of that down.' },
      { speakerId: 'rocio', approxStartSec:  52, text: 'That sounds very practical.' },
      { speakerId: 'elena', approxStartSec:  56, text: 'That\'s the point. People think these things kill friendships because of money or ego. By and large, it isn\'t money. It\'s the small daily disagreements that don\'t have a procedure. "Do we hire her sister part-time?" was our first real fight. We spent two days arguing about it. If we had agreed in writing in month one who decides staffing, we would have solved it in ten minutes.' },
      { speakerId: 'rocio', approxStartSec:  85, text: 'What did Nati say at the time?' },
      { speakerId: 'elena', approxStartSec:  89, text: 'She said we were "making this more complicated than it needs to be". And honestly, at the time, I agreed with her. Mind you, that was the mistake. When your best friend tells you something is simpler than it is, your friendship is the thing that makes you believe her.' },
      { speakerId: 'rocio', approxStartSec: 108, text: 'What would you do differently?' },
      { speakerId: 'elena', approxStartSec: 112, text: 'Three things. One: separate the money conversation from the friendship conversation. Different place, different day. Two: write the boring decisions down before the fun ones. Three — and this is the hardest — plan how you want to end it before you begin. Not because you expect to. Because you need to be able to.' },
    ],
  },

  steps: [
    {
      kind: 'lead-in', title: 'Before we start', hookEmoji: '🤝',
      intro: 'Mixing friendship and work is one of the most common quiet ways people lose each other. Today Elena tells Rocío what twelve months of running a cafe with her best friend taught her — and the three things she would do differently now.',
      openQuestions: [
        { id: 'li1', prompt: 'Have you ever worked with a close friend or family member? How did it go?' },
        { id: 'li2', prompt: 'Is it a good rule to separate work from friendship? Or does it miss what friendship is for?' },
        { id: 'li3', prompt: 'Elena says: "plan how you want to end it before you begin." Does that sound wise or cold to you?' },
      ],
    },
    {
      kind: 'vocab', title: 'Key vocabulary', intro: '10 B1+ items.',
      items: [
        { id: 'v1', word: 'to sign a lease',               pos: 'phrase'       ,  translation: 'Firmar un contrato de alquiler.', example: 'We signed the lease on the energy of the idea.', definition: 'to commit to renting a space' },
        { id: 'v2', word: 'to burn out',                   pos: 'phrasal-verb', translation: 'Agotarse / quemarse.',            example: 'What happens if one of us burns out?',           definition: 'to become exhausted from sustained pressure' },
        { id: 'v3', word: 'a procedure',                   pos: 'noun',         translation: 'Un procedimiento.',               example: 'The small daily disagreements that don\'t have a procedure.', definition: 'an agreed way of handling a type of situation' },
        { id: 'v4', word: 'to argue about (something)',    pos: 'verb',         translation: 'Discutir por (algo).',           example: 'We spent two days arguing about it.',           definition: 'to disagree verbally, often repeatedly' },
        { id: 'v5', word: 'in writing',                    pos: 'phrase',       translation: 'Por escrito.',                    example: 'If we had agreed in writing in month one.',      definition: 'written down, usually in a contract or document' },
        { id: 'v6', word: 'staffing',                      pos: 'noun',         translation: 'Dotación de personal.',          example: 'Who decides staffing?',                          definition: 'decisions about who to hire or assign to work' },
        { id: 'v7', word: 'to be more complicated than it needs to be', pos: 'phrase', translation: 'Estar complicando algo más de lo necesario.', example: 'Making this more complicated than it needs to be.', definition: 'adding unnecessary complexity to a simple situation (often a dismissal phrase)' },
        { id: 'v8', word: 'by and large',                  pos: 'phrase',       translation: 'En general.',                     example: 'By and large, it isn\'t money.',                 definition: 'B1+ hedged generalisation' },
        { id: 'v9', word: 'ego',                           pos: 'noun',         translation: 'El ego.',                         example: 'Because of money or ego.',                       definition: 'the part of you that cares about being right or important' },
        { id: 'v10', word: 'to end it before you begin',   pos: 'phrase',       translation: 'Planear el final antes de empezar.', example: 'Plan how you want to end it before you begin.', definition: 'to decide the exit terms of a project at the start, not at the end' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: 'To "burn out" means to…',
          options: [
            { id: 'a', text: 'leave a job in a dramatic way' },
            { id: 'b', text: 'become exhausted by pressure' },
            { id: 'c', text: 'lose interest in your friends' }
          ],
          correct: 'b', explain: 'Elena asks what happens "if one of us burns out" and can\'t work any more.' },
        { kind: 'mcq', id: 'vq2', prompt: '"By and large" at the start of a sentence signals…',
          options: [
            { id: 'a', text: 'an exact claim with no exceptions' },
            { id: 'b', text: 'a complete change of topic' },
            { id: 'c', text: 'a general idea with exceptions' }
          ],
          correct: 'c', explain: 'It means "in most cases". Elena says "By and large, it isn\'t money", so sometimes it is.' },
        { kind: 'mcq', id: 'vq3', prompt: 'If something is "in writing", it is…',
          options: [
            { id: 'a', text: 'imagined' },
            { id: 'b', text: 'said out loud' },
            { id: 'c', text: 'written down' }
          ],
          correct: 'c', explain: '"In writing" = recorded in a written form.' },
      ],
    },
    {
      kind: 'prediction', title: 'What will you hear?', intro: 'Guess.',
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'What will Elena say killed the friendship?',
          options: [
            { id: 'a', text: 'Nati\'s sister' },
            { id: 'b', text: 'not writing down the boring decisions in advance' },
            { id: 'c', text: 'a big fight about money' }
          ],
          correct: 'b', explain: 'People expect money or ego, but she talks about the decisions that nobody wrote down.' },
        { kind: 'mcq', id: 'p2', prompt: 'How many "I would do differently" items will Elena list?',
          options: [
            { id: 'a', text: 'three' },
            { id: 'b', text: 'ten' },
            { id: 'c', text: 'one' }
          ],
          correct: 'a', explain: 'Listen for "One", "Two" and "Three" near the end of the conversation.' },
      ],
    },
    {
      kind: 'gist', title: 'Listen for the big picture', intro: 'First listen.',
      listenFor: ['What Elena says killed the friendship', 'Nati\'s "simpler than it is" line', 'The three things Elena would do differently'],
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'Elena\'s main reframe is that the problem wasn\'t…',
          options: [
            { id: 'a', text: 'money or ego, but small disagreements' },
            { id: 'b', text: 'the coffee, but the price of the food' },
            { id: 'c', text: 'the location, but the size of the cafe' }
          ],
          correct: 'a', explain: 'Elena says "It\'s the small daily disagreements that don\'t have a procedure."' },
        { kind: 'mcq', id: 'g2', prompt: 'What did Nati say about writing things down?',
          options: [
            { id: 'a', text: 'that they needed a lawyer to do it well' },
            { id: 'b', text: 'that it was a good idea, so she agreed' },
            { id: 'c', text: 'that it was too complicated for them' }
          ],
          correct: 'c', explain: 'Nati said they were "making this more complicated than it needs to be".' },
        { kind: 'true-false', id: 'g3', prompt: 'Elena\'s third recommendation is to plan how you want to END the partnership BEFORE you begin it.',
          correct: 'T', explain: 'Verbatim.' },
        { kind: 'mcq', id: 'g4', prompt: 'When Elena says "your friendship is the thing that makes you believe her", she means…',
          options: [
            { id: 'a', text: 'she wishes that they had never been friends' },
            { id: 'b', text: 'friends always lie to each other about money' },
            { id: 'c', text: 'she trusted Nati because she was her friend' }
          ],
          correct: 'c', explain: 'Elena agreed with Nati at the time and says "that was the mistake".' },
      ],
      allowTranscript: false,
    },
    {
      kind: 'detail', title: 'Listen for the details', intro: 'Second listen.', allowTranscript: true,
      questions: [
        { kind: 'gap-fill', id: 'd1', sentence: 'Elena and Nati\'s first real fight was about hiring Nati\'s ___ part-time.',
          answers: ['sister'], hint: 'A family member.' },
        { kind: 'gap-fill', id: 'd2', sentence: 'The couple argued about it for ___ days.',
          answers: ['two'], alts: [['2']], hint: 'A small number.' },
        { kind: 'mcq', id: 'd3', prompt: 'If they had agreed in writing in month one who decides staffing, Elena says they would have solved the sister fight in…',
          options: [
            { id: 'a', text: 'ten hours' },
            { id: 'b', text: 'ten minutes' },
            { id: 'c', text: 'ten days' }
          ],
          correct: 'b', explain: 'Elena says "we would have solved it in ten minutes". In reality, they argued for two days.' },
        { kind: 'true-false', id: 'd4', prompt: 'The cafe is still open.',
          correct: 'T', explain: 'Verbatim.' },
        { kind: 'mcq', id: 'd5', prompt: 'When Elena says "if we had agreed in writing… we would have solved it in ten minutes", she is using…',
          options: [
            { id: 'a', text: 'the third conditional' },
            { id: 'b', text: 'the first conditional' },
            { id: 'c', text: 'the present perfect' }
          ],
          correct: 'a', explain: 'If + had agreed, would have solved. They did not agree in writing, so it is an imagined past.' },
        { kind: 'gap-fill', id: 'd6', sentence: 'The first real fight at the cafe was about whether to hire Nati\'s sister ___.',
          answers: ['part-time'], hint: 'Fewer hours than a full schedule.' },
      ],
    },
    {
      kind: 'language-awareness', title: 'Notice these expressions', intro: '5 B1+ pieces.',
      chunks: [
        { id: 'c1', chunk: 'if we had X, we would have Y', category: 'grammar-pattern', gloss: 'Si hubiéramos X, habríamos Y. — condicional 3.', example: 'If we had agreed in writing, we would have solved it in ten minutes.', notice: 'B1+ third conditional. Alternate past. Structure: "if + past perfect, would have + past participle".' },
        { id: 'c2', chunk: 'she said we were X', category: 'grammar-pattern', gloss: 'Ella dijo que estábamos X. — reported speech.', example: 'She said we were "making this more complicated".', notice: 'B1+ reported speech. Past reporting verb + "that" clause + verb shifted one step back into the past.' },
        { id: 'c3', chunk: 'by and large', category: 'discourse-marker', gloss: 'En general.', example: 'By and large, it isn\'t money.', notice: 'B1+ hedged generalisation. Signals "in most cases" without claiming "always".' },
        { id: 'c4', chunk: 'mind you', category: 'discourse-marker', gloss: 'Eso sí / dicho esto.', example: 'Mind you, that was the mistake.', notice: 'B1+ mid-paragraph qualifier. Adds an important "but" without changing direction.' },
        { id: 'c5', chunk: 'not because X, (but) because Y', category: 'grammar-pattern', gloss: 'No porque X, (sino) porque Y.', example: 'Not because you expect to. Because you need to be able to.', notice: 'B1+ clarifying reframe. Rejects the obvious reason, then names the real one.' },
      ],
    },
    {
      kind: 'controlled-practice', title: 'Guided practice', intro: '7 drills.',
      activities: [
        { kind: 'mcq', id: 'cp1', prompt: 'Which sentence uses the third conditional correctly?',
          options: [
            { id: 'a', text: 'If we would plan better, we would have finished on time.' },
            { id: 'b', text: 'If we had planned better, we would have finished on time.' },
            { id: 'c', text: 'If we planned better, we would have finished on time.' }
          ],
          correct: 'b', explain: '"If + had + past participle" + "would have + past participle".' },
        { kind: 'gap-fill', id: 'cp2', sentence: 'My boss ___ we were working too slowly.',
          answers: ['said'], hint: 'Past of "say" for reported speech.' },
        { kind: 'mcq', id: 'cp3', prompt: 'Which sentence uses "by and large" correctly?',
          options: [
            { id: 'a', text: 'The team meetings are by and large.' },
            { id: 'b', text: 'By and large, our meetings are useful.' },
            { id: 'c', text: 'By and large by, the meetings are good.' }
          ],
          correct: 'b', explain: 'It goes with a complete sentence and says that the idea is true in general.' },
        { kind: 'gap-fill', id: 'cp4', sentence: 'We don\'t keep things in writing ___ we don\'t trust each other. We do it because we don\'t want to argue later.',
          answers: ['because'], hint: 'The word that introduces a reason. Here, the reason is the wrong one.' },
        { kind: 'mcq', id: 'cp5', prompt: 'Which sentence uses "mind you" correctly?',
          options: [
            { id: 'a', text: 'The job was hard. Mind you, the salary was excellent.' },
            { id: 'b', text: 'The job mind you was hard, but the salary was good.' },
            { id: 'c', text: 'Mind you I enjoyed the job and the salary was good.' }
          ],
          correct: 'a', explain: 'The second sentence adds a positive point that balances the first one.' },
        { kind: 'gap-fill', id: 'cp6', sentence: '"We wasted time arguing about hiring my sister." → If we had agreed on staffing rules, we ___ wasted time.',
          answers: ['wouldn\'t have'], alts: [['would not have']], hint: 'Third conditional main clause.' },
        { kind: 'mcq', id: 'cp7', prompt: 'Which sentence uses the "not because X, because Y" reframe correctly?',
          options: [
            { id: 'a', text: 'We wrote a prenup because we expected to divorce not because we needed.' },
            { id: 'b', text: 'We needed to able to.' },
            { id: 'c', text: 'We wrote a prenup not because we expected to divorce. Because we needed to be able to.' }
          ],
          correct: 'c', explain: 'First you reject the reason people expect, then you give the real one, as Elena does at the end.' },
      ],
    },
    {
      kind: 'production', title: 'Now you',
      intro: '90 seconds speaking or 130 words writing.',
      mode: 'speaking',
      prompt: 'Think of a project you did (or considered doing) with a close friend or family member. What SMALL daily disagreements did you expect? What "boring decisions" would you (or did you) write down in advance? If it went wrong, what would you do differently? Use at least one third conditional ("If we had X, we would have Y") and one "not because X, because Y" reframe.',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minSeconds: 90,
    },
  ],
};
