// Friendlistenings® — B1 · The reaction rates
//
// A short professional exchange between two vets at a small-animal
// clinic. Dr. Lena has just finished this year's vaccine side-effect
// report (FVRCP and FeLV for cats, DHPP for dogs) and Dr. Omar asks
// about it. One dog had a serious allergic reaction in March.
//
// Rewritten 2026-12-28 at the teacher's request: the script now carries
// the present perfect in its affirmative, negative and question forms,
// next to past simple for finished moments. Steps 6-8 are built on that
// contrast, so keep them in sync with the script.
//
// The rates are invented for the lesson; they are not clinical data.
//
// 8-step arc, ~40-minute slot.

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB1VetVaccineAdverseEffects: FLLesson = {
  id:           'b1-vet-vaccine-adverse-effects',
  title:        'The reaction rates',
  subtitle:     'Two vets talk about what has happened at the clinic this year',
  level:        'B1',
  topic:        'Veterinary vaccines · adverse effects · cats vs. dogs comparison',
  scenario:     'Dr. Lena has just finished this year\'s report on vaccine side-effects, and Dr. Omar wants to know what she has found. They compare three vaccines — FVRCP and FeLV for cats, DHPP for dogs — and talk about the one serious case, a dog that had an allergic reaction in March.',
  estimatedMin: 40,
  tags:         ['veterinary', 'health', 'science', 'present-perfect', 'past-simple'],
  createdAt:    '2026-11-30',

  cover: {
    accent: '#0d9488',
    emoji:  '🐾',
  },

  audio: {
    durationSec: 127,
    speed: 0.78,
    speakers: [
      {
        id: 'lena', displayName: 'Dr. Lena', accent: 'US', gender: 'f',
        suggestedVoice: { voiceId: 'jSezV46tOzGqoFXOm689', name: 'Shannon - American Professor', note: 'ElevenLabs professional clone · American female, middle-aged professor cadence — natural, intelligent, explains data like a real researcher. Replaces Laura (premade) which sounded too "social media".' },
      },
      {
        id: 'omar', displayName: 'Dr. Omar', accent: 'UK', gender: 'm',
        suggestedVoice: { voiceId: 'Z4PTrXjozXIfS7qbVx4X', name: 'Barny - Neutral, Measured, Professional', note: 'ElevenLabs professional clone · British male, middle-aged — neutral, measured delivery that matches Omar\'s tight follow-up questions. Replaces George (premade storyteller) which sounded declamatory.' },
      },
    ],
    script: [
      { speakerId: 'lena', approxStartSec:   0, text: 'Omar, I\'ve just finished this year\'s report on vaccine side-effects. Do you have a minute?' },
      { speakerId: 'omar', approxStartSec:   6, text: 'Sure. Have you found any problems?' },
      { speakerId: 'lena', approxStartSec:   9, text: 'No, I haven\'t. Most reactions have been mild. A short fever, or a little swelling at the injection site.' },
      { speakerId: 'omar', approxStartSec:  19, text: 'Good. Which vaccines have you compared?' },
      { speakerId: 'lena', approxStartSec:  22, text: 'Three so far. FVRCP and FeLV for cats, and DHPP for dogs.' },
      { speakerId: 'omar', approxStartSec:  31, text: 'And how have the cats done?' },
      { speakerId: 'lena', approxStartSec:  33, text: 'FVRCP has been the safest. Only three cats out of a hundred have had a reaction this year.' },
      { speakerId: 'omar', approxStartSec:  42, text: 'What about FeLV?' },
      { speakerId: 'lena', approxStartSec:  44, text: 'The rate has been higher. Seven out of a hundred. But it\'s a non-core vaccine. We only give it to cats that go outside.' },
      { speakerId: 'omar', approxStartSec:  55, text: 'I see. And the dogs?' },
      { speakerId: 'lena', approxStartSec:  57, text: 'Five out of a hundred. Most of them had a short fever, and they got better in two days.' },
      { speakerId: 'omar', approxStartSec:  66, text: 'Has the clinic had any serious cases this year?' },
      { speakerId: 'lena', approxStartSec:  69, text: 'Yes, it has. Just one. In March, a dog had an allergic reaction to DHPP.' },
      { speakerId: 'omar', approxStartSec:  79, text: 'Oh no. When did it start?' },
      { speakerId: 'lena', approxStartSec:  81, text: 'It started two hours after the shot. The owner called us, we treated him, and he went home that evening.' },
      { speakerId: 'omar', approxStartSec:  90, text: 'Have you seen him again?' },
      { speakerId: 'lena', approxStartSec:  92, text: 'Yes, I have. He came back last month for a check-up. He hasn\'t had any problems since March.' },
      { speakerId: 'omar', approxStartSec: 101, text: 'That\'s great. And have you seen any sarcomas at the injection site?' },
      { speakerId: 'lena', approxStartSec: 106, text: 'No, we haven\'t seen any this year. We saw one two years ago. If I see another one, I\'ll call you.' },
      { speakerId: 'omar', approxStartSec: 115, text: 'Thanks. Have you told the team yet?' },
      { speakerId: 'lena', approxStartSec: 118, text: 'No, I haven\'t told them yet. I only finished the report this morning.' },
      { speakerId: 'omar', approxStartSec: 123, text: 'No problem. I\'ll share the numbers with them on Monday.' },
    ],
  },

  steps: [
    // ─── Step 1 · Lead-in ─────────────────────────────────────
    {
      kind:      'lead-in',
      title:     'Before we start',
      slideIntro: "Vaccines protect cats and dogs, but a few animals have side-effects. Today two vets talk about what has happened this year.",
      intro:     'Vaccines protect cats and dogs from serious illness, but a small number of animals have side-effects after the shot. Most are mild — a short fever, a sore leg, some swelling at the injection site. Today you\'ll hear two vets talk about what has happened at their clinic this year.',
      hookEmoji: '🐾',
      openQuestions: [
        { id: 'li1', prompt: 'Have you ever vaccinated a pet (yours or a patient)? If you have, when was it, and did the animal have any reaction?' },
        { id: 'li2', prompt: 'When a pet has a side-effect after a vaccine, who should the owner call first — the vet or the pharmacy?' },
        { id: 'li3', prompt: 'If a vaccine causes a reaction in 7 out of 100 animals, is that high, low, or normal? Why?', hint: 'It depends on how serious the reaction is — not just the number.' },
      ],
    },

    // ─── Step 2 · Vocab ───────────────────────────────────────
    {
      kind:  'vocab',
      title: 'Key chunks',
      intro: 'Eight chunks for talking about vaccines and side-effects at the clinic.',
      items: [
        { id: 'v1', word: 'a vaccine',                    pos: 'noun',      translation: 'Una vacuna — la preparación que se da para prevenir una enfermedad.',                                   example: 'FVRCP is a vaccine for cats.',                             definition: 'a medical preparation that protects against a disease' },
        { id: 'v2', word: 'a side-effect / adverse effect', pos: 'noun',    translation: 'Un efecto secundario — una reacción no deseada después de un medicamento o vacuna.',                    example: 'Most side-effects are mild.',                              definition: 'an unwanted reaction to a medicine or vaccine' },
        { id: 'v3', word: 'the injection site',           pos: 'noun',      translation: 'El lugar donde se puso la inyección (típicamente en la piel).',                                         example: 'A little swelling at the injection site.',                 definition: 'the place on the body where a shot was given' },
        { id: 'v4', word: 'mild (vs serious)',            pos: 'adjective', translation: 'Suave / leve. Lo opuesto de "serious" (grave).',                                                        example: 'Most reactions have been mild.',             definition: 'light, not severe' },
        { id: 'v5', word: 'swelling',                     pos: 'noun',      translation: 'Hinchazón — cuando una parte del cuerpo se pone más grande por una reacción.',                          example: 'A little swelling is common after a shot.',                        definition: 'a part of the body becoming larger because of a reaction' },
        { id: 'v6', word: 'an allergic reaction',         pos: 'noun',      translation: 'Una reacción alérgica — el sistema inmune responde más fuerte de lo normal.',                            example: 'In March, a dog had an allergic reaction.',                  definition: 'when the immune system reacts strongly to something' },
        { id: 'v7', word: 'a core vaccine (vs non-core)', pos: 'noun',      translation: 'Una vacuna "core" es la que se da a TODOS los animales. Una "non-core" solo a algunos (según riesgo).', example: 'FeLV is a non-core vaccine — only for cats that go outside.', definition: 'a vaccine every animal should have (core), vs. one only for some animals' },
        { id: 'v8', word: 'a sarcoma',                    pos: 'noun',      translation: 'Un sarcoma — un tipo de tumor. En gatos puede aparecer raramente en el sitio de inyección.',              example: 'Have you seen any sarcomas this year?',                     definition: 'a type of tumour; a rare risk at feline injection sites' },
      ],
      quiz: [
        {
          kind: 'mcq',
          id: 'vq1',
          prompt: '"Most reactions have been mild" means the side-effects were usually…',
          options: [
            { id: 'a', text: 'light — not severe' },
            { id: 'b', text: 'long-lasting — many months' },
            { id: 'c', text: 'only in older animals' },
            { id: 'd', text: 'very dangerous' }
          ],
          correct: 'a',
          explain: '"Mild" = light / not severe. The opposite is "serious".',
        },
        {
          kind: 'mcq',
          id: 'vq2',
          prompt: '"FeLV is a non-core vaccine" means it is given to…',
          options: [
            { id: 'a', text: 'only kittens under six months old' },
            { id: 'b', text: 'only dogs, and never to cats' },
            { id: 'c', text: 'only cats at risk, like outdoor cats' },
            { id: 'd', text: 'every cat, with no exceptions' }
          ],
          correct: 'c',
          explain: 'A "core" vaccine goes to every animal. A "non-core" is optional and based on lifestyle or risk.',
        },
        {
          kind: 'mcq',
          id: 'vq3',
          prompt: '"A little swelling at the injection site" means…',
          options: [
            { id: 'a', text: 'there is some bleeding from the animal\'s mouth' },
            { id: 'b', text: 'the animal is much thinner than it was before' },
            { id: 'c', text: 'the whole body of the animal is bigger than normal' },
            { id: 'd', text: 'the place where the needle went in is a bit bigger' }
          ],
          correct: 'd',
          explain: '"Injection site" = the exact spot on the skin where the shot was given. "Swelling" there is a common mild reaction.',
        },
      ],
    },

    // ─── Step 3 · Prediction ─────────────────────────────────
    {
      kind:  'prediction',
      title: 'What will you hear?',
      intro: 'Lena has a new report. Guess how the conversation will go.',
      questions: [
        {
          kind: 'mcq',
          id: 'p1',
          prompt: 'What will Lena\'s report compare?',
          options: [
            { id: 'a', text: 'Which vaccine her patients prefer' },
            { id: 'b', text: 'Prices of three vaccines' },
            { id: 'c', text: 'The time it takes to give each vaccine' },
            { id: 'd', text: 'Side-effect rates for three vaccines — two for cats and one for dogs' }
          ],
          correct: 'd',
        },
        {
          kind: 'mcq',
          id: 'p2',
          prompt: 'Which vaccine will probably have the HIGHEST reaction rate?',
          options: [
            { id: 'a', text: 'FVRCP (cat core)' },
            { id: 'b', text: 'All the same' },
            { id: 'c', text: 'FeLV (cat non-core)' },
            { id: 'd', text: 'DHPP (dog)' }
          ],
          correct: 'c',
        },
        {
          kind: 'mcq',
          id: 'p3',
          prompt: 'Will there be any SERIOUS cases this year?',
          options: [
            { id: 'a', text: 'Only one or two' },
            { id: 'b', text: 'None at all' },
            { id: 'c', text: 'Many — at least ten' },
            { id: 'd', text: 'The number will stay secret' }
          ],
          correct: 'a',
        },
      ],
    },

    // ─── Step 4 · Gist ───────────────────────────────────────
    {
      kind:      'gist',
      title:     'Listen for the gist',
      intro:     'Listen to the whole conversation ONCE without pausing. Catch the big picture.',
      listenFor: [
        'Which vaccine has the highest reaction rate',
        'Which vaccine has the lowest',
        'What happened to the one serious case',
      ],
      allowTranscript: false,
      questions: [
        {
          kind: 'mcq',
          id: 'g1',
          prompt: 'Which vaccine had the lowest reaction rate?',
          options: [
            { id: 'a', text: 'DHPP — 5 out of 100 dogs' },
            { id: 'b', text: 'FVRCP — only 3 out of 100 cats' },
            { id: 'c', text: 'They were all the same' },
            { id: 'd', text: 'FeLV — 7 out of 100 cats' }
          ],
          correct: 'b', explain: 'Lena says "FVRCP has been the safest. Only three cats out of a hundred have had a reaction this year."',
        },
        {
          kind: 'mcq',
          id: 'g2',
          prompt: 'What happened to the dog with the serious reaction?',
          options: [
            { id: 'a', text: 'The dog did not recover' },
            { id: 'b', text: 'The dog went home the same day' },
            { id: 'c', text: 'The dog needed surgery' },
            { id: 'd', text: 'The dog was hospitalised for a week' }
          ],
          correct: 'b', explain: 'Lena says "We treated him, and he went home that evening."',
        },
        {
          kind:    'true-false',
          id:      'g3',
          prompt:  'Lena has seen sarcomas at the injection site this year.',
          correct: 'F',
          explain: 'She says "No, we haven\'t seen any this year." The last one was two years ago.',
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
          sentence: 'Most reactions have been mild: a short ___, or a little swelling at the injection site.',
          answers:  ['fever'],
        },
        {
          kind:     'gap-fill',
          id:       'd2',
          sentence: 'With FeLV, ___ cats out of a hundred have had a reaction.',
          answers: ['seven'], alts: [['7']],
        },
        {
          kind: 'mcq',
          id: 'd3',
          prompt: 'Why does Lena say FeLV is a non-core vaccine?',
          options: [
            { id: 'a', text: 'Because it is a very old vaccine' },
            { id: 'b', text: 'Because only outdoor cats need it' },
            { id: 'c', text: 'Because only kittens receive it' },
            { id: 'd', text: 'Because it is cheaper than the others' }
          ],
          correct: 'b', explain: 'Lena says "We only give it to cats that go outside."',
        },
        {
          kind:     'gap-fill',
          id:       'd4',
          sentence: 'The dog\'s allergic reaction started ___ hours after the shot.',
          answers:  ['two'], alts: [['2']],
        },
        {
          kind: 'mcq',
          id: 'd5',
          prompt: 'What do we know about the dog since March?',
          options: [
            { id: 'a', text: 'He has had two more reactions' },
            { id: 'b', text: 'He has moved to another clinic' },
            { id: 'c', text: 'Nobody has seen him again' },
            { id: 'd', text: 'He has been well since then' }
          ],
          correct: 'd', explain: 'Lena says "He hasn\'t had any problems since March."',
        },
        {
          kind:    'true-false',
          id:      'd6',
          prompt:  'The clinic has never had a sarcoma case.',
          correct: 'F',
          explain: 'Lena says "We saw one two years ago." They haven\'t seen any THIS year.',
        },
        {
          kind: 'mcq',
          id: 'd7',
          prompt: 'What does the team know about the report?',
          options: [
            { id: 'a', text: 'Nothing yet — Omar will tell them on Monday' },
            { id: 'b', text: 'Everything — Lena told them this morning' },
            { id: 'c', text: 'Only the numbers for the dogs' },
            { id: 'd', text: 'Only the story of the serious case' }
          ],
          correct: 'a', explain: 'Lena says "I haven\'t told them yet", and Omar offers to share the numbers on Monday.',
        },
      ],
    },

    // ─── Step 6 · Language Awareness ─────────────────────────
    {
      kind:  'language-awareness',
      title: 'Present perfect: yes, no and questions',
      intro: 'Lena and Omar use the present perfect in three forms. Look at each one, then see when they change to the past simple.',
      chunks: [
        {
          id:       'c1',
          chunk:    '(+) have / has + past participle',
          category: 'grammar-pattern',
          gloss:    'Forma afirmativa — algo que ha pasado en un período que todavía no termina',
          example:  'Most reactions have been mild. · FVRCP has been the safest.',
          notice:   'I / you / we / they + have. He / she / it + has. Then the past participle: finish → finished, be → been, have → had. In speech we make it short: "I\'ve just finished", "it\'s been safe".',
        },
        {
          id:       'c2',
          chunk:    '(–) haven\'t / hasn\'t + past participle',
          category: 'grammar-pattern',
          gloss:    'Forma negativa — algo que no ha pasado hasta ahora',
          example:  'We haven\'t seen any this year. · He hasn\'t had any problems since March.',
          notice:   'Put "not" after have / has: have not → haven\'t, has not → hasn\'t. The past participle does not change. Add "yet" at the end when you still expect it to happen: "I haven\'t told them yet."',
        },
        {
          id:       'c3',
          chunk:    '(?) Have / Has + subject + past participle?',
          category: 'grammar-pattern',
          gloss:    'Forma interrogativa — preguntar si algo ha pasado, y responder corto',
          example:  'Have you seen him again? — Yes, I have. · Has the clinic had any serious cases? — Yes, it has.',
          notice:   'Have / has moves before the subject. Do not use "do" or "did" here. Short answers repeat have / has: "Yes, I have." / "No, I haven\'t." With a question word, it goes first: "Which vaccines have you compared?"',
        },
        {
          id:       'c4',
          chunk:    'present perfect → past simple',
          category: 'grammar-pattern',
          gloss:    'Primero la noticia (present perfect), después el detalle de cuándo o cómo pasó (past simple)',
          example:  'We haven\'t seen any this year. We saw one two years ago.',
          notice:   'Time still open (this year, so far, yet, since March) → present perfect. Time finished (in March, last month, two years ago) → past simple. Omar asks "Have you seen him again?", and Lena gives the detail: "He came back last month."',
        },
      ],
    },

    // ─── Step 7 · Controlled Practice ────────────────────────
    {
      kind:  'controlled-practice',
      title: 'Guided practice',
      intro: 'Affirmative, negative, question — and then choose between present perfect and past simple.',
      activities: [
        {
          kind:     'gap-fill',
          id:       'cp1',
          sentence: 'FVRCP ___ been the safest vaccine this year.',
          answers:  ['has'], alts: [['\'s']],
          hint:     'Affirmative. Look at the subject: one vaccine.',
        },
        {
          kind:     'gap-fill',
          id:       'cp2',
          sentence: 'Two cats ___ had a reaction so far this month.',
          answers:  ['have'], alts: [['\'ve']],
          hint:     'Affirmative. Look at the subject: more than one.',
        },
        {
          kind:     'gap-fill',
          id:       'cp3',
          sentence: 'Good news! The dog ___ had any problems since March.',
          answers:  ['hasn\'t'], alts: [['has not']],
          hint:     'Negative form. The word "any" helps you.',
        },
        {
          kind: 'mcq',
          id: 'cp4',
          prompt: 'Which negative sentence is correct?',
          options: [
            { id: 'a', text: 'We didn\'t have told the owner yet.' },
            { id: 'b', text: 'We haven\'t tell the owner yet.' },
            { id: 'c', text: 'We haven\'t told the owner yet.' },
            { id: 'd', text: 'We hasn\'t told the owner yet.' }
          ],
          correct: 'c',
          explain: '"We" takes haven\'t, and then you need the past participle: tell → told.',
        },
        {
          kind:     'gap-fill',
          id:       'cp5',
          sentence: '"___ Omar read the report yet?" — "No, he ___."',
          answers:  ['has', 'hasn\'t'], alts: [[], ['has not']],
          hint:     'A question and its short answer. Look at the subject.',
        },
        {
          kind: 'mcq',
          id: 'cp6',
          prompt: 'You want to know about this year, and the year is not finished. Which question is correct?',
          options: [
            { id: 'a', text: 'Have you seen any serious cases this year?' },
            { id: 'b', text: 'Did you seen any serious cases this year?' },
            { id: 'c', text: 'Do you have see any serious cases this year?' },
            { id: 'd', text: 'You have saw any serious cases this year?' }
          ],
          correct: 'a',
          explain: 'Have + subject + past participle. No "do" or "did", and see → seen.',
        },
        {
          kind: 'mcq',
          id: 'cp7',
          prompt: 'Complete the detail: "We\'ve had one serious case this year. It ___ in March."',
          options: [
            { id: 'a', text: 'has happened' },
            { id: 'b', text: 'happens' },
            { id: 'c', text: 'has happen' },
            { id: 'd', text: 'happened' }
          ],
          correct: 'd',
          explain: '"In March" is a finished time, so use the past simple.',
        },
        {
          kind: 'mcq',
          id: 'cp8',
          prompt: 'Complete the news: "I ___ three cats so far today, and there are two more this afternoon."',
          options: [
            { id: 'a', text: 'vaccinated' },
            { id: 'b', text: '\'ve vaccinated' },
            { id: 'c', text: 'did vaccinate' },
            { id: 'd', text: 'was vaccinating' }
          ],
          correct: 'b',
          explain: '"So far today" means the day is still open, so use the present perfect.',
        },
      ],
    },

    // ─── Step 8 · Production ─────────────────────────────────
    {
      kind:         'production',
      title:        'Now you',
      intro:        'You are the vet now. Tell a colleague about your year at work — with animals, or in your own job. First give the news, then the details.',
      mode:         'speaking',
      prompt:       'Record 60 seconds. Include: (1) two things you have done this year, (2) one thing you haven\'t done yet, (3) one detail with a finished time, like "in March" or "last week", (4) one question for your colleague that starts with "Have you…?".',
      targetChunks: ['c1', 'c2', 'c3', 'c4'],
      minSeconds:   60,
    },
  ],
};
