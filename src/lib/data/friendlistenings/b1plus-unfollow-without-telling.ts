// Friendlistenings® — B1+ · Unfollowing someone without telling them
//
// A ~2:15 conversation between Luna and Rafa over mate in a kitchen.
// Luna confesses she unfollowed an old college friend a month ago —
// no block, no fight, just gone from the feed. Rafa does the same
// thing all the time. Luna isn't sure if the silence is cruel or honest.
//
// CEFR: B1+ — present perfect + continuous, second conditional,
// used to, passive voice (simple), linking words (although, despite,
// whereas), reported speech basics. Phrasal verbs: unfollow, drift
// apart, catch up, leave on read, keep up with.

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB1PlusUnfollowWithoutTelling: FLLesson = {
  id:           'b1plus-unfollow-without-telling',
  title:        'Unfollowing someone without telling them',
  subtitle:     'Two friends unpack the ethics of a quiet digital exit',
  level:        'B1+',
  topic:        'Online friendships · digital etiquette · quiet endings',
  scenario:     'Luna unfollowed an old college friend a month ago — silently. She half-regrets it, half-defends it. Rafa, who does this all the time, hears her out and offers a different angle.',
  estimatedMin: 40,
  tags:         ['digital-friendships', 'reflection', 'present-perfect', 'second-conditional', 'phrasal-verbs'],
  createdAt:    '2026-12-18',

  cover: {
    accent: '#B07BC9',
    emoji:  '📱',
  },

  audio: {
    durationSec: 96,
    speakers: [
      {
        id: 'luna', displayName: 'Luna', accent: 'US', gender: 'f',
        suggestedVoice: { voiceId: '9BWtsMINqrJLrRacOk9x', name: 'Aria', note: 'ElevenLabs · conversational US female — reads as a late-twenties, thoughtful, confessional. Slight hesitation on hard questions.' },
      },
      {
        id: 'rafa', displayName: 'Rafa', accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'iP95p4xoKVk53GoZ742B', name: 'Chris', note: 'ElevenLabs · casual US male — reads as an unfazed friend who thinks about digital life more than he admits.' },
      },
    ],
    script: [
      { speakerId: 'luna', approxStartSec:   0, text: 'Rafa, can I confess something weird? I unfollowed Pilar last month. No fight, no block — I just removed her from my feed one night and didn\'t tell her.' },
      { speakerId: 'rafa', approxStartSec:  12, text: 'Pilar, from college? You two used to be really close.' },
      { speakerId: 'luna', approxStartSec:  17, text: 'We used to. We hadn\'t actually spoken in three years, but the feed was keeping us in touch, you know? Birthday likes, baby photos, the occasional reply to her stories. And it was starting to feel fake.' },
      { speakerId: 'rafa', approxStartSec:  32, text: 'Why didn\'t you just tell her?' },
      { speakerId: 'luna', approxStartSec:  36, text: 'What would I say? "Hey, I\'ve been drifting apart from you for three years and I\'ve decided to make it official"? That\'s worse than silence.' },
      { speakerId: 'rafa', approxStartSec:  47, text: 'Maybe. Or maybe it\'s just the modern way of ending things. I do this all the time. I unfollow, like, two people a month.' },
      { speakerId: 'luna', approxStartSec:  57, text: 'Doesn\'t it bother you? That you\'re not giving them a chance to react?' },
      { speakerId: 'rafa', approxStartSec:  62, text: 'If I had to explain every quiet exit, I\'d be sending messages all day. And honestly, if someone unfollowed me, I\'d probably prefer not to hear about it.' },
      { speakerId: 'luna', approxStartSec:  74, text: 'That\'s fair. Although — and I\'ve been thinking about this a lot — the people I\'ve kept in my feed by habit aren\'t the people I\'d call if something bad happened.' },
      { speakerId: 'rafa', approxStartSec:  88, text: 'Exactly. So why pretend the connection is real?' },
      { speakerId: 'luna', approxStartSec:  92, text: 'Because the feed makes it look real. To everyone else. To Pilar\'s mom, who reads all of this. To my own brain, which thinks we\'re still friends because I saw her baby last week.' },
      { speakerId: 'rafa', approxStartSec: 106, text: 'Mm. So maybe the unfollow isn\'t cruel. Maybe it\'s just honest about where we actually are with people.' },
      { speakerId: 'luna', approxStartSec: 115, text: 'Maybe. Still, I think — if I ever bumped into her, I wouldn\'t lie about it.' },
      { speakerId: 'rafa', approxStartSec: 123, text: 'You wouldn\'t need to. The question wouldn\'t even come up.' },
      { speakerId: 'luna', approxStartSec: 128, text: 'And that\'s the saddest part.' },
    ],
  },

  steps: [
    {
      kind:      'lead-in',
      title:     'Before we start',
      intro:     'Unfollowing someone online — quietly, without telling them — has become one of the most common ways we end relationships in the 21st century. No conversation, no fight, just a quiet subtraction. Today Luna confesses she did this to an old friend, and Rafa pushes her to look at whether the silence was cruel or just honest.',
      hookEmoji: '📱',
      openQuestions: [
        { id: 'li1', prompt: 'Have you ever unfollowed or muted someone you used to be close to? Did you tell them?' },
        { id: 'li2', prompt: 'If someone unfollowed you on social media, would you want to know, or would you prefer not to?' },
        { id: 'li3', prompt: 'What\'s the difference, if any, between drifting apart naturally and actively unfollowing someone?', hint: 'Both end in the same place. The question is whether the active step matters.' },
      ],
    },

    {
      kind:  'vocab',
      title: 'Key vocabulary',
      intro: '10 B1+ expressions from the conversation.',
      items: [
        { id: 'v1', word: 'to unfollow',           pos: 'verb',         translation: 'Dejar de seguir (en redes sociales).',               example: 'I unfollowed Pilar last month.',               definition: 'to stop seeing someone\'s posts in your social media feed' },
        { id: 'v2', word: 'to confess',            pos: 'verb',         translation: 'Confesar.',                                          example: 'Can I confess something weird?',                definition: 'to admit something privately, often slightly embarrassing' },
        { id: 'v3', word: 'to drift apart',        pos: 'phrasal-verb', translation: 'Distanciarse (poco a poco, sin pelea).',             example: 'I\'ve been drifting apart from her for years.', definition: 'to slowly lose closeness without a specific reason' },
        { id: 'v4', word: 'a quiet exit',          pos: 'phrase',       translation: 'Una salida silenciosa (sin anunciarse).',            example: 'The unfollow is just a quiet exit.',            definition: 'ending something without a public announcement' },
        { id: 'v5', word: 'to keep in touch',      pos: 'phrase',       translation: 'Mantenerse en contacto.',                            example: 'The feed was keeping us in touch.',             definition: 'to stay in contact with someone over time' },
        { id: 'v6', word: 'cruel',                 pos: 'adjective',    translation: 'Cruel.',                                             example: 'Is unfollowing someone cruel?',                 definition: 'causing pain on purpose or without care' },
        { id: 'v7', word: 'honest about',          pos: 'phrase',       translation: 'Ser honesto respecto a.',                            example: 'Just honest about where we are with people.',    definition: 'telling the truth about a specific thing' },
        { id: 'v8', word: 'it bothers me',         pos: 'phrase',       translation: 'Me molesta.',                                        example: 'Doesn\'t it bother you?',                        definition: 'something makes you feel uncomfortable or worried' },
        { id: 'v9', word: 'to come up (topic)',    pos: 'phrasal-verb', translation: 'Surgir (un tema en conversación).',                   example: 'The question wouldn\'t even come up.',          definition: 'to be mentioned in a conversation' },
        { id: 'v10', word: 'by habit',             pos: 'phrase',       translation: 'Por costumbre.',                                     example: 'The people I\'ve kept in my feed by habit.',    definition: 'because you have always done it, not for a specific reason' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: 'If two friends "drift apart", they…',
          options: [{ id: 'a', text: 'have a big fight and stop talking' },
{ id: 'b', text: 'move to different cities for work' },
{ id: 'c', text: 'slowly stop being close friends' }
          ],
          correct: 'c', explain: '"Drift apart" is specifically about SLOW, quiet distance — no fight needed.' },
        { kind: 'mcq', id: 'vq2', prompt: 'A "quiet exit" from a friendship is one where…',
          options: [{ id: 'a', text: 'you announce you\'re leaving' },
{ id: 'b', text: 'you argue your way out' },
{ id: 'c', text: 'you leave without telling anyone' }
          ],
          correct: 'c', explain: 'Quiet = without a public announcement.' },
        { kind: 'mcq', id: 'vq3', prompt: '"Doesn\'t it bother you?" is asking if something…',
          options: [{ id: 'a', text: 'makes you uncomfortable' },
{ id: 'b', text: 'is difficult to understand' },
{ id: 'c', text: 'makes you feel happy' }
          ],
          correct: 'a', explain: '"Bother" = cause discomfort or worry.' },
        { kind: 'mcq', id: 'vq4', prompt: 'If a topic "comes up" in a conversation, it…',
          options: [{ id: 'a', text: 'is hidden on purpose' },
{ id: 'b', text: 'is mentioned naturally' },
{ id: 'c', text: 'is written down first' }
          ],
          correct: 'b', explain: '"Come up" = be mentioned naturally.' },
      ],
    },

    {
      kind:  'prediction',
      title: 'What will you hear?',
      intro: 'You know Luna and Rafa are going to discuss an unfollow. Guess before you listen.',
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'How do Luna and Rafa see the quiet unfollow?',
          options: [
            { id: 'a', text: 'they strongly disagree — one defends it, the other condemns it' },
            { id: 'b', text: 'both feel the unfollow is cruel' },
            { id: 'c', text: 'both are comfortable with it, but Luna has more doubts' }
          ],
          correct: 'c', explain: 'Luna is more uncertain. Rafa is more settled about it.' },
        { kind: 'mcq', id: 'p2', prompt: 'How long had Luna and Pilar been "actually speaking" before the unfollow?',
          options: [{ id: 'a', text: 'they talk every week' },
{ id: 'b', text: 'they hadn\'t really spoken in a few years' },
{ id: 'c', text: 'they never knew each other well' }
          ],
          correct: 'b', explain: 'The feed was replacing a real friendship that had quietly ended already.' },
      ],
    },

    {
      kind:  'gist',
      title: 'Listen for the big picture',
      intro: 'First listen. Focus on the main position each person takes.',
      listenFor: ['Why Luna unfollowed Pilar', 'Rafa\'s view on quiet unfollows', 'The last line — "the saddest part"'],
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'Luna unfollowed Pilar because…',
          options: [
            { id: 'a', text: 'she wanted to hurt her after a fight' },
            { id: 'b', text: 'the online connection felt fake' },
            { id: 'c', text: 'Pilar had insulted her in a message' }
          ],
          correct: 'b', explain: '"It was starting to feel fake."' },
        { kind: 'mcq', id: 'g2', prompt: 'Rafa thinks quiet unfollows are…',
          options: [
            { id: 'a', text: 'cowardly, so people should always explain them' },
            { id: 'b', text: 'a normal, modern way to end a friendship' },
            { id: 'c', text: 'fine only for strangers you have never met' }
          ],
          correct: 'b', explain: '"The modern way of ending things."' },
        { kind: 'true-false', id: 'g3', prompt: 'Luna thinks she would be honest about the unfollow if Pilar asked face to face.',
          correct: 'T', explain: '"I wouldn\'t lie about it."' },
        { kind: 'mcq', id: 'g4', prompt: 'What is the "saddest part" Luna refers to at the end?',
          options: [
            { id: 'a', text: 'that she removed Pilar from her feed at night' },
            { id: 'b', text: 'that the two of them would never discuss it' },
            { id: 'c', text: 'that Pilar deserved a much better friend' }
          ],
          correct: 'b', explain: 'Rafa says "the question wouldn\'t even come up". That distance IS the sadness.' },
      ],
      allowTranscript: false,
    },

    {
      kind:  'detail',
      title: 'Listen for the details',
      intro: 'Second listen, transcript on.',
      allowTranscript: true,
      questions: [
        { kind: 'gap-fill', id: 'd1', sentence: 'Luna and Pilar hadn\'t actually spoken in ___ years.',
          answers: ['three'], alts: [['3']], hint: 'Luna says the exact number.' },
        { kind: 'mcq', id: 'd2', prompt: 'What was Luna and Pilar\'s online interaction like before the unfollow?',
          options: [
            { id: 'a', text: 'long video calls every week' },
            { id: 'b', text: 'no contact online at all' },
            { id: 'c', text: 'likes and a few short replies' }
          ],
          correct: 'c', explain: 'Luna mentions "Birthday likes, baby photos, the occasional reply to her stories."' },
        { kind: 'gap-fill', id: 'd3', sentence: 'Rafa says he unfollows about ___ people a month.',
          answers: ['two'], alts: [['2']], hint: 'A small number he admits casually.' },
        { kind: 'true-false', id: 'd4', prompt: 'Rafa says he would want someone to tell him if they unfollowed him.',
          correct: 'F', explain: 'He says the opposite — "I\'d probably prefer not to hear about it".' },
        { kind: 'mcq', id: 'd5', prompt: 'Luna says the feed made the friendship "look real" to…',
          options: [
            { id: 'a', text: 'everyone else, and her own brain' },
            { id: 'b', text: 'Pilar, but nobody else at all' },
            { id: 'c', text: 'strangers who saw her photos' }
          ],
          correct: 'a', explain: 'She names all three — her brain, Pilar\'s mom, and "everyone else".' },
        { kind: 'gap-fill', id: 'd6', sentence: 'Luna and Pilar had not actually spoken in ___ years.',
          answers: ['three'], alts: [['3']], hint: 'The exact number of silent years.' },
      ],
    },

    {
      kind:  'language-awareness',
      title: 'Notice these expressions',
      intro: '5 B1+ structures the conversation leans on hard.',
      chunks: [
        {
          id: 'c1', chunk: 'we used to be + adjective',
          category: 'grammar-pattern',
          gloss: 'Solíamos ser (algo). — hábito o estado del pasado.',
          example: 'We used to be really close.',
          notice: '"Used to + base verb" talks about past habits or states that are NOT true now. Negative: "didn\'t use to".',
        },
        {
          id: 'c2', chunk: 'to drift apart (from)',
          category: 'phrasal-verb',
          gloss: 'Distanciarse (lentamente, sin pelea).',
          example: 'I\'ve been drifting apart from her for three years.',
          notice: 'Specific to slow, silent distance. "She and I drifted apart after university."',
        },
        {
          id: 'c3', chunk: 'if + past, would + base verb',
          category: 'grammar-pattern',
          gloss: 'Condicional 2 — situaciones imaginarias.',
          example: 'If I had to explain every quiet exit, I\'d be sending messages all day.',
          notice: 'Second conditional. The "if" clause is past simple, the main clause is "would + base verb".',
        },
        {
          id: 'c4', chunk: 'to leave (someone) on read',
          category: 'phrasal-verb',
          gloss: 'Dejar a alguien en visto.',
          example: 'Rather than leave her on read, I just unfollowed.',
          notice: 'B1+ digital-life phrasal verb. Note the passive structure "I was left on read for a week".',
        },
        {
          id: 'c5', chunk: 'although / whereas',
          category: 'discourse-marker',
          gloss: 'Aunque / mientras que (contraste).',
          example: 'Although it felt cruel, it was probably honest.',
          notice: 'Linking words at B1+. "Although" = unexpected contrast. "Whereas" = direct comparison.',
        },
      ],
    },

    {
      kind:  'controlled-practice',
      title: 'Guided practice',
      intro: '8 short items — all drill the structures above.',
      activities: [
        { kind: 'gap-fill', id: 'cp1', sentence: 'When I was a kid, I ___ to watch cartoons every Saturday.',
          answers: ['used'], hint: 'Past habit — "___ + to + base verb".' },
        { kind: 'mcq', id: 'cp2', prompt: 'Which sentence uses "used to" correctly?',
          options: [
            { id: 'a', text: 'I didn\'t use to like coffee.' },
            { id: 'b', text: 'I didn\'t used like coffee.' },
            { id: 'c', text: 'I didn\'t used to like coffee.' }
          ],
          correct: 'a', explain: 'Negative form: "didn\'t use to" — no "d".' },
        { kind: 'gap-fill', id: 'cp3', sentence: 'My cousin and I ___ apart after she moved abroad.',
          answers: ['drifted'], hint: 'Past of the "slow distance" phrasal verb.' },
        { kind: 'mcq', id: 'cp4', prompt: 'If a friend asks you a hypothetical question, which answer uses the second conditional?',
          options: [
            { id: 'a', text: 'If I had more time, I would learn Italian.' },
            { id: 'b', text: 'If I will have more time, I would learn Italian.' },
            { id: 'c', text: 'If I have more time, I learn Italian.' }
          ],
          correct: 'a', explain: 'Second conditional: "if + past, would + base verb".' },
        { kind: 'gap-fill', id: 'cp5', sentence: 'She sent me three messages yesterday — I didn\'t mean to, but I ___ her on read.',
          answers: ['left'], hint: 'Past of the "visto" phrasal verb.' },
        { kind: 'mcq', id: 'cp6', prompt: 'Which linking word fits? "I enjoyed the movie, ___ the ending was disappointing."',
          options: [{ id: 'a', text: 'although' },
{ id: 'b', text: 'if' },
{ id: 'c', text: 'because' }
          ],
          correct: 'a', explain: '"Although" shows unexpected contrast between two clauses.' },
        { kind: 'gap-fill', id: 'cp7', sentence: '___ my brother loves horror movies, I can\'t stand them.',
          answers: ['whereas'], hint: 'Direct comparison between two people.' },
        { kind: 'mcq', id: 'cp8', prompt: 'Which sentence is the correct second conditional?',
          options: [
            { id: 'a', text: 'If she called me, I would call her back.' },
            { id: 'b', text: 'If she would call me, I call her back.' },
            { id: 'c', text: 'If she had called me, I would call her back.' }
          ],
          correct: 'a', explain: 'Second conditional: past simple in the "if" clause, "would + base" in the main clause.' },
      ],
    },

    {
      kind:         'production',
      title:        'Now you',
      intro:        '60–90 seconds speaking or 100 words writing — pick one.',
      mode:         'speaking',
      prompt:       'Think of one person you used to be close to and then slowly drifted away from. Describe how it happened. Did it ever "come to a head" or was it always just silence? Then answer: if you had to end a drifted-apart friendship today, would you tell the person, or would you just let the silence be? Use "used to", one second conditional, and one of these phrasal verbs: drift apart, leave on read, keep in touch.',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minSeconds:   60,
    },
  ],
};
