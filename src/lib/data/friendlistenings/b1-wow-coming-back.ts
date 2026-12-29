// Friendlistenings® — B1 · Coming back to WoW
//
// An A2 → B1 bridge lesson for a gamer student. Nico asks his friend
// Samir — a long-time World of Warcraft player — whether 2026 is a
// good time to start, what he needs to know about servers, guilds
// and raids, how much time per week it takes, and whether it's
// expensive.
//
// Grammar surface: PAST SIMPLE for life events ("I started back in
// 2014", "the expansion came out last month"), present simple for
// current routine ("we raid every Thursday", "we log in together"),
// and "if + present simple" for realistic advice ("if you play a
// few hours a week…"). Present perfect is DELIBERATELY AVOIDED — the
// student will start studying it after this lesson, so we want them
// comfortable in past simple first.
//
// Vocab stays in the gamer register but is hand-picked so a learner
// who does NOT game can still follow — every technical term is
// glossed in context by the speakers themselves.
//
// 8-step arc, ~40-minute slot:
//   1. Lead-in     · 3 min  — gaming / commitment / making friends online schema
//   2. Vocab       · 6 min  — 8 gamer chunks + 3 checks
//   3. Prediction  · 3 min  — guess Samir's main sales pitch
//   4. Gist        · 5 min  — the core answer: yes, it's worth it, here's how
//   5. Detail      · 9 min  — specifics (subscription, time per week, class, guild)
//   6. Awareness   · 6 min  — 5 A2→B1 chunks (past simple time markers,
//                            "if + present", intensifiers, informal invitations)
//   7. Controlled  · 5 min  — reuse the chunks
//   8. Production  · 3 min  — 60-sec roleplay: convince a friend to try your hobby

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB1WowComingBack: FLLesson = {
  id:           'b1-wow-coming-back',
  title:        'Coming back to WoW',
  subtitle:     'A veteran gamer tells a friend why 2026 is a good time',
  level:        'B1',
  topic:        'Gaming · guilds · commitment · past simple · informal invitations',
  scenario:     'Nico wants to start (or come back to) World of Warcraft. He asks his friend Samir, who started playing in 2014, whether it\'s worth getting into in 2026, what it costs, how much time it takes, and whether it\'s easy to find friends.',
  estimatedMin: 40,
  tags:         ['a2-to-b1-bridge', 'gaming', 'wow', 'past-simple', 'phrasal-verbs', 'informal-invitations'],
  createdAt:    '2026-12-17',

  cover: {
    accent: '#3B82F6',
    emoji:  '🎮',
  },

  audio: {
    durationSec: 89,
    speakers: [
      {
        id: 'nico', displayName: 'Nico', accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'cjVigY5qzO86Huf0OWal', name: 'Eric', note: 'ElevenLabs · mature US male — curious, slightly hesitant friend who wants to jump in' },
      },
      {
        id: 'samir', displayName: 'Samir', accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'iP95p4xoKVk53GoZ742B', name: 'Chris', note: 'ElevenLabs · casual conversational US male — reads as a laid-back long-time player who has heard every "should I come back?" question before' },
      },
    ],
    script: [
      { speakerId: 'nico',  approxStartSec:   0, text: 'Samir, I want to start WoW. Is it a good game in 2026?' },
      { speakerId: 'samir', approxStartSec:   5, text: 'Oh yes. I started back in 2014 and I\'m still playing. Twelve years, and right now it\'s a really good time to come in.' },
      { speakerId: 'nico',  approxStartSec:  17, text: 'Really? I thought the game was dying.' },
      { speakerId: 'samir', approxStartSec:  20, text: 'People said that every year. It\'s not. The new expansion came out last month, and it\'s one of the best in a long time.' },
      { speakerId: 'nico',  approxStartSec:  31, text: 'OK. So what do I need to do to start?' },
      { speakerId: 'samir', approxStartSec:  36, text: 'First, you pick a server. Then you create a character — a class you like. I play a warrior, but if you want to heal or do magic, there are lots of options.' },
      { speakerId: 'nico',  approxStartSec:  52, text: 'And how long does it take to reach the top level?' },
      { speakerId: 'samir', approxStartSec:  57, text: 'If you play a few hours a week, three or four weeks. If you grind, less.' },
      { speakerId: 'nico',  approxStartSec:  66, text: 'That sounds like a lot. Do I need to pay?' },
      { speakerId: 'samir', approxStartSec:  71, text: 'Yes, it\'s a subscription. About fifteen dollars a month. The official server is the stable one.' },
      { speakerId: 'nico',  approxStartSec:  81, text: 'What about friends? I don\'t want to play alone.' },
      { speakerId: 'samir', approxStartSec:  86, text: 'That\'s the best part. You join a guild — like a club of players. We log in together, we chat, we raid as a team.' },
      { speakerId: 'nico',  approxStartSec: 100, text: 'Is it hard to make friends in a guild?' },
      { speakerId: 'samir', approxStartSec: 105, text: 'Not really. Most guilds are friendly. If you want, I can invite you to mine. We\'re small, but we raid every Thursday.' },
      { speakerId: 'nico',  approxStartSec: 119, text: 'Thursday nights? I usually work late on Thursdays.' },
      { speakerId: 'samir', approxStartSec: 125, text: 'No problem. You can join when you can. Nobody kicks you out.' },
      { speakerId: 'nico',  approxStartSec: 133, text: 'OK, one last thing. How many hours a week? I don\'t want this to eat my life.' },
      { speakerId: 'samir', approxStartSec: 141, text: 'Five or six hours a week, you can do almost everything. The grind is only if you want to be at the top of the server.' },
      { speakerId: 'nico',  approxStartSec: 155, text: 'Five hours. I can handle that. Send me the link tonight — I\'ll install it.' },
    ],
  },

  steps: [
    // ─── Step 1 · Lead-in ─────────────────────────────────────
    {
      kind:      'lead-in',
      title:     'Before we start',
      slideIntro: "Nico wants to try World of Warcraft but isn't sure. He asks Samir about the cost, the time and the people.",
      intro:     'Nico wants to start playing World of Warcraft but he isn\'t sure. He asks his friend Samir — who started back in 2014 — the questions that always come up: is it worth it, how much does it cost, how much time does it take, and will I make friends? Before you listen, tell me more about YOUR history with the game.',
      hookEmoji: '🎮',
      openQuestions: [
        { id: 'li1', prompt: 'Who introduced you to WoW? Was it a friend, a family member, a streamer, or did you find it on your own?', hint: 'Try: "A friend introduced me to it when…" / "I found it on my own because…"' },
        { id: 'li2', prompt: 'What was the first class you played? Why did you pick that one?' },
        { id: 'li3', prompt: 'What\'s your most memorable moment in the game? A raid that went well, a boss you finally killed, a funny mistake, someone you met — tell me the story.', hint: 'Keep it in past simple: "One time I was… and then…"' },
        { id: 'li4', prompt: 'In your opinion, what\'s the WORST class in the game right now, and why? (Any class you wouldn\'t pick today.)', hint: 'Give a reason: "It\'s weak because…" / "The problem is…"' },
      ],
    },

    // ─── Step 2 · Vocab ───────────────────────────────────────
    {
      kind:  'vocab',
      title: 'Key vocabulary',
      slideIntro: "Eight chunks gamers use all the time. Most of them are everyday English outside the game too.",
      intro: 'Eight chunks you\'ll hear in any gamer conversation. Most of them work OUTSIDE the game too — "team up with", "log in", "kick out", "a couple of hours a week" are all everyday English.',
      items: [
        { id: 'v1', word: 'to log in / to log off',    pos: 'phrasal-verb', translation: 'Entrar (iniciar sesión) / salir de una cuenta o del juego.',                                 example: 'We log in together every Thursday night.',                                  definition: 'to enter or leave an online account or game' },
        { id: 'v2', word: 'a server',                  pos: 'noun',         translation: 'Un servidor — el computador que corre el juego y donde está tu personaje.',                   example: 'First, you pick a server.',                                                 definition: 'the computer that runs the game; you choose one when you start' },
        { id: 'v3', word: 'a guild',                   pos: 'noun',         translation: 'Un clan o grupo de jugadores que juegan juntos de forma regular.',                             example: 'You join a guild — like a club of players.',                                definition: 'a group of players who play together regularly, almost like a club' },
        { id: 'v4', word: 'to raid',                   pos: 'verb',         translation: 'Ir en grupo a un desafío grande del juego (usualmente contra un jefe).',                      example: 'We raid every Thursday.',                                                   definition: 'to go as a team into a big in-game challenge, usually against a boss' },
        { id: 'v5', word: 'an expansion',              pos: 'noun',         translation: 'Un paquete nuevo de contenido que el juego lanza cada cierto tiempo.',                        example: 'The new expansion came out last month.',                                    definition: 'a big release of new game content, usually once a year or two' },
        { id: 'v6', word: 'to grind',                  pos: 'verb',         translation: 'Jugar muchas horas repetitivas para subir de nivel o conseguir algo rápido.',                 example: 'If you grind, you can reach the top faster.',                               definition: 'to play many repetitive hours to level up fast or farm items' },
        { id: 'v7', word: 'to team up (with)',         pos: 'phrasal-verb', translation: 'Juntarse con alguien para hacer algo en equipo.',                                             example: 'I can team up with you on your first raid.',                                 definition: 'to work together with someone on a task' },
        { id: 'v8', word: 'a subscription',            pos: 'noun',         translation: 'Un pago mensual para usar un servicio.',                                                     example: 'It\'s a subscription — about fifteen dollars a month.',                      definition: 'a monthly (or yearly) payment to use a service' },
      ],
      quiz: [
        {
          kind: 'mcq',
          id: 'vq1',
          prompt: 'What is "a guild" in the conversation?',
          options: [
            { id: 'a', text: 'a kind of weapon used by warriors in the game' },
            { id: 'b', text: 'a group of players who play together regularly' },
            { id: 'c', text: 'the main character you create when you start' },
            { id: 'd', text: 'the official game shop' },
          ],
          correct: 'b',
          explain: 'Samir calls it "like a club of players" — a group you join to play together.',
        },
        {
          kind: 'mcq',
          id: 'vq2',
          prompt: 'If a game "has a subscription", that means you…',
          options: [
            { id: 'a', text: 'pay a fixed amount every month to play' },
            { id: 'b', text: 'only pay once and play forever' },
            { id: 'c', text: 'get the game for free with ads' },
            { id: 'd', text: 'receive money for playing' },
          ],
          correct: 'a',
          explain: 'Subscription = regular monthly payment to use the service. Samir says ~$15 a month for WoW.',
        },
        {
          kind: 'mcq',
          id: 'vq3',
          prompt: 'Samir says Nico can "team up with" him on raids. That means Samir and Nico will…',
          options: [
            { id: 'a', text: 'compete against each other to see who is better' },
            { id: 'b', text: 'play on different servers at the same time' },
            { id: 'c', text: 'join the same group and work together' },
            { id: 'd', text: 'take turns playing the same character' },
          ],
          correct: 'c',
          explain: '"To team up with someone" = join forces and do the task together, not against each other.',
        },
      ],
    },

    // ─── Step 3 · Prediction ─────────────────────────────────
    {
      kind:  'prediction',
      title: 'What will you hear?',
      intro: 'Before you press play, guess the shape of Samir\'s answers. What will he say about the state of the game, the cost, the time commitment?',
      questions: [
        {
          kind: 'mcq',
          id: 'p1',
          prompt: 'How will Samir react to "I thought the game was dying"?',
          options: [
            { id: 'a', text: 'He\'ll agree — he\'s thinking about quitting too' },
            { id: 'b', text: 'He\'ll refuse to talk about it' },
            { id: 'c', text: 'He\'ll say the game shut down three years ago' },
            { id: 'd', text: 'He\'ll disagree and say the new expansion is really good' },
          ],
          correct: 'd',
        },
        {
          kind: 'mcq',
          id: 'p2',
          prompt: 'What will Samir probably say about COST?',
          options: [
            { id: 'a', text: 'The game is completely free forever' },
            { id: 'b', text: 'You have to buy a new expansion every week' },
            { id: 'c', text: 'There is a monthly subscription of around $15' },
            { id: 'd', text: 'You can only play if a friend gives you a code' },
          ],
          correct: 'c',
        },
        {
          kind: 'mcq',
          id: 'p3',
          prompt: 'Nico\'s biggest worry is probably…',
          options: [
            { id: 'a', text: 'his computer not being powerful enough' },
            { id: 'b', text: 'the game eating too much of his time' },
            { id: 'c', text: 'not being able to find the game in Spanish' },
            { id: 'd', text: 'the graphics being too old' },
          ],
          correct: 'b',
        },
      ],
    },

    // ─── Step 4 · Gist ───────────────────────────────────────
    {
      kind:      'gist',
      title:     'Listen for the gist',
      intro:     'Listen to the whole conversation ONCE without pausing. Focus on the big picture: what does Nico decide at the end?',
      listenFor: [
        'Samir\'s overall opinion of WoW in 2026',
        'What Nico needs to start (one or two things)',
        'Nico\'s final decision',
      ],
      allowTranscript: false,
      questions: [
        {
          kind: 'mcq',
          id: 'g1',
          prompt: 'What is Samir\'s overall opinion of WoW right now?',
          options: [
            { id: 'a', text: 'It\'s a really good time to start — the new expansion is great' },
            { id: 'b', text: 'It\'s dying and Nico should wait another year or two' },
            { id: 'c', text: 'It\'s fine, but only for people who already played' },
            { id: 'd', text: 'It was better ten years ago and he\'s thinking about quitting' },
          ],
          correct: 'a', explain: 'Samir says "right now it\'s a really good time to come in" and likes the new expansion.',
        },
        {
          kind: 'mcq',
          id: 'g2',
          prompt: 'What does Nico decide at the end of the conversation?',
          options: [
            { id: 'a', text: 'To wait a few more months and think about it' },
            { id: 'b', text: 'To try a free game instead' },
            { id: 'c', text: 'To buy a new computer first' },
            { id: 'd', text: 'To install the game that same night' },
          ],
          correct: 'd', explain: 'Nico says "Send me the link tonight — I\'ll install it."',
        },
        {
          kind:    'true-false',
          id:      'g3',
          prompt:  'Samir started playing WoW more than ten years ago.',
          correct: 'T',
          explain: 'He started in 2014, so by 2026 it was twelve years ago.',
        },
      ],
    },

    // ─── Step 5 · Detail ─────────────────────────────────────
    {
      kind:             'detail',
      title:            'Listen for detail',
      intro:            'Listen again. Pause when you need to. The transcript is available.',
      allowTranscript:  true,
      questions: [
        {
          kind:     'gap-fill',
          id:       'd1',
          sentence: 'Samir started playing WoW in ___.',
          answers:  ['2014'],
        },
        {
          kind: 'mcq',
          id: 'd2',
          prompt: 'According to Samir, how much does the subscription cost?',
          options: [
            { id: 'a', text: 'It\'s fifteen dollars per hour of play' },
            { id: 'b', text: 'About $15 a month' },
            { id: 'c', text: 'It\'s free for the first year, then $50' },
            { id: 'd', text: 'Fifty dollars a month plus extra for expansions' },
          ],
          correct: 'b', explain: 'Samir says "it\'s a subscription. About fifteen dollars a month."',
        },
        {
          kind:     'gap-fill',
          id:       'd3',
          sentence: 'If Nico plays a few hours a week, he can reach the top level in ___ or ___ weeks.',
          answers:  ['three', 'four'],
          alts:     [['3'], ['4']],
        },
        {
          kind: 'mcq',
          id: 'd4',
          prompt: 'What character class does Samir play?',
          options: [
            { id: 'a', text: 'A healer specialised in magic damage over time' },
            { id: 'b', text: 'A hunter with two pets' },
            { id: 'c', text: 'A mage' },
            { id: 'd', text: 'A warrior' },
          ],
          correct: 'd', explain: 'Samir says "I play a warrior". Healing and magic are options for Nico.',
        },
        {
          kind: 'mcq',
          id: 'd5',
          prompt: 'On what night does Samir\'s guild raid?',
          options: [
            { id: 'a', text: 'Thursdays' },
            { id: 'b', text: 'Fridays' },
            { id: 'c', text: 'Every night of the week without exception' },
            { id: 'd', text: 'Only on weekends in the morning' },
          ],
          correct: 'a', explain: 'Samir says "We\'re small, but we raid every Thursday."',
        },
        {
          kind:     'gap-fill',
          id:       'd6',
          sentence: 'Samir says Nico can play almost everything with ___ or six hours a week.',
          answers:  ['five'],
          alts:     [['5']],
        },
        {
          kind: 'mcq',
          id: 'd7',
          prompt: 'What does Samir say happens if Nico misses a raid?',
          options: [
            { id: 'a', text: 'Nothing — he can join when he can; nobody kicks him out' },
            { id: 'b', text: 'He has to pay a fine to the guild' },
            { id: 'c', text: 'He gets removed from the guild automatically' },
            { id: 'd', text: 'He has to find a replacement player on his own' },
          ],
          correct: 'a', explain: 'Samir says "You can join when you can. Nobody kicks you out."',
        },
        {
          kind:    'true-false',
          id:      'd8',
          prompt:  'Samir tells Nico he needs to grind to enjoy the game.',
          correct: 'F',
          explain: 'He says the grind is ONLY if Nico wants to be at the top of the server. Five or six hours a week is enough for almost everything.',
        },
      ],
    },

    // ─── Step 6 · Language Awareness ─────────────────────────
    {
      kind:  'language-awareness',
      title: 'If + present: real conditions',
      intro: 'Samir gives advice with "if". The situation is real or possible, so the verbs stay in the present.',
      chunks: [
        {
          id:       'c1',
          chunk:    'If + present, …',
          category: 'grammar-pattern',
          gloss:    'Condición real con un resultado',
          example:  'If you play a few hours a week, three or four weeks.',
          notice:   'The full sentence is "If you play a few hours a week, it takes three or four weeks." In speech we often cut the second half.',
        },
        {
          id:       'c2',
          chunk:    'If you want, I can + verb',
          category: 'grammar-pattern',
          gloss:    'Ofrecer algo',
          example:  'If you want, I can invite you to mine.',
          notice:   'Use can + base verb for an offer or a possibility. Do not use will after "if".',
        },
        {
          id:       'c3',
          chunk:    'If you want to + verb, there is / are…',
          category: 'grammar-pattern',
          gloss:    'Dar opciones según lo que quiere la otra persona',
          example:  'If you want to heal or do magic, there are lots of options.',
          notice:   'Both verbs are in the present because it is always true.',
        },
        {
          id:       'c4',
          chunk:    '… only if …',
          category: 'grammar-pattern',
          gloss:    'Solo si: la condición va al final',
          example:  'The grind is only if you want to be at the top of the server.',
          notice:   'When "if" comes second, you do not need a comma.',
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
          sentence: 'If you ___ (want), I can teach you the rules.',
          answers:  ['want'],
          hint:     'A real offer. Which tense comes after "if"?',
        },
        {
          kind:     'gap-fill',
          id:       'cp2',
          sentence: 'If it ___ (rain), we play inside.',
          answers:  ['rains'],
          hint:     'It is one thing: it.',
        },
        {
          kind:     'gap-fill',
          id:       'cp3',
          sentence: 'If she needs help, she ___ call me.',
          answers:  ['can'],
          hint:     'One word for a possibility.',
        },
        {
          kind: 'mcq',
          id: 'cp4',
          prompt: 'Which sentence is correct?',
          options: [
            { id: 'a', text: 'If you will have time, join us on Thursday.' },
            { id: 'b', text: 'If you had time, join us on Thursday.' },
            { id: 'c', text: 'If you have time, join us on Thursday.' }
          ],
          correct: 'c',
          explain: 'After "if", use the present for a real situation.',
        },
        {
          kind: 'mcq',
          id: 'cp5',
          prompt: 'Choose the correct sentence.',
          options: [
            { id: 'a', text: 'If you practise every day, you getting better.' },
            { id: 'b', text: 'If you practise every day, you get better.' },
            { id: 'c', text: 'If you practising every day, you get better.' }
          ],
          correct: 'b',
          explain: 'Both verbs are in the present simple.',
        },
        {
          kind:     'gap-fill',
          id:       'cp6',
          sentence: 'You don\'t need to pay ___ you only want to try it.',
          answers:  ['if'],
          hint:     'It introduces the condition.',
        },
      ],
    },

    // ─── Step 8 · Production ─────────────────────────────────
    {
      kind:         'production',
      title:        'Now you',
      slideIntro: "Your teacher has never tried your favourite game, sport or hobby. Convince them, in the same casual style as Samir.",
      intro:        'Roleplay with your teacher. Your teacher is a friend who has never played your favourite game, sport or hobby. Convince them to try it — using the same casual register Samir uses with Nico.',
      mode:         'speaking',
      prompt:       'Roleplay with your teacher for about 60 seconds. Your teacher wants to try your favourite game, sport or hobby. Give advice with "if": say what happens if they practise, make an offer ("If you want, I can…") and give two options. Use at least four sentences with "if".',
      targetChunks: ['c1', 'c2', 'c3', 'c4'],
      minSeconds:   60,
    },
  ],
};
