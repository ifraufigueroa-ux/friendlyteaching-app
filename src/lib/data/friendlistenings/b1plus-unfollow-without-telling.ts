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
      title: 'Second conditional: imagining it',
      intro: 'They talk about situations that are not real, to understand what they would do.',
      chunks: [
        {
          id:       'c1',
          chunk:    'If + past simple, would + verb',
          category: 'grammar-pattern',
          gloss:    'Situación imaginaria y su resultado',
          example:  'If someone unfollowed me, I\'d probably prefer not to hear about it.',
          notice:   'The past form does not mean the past here. It shows that the situation is imaginary. \'d = would.',
        },
        {
          id:       'c2',
          chunk:    'If I had to…, I\'d be + -ing',
          category: 'grammar-pattern',
          gloss:    'Resultado imaginario en progreso',
          example:  'If I had to explain every quiet exit, I\'d be sending messages all day.',
          notice:   'After would you can use be + -ing for an activity that would be going on.',
        },
        {
          id:       'c3',
          chunk:    'if in second position, wouldn\'t',
          category: 'grammar-pattern',
          gloss:    'Forma negativa, y la condición también puede ir en medio',
          example:  'If I ever bumped into her, I wouldn\'t lie about it.',
          notice:   'wouldn\'t + base verb. "Ever" makes the situation sound less probable.',
        },
        {
          id:       'c4',
          chunk:    'What would I / you…?',
          category: 'grammar-pattern',
          gloss:    'Pregunta sin "if": la condición se entiende',
          example:  'What would I say?',
          notice:   'Would goes before the subject. The "if" part (if I told her) is understood.',
        },
      ],
    },

    {
      kind:  'controlled-practice',
      title: 'Guided practice',
      intro: 'Use the structure from Step 6. When you see a verb in brackets, change its form.',
      activities: [
        {
          kind:     'gap-fill',
          id:       'cp1',
          sentence: 'If I ___ (have) her number, I would call her.',
          answers:  ['had'],
          hint:     'Imaginary. Which tense comes after "if"?',
        },
        {
          kind:     'gap-fill',
          id:       'cp2',
          sentence: 'If you asked him directly, he ___ (tell) you the truth.',
          answers:  ['would tell'], alts: [['\'d tell']],
          hint:     'The imaginary result. Two words.',
        },
        {
          kind:     'gap-fill',
          id:       'cp3',
          sentence: 'What ___ you do if your best friend stopped writing?',
          answers:  ['would'],
          hint:     'Question about an imaginary situation.',
        },
        {
          kind: 'mcq',
          id: 'cp4',
          prompt: 'Which sentence is correct?',
          options: [
            { id: 'a', text: 'If I knew the reason, I\'d feel better.' },
            { id: 'b', text: 'If I would know the reason, I\'d feel better.' },
            { id: 'c', text: 'If I know the reason, I\'d feel better.' }
          ],
          correct: 'a',
          explain: 'After "if", use the past simple, not would.',
        },
        {
          kind: 'mcq',
          id: 'cp5',
          prompt: 'Choose the correct sentence.',
          options: [
            { id: 'a', text: 'If she wrote to me, I wouldn\'t answer.' },
            { id: 'b', text: 'If she wrote to me, I didn\'t answer.' },
            { id: 'c', text: 'If she writes to me, I wouldn\'t answered.' }
          ],
          correct: 'a',
          explain: 'The imaginary result takes wouldn\'t + base verb.',
        },
        {
          kind:     'gap-fill',
          id:       'cp6',
          sentence: 'I wouldn\'t say anything if I ___ (be) you.',
          answers:  ['were'], alts: [['was']],
          hint:     'A very common expression for advice.',
        },
      ],
    },

    {
      kind:         'production',
      title:        'Now you',
      intro:        '60–90 seconds speaking or 100 words writing — pick one.',
      mode:         'speaking',
      prompt:       'Think of a friendship that has become distant. If you had to end it today, would you tell the person, or would you let the silence be? What would you say? What would they say? Speak for 60–90 seconds and use the second conditional at least four times.',
      targetChunks: ['c1', 'c2', 'c3', 'c4'],
      minSeconds:   60,
    },
  ],
};
