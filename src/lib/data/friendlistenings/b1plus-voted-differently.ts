// Friendlistenings® — B1+ · We voted differently and it changed things
//
// A ~2:15 conversation between a married couple at the kitchen table,
// six months after an election where they voted for opposing candidates.
// They aren't fighting. They're trying to figure out what the discovery
// did to the way they trust each other.
//
// CEFR: B1+ — present perfect + continuous, 2nd/3rd conditional, used
// to, reported speech basics, passive simple, discourse markers
// (although, whereas, mind you). Phrasal verbs: find out, come up,
// back off, put off, bring up.

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB1PlusVotedDifferently: FLLesson = {
  id:           'b1plus-voted-differently',
  title:        'We voted differently and it changed things',
  subtitle:     'A couple at the kitchen table, six months after the election',
  level:        'B1+',
  topic:        'Relationships · politics · trust',
  scenario:     'Emma and Tomás have been married for eleven years. Six months ago, they voted for opposing candidates. They only found out two weeks later. They have been slowly working out what that means — not politically, but between them.',
  estimatedMin: 40,
  tags:         ['relationships', 'reflection', '2nd-conditional', 'phrasal-verbs', 'reported-speech'],
  createdAt:    '2026-12-18',

  cover: { accent: '#7D6BB0', emoji: '🗳' },

  audio: {
    durationSec: 92,
    speakers: [
      { id: 'emma',  displayName: 'Emma',  accent: 'US', gender: 'f',
        suggestedVoice: { voiceId: 'cgSgspJ2msm6clMCkdW9', name: 'Jessica', note: 'ElevenLabs · expressive US female — reads as a thirty-something wife probing a long-term question without escalating.' } },
      { id: 'tomas', displayName: 'Tomás', accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'nPczCjzI2devNBz1zQrb', name: 'Brian', note: 'ElevenLabs · deep US male — reads as a husband listening more than he speaks, honest about mixed feelings.' } },
    ],
    script: [
      { speakerId: 'emma',  approxStartSec:   0, text: 'Tomás, can we talk about the election? Not what you voted for. Just — what it\'s been like, between us, since it came up.' },
      { speakerId: 'tomas', approxStartSec:  10, text: 'Yeah. I\'ve been waiting for you to bring it up, actually.' },
      { speakerId: 'emma',  approxStartSec:  14, text: 'I know. I\'ve been putting it off. Because if I think about it honestly, something has changed. I don\'t want to say what.' },
      { speakerId: 'tomas', approxStartSec:  24, text: 'Say it.' },
      { speakerId: 'emma',  approxStartSec:  27, text: 'When I found out, I thought — if we\'ve been living together for eleven years and I didn\'t know THIS, what else don\'t I know? That\'s the part that bothered me. Not the vote.' },
      { speakerId: 'tomas', approxStartSec:  43, text: 'Granted. I used to think politics was separate from the person. Like, you had opinions, I had opinions, and the real life was somewhere else. I don\'t think that anymore.' },
      { speakerId: 'emma',  approxStartSec:  58, text: 'What changed for you?' },
      { speakerId: 'tomas', approxStartSec:  61, text: 'The six months. If I\'m honest, I\'ve been quieter about politics at dinner. Not because I\'m hiding anything. Because I\'ve been watching how I talk about it, now that I know you\'re listening differently.' },
      { speakerId: 'emma',  approxStartSec:  76, text: 'That\'s fair. I\'ve been doing the same thing. Mind you, I don\'t want us to turn into two people who agree about nothing except the kids.' },
      { speakerId: 'tomas', approxStartSec:  88, text: 'Neither do I. And I don\'t think we are. But I think we\'ve learned something uncomfortable, which is: we trust each other a lot. We just don\'t trust each other to be on the same team about everything.' },
      { speakerId: 'emma',  approxStartSec: 103, text: 'That\'s a big distinction.' },
      { speakerId: 'tomas', approxStartSec: 106, text: 'It is. And if we\'d had this conversation six months ago, I would have been defensive. I\'m not now.' },
      { speakerId: 'emma',  approxStartSec: 115, text: 'Me neither. The thing I wanted to tell you is — I\'d rather know than not know. It\'s harder, but I\'d rather know.' },
      { speakerId: 'tomas', approxStartSec: 125, text: 'Same. Same here.' },
    ],
  },

  steps: [
    {
      kind: 'lead-in', title: 'Before we start', hookEmoji: '🗳',
      intro: 'Finding out, years into a relationship, that your partner voted for a candidate you can\'t stand is an uncomfortable discovery — not because of the politics, but because of what the discovery reveals about how much of the other person you don\'t actually know. Today, Emma and Tomás sit with that question honestly.',
      openQuestions: [
        { id: 'li1', prompt: 'In your family or relationship, do you know how the other people vote? Is it talked about, or avoided?' },
        { id: 'li2', prompt: 'Is political disagreement a sign of real difference, or just a surface difference? Where would you draw the line?' },
        { id: 'li3', prompt: 'If a partner voted very differently from you, would you rather know or not know? Be honest about the cost of each answer.' },
      ],
    },
    {
      kind: 'vocab', title: 'Key vocabulary', intro: '10 B1+ items.',
      items: [
        { id: 'v1', word: 'to bring (something) up',  pos: 'phrasal-verb', translation: 'Sacar un tema (en conversación).', example: 'I\'ve been waiting for you to bring it up.', definition: 'to introduce a topic into a conversation' },
        { id: 'v2', word: 'to put (something) off',   pos: 'phrasal-verb', translation: 'Postergar, dejar para después.', example: 'I\'ve been putting it off.', definition: 'to delay doing something, often because it\'s hard' },
        { id: 'v3', word: 'to find out',              pos: 'phrasal-verb', translation: 'Enterarse, descubrir.', example: 'When I found out, I thought…', definition: 'to learn a piece of information for the first time' },
        { id: 'v4', word: 'to bother (someone)',      pos: 'verb', translation: 'Molestar a alguien.', example: 'That\'s the part that bothered me.', definition: 'to cause discomfort or worry' },
        { id: 'v5', word: 'to be defensive',          pos: 'phrase', translation: 'Estar a la defensiva.', example: 'I would have been defensive.', definition: 'to react as if under attack, even if you aren\'t' },
        { id: 'v6', word: 'to be on the same team',   pos: 'phrase', translation: 'Estar en el mismo equipo.', example: 'We trust each other to be on the same team about everything.', definition: 'to be aligned, to want the same outcome' },
        { id: 'v7', word: 'a distinction',            pos: 'noun', translation: 'Una distinción, una diferencia clave.', example: 'That\'s a big distinction.', definition: 'a difference that matters' },
        { id: 'v8', word: 'uncomfortable',            pos: 'adjective', translation: 'Incómodo/a.', example: 'We\'ve learned something uncomfortable.', definition: 'causing a difficult but not harmful feeling' },
        { id: 'v9', word: 'mind you',                 pos: 'phrase', translation: 'Eso sí / dicho esto.', example: 'Mind you, I don\'t want us to agree about nothing.', definition: 'adds a small important qualification to what you just said' },
        { id: 'v10', word: 'Same here.',              pos: 'phrase', translation: 'Lo mismo (yo también).', example: '"Same here."', definition: 'short agreement — "I feel the same way".' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: 'If you "put off" a conversation, you…',
          options: [{ id: 'a', text: 'start it right away' },
{ id: 'b', text: 'delay it for later' },
{ id: 'c', text: 'write it down first' }
          ],
          correct: 'b', explain: 'Emma says "I\'ve been putting it off" because the topic was uncomfortable.' },
        { kind: 'mcq', id: 'vq2', prompt: '"Mind you" signals that the speaker is…',
          options: [{ id: 'a', text: 'adding a "but" to their last idea' },
{ id: 'b', text: 'warning somebody about a danger' },
{ id: 'c', text: 'closing the conversation politely' }
          ],
          correct: 'a', explain: 'It introduces a point that limits what you have just said, a little like "however".' },
        { kind: 'mcq', id: 'vq3', prompt: 'If you "found out" something, you…',
          options: [{ id: 'a', text: 'made it up all by yourself' },
{ id: 'b', text: 'forgot it very quickly' },
{ id: 'c', text: 'learned it without expecting to' }
          ],
          correct: 'c', explain: 'Find out = discover / learn.' },
      ],
    },
    {
      kind: 'prediction', title: 'What will you hear?', intro: 'Guess.',
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'How will this conversation probably go?',
          options: [
            { id: 'a', text: 'short — they agree there\'s no issue' },
            { id: 'b', text: 'a fight — one person wins' },
            { id: 'c', text: 'honest and slow — they both admit the discovery changed something' }
          ],
          correct: 'c', explain: 'The title tells us the answer is in the middle.' },
        { kind: 'mcq', id: 'p2', prompt: 'What will probably be the harder question for Emma?',
          options: [
            { id: 'a', text: 'if there are other important things she doesn\'t know about him' },
            { id: 'b', text: 'if they should go to counselling' },
            { id: 'c', text: 'who Tomás voted for' }
          ],
          correct: 'a', explain: 'That\'s the real question behind the surface one.' },
      ],
    },
    {
      kind: 'gist', title: 'Listen for the big picture', intro: 'First listen.',
      listenFor: ['Emma\'s real question (not the vote)', 'What Tomás used to think', 'The distinction Tomás draws'],
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'What bothered Emma most when she found out?',
          options: [
            { id: 'a', text: 'that everybody could read about it in the news' },
            { id: 'b', text: 'that there might be more she didn\'t know' },
            { id: 'c', text: 'that he had chosen that political party' }
          ],
          correct: 'b', explain: '"That\'s the part that bothered me. Not the vote."' },
        { kind: 'mcq', id: 'g2', prompt: 'Tomás "used to think" that politics was…',
          options: [
            { id: 'a', text: 'the most important thing about a relationship' },
            { id: 'b', text: 'something only old people cared about' },
            { id: 'c', text: 'separate from the person; real life was somewhere else' }
          ],
          correct: 'c', explain: '"I used to think politics was separate from the person."' },
        { kind: 'true-false', id: 'g3', prompt: 'Tomás says: we trust each other a lot, we just don\'t trust each other to be on the same team about everything.',
          correct: 'T', explain: 'The pivotal line.' },
        { kind: 'mcq', id: 'g4', prompt: 'How do they end the conversation?',
          options: [
            { id: 'a', text: 'They would both rather know the truth.' },
            { id: 'b', text: 'They decide not to vote the next time.' },
            { id: 'c', text: 'They agree to stop talking about politics.' }
          ],
          correct: 'a', explain: 'Emma says "I\'d rather know than not know", and Tomás answers "Same here."' },
      ],
      allowTranscript: false,
    },
    {
      kind: 'detail', title: 'Listen for the details', intro: 'Second listen, transcript on.', allowTranscript: true,
      questions: [
        { kind: 'gap-fill', id: 'd1', sentence: 'Emma and Tomás have been married for ___ years.',
          answers: ['eleven'], alts: [['11']], hint: 'Emma says the exact number.' },
        { kind: 'gap-fill', id: 'd2', sentence: 'Emma and Tomás only found out they voted differently ___ weeks later.',
          answers: ['two'], alts: [['2']], hint: 'A small number.' },
        { kind: 'mcq', id: 'd3', prompt: 'Since the discovery, Tomás has been…',
          options: [
            { id: 'a', text: 'louder about politics at dinner' },
            { id: 'b', text: 'more interested in the news' },
            { id: 'c', text: 'quieter and more careful' }
          ],
          correct: 'c', explain: 'Tomás says "I\'ve been quieter about politics at dinner" and "I\'ve been watching how I talk about it".' },
        { kind: 'true-false', id: 'd4', prompt: 'If they had had this same conversation six months ago, Tomás says he would have been defensive.',
          correct: 'T', explain: 'Third conditional — "If we\'d had this conversation six months ago, I would have been defensive."' },
        { kind: 'mcq', id: 'd5', prompt: 'When Emma says "mind you, I don\'t want us to turn into two people who agree about nothing except the kids", she is…',
          options: [
            { id: 'a', text: 'changing the topic of the conversation completely' },
            { id: 'b', text: 'adding a limit to what she has just agreed with' },
            { id: 'c', text: 'ending the conversation because she feels tired' }
          ],
          correct: 'b', explain: 'She has just said "That\'s fair". Then "mind you" adds what she does not want to happen.' },
        { kind: 'gap-fill', id: 'd6', sentence: 'Emma and Tomás have been living together for ___ years.',
          answers: ['eleven'], alts: [['11']], hint: 'The number Emma gives.' },
      ],
    },
    {
      kind: 'language-awareness', title: 'Notice these expressions', intro: '5 B1+ pieces.',
      chunks: [
        { id: 'c1', chunk: 'I\'ve been (verb)-ing', category: 'grammar-pattern', gloss: 'He estado (verbo). — acción continua desde el pasado hasta ahora.', example: 'I\'ve been putting it off.', notice: 'Present perfect continuous. Use for actions that started some time ago and still continue now. Not for one-off events.' },
        { id: 'c2', chunk: 'to find out + that-clause', category: 'phrasal-verb', gloss: 'Enterarse de que.', example: 'When I found out (that you had voted differently), I thought…', notice: '"Find out" can stand alone OR be followed by a that-clause. B1+ discovery phrasal verb.' },
        { id: 'c3', chunk: 'if we\'d had X, I would have Y', category: 'grammar-pattern', gloss: 'Condicional 3 — pasado imaginario.', example: 'If we\'d had this conversation six months ago, I would have been defensive.', notice: 'Third conditional: "If + past perfect (had + past participle), would have + past participle". For imagined past outcomes.' },
        { id: 'c4', chunk: 'mind you', category: 'discourse-marker', gloss: 'Eso sí / dicho esto.', example: 'Mind you, I don\'t want us to agree about nothing.', notice: 'B1+ qualifier. Use mid-sentence to add an important "but" without changing direction entirely.' },
        { id: 'c5', chunk: 'I\'d rather X (than Y)', category: 'grammar-pattern', gloss: 'Preferiría X (a Y).', example: 'I\'d rather know than not know.', notice: 'Preference structure. "Would rather + base verb". Compare with a contrast using "than".' },
      ],
    },
    {
      kind: 'controlled-practice', title: 'Guided practice', intro: '8 drills.',
      activities: [
        { kind: 'gap-fill', id: 'cp1', sentence: 'I\'ve ___ thinking about this problem all week.',
          answers: ['been'], hint: 'Present perfect continuous.' },
        { kind: 'mcq', id: 'cp2', prompt: 'Which sentence uses the third conditional correctly?',
          options: [
            { id: 'a', text: 'If I had known, I would have called you.' },
            { id: 'b', text: 'If I would know, I called you.' },
            { id: 'c', text: 'If I had known, I would called you.' }
          ],
          correct: 'a', explain: '"If + had + past participle, would have + past participle".' },
        { kind: 'gap-fill', id: 'cp3', sentence: 'My colleague ___ out that the deadline was Friday, not Monday.',
          answers: ['found'], hint: 'Past of "find out".' },
        { kind: 'mcq', id: 'cp4', prompt: 'Which sentence uses "mind you" correctly?',
          options: [
            { id: 'a', text: 'Mind you — but — I did enjoy the first half of the film.' },
            { id: 'b', text: 'The film was slow. Mind you, the second half was great.' },
            { id: 'c', text: 'Mind you to not forget the keys when you leave the house.' }
          ],
          correct: 'b', explain: 'It starts a new comment that softens the one before: slow, but with a great second half.' },
        { kind: 'gap-fill', id: 'cp5', sentence: 'I\'d ___ walk than take a taxi in this traffic.',
          answers: ['rather'], hint: 'Preference structure.' },
        { kind: 'mcq', id: 'cp6', prompt: 'Which is a correct use of "put off"?',
          options: [
            { id: 'a', text: 'She put off the conversation for months.' },
            { id: 'b', text: 'She put off the light before sleeping.' },
            { id: 'c', text: 'She put off a nice dress for the party.' }
          ],
          correct: 'a', explain: 'You put off a plan or a task. For a light we say "turn off", and for clothes "put on".' },
        { kind: 'gap-fill', id: 'cp7', sentence: 'My parents have ___ putting off their holiday for two years now.',
          answers: ['been'], hint: 'Present perfect continuous.' },
        { kind: 'mcq', id: 'cp8', prompt: 'Which sentence matches: "I prefer honesty, even when it\'s hard"?',
          options: [
            { id: 'a', text: 'I\'d rather know than guess.' },
            { id: 'b', text: 'I rather know than guess.' },
            { id: 'c', text: 'I would rather knowing than guessing.' }
          ],
          correct: 'a', explain: '"I\'d rather + base verb + than + base verb".' },
      ],
    },
    {
      kind: 'production', title: 'Now you',
      intro: '90 seconds speaking or 130 words writing.',
      mode: 'speaking',
      prompt: 'Think of one thing you discovered about a close person (partner, parent, best friend) that surprised you. How did you find out? What did it change, if anything? Use: one present-perfect-continuous sentence ("I\'ve been thinking…"), one third conditional ("If I\'d known…, I would have…"), and either "mind you" or "I\'d rather X than Y".',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minSeconds: 90,
    },
  ],
};
