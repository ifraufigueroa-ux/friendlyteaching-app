// Friendlistenings® — B1+ · The election that split my family
//
// A ~2:15 conversation between two siblings, Clara (34) and Martín (36),
// at their mother's house the morning after a divisive national
// election. They voted for opposing candidates. Nobody raised their
// voice. That was almost the problem. B1+ — present perfect + 2nd
// conditional + used to + reported speech + mind you.

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB1PlusElectionSplitFamily: FLLesson = {
  id:           'b1plus-election-split-family',
  title:        'The election that split my family',
  subtitle:     'Two siblings in a quiet kitchen, the morning after',
  level:        'B1+',
  topic:        'Family · politics · difficult conversations',
  scenario:     'Martín voted for the candidate Clara voted against. Their mother is in the next room. It is 9am on the Monday after the election. Neither of them is angry. That makes the conversation harder, not easier.',
  estimatedMin: 40,
  tags:         ['family', 'politics', 'reflection', 'used-to', 'reported-speech'],
  createdAt:    '2026-12-19',

  cover: { accent: '#8B6CA8', emoji: '🗳' },

  audio: {
    durationSec: 102,
    speakers: [
      { id: 'clara',  displayName: 'Clara',  accent: 'US', gender: 'f',
        suggestedVoice: { voiceId: 'XrExE9yKIg1WjnnlVkGX', name: 'Matilda', note: 'ElevenLabs · warm friendly US female — calm but honest, carrying something heavy.' } },
      { id: 'martin', displayName: 'Martín', accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'nPczCjzI2devNBz1zQrb', name: 'Brian', note: 'ElevenLabs · deep US male — brother who listens before he answers.' } },
    ],
    script: [
      { speakerId: 'clara',  approxStartSec:   0, text: 'Martín. Mom is in the kitchen. I don\'t want to fight. I just want to understand how you voted the way you did yesterday. Not to change your mind. To understand.' },
      { speakerId: 'martin', approxStartSec:  14, text: 'Okay. I\'ll try. But can I ask the same back? Not to change yours. Just to understand.' },
      { speakerId: 'clara',  approxStartSec:  21, text: 'Yes.' },
      { speakerId: 'martin', approxStartSec:  23, text: 'I voted the way I did because I\'ve been watching the same factory in town shrink for ten years. The last four years, it shrank faster. The candidate you voted for ran on a plan that would speed that up. I know she didn\'t SAY that. But the numbers in her program do. I used to vote the other way. I didn\'t until about three years ago.' },
      { speakerId: 'clara',  approxStartSec:  48, text: 'That\'s fair. And honestly, if the factory were the only thing, I\'d probably have voted with you. Mind you — I voted the way I did because I have a trans cousin, and your candidate\'s party has been openly hostile to her existence for four years. For me that trumped the factory argument. Not for a reason I can explain cleanly. Because she\'s family, and I promised her I would.' },
      { speakerId: 'martin', approxStartSec:  77, text: 'I knew it was Lu. And I thought about her a lot in the booth. I don\'t have a good answer for that. I\'m being honest.' },
      { speakerId: 'clara',  approxStartSec:  88, text: 'I know you are. That\'s why this is hard. If you were saying something stupid I could get angry. You\'re saying something real that I just weighed differently.' },
      { speakerId: 'martin', approxStartSec: 102, text: 'What do we do with this? Here, with mom? Over dinner?' },
      { speakerId: 'clara',  approxStartSec: 107, text: 'We tell mom we talked, and we\'re okay. Because we are. We eat her soup. And next year, I\'m going to Lu\'s birthday, and you\'re going to drive me because the road is bad. And that\'s how I know we\'re still family. We keep showing up. The election is one day. We\'re here for all the others.' },
    ],
  },

  steps: [
    {
      kind: 'lead-in', title: 'Before we start', hookEmoji: '🗳',
      intro: 'When two people you love vote for candidates that feel opposite, the conversation after an election is one of the hardest conversations in family life. Today Clara and Martín try to have it well. Nobody raises their voice. That makes it harder, not easier.',
      openQuestions: [
        { id: 'li1', prompt: 'Have you ever had a serious political disagreement with someone in your family? How did it end?' },
        { id: 'li2', prompt: 'When your reason to vote is "a promise to someone you love", is that a weaker or a stronger reason than a policy argument?' },
        { id: 'li3', prompt: 'Clara says: "we keep showing up. The election is one day. We\'re here for all the others." Does that sound wise, or is it avoiding the real conflict?' },
      ],
    },
    {
      kind: 'vocab', title: 'Key vocabulary', intro: '10 B1+ items.',
      items: [
        { id: 'v1', word: 'to vote for / to vote against', pos: 'phrase'       , translation: 'Votar a favor / en contra.',   example: 'I voted the way I did.',                      definition: 'to choose a candidate (for) or reject one (against)' },
        { id: 'v2', word: 'to shrink',                    pos: 'verb',         translation: 'Encogerse / contraerse.',      example: 'The factory has been shrinking for ten years.', definition: 'to become smaller in size or number' },
        { id: 'v3', word: 'a program (policy)',           pos: 'noun',         translation: 'Un programa (político).',      example: 'The numbers in her program.',                 definition: 'a political party\'s plan of government' },
        { id: 'v4', word: 'to be hostile to',             pos: 'phrase',       translation: 'Ser hostil hacia.',            example: 'Hostile to her existence for four years.',     definition: 'to actively oppose or attack a group of people' },
        { id: 'v5', word: 'to trump (something)',         pos: 'verb',         translation: 'Prevalecer sobre / imponerse a.', example: 'That trumped the factory argument.',       definition: 'to be more important than another consideration' },
        { id: 'v6', word: 'to make a promise',            pos: 'phrase'       ,  translation: 'Hacer una promesa.',           example: 'I promised her I would.',                     definition: 'to commit to doing something for someone' },
        { id: 'v7', word: 'the voting booth',             pos: 'noun',         translation: 'La cabina de votación.',      example: 'I thought about her a lot in the booth.',     definition: 'the small private space where you fill out your ballot' },
        { id: 'v8', word: 'to weigh (something) differently', pos: 'verb',    translation: 'Sopesar / valorar distinto.',  example: 'Something real that I just weighed differently.', definition: 'to give a factor more or less importance than another person does' },
        { id: 'v9', word: 'to keep showing up',           pos: 'phrase',      translation: 'Seguir estando presentes.',    example: 'We keep showing up.',                          definition: 'to continue being present for someone, especially through hard times' },
        { id: 'v10', word: 'mind you',                    pos: 'phrase',      translation: 'Eso sí / dicho esto.',          example: 'Mind you — I voted the way I did because…',   definition: 'B1+ mid-paragraph qualifier, adds important "but"' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: 'If X "trumps" Y, X is…',
          options: [
            { id: 'a', text: 'equal to Y' },
            { id: 'b', text: 'less important than Y' },
            { id: 'c', text: 'more important than Y' }
          ],
          correct: 'c', explain: 'Clara says her promise to her cousin "trumped the factory argument", so it decided her vote.' },
        { kind: 'mcq', id: 'vq2', prompt: 'A policy program is…',
          options: [
            { id: 'a', text: 'the plan a party has for government' },
            { id: 'b', text: 'a show about politics on television' },
            { id: 'c', text: 'a type of software for elections' }
          ],
          correct: 'a', explain: 'Martín talks about "the numbers in her program", which means the candidate\'s plans.' },
        { kind: 'mcq', id: 'vq3', prompt: '"To weigh something differently" means to…',
          options: [
            { id: 'a', text: 'agree completely with another person' },
            { id: 'b', text: 'use a different scale in the kitchen' },
            { id: 'c', text: 'think it matters more or less than others do' }
          ],
          correct: 'c', explain: 'Clara says "You\'re saying something real that I just weighed differently."' },
      ],
    },
    {
      kind: 'prediction', title: 'What will you hear?', intro: 'Guess.',
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'Will Clara and Martín fight?',
          options: [
            { id: 'a', text: 'no — they will try to understand each other without raising their voices' },
            { id: 'b', text: 'they will stop talking entirely' },
            { id: 'c', text: 'yes, loudly' }
          ],
          correct: 'a', explain: 'The teacher hint — the hardest kind of conversation.' },
        { kind: 'mcq', id: 'p2', prompt: 'What reason will Clara probably give for her vote?',
          options: [
            { id: 'a', text: 'her own factory job' },
            { id: 'b', text: 'a promise to her trans cousin Lu' },
            { id: 'c', text: 'an economic study she read' }
          ],
          correct: 'b', explain: 'Family is the centre of this conversation, and her reason is personal too.' },
      ],
    },
    {
      kind: 'gist', title: 'Listen for the big picture', intro: 'First listen.',
      listenFor: ['Martín\'s reason (factory / policy numbers)', 'Clara\'s reason (her cousin Lu / promise)', 'How they close the conversation'],
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'Why does Martín say he voted the way he did?',
          options: [
            { id: 'a', text: 'His boss told him to vote like that' },
            { id: 'b', text: 'The factory in town keeps shrinking' },
            { id: 'c', text: 'He has always voted for that party' }
          ],
          correct: 'b', explain: 'Martín says "I\'ve been watching the same factory in town shrink for ten years."' },
        { kind: 'mcq', id: 'g2', prompt: 'Why does Clara say she voted the way she did?',
          options: [
            { id: 'a', text: 'She disliked how the other candidate spoke' },
            { id: 'b', text: 'She was worried about the climate' },
            { id: 'c', text: 'She made a promise to her cousin Lu' }
          ],
          correct: 'c', explain: 'The personal-political link she makes explicit.' },
        { kind: 'true-false', id: 'g3', prompt: 'Martín says he doesn\'t have a good answer for the Lu consideration, and he\'s being honest about it.',
          correct: 'T', explain: 'Verbatim.' },
        { kind: 'mcq', id: 'g4', prompt: 'How do they close the conversation?',
          options: [
            { id: 'a', text: 'They agree that they are still a family.' },
            { id: 'b', text: 'They decide to stop speaking for a while.' },
            { id: 'c', text: 'They ask their mother who is right.' }
          ],
          correct: 'a', explain: 'Clara says "We tell mom we talked, and we\'re okay" and "We keep showing up."' },
      ],
      allowTranscript: false,
    },
    {
      kind: 'detail', title: 'Listen for the details', intro: 'Second listen.', allowTranscript: true,
      questions: [
        { kind: 'gap-fill', id: 'd1', sentence: 'Martín has been watching the factory shrink for ___ years.',
          answers: ['ten'], alts: [['10']], hint: 'A round number.' },
        { kind: 'mcq', id: 'd2', prompt: 'Martín "used to vote the other way". When did that change?',
          options: [
            { id: 'a', text: 'about one month ago' },
            { id: 'b', text: 'about three years ago' },
            { id: 'c', text: 'about ten years ago' }
          ],
          correct: 'b', explain: 'Martín says "I didn\'t until about three years ago." Ten years is about the factory.' },
        { kind: 'gap-fill', id: 'd3', sentence: 'Clara\'s trans cousin\'s name is ___.',
          answers: ['Lu'], hint: 'Short name.' },
        { kind: 'true-false', id: 'd4', prompt: 'Clara says "if the factory were the only thing, I\'d probably have voted with you".',
          correct: 'T', explain: 'Second conditional — hypothetical concession.' },
        { kind: 'mcq', id: 'd5', prompt: 'Who will drive whom to Lu\'s birthday next year?',
          options: [
            { id: 'a', text: 'They will both take a taxi.' },
            { id: 'b', text: 'Clara will drive Martín.' },
            { id: 'c', text: 'Martín will drive Clara.' }
          ],
          correct: 'c', explain: 'Clara tells him "you\'re going to drive me because the road is bad".' },
        { kind: 'gap-fill', id: 'd6', sentence: 'Martín has watched the local factory in town ___ for ten years.',
          answers: ['shrink'], hint: 'The opposite of grow.' },
      ],
    },
    {
      kind: 'language-awareness', title: 'Notice these expressions', intro: '5 B1+ pieces.',
      chunks: [
        { id: 'c1', chunk: 'if X were the only thing, I\'d have voted Y', category: 'grammar-pattern', gloss: 'Si X fuera la única cuestión, habría votado Y.', example: 'If the factory were the only thing, I\'d probably have voted with you.', notice: 'B1+ mixed conditional. Hypothetical present/past + past outcome. A gentle way to concede partial agreement.' },
        { id: 'c2', chunk: 'to weigh X differently', category: 'collocation', gloss: 'Sopesar X distinto.', example: 'Something real that I just weighed differently.', notice: 'B1+ decision-level verb. Lets you acknowledge another argument is real without accepting it.' },
        { id: 'c3', chunk: 'I don\'t have a good answer for that', category: 'collocation', gloss: 'No tengo una buena respuesta para eso.', example: 'I don\'t have a good answer for that. I\'m being honest.', notice: 'B1+ honest-admission closer. Preferable to a defensive excuse.' },
        { id: 'c4', chunk: 'I used to vote the other way', category: 'grammar-pattern', gloss: 'Yo solía votar al otro lado.', example: 'I used to vote the other way. I didn\'t until about three years ago.', notice: '"Used to + base verb" for a past habit that is no longer true.' },
        { id: 'c5', chunk: 'we keep showing up', category: 'collocation', gloss: 'Seguimos presentándonos. — fórmula de compromiso familiar.', example: 'We keep showing up. The election is one day. We\'re here for all the others.', notice: 'B1+ commitment phrase. "Keep + verb-ing" with "show up" signals sustained, chosen presence.' },
      ],
    },
    {
      kind: 'controlled-practice', title: 'Guided practice', intro: '7 drills.',
      activities: [
        { kind: 'mcq', id: 'cp1', prompt: 'Which sentence uses the second conditional correctly?',
          options: [
            { id: 'a', text: 'If I will have more time, I would learn to cook.' },
            { id: 'b', text: 'If I had more time, I would learn to cook.' },
            { id: 'c', text: 'If I have more time, I learn to cook.' }
          ],
          correct: 'b', explain: '"If + past, would + base verb".' },
        { kind: 'gap-fill', id: 'cp2', sentence: 'My aunt and I ___ things very differently when it comes to money.',
          answers: ['weigh'], hint: 'B1+ decision-level verb.' },
        { kind: 'mcq', id: 'cp3', prompt: 'Which phrase is a B1+ honest-admission closer?',
          options: [
            { id: 'a', text: '"Let\'s change the subject, please."' },
            { id: 'b', text: '"It\'s not my fault anyway, is it?"' },
            { id: 'c', text: '"I don\'t have a good answer for that."' }
          ],
          correct: 'c', explain: 'Martín says this about Lu. He admits a limit instead of defending himself.' },
        { kind: 'gap-fill', id: 'cp4', sentence: 'My dad ___ to work at the same bank for thirty years. Then he quit.',
          answers: ['used'], hint: 'Past habit.' },
        { kind: 'mcq', id: 'cp5', prompt: 'Which sentence is a correct mixed conditional (past outcome from hypothetical present)?',
          options: [
            { id: 'a', text: 'If the house were cheaper, we\'d have bought it last month.' },
            { id: 'b', text: 'If the house will be cheaper, we buy it last month.' },
            { id: 'c', text: 'If the house is cheaper, we would bought it.' }
          ],
          correct: 'a', explain: 'B1+ mixed conditional for a commitment that would have been different.' },
        { kind: 'gap-fill', id: 'cp6', sentence: 'We don\'t always agree, but we keep ___ up for each other.',
          answers: ['showing'], hint: 'B1+ family commitment phrase.' },
        { kind: 'mcq', id: 'cp7', prompt: 'Which sentence says: "the climate argument was more important than the economic one, for me"?',
          options: [
            { id: 'a', text: 'For me, the climate issue did not count.' },
            { id: 'b', text: 'For me, the climate issue trumped the economic one.' },
            { id: 'c', text: 'For me, the climate issue was next to the economic one.' }
          ],
          correct: 'b', explain: 'If X trumps Y, X wins. Here the climate issue decided the vote.' },
      ],
    },
    {
      kind: 'production', title: 'Now you',
      intro: '90 seconds speaking or 130 words writing.',
      mode: 'speaking',
      prompt: 'Think of a serious disagreement with someone in your family (political, religious, professional, about how to raise kids). Try to describe YOUR reason AND their reason — both honestly, both weighed at their real weight. Use at least one "I used to…" (if your view has changed), one "if X were the only thing, I\'d have Y", and one "I don\'t have a good answer for that".',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minSeconds: 90,
    },
  ],
};
