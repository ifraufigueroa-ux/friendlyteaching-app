// Friendlistenings® — B1 · The reaction rates
//
// A short, ~2-minute professional exchange between two vets at a
// small-animal clinic. Dr. Lena, a veterinarian who tracks the
// clinic's vaccine-safety numbers, walks Dr. Omar through this year's
// adverse-effect rates for three common pet vaccines — FVRCP and
// FeLV for cats, DHPP for dogs. The numbers are mostly mild; the one
// serious case this year was an allergic reaction to DHPP in a dog
// that recovered the same evening.
//
// Register is clean B1 — short sentences, concrete nouns, comparatives
// ("higher than", "the safest"), proportions ("three out of a hundred"),
// present perfect with "this year", and a first conditional for
// commitment ("if I see one, I'll call you"). No hedging, no cleft
// openers, no mixed conditionals — those live in the B1+ lessons.
//
// Targeted at vet-researcher students who want to talk about
// comparative safety data in English. Specialist vocabulary is
// introduced gently: injection site, allergic reaction, sarcoma
// (glossed as "a type of tumour"), core vs. non-core vaccine.
//
// 8-step arc, ~35-minute slot:
//   1. Lead-in     · 3 min — vaccines keep pets safe; side-effects exist
//   2. Vocab       · 6 min — 8 veterinary chunks + 3 checks
//   3. Prediction  · 2 min — who will say what?
//   4. Gist        · 5 min — the big picture
//   5. Detail      · 8 min — specific rates, cases, commitments
//   6. Awareness   · 5 min — 4 B1 patterns (comparatives, proportions,
//                            present perfect, first conditional)
//   7. Controlled  · 4 min — reuse the chunks
//   8. Production  · 60 s speaking — talk about one side-effect you saw

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB1VetVaccineAdverseEffects: FLLesson = {
  id:           'b1-vet-vaccine-adverse-effects',
  title:        'The reaction rates',
  subtitle:     'Two vets compare vaccine side-effects at the clinic',
  level:        'B1',
  topic:        'Veterinary vaccines · adverse effects · cats vs. dogs comparison',
  scenario:     'Dr. Lena shares this year\'s vaccine side-effect numbers with Dr. Omar. She compares three vaccines — FVRCP and FeLV for cats, DHPP for dogs — and explains why FeLV sits a little higher than FVRCP, and how the one serious case this year was a dog with an allergic reaction to DHPP that recovered the same evening.',
  estimatedMin: 35,
  tags:         ['veterinary', 'health', 'science', 'comparatives', 'present-perfect'],
  createdAt:    '2026-11-30',

  cover: {
    accent: '#0d9488',
    emoji:  '🐾',
  },

  audio: {
    durationSec: 119,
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
      { speakerId: 'lena', approxStartSec:   0, text: 'Omar, I pulled this year\'s numbers on vaccine side-effects. Have a minute?' },
      { speakerId: 'omar', approxStartSec:   8, text: 'Yes, go ahead.' },
      { speakerId: 'lena', approxStartSec:  11, text: 'I compared three vaccines — FVRCP and FeLV for cats, DHPP for dogs. Mild cases only for now.' },
      { speakerId: 'omar', approxStartSec:  22, text: 'What counts as mild for you?' },
      { speakerId: 'lena', approxStartSec:  26, text: 'A short fever for a day. A little swelling at the injection site. The animal is tired but still eating.' },
      { speakerId: 'omar', approxStartSec:  36, text: 'OK. What did you see?' },
      { speakerId: 'lena', approxStartSec:  39, text: 'FVRCP is the safest. Only three cats out of a hundred had any reaction.' },
      { speakerId: 'omar', approxStartSec:  47, text: 'And FeLV?' },
      { speakerId: 'lena', approxStartSec:  49, text: 'Higher — seven out of a hundred. Mostly swelling. Nothing serious.' },
      { speakerId: 'omar', approxStartSec:  57, text: 'DHPP?' },
      { speakerId: 'lena', approxStartSec:  59, text: 'Five out of a hundred for dogs. A short fever, a sore leg. All better in two days.' },
      { speakerId: 'omar', approxStartSec:  69, text: 'So FeLV has the highest rate this year.' },
      { speakerId: 'lena', approxStartSec:  75, text: 'Yes, but it\'s a non-core vaccine. We only give it to cats that go outside. We give fewer of them overall.' },
      { speakerId: 'omar', approxStartSec:  87, text: 'Any serious cases?' },
      { speakerId: 'lena', approxStartSec:  90, text: 'Only one. A dog had an allergic reaction to DHPP two hours after the shot. We treated him and he was home that evening.' },
      { speakerId: 'omar', approxStartSec: 104, text: 'And sarcomas at the injection site?' },
      { speakerId: 'lena', approxStartSec: 108, text: 'None this year. If I see one, I\'ll call you.' },
      { speakerId: 'omar', approxStartSec: 114, text: 'Thanks. I\'ll share the numbers with the team on Monday.' },
    ],
  },

  steps: [
    // ─── Step 1 · Lead-in ─────────────────────────────────────
    {
      kind:      'lead-in',
      title:     'Before we start',
      intro:     'Vaccines protect cats and dogs from serious illness, but a small number of animals have side-effects after the shot. Most are mild — a short fever, a sore leg, some swelling at the injection site. Today you\'ll hear two vets compare the rates for three common pet vaccines this year.',
      hookEmoji: '🐾',
      openQuestions: [
        { id: 'li1', prompt: 'Have you ever vaccinated a pet (yours or a patient)? Did the animal have any reaction?' },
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
        { id: 'v4', word: 'mild (vs serious)',            pos: 'adjective', translation: 'Suave / leve. Lo opuesto de "serious" (grave).',                                                        example: 'Mild cases only — a short fever, a sore leg.',             definition: 'light, not severe' },
        { id: 'v5', word: 'swelling',                     pos: 'noun',      translation: 'Hinchazón — cuando una parte del cuerpo se pone más grande por una reacción.',                          example: 'Mostly swelling. Nothing serious.',                        definition: 'a part of the body becoming larger because of a reaction' },
        { id: 'v6', word: 'an allergic reaction',         pos: 'noun',      translation: 'Una reacción alérgica — el sistema inmune responde más fuerte de lo normal.',                            example: 'A dog had an allergic reaction to DHPP.',                  definition: 'when the immune system reacts strongly to something' },
        { id: 'v7', word: 'a core vaccine (vs non-core)', pos: 'noun',      translation: 'Una vacuna "core" es la que se da a TODOS los animales. Una "non-core" solo a algunos (según riesgo).', example: 'FeLV is a non-core vaccine — only for cats that go outside.', definition: 'a vaccine every animal should have (core), vs. one only for some animals' },
        { id: 'v8', word: 'a sarcoma',                    pos: 'noun',      translation: 'Un sarcoma — un tipo de tumor. En gatos puede aparecer raramente en el sitio de inyección.',              example: 'Any sarcomas at the injection site?',                     definition: 'a type of tumour; a rare risk at feline injection sites' },
      ],
      quiz: [
        {
          kind: 'mcq',
          id: 'vq1',
          prompt: '"Mild cases only" means the side-effects are…',
          options: [
            { id: 'a', text: 'very dangerous' },
            { id: 'b', text: 'light — not severe' },
            { id: 'c', text: 'long-lasting — many months' },
            { id: 'd', text: 'only in older animals' },
          ],
          correct: 'b',
          explain: '"Mild" = light / not severe. The opposite is "serious".',
        },
        {
          kind: 'mcq',
          id: 'vq2',
          prompt: '"FeLV is a non-core vaccine" means it is given to…',
          options: [
            { id: 'a', text: 'every cat, no exceptions' },
            { id: 'b', text: 'only some cats, based on risk (for example, outdoor cats)' },
            { id: 'c', text: 'only kittens under six months' },
            { id: 'd', text: 'only dogs, not cats' },
          ],
          correct: 'b',
          explain: 'A "core" vaccine goes to every animal. A "non-core" is optional and based on lifestyle or risk.',
        },
        {
          kind: 'mcq',
          id: 'vq3',
          prompt: '"A little swelling at the injection site" means…',
          options: [
            { id: 'a', text: 'the animal\'s whole body is swollen' },
            { id: 'b', text: 'the spot on the skin where the shot went in is a bit bigger than normal' },
            { id: 'c', text: 'there is bleeding from the mouth' },
            { id: 'd', text: 'the animal is thinner than before' },
          ],
          correct: 'b',
          explain: '"Injection site" = the exact spot on the skin where the shot was given. "Swelling" there is a common mild reaction.',
        },
      ],
    },

    // ─── Step 3 · Prediction ─────────────────────────────────
    {
      kind:  'prediction',
      title: 'What will you hear?',
      intro: 'Lena has the numbers. Guess how the conversation will go.',
      questions: [
        {
          kind: 'mcq',
          id: 'p1',
          prompt: 'What will Lena compare?',
          options: [
            { id: 'a', text: 'Prices of three vaccines' },
            { id: 'b', text: 'Side-effect rates for three vaccines — two for cats and one for dogs' },
            { id: 'c', text: 'The time it takes to give each vaccine' },
            { id: 'd', text: 'Which vaccine her patients prefer' },
          ],
          correct: 'b',
        },
        {
          kind: 'mcq',
          id: 'p2',
          prompt: 'Which vaccine will probably have the HIGHEST reaction rate?',
          options: [
            { id: 'a', text: 'FVRCP (cat core)' },
            { id: 'b', text: 'FeLV (cat non-core)' },
            { id: 'c', text: 'DHPP (dog)' },
            { id: 'd', text: 'All the same' },
          ],
          correct: 'b',
        },
        {
          kind: 'mcq',
          id: 'p3',
          prompt: 'Will there be any SERIOUS cases this year?',
          options: [
            { id: 'a', text: 'Many — at least ten' },
            { id: 'b', text: 'Only one or two' },
            { id: 'c', text: 'None at all' },
            { id: 'd', text: 'The number will stay secret' },
          ],
          correct: 'b',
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
            { id: 'a', text: 'FVRCP — only 3 out of 100 cats' },
            { id: 'b', text: 'FeLV — 7 out of 100 cats' },
            { id: 'c', text: 'DHPP — 5 out of 100 dogs' },
            { id: 'd', text: 'They were all the same' },
          ],
          correct: 'a',
        },
        {
          kind: 'mcq',
          id: 'g2',
          prompt: 'How did the one serious case end?',
          options: [
            { id: 'a', text: 'The dog was fine the same evening' },
            { id: 'b', text: 'The dog needed surgery' },
            { id: 'c', text: 'The dog was hospitalised for a week' },
            { id: 'd', text: 'The dog did not recover' },
          ],
          correct: 'a',
        },
        {
          kind:    'true-false',
          id:      'g3',
          prompt:  'Lena has seen sarcomas at the injection site this year.',
          correct: 'F',
          explain: 'She says "None this year" when Omar asks about sarcomas.',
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
          sentence: 'For Lena, a mild case is a short ___ for a day, a little swelling, but the animal is still eating.',
          answers:  ['fever'],
        },
        {
          kind:     'gap-fill',
          id:       'd2',
          sentence: 'FVRCP had ___ cats out of a hundred with a reaction.',
          answers:  ['three', '3'],
          alts:     [['three'], ['3']],
        },
        {
          kind:     'gap-fill',
          id:       'd3',
          sentence: 'FeLV had ___ cats out of a hundred — mostly swelling.',
          answers:  ['seven', '7'],
          alts:     [['seven'], ['7']],
        },
        {
          kind: 'mcq',
          id: 'd4',
          prompt: 'Why does Lena say FeLV is a non-core vaccine?',
          options: [
            { id: 'a', text: 'Because it is very old' },
            { id: 'b', text: 'Because they only give it to cats that go outside' },
            { id: 'c', text: 'Because it is cheaper than the others' },
            { id: 'd', text: 'Because only kittens receive it' },
          ],
          correct: 'b',
        },
        {
          kind: 'mcq',
          id: 'd5',
          prompt: 'When the dog had the allergic reaction to DHPP, how long AFTER the shot did it happen?',
          options: [
            { id: 'a', text: 'A few minutes after' },
            { id: 'b', text: 'Two hours after' },
            { id: 'c', text: 'The next morning' },
            { id: 'd', text: 'A week after' },
          ],
          correct: 'b',
        },
        {
          kind:    'true-false',
          id:      'd6',
          prompt:  'Lena promises to call Omar if she sees a sarcoma this year.',
          correct: 'T',
          explain: '"If I see one, I\'ll call you." First conditional for a clear commitment.',
        },
        {
          kind:     'gap-fill',
          id:       'd7',
          sentence: 'Omar will share the numbers with the team on ___.',
          answers:  ['Monday'],
          alts:     [['monday']],
        },
      ],
    },

    // ─── Step 6 · Language Awareness ─────────────────────────
    {
      kind:  'language-awareness',
      title: 'Notice these patterns',
      intro: 'Four B1 patterns that make this conversation easy to follow.',
      chunks: [
        {
          id:       'c1',
          chunk:    'X out of a hundred',
          category: 'collocation',
          gloss:    'X de cada cien — una proporción, no un porcentaje',
          example:  '"Only three cats out of a hundred had any reaction."',
          notice:   'Natural B1 way to talk about rates without saying "percent". "Three out of a hundred" is the same as "3%", but it sounds friendlier and more spoken. You can also use "ten out of fifty", "one out of ten", etc.',
        },
        {
          id:       'c2',
          chunk:    'the safest / the highest / the lowest + noun',
          category: 'grammar-pattern',
          gloss:    'El superlativo con "the + -est" para la posición #1',
          example:  '"FVRCP is the safest." · "FeLV has the highest rate this year."',
          notice:   'Short adjectives take "-est" (safe → the safest; high → the highest; low → the lowest). Use the superlative when you want to point at ONE item in a group of three or more.',
        },
        {
          id:       'c3',
          chunk:    'present perfect with "only" / "this year"',
          category: 'grammar-pattern',
          gloss:    'Present perfect para contar algo que pasó dentro de un período que todavía sigue (este año)',
          example:  '"Only one case this year." · "We\'ve already lost one drive this quarter." (from a related lesson)',
          notice:   'Use the present perfect when the time period (this year, this week, today) is still open. "I saw one last year" (finished time → past simple); "I\'ve seen one this year" (open time → present perfect).',
        },
        {
          id:       'c4',
          chunk:    'If I see X, I\'ll Y',
          category: 'grammar-pattern',
          gloss:    'Primer condicional — compromiso o promesa realista',
          example:  '"If I see a sarcoma, I\'ll call you."',
          notice:   'First conditional: "If + present simple, will + base verb". Use it for realistic future situations — a promise, a plan, a commitment. Not a wish, not a dream.',
        },
      ],
    },

    // ─── Step 7 · Controlled Practice ────────────────────────
    {
      kind:  'controlled-practice',
      title: 'Guided practice',
      intro: 'Reuse the chunks in short tasks.',
      activities: [
        {
          kind:     'gap-fill',
          id:       'cp1',
          sentence: '"Only four cats ___ ___ ___ hundred had swelling at the injection site."',
          answers:  ['out', 'of', 'a'],
          hint:     'Proportion — not percent.',
        },
        {
          kind: 'mcq',
          id: 'cp2',
          prompt: 'Which sentence uses the superlative correctly?',
          options: [
            { id: 'a', text: 'This vaccine is more safer than the others.' },
            { id: 'b', text: 'This vaccine is the most safe one.' },
            { id: 'c', text: 'This vaccine is the safest of the three.' },
            { id: 'd', text: 'This vaccine is safer than the all.' },
          ],
          correct: 'c',
          explain: 'Short adjectives like "safe" take "the + -est": the safest.',
        },
        {
          kind:     'gap-fill',
          id:       'cp3',
          sentence: '"We ___ seen only one allergic reaction this year."',
          answers:  ['have', '\'ve'],
          alts:     [['have'], ['\'ve']],
          hint:     'Present perfect — the year is still open.',
        },
        {
          kind: 'mcq',
          id: 'cp4',
          prompt: 'Which sentence is a first conditional?',
          options: [
            { id: 'a', text: 'If I saw a sarcoma, I would call you.' },
            { id: 'b', text: 'If I see a sarcoma, I will call you.' },
            { id: 'c', text: 'If I had seen a sarcoma, I would have called you.' },
            { id: 'd', text: 'If I will see a sarcoma, I call you.' },
          ],
          correct: 'b',
          explain: 'First conditional = real, realistic future: "If + present simple, will + base verb".',
        },
        {
          kind:     'gap-fill',
          id:       'cp5',
          sentence: '"FeLV had ___ highest reaction rate of the three vaccines this year."',
          answers:  ['the'],
          hint:     'Superlative needs this before it.',
        },
      ],
    },

    // ─── Step 8 · Production ─────────────────────────────────
    {
      kind:         'production',
      title:        'Now you',
      intro:        'Think of one time an animal had a side-effect from a vaccine or a medicine — at your clinic, your home, or a story you heard. Record 60 seconds explaining it simply and clearly.',
      mode:         'speaking',
      prompt:       'Record 60 seconds. Cover: (1) which animal it was (species, age), (2) the vaccine or medicine, (3) what the side-effect looked like (fever, swelling, etc.), (4) was it mild or serious, (5) what you did next. Use at least 2 of: "X out of a hundred", "the safest / the highest", present perfect with "this year", "If X, I\'ll Y".',
      targetChunks: ['c1', 'c2', 'c3', 'c4'],
      minSeconds:   60,
    },
  ],
};
