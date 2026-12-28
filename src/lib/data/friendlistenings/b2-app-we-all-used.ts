// Friendlistenings® — B2 · The app we all used and then no one did
//
// A ~2:30 interview. Product researcher Sofía Han is pushed by Paul
// Reyes on what a product's "decay curve" really means after it stops
// being cool. B2 — nominalisation, hedged quantification, phrasal
// verbs figurative.

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB2AppWeAllUsed: FLLesson = {
  id:           'b2-app-we-all-used',
  title:        'The app we all used and then no one did',
  subtitle:     'A product researcher on the quiet death of a social app',
  level:        'B2',
  topic:        'Product design · network effects · attention economy',
  scenario:     'Sofía Han spent four years tracking a social app that went from 180 million weekly users to under 20 million without any public scandal. Paul asks her what the quiet death of a product actually looks like inside the data.',
  estimatedMin: 40,
  tags:         ['product', 'tech', 'nominalisation', 'phrasal-verbs', 'critical-thinking'],
  createdAt:    '2026-12-19',

  cover: { accent: '#7A5FA8', emoji: '📱' },

  audio: {
    durationSec: 123,
    speakers: [
      { id: 'paul',  displayName: 'Paul',  accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'iP95p4xoKVk53GoZ742B', name: 'Chris', note: 'ElevenLabs · casual US male — tech-journal host.' } },
      { id: 'sofia', displayName: 'Sofía', accent: 'US', gender: 'f',
        suggestedVoice: { voiceId: 'jSezV46tOzGqoFXOm689', name: 'Shannon', note: 'ElevenLabs · professional US female — researcher explaining a data set cleanly.' } },
    ],
    script: [
      { speakerId: 'paul',  approxStartSec:   0, text: 'Sofía, you spent four years inside the data of an app that went from 180 million weekly users to under 20 million in roughly 36 months. There was no scandal. There was no competitor nobody saw coming. What actually happened?' },
      { speakerId: 'sofia', approxStartSec:  16, text: 'Three things in sequence, and they rhyme with almost every social app that has died quietly. Let me walk through them.' },
      { speakerId: 'paul',  approxStartSec:  26, text: 'Please.' },
      { speakerId: 'sofia', approxStartSec:  28, text: 'First: the user base demographics shifted. The high-signal early users — people whose posts other users wanted to see — moved on. They didn\'t rage-quit. They just stopped posting. That took about twelve months to surface, because engagement was being carried by a long-tail audience still scrolling.' },
      { speakerId: 'paul',  approxStartSec:  50, text: 'Second?' },
      { speakerId: 'sofia', approxStartSec:  52, text: 'Second: the product team, trying to keep engagement up, optimised for the metric that was easiest to move — time-in-app — using mechanisms that lowered the quality of the feed. By our reading, this is the mistake nearly every late-stage team makes. You chase the metric your dashboard shows instead of the one that keeps the app worth opening.' },
      { speakerId: 'paul',  approxStartSec:  73, text: 'And the third?' },
      { speakerId: 'sofia', approxStartSec:  76, text: 'Third — and this is the one that surprises founders — the real death was silent, not dramatic. We saw it in the share-to-DM ratio. People stopped sending each other posts from the app. Granted, time-in-app held up for a while. But the share-to-DM number had been falling for eighteen months by then. Nobody was pointing at it on the quarterly review.' },
      { speakerId: 'paul',  approxStartSec: 103, text: 'Because the dashboard didn\'t highlight it.' },
      { speakerId: 'sofia', approxStartSec: 106, text: 'Exactly. What dies first is not time-in-app. It\'s the private moment when you text a friend and say "look at this". When that stops, the social contract of the app has broken. The usage numbers follow about eighteen months later. The painful thing is that the eighteen-month warning was in the data the whole time. Nobody was reading it.' },
    ],
  },

  steps: [
    {
      kind: 'lead-in', title: 'Before we start', hookEmoji: '📱',
      intro: 'Social apps rarely die in a scandal. They die quietly. Today Sofía Han shows Paul what the slow death of an app actually looks like from inside its data — and why the warning was readable eighteen months before anyone noticed.',
      openQuestions: [
        { id: 'li1', prompt: 'Is there a social app you used to open every day that you now barely use? What was the quiet reason you stopped?' },
        { id: 'li2', prompt: 'Sofía says the real death signal is "people stop texting a friend, \'look at this\'". Why does the PRIVATE share matter more than the public post?' },
        { id: 'li3', prompt: 'When a product team chases "time in app" as the main metric, what tends to go wrong?' },
      ],
    },
    {
      kind: 'vocab', title: 'Key vocabulary', intro: '10 B2 items.',
      items: [
        { id: 'v1', word: 'weekly users',                pos: 'phrase',   translation: 'Usuarios semanales.',           example: 'From 180 million weekly users to under 20 million.', definition: 'the number of unique people who use a product in a given week' },
        { id: 'v2', word: 'a scandal',                    pos: 'noun',     translation: 'Un escándalo.',                 example: 'There was no scandal.',                               definition: 'a public moral crisis that damages reputation' },
        { id: 'v3', word: 'to rhyme with',                 pos: 'phrase',  translation: 'Parecerse a / seguir un patrón similar a.', example: 'They rhyme with almost every social app that has died.', definition: 'B2 figurative: to follow the same pattern as' },
        { id: 'v4', word: 'to rage-quit',                  pos: 'verb',   translation: 'Irse con rabia.',               example: 'They didn\'t rage-quit.',                               definition: 'to leave a product in anger, publicly' },
        { id: 'v5', word: 'the long-tail audience',        pos: 'noun',   translation: 'La audiencia de larga cola.',   example: 'A long-tail audience still scrolling.',                 definition: 'the many light users of a product who collectively carry most activity' },
        { id: 'v6', word: 'to optimise for (a metric)',    pos: 'verb',    translation: 'Optimizar para (una métrica).', example: 'Optimised for the metric that was easiest to move.',   definition: 'to redesign a product so one specific number goes up' },
        { id: 'v7', word: 'quality of the feed',           pos: 'phrase',  translation: 'Calidad del feed.',             example: 'Lowered the quality of the feed.',                      definition: 'the perceived usefulness and interest of what users see' },
        { id: 'v8', word: 'share-to-DM ratio',             pos: 'noun',    translation: 'Relación compartir/mensaje directo.', example: 'The share-to-DM ratio had been falling.',          definition: 'the share of posts users send privately vs. interact with publicly — a social-liveness proxy' },
        { id: 'v9', word: 'the dashboard',                 pos: 'noun',    translation: 'El tablero (de métricas).',    example: 'Nobody was pointing at it on the quarterly review.',    definition: 'the interface where teams track product KPIs' },
        { id: 'v10', word: 'the social contract (of X)',   pos: 'phrase',  translation: 'El contrato social (de X).',    example: 'The social contract of the app has broken.',            definition: 'B2 analytical phrase: the implicit promise that makes users keep coming back' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: '"To rage-quit" means to…',
          options: [
            { id: 'a', text: 'leave quietly' },
            { id: 'b', text: 'leave in loud anger' },
            { id: 'c', text: 'stay but complain' }
          ],
          correct: 'b', explain: 'Sofía says the early users "didn\'t rage-quit. They just stopped posting." It is the opposite of leaving quietly.' },
        { kind: 'mcq', id: 'vq2', prompt: 'To "optimise for" a metric means to…',
          options: [
            { id: 'a', text: 'change a product to raise that number' },
            { id: 'b', text: 'measure that number once every month' },
            { id: 'c', text: 'reduce that number as much as possible' }
          ],
          correct: 'a', explain: 'The team optimised for time-in-app, so they changed the feed to make people stay longer.' },
        { kind: 'mcq', id: 'vq3', prompt: '"The social contract of an app" is…',
          options: [
            { id: 'a', text: 'the privacy policy that users accept' },
            { id: 'b', text: 'the legal terms of using the service' },
            { id: 'c', text: 'the unwritten reason users come back' }
          ],
          correct: 'c', explain: 'Sofía\'s example is the moment "when you text a friend and say \'look at this\'".' },
      ],
    },
    {
      kind: 'prediction', title: 'What will you hear?', intro: 'Guess.',
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'How did the app die?',
          options: [
            { id: 'a', text: 'quietly, in three sequenced phases, with the warning readable eighteen months earlier' },
            { id: 'b', text: 'a sudden scandal' },
            { id: 'c', text: 'a competitor overtook it' }
          ],
          correct: 'a', explain: 'The host says that there was no scandal and no surprise competitor, so it was a slow process.' },
        { kind: 'mcq', id: 'p2', prompt: 'What metric will be Sofía\'s "warning signal"?',
          options: [
            { id: 'a', text: 'time-in-app' },
            { id: 'b', text: 'ad revenue' },
            { id: 'c', text: 'share-to-DM ratio — people stopped sending each other posts' }
          ],
          correct: 'c', explain: 'Listen for what people did in private: sending a post to a friend.' },
      ],
    },
    {
      kind: 'gist', title: 'Listen for the big picture', intro: 'First listen.',
      listenFor: ['The three phases', 'The time-in-app trap', 'The share-to-DM warning'],
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'What are Sofía\'s three phases?',
          options: [
            { id: 'a', text: 'good users left, the feed got worse, and sharing fell' },
            { id: 'b', text: 'ads increased, passwords leaked, and teenagers left' },
            { id: 'c', text: 'servers cost more, lawsuits came, and people got bored' }
          ],
          correct: 'a', explain: 'She describes them in order: early users stopped posting, the team chased time-in-app, and people stopped sharing.' },
        { kind: 'mcq', id: 'g2', prompt: 'When product teams optimise for time-in-app at the expense of quality, Sofía calls that…',
          options: [
            { id: 'a', text: 'something that no team can ever avoid' },
            { id: 'b', text: 'a clever way to save an app from failure' },
            { id: 'c', text: 'a mistake that nearly every late team makes' }
          ],
          correct: 'c', explain: 'Sofía says "You chase the metric your dashboard shows instead of the one that keeps the app worth opening."' },
        { kind: 'true-false', id: 'g3', prompt: 'Sofía says the real death signal is DRAMATIC, not silent.',
          correct: 'F', explain: 'She says the opposite — silent, not dramatic.' },
        { kind: 'mcq', id: 'g4', prompt: 'What does "the social contract of the app has broken" mean?',
          options: [
            { id: 'a', text: 'People no longer share its posts with friends' },
            { id: 'b', text: 'The government has blocked it in the country' },
            { id: 'c', text: 'The users have taken the company to court' }
          ],
          correct: 'a', explain: 'Sofía says that when the private message stops, "the social contract of the app has broken".' },
      ],
      allowTranscript: false,
    },
    {
      kind: 'detail', title: 'Listen for the details', intro: 'Second listen.', allowTranscript: true,
      questions: [
        { kind: 'gap-fill', id: 'd1', sentence: 'The app went from 180 million to under ___ million weekly users.',
          answers: ['20'], alts: [['twenty']], hint: 'A round figure.' },
        { kind: 'gap-fill', id: 'd2', sentence: 'Sofía says the high-signal users\' departure took about ___ months to surface.',
          answers: ['twelve'], alts: [['12']], hint: 'A specific number.' },
        { kind: 'mcq', id: 'd3', prompt: 'Why did it take so long to surface?',
          options: [
            { id: 'a', text: 'The team was not looking at any data at all' },
            { id: 'b', text: 'Many people were still scrolling on the app' },
            { id: 'c', text: 'The company had hidden the data from the team' }
          ],
          correct: 'b', explain: 'Sofía says "engagement was being carried by a long-tail audience still scrolling".' },
        { kind: 'true-false', id: 'd4', prompt: 'Sofía says the share-to-DM number had been falling for 18 months before anyone pointed at it.',
          correct: 'T', explain: 'Verbatim.' },
        { kind: 'mcq', id: 'd5', prompt: 'When Sofía says "the eighteen-month warning was in the data the whole time", she is making…',
          options: [
            { id: 'a', text: 'an excuse for the mistakes of the product team' },
            { id: 'b', text: 'a criticism of what teams choose to look at' },
            { id: 'c', text: 'a joke about how slowly the company worked' }
          ],
          correct: 'b', explain: 'She adds "Nobody was reading it." The information was there, but nobody paid attention.' },
        { kind: 'gap-fill', id: 'd6', sentence: 'The app fell from 180 million weekly users to under ___ million in roughly 36 months.',
          answers: ['20'], alts: [['twenty']], hint: 'The exact second number Paul gives in his opening.' },
      ],
    },
    {
      kind: 'language-awareness', title: 'Notice these expressions', intro: 'Five expressions from the conversation that you can reuse.',
      chunks: [
        { id: 'c1', chunk: 'three things in sequence, and they rhyme with X', category: 'collocation', gloss: 'Tres cosas en secuencia, que se parecen a X.', example: 'Three things in sequence, and they rhyme with almost every social app that has died quietly.', notice: 'B2 analytical structure. "Rhyme with" = share the shape of a known pattern. High-density professional phrasing.' },
        {
          id:       'c2',
          chunk:    'they didn\'t X. They just Y',
          category: 'collocation',
          gloss:    'No hicieron X. Simplemente Y.',
          example:  'They didn\'t rage-quit. They just stopped posting.',
          notice:   'B2 negation + reframe. Rejects the obvious description to name the real one.',
        },
        { id: 'c3', chunk: 'by our reading, this is the mistake nearly every X makes', category: 'discourse-marker', gloss: 'A nuestro juicio, este es el error que casi todo X comete.', example: 'By our reading, this is the mistake nearly every late-stage team makes.', notice: 'B2 hedged generalisation + professional claim.' },
        { id: 'c4', chunk: 'nobody was pointing at X on the quarterly review', category: 'collocation', gloss: 'Nadie señalaba X en la revisión trimestral.', example: 'Nobody was pointing at it on the quarterly review.', notice: 'B2 institutional-blindness framing. Used to name what a team looked past.' },
        { id: 'c5', chunk: 'the warning was in the data the whole time. Nobody was reading it.', category: 'collocation', gloss: 'La advertencia estuvo en los datos todo el tiempo. Nadie la leía.', example: 'The eighteen-month warning was in the data the whole time. Nobody was reading it.', notice: 'B2 memorable closer. Separates the existence of a signal from whether anyone was looking at it.' },
      ],
    },
    {
      kind: 'controlled-practice', title: 'Guided practice', intro: 'Use the expressions from Step 6 in short tasks.',
      activities: [
        { kind: 'mcq', id: 'cp1', prompt: 'Which sentence uses "rhyme with" as an analytical verb correctly?',
          options: [
            { id: 'a', text: 'These failures rhyme with every collapse I\'ve seen.' },
            { id: 'b', text: 'These failures rhyme with poetry that I have read.' },
            { id: 'c', text: 'These failures rhyme sound like others I have seen.' }
          ],
          correct: 'a', explain: 'In analysis, "rhyme with" means "follow a similar pattern to". It is not about sounds.' },
        { kind: 'gap-fill', id: 'cp2', sentence: 'They didn\'t resign loudly. They ___ stopped working late.',
          answers: ['just'], hint: 'B2 negation-plus-reframe structure.' },
        { kind: 'mcq', id: 'cp3', prompt: 'Which sentence uses "by our reading" correctly?',
          options: [
            { id: 'a', text: 'By our reading, we love books about the second city.' },
            { id: 'b', text: 'Reading by our pilot, the second city is different.' },
            { id: 'c', text: 'By our reading, the pilot won\'t work in every city.' }
          ],
          correct: 'c', explain: 'The phrase introduces a conclusion that comes from your own analysis.' },
        { kind: 'gap-fill', id: 'cp4', sentence: 'Nobody was ___ at the audit trail on the quarterly review.',
          answers: ['pointing'], alts: [['looking']], hint: 'B2 institutional-blindness verb.' },
        { kind: 'mcq', id: 'cp5', prompt: 'Which sentence is a B2 memorable "data signal" closer?',
          options: [
            { id: 'a', text: 'The data is confusing, and nobody could understand it well.' },
            { id: 'b', text: 'The warning was in the data. Nobody was reading it.' },
            { id: 'c', text: 'Data is important, and all the teams should look at it.' }
          ],
          correct: 'b', explain: 'Two short sentences create a contrast: the answer was there, and people ignored it.' },
        { kind: 'gap-fill', id: 'cp6', sentence: 'The app\'s active user base had been ___ for over a year before anyone noticed.',
          answers: ['falling'], alts: [['declining', 'shrinking']], hint: 'Verb-ing for a long gradual change.' },
        { kind: 'mcq', id: 'cp7', prompt: 'Which sentence uses the "didn\'t X. Just Y" reframe correctly?',
          options: [
            { id: 'a', text: 'He didn\'t just departure announce. He stopped answering.' },
            { id: 'b', text: 'He didn\'t announce it. He just stopped answering emails.' },
            { id: 'c', text: 'Just he didn\'t announce it, he stopped answering emails.' }
          ],
          correct: 'b', explain: 'The first sentence says what did not happen, and "just" introduces the quieter truth.' },
      ],
    },
    {
      kind: 'production', title: 'Now you',
      intro: '2 minutes speaking or 140 words writing.',
      mode: 'speaking',
      prompt: 'Think of a product, platform or service that quietly lost you as a customer. What was the FIRST private signal (not a public complaint) that you stopped caring? What metric would a product team have missed? Use at least one "they didn\'t X. They just Y" reframe, one "by my reading…" attribution, and one "the warning was in the data the whole time. Nobody was reading it."',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minSeconds: 120,
    },
  ],
};
