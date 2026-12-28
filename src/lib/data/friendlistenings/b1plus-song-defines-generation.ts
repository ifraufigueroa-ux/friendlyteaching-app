// Friendlistenings® — B1+ · The song that defines my generation
//
// A ~2:15 conversation between Teo (23) and his uncle Paz (54) in his
// uncle's old record shop. Each argues for one song. Neither wins.
// B1+ — used to / would + reported speech + 3rd conditional + hedging.

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB1PlusSongDefinesGeneration: FLLesson = {
  id:           'b1plus-song-defines-generation',
  title:        'The song that defines my generation',
  subtitle:     'A nephew and an uncle in a record shop, trying to agree',
  level:        'B1+',
  topic:        'Music · generations · cultural memory',
  scenario:     'Teo tells his uncle Paz which 2020s song he thinks will one day "mean his generation". Paz counters with a 1990s song. They disagree, but something real happens by the end — one of them lets a little of the other\'s world in.',
  estimatedMin: 40,
  tags:         ['music', 'generations', 'reflection', 'used-to', 'hedging'],
  createdAt:    '2026-12-19',

  cover: { accent: '#9B7C8D', emoji: '🎵' },

  audio: {
    durationSec: 102,
    speakers: [
      { id: 'teo', displayName: 'Teo', accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'iP95p4xoKVk53GoZ742B', name: 'Chris', note: 'ElevenLabs · casual US male — 23-year-old thinking out loud.' } },
      { id: 'paz', displayName: 'Paz', accent: 'US', gender: 'f',
        suggestedVoice: { voiceId: '21m00Tcm4TlvDq8ikWAM', name: 'Rachel', note: 'ElevenLabs · calm reflective US female — uncle in her mid-fifties with a record shop\'s patience.' } },
    ],
    script: [
      { speakerId: 'teo', approxStartSec:   0, text: 'Tía Paz, I want to ask you something and I want you to actually listen before you laugh at me. Okay?' },
      { speakerId: 'paz', approxStartSec:   8, text: 'I promise I won\'t laugh.' },
      { speakerId: 'teo', approxStartSec:  11, text: 'If you had to pick ONE song from the last five years that you think my generation will remember in 2050 — the way your generation remembers "Smells Like Teen Spirit" — which one would it be?' },
      { speakerId: 'paz', approxStartSec:  24, text: 'That\'s not how it works, Teo. We didn\'t pick it. It picked us. We only realised in hindsight.' },
      { speakerId: 'teo', approxStartSec:  33, text: 'Okay, fair. But if you had to guess?' },
      { speakerId: 'paz', approxStartSec:  36, text: 'Honestly? I don\'t think it\'s been written yet. Mind you, the Gen X one wasn\'t "Smells Like Teen Spirit" either. It was something quieter that a lot of us only noticed ten years later. That\'s usually how it goes.' },
      { speakerId: 'teo', approxStartSec:  52, text: 'What about this: the song people stream when they can\'t sleep. That one.' },
      { speakerId: 'paz', approxStartSec:  58, text: 'That\'s a good filter. Smarter than mine. For us, it used to be whatever played when we got drunk at a party. Now it\'s what you play at 3 a.m. That\'s a generational shift in itself.' },
      { speakerId: 'teo', approxStartSec:  75, text: 'There\'s a song by a woman nobody\'s heard of — small artist, maybe twelve million plays. It\'s the whole chorus is just her repeating: "I\'m okay. I\'m okay. I\'m okay." It\'s not sad. It\'s not happy. It\'s what every one of my friends plays when they can\'t sleep. I\'m telling you — THAT\'S the one.' },
      { speakerId: 'paz', approxStartSec: 103, text: 'Hmm. You might be right. Twelve million plays and nobody\'s heard of her — that\'s a very 2020s way of being huge. I\'ll find it. I want to hear it tonight.' },
      { speakerId: 'teo', approxStartSec: 118, text: 'You\'re not laughing.' },
      { speakerId: 'paz', approxStartSec: 121, text: 'No. I promised. And honestly, if I\'d heard a song like that at twenty-three, I would have played it to death.' },
    ],
  },

  steps: [
    {
      kind: 'lead-in', title: 'Before we start', hookEmoji: '🎵',
      intro: 'Every generation thinks a certain song "defines" them — but in hindsight, it\'s often not the famous one. Today Teo tries to name the 2020s one for his generation, and his uncle Paz pushes back, then listens. Something small shifts.',
      openQuestions: [
        { id: 'li1', prompt: 'If you had to name the song that defines YOUR generation, which would it be — and why?' },
        { id: 'li2', prompt: 'Paz says: "we didn\'t pick it, it picked us". Do you agree that generational songs can only be named in hindsight?' },
        { id: 'li3', prompt: 'Teo\'s test: "the song people stream when they can\'t sleep." Is that a better filter than radio airplay or chart position?' },
      ],
    },
    {
      kind: 'vocab', title: 'Key vocabulary', intro: '10 B1+ items.',
      items: [
        { id: 'v1', word: 'a generation',             pos: 'noun',        translation: 'Una generación.',             example: 'My generation will remember…',             definition: 'all the people born around the same time' },
        { id: 'v2', word: 'in hindsight',             pos: 'phrase',      translation: 'En retrospectiva.',           example: 'We only realised in hindsight.',           definition: 'B1+ phrase: looking back on something now, with the knowledge we have now' },
        { id: 'v3', word: 'a (generational) shift',   pos: 'noun',        translation: 'Un cambio (generacional).',    example: 'That\'s a generational shift in itself.',  definition: 'a meaningful change in habits or values between generations' },
        { id: 'v4', word: 'to stream (a song)',       pos: 'verb',        translation: 'Reproducir en streaming.',    example: 'The song people stream when they can\'t sleep.', definition: 'to listen online, without downloading' },
        { id: 'v5', word: 'the chorus',               pos: 'noun',        translation: 'El estribillo.',              example: 'The whole chorus is just her repeating…', definition: 'the part of a song that repeats, usually the most memorable' },
        { id: 'v6', word: 'to play (something) to death', pos: 'phrase',  translation: 'Escuchar algo hasta el cansancio.', example: 'I would have played it to death.',       definition: 'B1+ exaggeration: to listen to something so many times you almost get tired of it' },
        { id: 'v7', word: 'mind you',                 pos: 'phrase',      translation: 'Eso sí / dicho esto.',         example: 'Mind you, the Gen X one wasn\'t "Smells Like Teen Spirit" either.', definition: 'B1+ mid-paragraph qualifier' },
        { id: 'v8', word: 'a small artist / a huge artist', pos: 'phrase', translation: 'Un/a artista pequeño/a / enorme.', example: 'Small artist, maybe twelve million plays.', definition: 'descriptors of commercial scale, not quality' },
        { id: 'v9', word: 'to push back (on something)', pos: 'phrasal-verb', translation: 'Rebatir (algo).',          example: 'His uncle pushes back, then listens.',    definition: 'to question or resist a claim before accepting part of it' },
        { id: 'v10', word: 'you might be right',      pos: 'phrase',      translation: 'Puede que tengas razón.',     example: 'You might be right.',                     definition: 'B1+ hedged concession — admits possibility without full agreement' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: '"In hindsight" means…',
          options: [
            { id: 'a', text: 'looking back, with what we know now' },
            { id: 'b', text: 'standing behind another person' },
            { id: 'c', text: 'in the back part of a house' }
          ],
          correct: 'a', explain: 'Paz says "We only realised in hindsight", which means years later.' },
        { kind: 'mcq', id: 'vq2', prompt: '"To play something to death" means to…',
          options: [
            { id: 'a', text: 'listen to it endlessly' },
            { id: 'b', text: 'break the speaker' },
            { id: 'c', text: 'ignore it' }
          ],
          correct: 'a', explain: '"To death" means "too much" here. Paz would play the song again and again.' },
        { kind: 'mcq', id: 'vq3', prompt: '"You might be right" signals…',
          options: [
            { id: 'a', text: 'that you reject the idea' },
            { id: 'b', text: 'that you agree completely' },
            { id: 'c', text: 'that you may agree' }
          ],
          correct: 'c', explain: '"Might" shows possibility. Paz is open to Teo\'s idea, but she wants to hear the song first.' },
      ],
    },
    {
      kind: 'prediction', title: 'What will you hear?', intro: 'Guess.',
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'What will Paz probably say about choosing a generational song?',
          options: [
            { id: 'a', text: 'it\'s obvious, it\'s the most famous one' },
            { id: 'b', text: 'we didn\'t pick it, it picked us — and we only realised in hindsight' },
            { id: 'c', text: 'she will refuse to answer' }
          ],
          correct: 'b', explain: 'Paz is older and looks back: her generation only understood it years later.' },
        { kind: 'mcq', id: 'p2', prompt: 'How will the conversation end?',
          options: [
            { id: 'a', text: 'they will argue angrily' },
            { id: 'b', text: 'Paz will walk out' },
            { id: 'c', text: 'Paz will agree to listen to Teo\'s song tonight — a small opening' }
          ],
          correct: 'c', explain: 'The small shift the scenario hints at.' },
      ],
    },
    {
      kind: 'gist', title: 'Listen for the big picture', intro: 'First listen.',
      listenFor: ['Paz\'s hindsight claim', 'Teo\'s "can\'t sleep" filter', 'Paz\'s last admission'],
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'What is Paz\'s main point about generational songs?',
          options: [
            { id: 'a', text: 'people understand them only years later' },
            { id: 'b', text: 'every generation shares the same song' },
            { id: 'c', text: 'they are always the best-selling songs' }
          ],
          correct: 'a', explain: 'Paz says "We didn\'t pick it. It picked us. We only realised in hindsight."' },
        { kind: 'mcq', id: 'g2', prompt: 'What test does Teo propose?',
          options: [
            { id: 'a', text: 'the song played at the Super Bowl' },
            { id: 'b', text: 'the song people stream when they can\'t sleep' },
            { id: 'c', text: 'the song with the most TikTok videos' }
          ],
          correct: 'b', explain: 'Teo says "the song people stream when they can\'t sleep. That one."' },
        { kind: 'true-false', id: 'g3', prompt: 'Teo\'s candidate song has twelve million plays but is by someone almost nobody has heard of.',
          correct: 'T', explain: '"A very 2020s way of being huge."' },
        { kind: 'mcq', id: 'g4', prompt: 'How does Paz close the conversation?',
          options: [
            { id: 'a', text: 'She says that his generation doesn\'t understand music.' },
            { id: 'b', text: 'She says that she would have loved a song like that.' },
            { id: 'c', text: 'She laughs, although she promised that she wouldn\'t.' }
          ],
          correct: 'b', explain: 'Paz says "if I\'d heard a song like that at twenty-three, I would have played it to death".' },
      ],
      allowTranscript: false,
    },
    {
      kind: 'detail', title: 'Listen for the details', intro: 'Second listen.', allowTranscript: true,
      questions: [
        { kind: 'gap-fill', id: 'd1', sentence: 'Teo asks Paz to pick a song from the last ___ years.',
          answers: ['five'], alts: [['5']], hint: 'A time window.' },
        { kind: 'mcq', id: 'd2', prompt: 'What does Paz say USED to be the filter in her generation?',
          options: [
            { id: 'a', text: 'whatever played when we got drunk at a party' },
            { id: 'b', text: 'whatever the radio played in the morning' },
            { id: 'c', text: 'whatever our parents liked' }
          ],
          correct: 'a', explain: 'Paz says "it used to be whatever played when we got drunk at a party".' },
        { kind: 'gap-fill', id: 'd3', sentence: 'The chorus of Teo\'s song is the woman repeating "I\'m ___".',
          answers: ['okay'], alts: [['OK']], hint: 'A simple two-syllable word.' },
        { kind: 'true-false', id: 'd4', prompt: 'Paz says she will NOT look for the song later.',
          correct: 'F', explain: 'She says she will find it and listen that night.' },
        { kind: 'mcq', id: 'd5', prompt: 'When Paz says "if I\'d heard a song like that at twenty-three, I would have played it to death", she is using…',
          options: [
            { id: 'a', text: 'past continuous' },
            { id: 'b', text: 'first conditional' },
            { id: 'c', text: 'third conditional' }
          ],
          correct: 'c', explain: 'If + had heard, would have played. She never heard that song at twenty-three.' },
        { kind: 'gap-fill', id: 'd6', sentence: 'Teo describes the song by a woman nobody\'s heard of — a small artist with about ___ million plays.',
          answers: ['twelve'], alts: [['12']], hint: 'The exact number Teo gives.' },
      ],
    },
    {
      kind: 'language-awareness', title: 'Notice these expressions', intro: '5 B1+ pieces.',
      chunks: [
        { id: 'c1', chunk: 'in hindsight', category: 'discourse-marker', gloss: 'En retrospectiva.', example: 'We only realised in hindsight.', notice: 'B1+ reflective phrase. Signals that the speaker\'s view relies on time having passed.' },
        { id: 'c2', chunk: 'we didn\'t X — it X-ed us', category: 'grammar-pattern', gloss: 'No fuimos nosotros los que X — fue X lo que nos eligió a nosotros.', example: 'We didn\'t pick it. It picked us.', notice: 'B1+ reversal sentence — rhetorically flips agency to make a point about chance or fate.' },
        { id: 'c3', chunk: 'that\'s a generational shift in itself', category: 'collocation', gloss: 'Eso ya es un cambio generacional en sí mismo.', example: 'Now it\'s what you play at 3 a.m. That\'s a generational shift in itself.', notice: 'B1+ meta-observation closer — labels something as evidence of a broader cultural change.' },
        { id: 'c4', chunk: 'you might be right', category: 'discourse-marker', gloss: 'Puede que tengas razón.', example: 'You might be right.', notice: 'B1+ hedged concession. Opens the door to agreement without closing it.' },
        { id: 'c5', chunk: 'if I had heard X at Y, I would have Z', category: 'grammar-pattern', gloss: 'Si hubiera escuchado X a los Y, habría Z. — condicional 3.', example: 'If I\'d heard a song like that at twenty-three, I would have played it to death.', notice: 'B1+ third conditional — a very warm way to acknowledge someone else\'s taste as plausible.' },
      ],
    },
    {
      kind: 'controlled-practice', title: 'Guided practice', intro: '7 drills.',
      activities: [
        { kind: 'gap-fill', id: 'cp1', sentence: '___ hindsight, we probably should have left earlier.',
          answers: ['In'], hint: 'B1+ reflective phrase.' },
        { kind: 'mcq', id: 'cp2', prompt: 'Which sentence uses the "we didn\'t X — it X-ed us" reversal correctly?',
          options: [
            { id: 'a', text: 'We didn\'t choose the city. We chose it.' },
            { id: 'b', text: 'We didn\'t choose the city. The city chose us.' },
            { id: 'c', text: 'We chose the city. The city chose us.' }
          ],
          correct: 'b', explain: 'The subject and the object change places: we / the city, then the city / us.' },
        { kind: 'gap-fill', id: 'cp3', sentence: 'My aunt and I ___ things differently, but she never pushes back loudly.',
          answers: ['weigh'], alts: [['see']], hint: 'B1+ decision-level verb.' },
        { kind: 'mcq', id: 'cp4', prompt: 'Which sentence uses the third conditional correctly?',
          options: [
            { id: 'a', text: 'If I would have learned Portuguese earlier, I moved.' },
            { id: 'b', text: 'If I learned Portuguese earlier, I would have moved.' },
            { id: 'c', text: 'If I\'d learned Portuguese earlier, I would have moved to Lisbon.' }
          ],
          correct: 'c', explain: '"If + had + past participle" + "would have + past participle".' },
        { kind: 'gap-fill', id: 'cp5', sentence: '"I think you might ___ right."',
          answers: ['be'], hint: 'B1+ hedged concession.' },
        { kind: 'mcq', id: 'cp6', prompt: 'Which sentence uses "in itself" correctly?',
          options: [
            { id: 'a', text: 'In itself mothers trust their teens to walk home alone.' },
            { id: 'b', text: 'Teens walking home alone is a cultural shift in itself.' },
            { id: 'c', text: 'Mothers in itself trust their teens to walk home alone.' }
          ],
          correct: 'b', explain: '"In itself" goes after the noun and means that this fact alone is important.' },
        { kind: 'gap-fill', id: 'cp7', sentence: 'If I ___ heard this song at twenty, I would have played it to death.',
          answers: ['\'d'], alts: [['had']], hint: 'Contraction / past perfect of "hear".' },
      ],
    },
    {
      kind: 'production', title: 'Now you',
      intro: '90 seconds speaking or 130 words writing.',
      mode: 'speaking',
      prompt: 'Pick one song you would nominate as "the song of my generation" — not the most famous one, the one that would survive the hindsight test. What filter would you use (the one you stream when you can\'t sleep, the one you play when you miss someone, etc.)? If you could play it to someone 20 years older, how would you introduce it? Use at least one third conditional and one "in hindsight".',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minSeconds: 90,
    },
  ],
};
