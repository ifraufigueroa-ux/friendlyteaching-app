// Friendlistenings® — B2+ · The two-price park
//
// A ~2:40 café debate between Camila, a Chilean environmental economist
// who consults for CONAF on fee structures, and Ben, an American
// visitor who just paid five times what she paid at Torres del Paine.
// The conversation is deliberately a disagreement in good faith — Ben
// isn't angry, he's puzzled; Camila defends dual pricing without
// dismissing his concern. Students hear a worked example of how to
// argue, concede, and push back at register.
//
// Dual pricing is the practice of charging foreigners more than
// nationals or residents to enter protected areas: Torres del Paine
// (~CLP $21,000 nationals vs ~US$45 foreigners), Rapa Nui, Galápagos
// ($100 vs $6), Machu Picchu, many East African parks. The lesson
// doesn't pretend to resolve the ethics — it gives the student two
// defensible positions and lets them pick in the production step.
//
// Register: natural B2+ opinion exchange — three-way hedging, cleft
// for contrast, "insofar as" scope subordinator, polite concession,
// nominalisation ("the economic case for dual pricing", "the
// carrying capacity of the site").
//
// 8-step arc, ~55-minute slot:
//   1. Lead-in     · 5 min  — personal angle + ethical framing
//                             + collapsible sources block
//   2. Vocab       · 9 min  — 10 items (5 policy/economics + 5
//                             register moves for debate)
//   3. Prediction  · 3 min  — what will Camila concede? what won't she?
//   4. Gist        · 6 min  — the three-part defence Camila offers
//   5. Detail      · 12 min — specific numbers, mechanisms, failure modes
//   6. Awareness   · 8 min  — 5 C1 chunks (concede-then-pivot, cleft,
//                             "insofar as", three-way hedge, nominalisation)
//   7. Controlled  · 6 min  — reuse in short rewrites
//   8. Production  · 6 min  — 90-sec speaking: pick a side, defend it

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB2PlusDualPricingNationalParks: FLLesson = {
  id:           'b2plus-dual-pricing-national-parks',
  title:        'The two-price park',
  subtitle:     'A Chilean economist and an American visitor disagree in good faith',
  level:        'B2+',
  topic:        'Conservation economics · tourism ethics · dual pricing of public goods',
  scenario:     'Ben, an American tourist who just paid five times what Chileans pay at Torres del Paine, sits down with Camila, a Chilean environmental economist who advises CONAF on park fees. They disagree, but neither is trying to win.',
  estimatedMin: 55,
  tags:         ['ethics', 'policy', 'tourism', 'critical-thinking', 'hedging', 'concession', 'nominalisation'],
  createdAt:    '2026-12-15',

  cover: {
    accent: '#0F766E',
    emoji:  '🏔️',
  },

  references: [
    {
      citation: 'Lindberg, K. (2001). Economic impacts of ecotourism. In The Encyclopedia of Ecotourism (D. B. Weaver, ed.), CABI, 363-377.',
      note:     'Foundational chapter on how price-discrimination in protected areas captures tourist surplus for conservation — the "economic case" Camila leads with in the dialogue.',
    },
    {
      citation: 'Alpízar, F. (2006). The pricing of protected areas in nature-based tourism: A local perspective. Ecological Economics, 56(2), 294-307.',
      url:      'https://doi.org/10.1016/j.ecolecon.2005.02.005',
      note:     'Field study from Costa Rica showing resident willingness-to-pay is a small fraction of tourist willingness-to-pay — the empirical anchor for Camila\'s "two different demand curves" line.',
    },
    {
      citation: 'Chase, L. C., Lee, D. R., Schulze, W. D., & Anderson, D. J. (1998). Ecotourism demand and differential pricing of national park access in Costa Rica. Land Economics, 74(4), 466-482.',
      url:      'https://doi.org/10.2307/3146879',
      note:     'The paper most often cited as showing that differential pricing increases total park revenue without substantially reducing international visitation.',
    },
    {
      citation: 'Van Sickle, K., & Eagles, P. F. J. (1998). Budgets, pricing policies and user fees in Canadian parks\' tourism. Tourism Management, 19(3), 225-235.',
      url:      'https://doi.org/10.1016/S0261-5177(98)00014-4',
      note:     'Comparative look at how Northern-Hemisphere parks price residents vs non-residents — Ben\'s reference point when he says "but in Yosemite I pay the same as everyone".',
    },
    {
      citation: 'Baral, N., Stern, M. J., & Bhattarai, R. (2008). Contingent valuation of ecotourism in Annapurna conservation area, Nepal: Implications for sustainable park finance and local development. Ecological Economics, 66(2-3), 218-227.',
      url:      'https://doi.org/10.1016/j.ecolecon.2008.02.004',
      note:     'Contingent-valuation evidence that foreign visitors to Annapurna would still visit at substantially higher fees — one leg of the "no real deterrence" argument.',
    },
    {
      citation: 'CONAF (2024). Tarifas de ingreso a áreas silvestres protegidas del Estado. Corporación Nacional Forestal, Chile.',
      url:      'https://www.conaf.cl/parques-nacionales/',
      note:     'The current Chilean fee schedule Ben and Camila are literally comparing in the café — resident vs non-resident rates at Torres del Paine, Rapa Nui, Patagonia parks.',
    },
  ],

  audio: {
    durationSec: 165,
    speakers: [
      {
        id: 'camila', displayName: 'Camila', accent: 'UK', gender: 'f',
        suggestedVoice: { voiceId: 'ThT5KcBeYPX3keUQqHPh', name: 'Dorothy', note: 'ElevenLabs · British female, deliberate and mature — measured, authoritative, clear through technical terms. Reads as a mid-career environmental economist defending a position she has defended many times before: patient, precise, concedes what deserves conceding. Teacher-approved for this series.' },
      },
      {
        id: 'ben', displayName: 'Ben', accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'iP95p4xoKVk53GoZ742B', name: 'Chris', note: 'ElevenLabs · casual conversational US male — easy pace, friendly curiosity. Reads as an American tourist who is genuinely puzzled rather than indignant: smart enough to hear the counter-argument, honest enough to push on the hard part. Teacher-approved for this series.' },
      },
    ],
    script: [
      { speakerId: 'ben',    approxStartSec:   0, text: 'So, I did the math on the way down from Torres del Paine. I paid about forty-five dollars to enter the park. The couple in front of me at the gate, Chileans, paid under ten. I\'m not angry about it — I\'m just trying to understand the logic.' },
      { speakerId: 'camila', approxStartSec:  18, text: 'That\'s a fair question, and I get it a lot. The short answer is that CONAF is pricing against two very different demand curves. A Chilean family on an average Chilean salary, and an American or European tourist who\'s already spent two thousand dollars on flights. If we charged you both the same price, we\'d either price Chileans out of their own parks, or leave an enormous amount of foreign willingness-to-pay on the table.' },
      { speakerId: 'ben',    approxStartSec:  44, text: 'Okay — but in Yosemite I pay the same as a Californian. Why doesn\'t the US do what you\'re doing?' },
      { speakerId: 'camila', approxStartSec:  53, text: 'Insofar as the US can rely on federal tax revenue to fund the park service, it doesn\'t have to. Chile can\'t. CONAF is chronically underfunded, and gate revenue is a much bigger slice of what keeps the rangers paid and the trails open. What looks to you like price discrimination is, from inside, the budget line that lets the park exist in the first place.' },
      { speakerId: 'ben',    approxStartSec:  74, text: 'Granted. But isn\'t the deeper issue that you\'re treating me as a walking wallet, not a visitor?' },
      { speakerId: 'camila', approxStartSec:  84, text: 'I\'d push back on that framing. What we\'re doing isn\'t taxing you for being foreign — it\'s recognising that the marginal cost of your visit to the park is the same as the marginal cost of a Chilean\'s visit, but your willingness-to-pay is dramatically higher. In pure economic terms, that extra forty dollars you paid captures surplus that would otherwise just sit on the table. It doesn\'t raise the cost of your trip in any meaningful way, and it directly subsidises local access.' },
      { speakerId: 'ben',    approxStartSec: 111, text: 'Okay, that\'s the economic case. What\'s the strongest objection you take seriously?' },
      { speakerId: 'camila', approxStartSec: 118, text: 'Two. First, enforcement is messy. We rely on nationality at the gate, and that creates awkward edge cases — Chileans who\'ve lived abroad for twenty years, foreign residents, mixed families. Second, and more fundamentally, there\'s no obvious principled limit. If it\'s OK to charge foreigners more at a park, is it OK to charge them more for a bus ticket, a hospital bill, a cup of coffee? Most people\'s intuition starts to resist somewhere along that line, and economists like me don\'t have a tidy answer for exactly where.' },
      { speakerId: 'ben',    approxStartSec: 144, text: 'Last question. If the fee doubled tomorrow, say ninety dollars, would you still defend it?' },
      { speakerId: 'camila', approxStartSec: 152, text: 'Up to a point, yes — the elasticity work from Nepal and Costa Rica suggests foreign visitation holds up remarkably well. Past a point, no — you\'d start deterring exactly the mid-budget backpackers who contribute the most to local businesses. The honest answer is that the right price is empirical. We don\'t know it. We\'re calibrating.' },
    ],
  },

  steps: [
    // ─── Step 1 · Lead-in ─────────────────────────────────────
    {
      kind:      'lead-in',
      title:     'Before we start',
      intro:     'Most of the world\'s most-visited national parks — Galápagos, Machu Picchu, Serengeti, Rapa Nui, Torres del Paine — charge foreigners several times what nationals pay. It\'s standard practice and perfectly legal. It\'s also the kind of policy that reads as common sense from one side of the gate and as discrimination from the other. Today you\'ll hear a short café exchange between an American visitor who just paid five times the Chilean rate at Torres del Paine, and a Chilean economist who helped design the fee structure. Neither of them is trying to win. Peer-reviewed sources at the bottom of this card.',
      hookEmoji: '🏔️',
      openQuestions: [
        { id: 'li1', prompt: 'You\'ve travelled abroad and been charged a visibly higher rate than locals at an attraction. What was your honest first reaction — and how long did it last?' },
        { id: 'li2', prompt: 'Is there a principled difference between a park charging foreigners more and a restaurant doing the same thing? If yes, what makes the park acceptable?' },
        { id: 'li3', prompt: 'If a system is both widely used and ethically contested, does that tell you something about the system, or something about the critics?', hint: 'A good C1 move is to resist resolving this too quickly. The point is to notice where your intuition pushes back and name why.' },
      ],
    },

    // ─── Step 2 · Vocab ───────────────────────────────────────
    {
      kind:  'vocab',
      title: 'Key vocabulary',
      intro: 'Ten items — five from the policy / economics vocabulary a C1 speaker needs to follow this kind of debate, and five register moves that let you argue, concede and push back without sounding either rude or wishy-washy.',
      items: [
        { id: 'v1',  word: 'dual pricing',            pos: 'noun',         translation: 'Precio diferenciado (típicamente nacionales vs. extranjeros) por el mismo bien o servicio.',                                                           example: 'Dual pricing is standard in national parks across the Global South.',                   definition: 'the policy of charging different prices to different groups (usually residents vs non-residents) for the same good or service' },
        { id: 'v2',  word: 'willingness-to-pay (WTP)', pos: 'noun',        translation: 'Disposición a pagar — concepto económico que mide cuánto estaría dispuesto a pagar un consumidor por un bien, incluso si el precio actual es menor.',   example: 'A tourist\'s willingness-to-pay is dramatically higher than a resident\'s.',             definition: 'the maximum amount a consumer would be prepared to pay for a good, often higher than the market price' },
        { id: 'v3',  word: 'to capture surplus',      pos: 'phrase',       translation: 'Captar excedente — extraer, vía el precio, el valor adicional que un consumidor estaría dispuesto a pagar.',                                            example: 'The extra forty dollars captures surplus that would otherwise sit on the table.',       definition: 'to extract, through the price you set, the extra value a consumer would pay above the market minimum' },
        { id: 'v4',  word: 'price elasticity',        pos: 'noun',         translation: 'Elasticidad-precio — cuánto cambia la demanda cuando cambia el precio.',                                                                                 example: 'The elasticity work from Nepal suggests foreign visitation holds up at higher fees.',   definition: 'the sensitivity of demand to a change in price — "elastic" demand falls fast when price rises; "inelastic" demand barely moves' },
        { id: 'v5',  word: 'price discrimination',    pos: 'noun',         translation: 'Discriminación de precios — práctica económica de cobrar distinto a distintos grupos por el mismo producto. Término técnico, no necesariamente moral.',  example: 'What looks like discrimination is often standard price discrimination.',                definition: 'an economic practice of charging different prices to different groups; the term is technical, not moral' },
        { id: 'v6',  word: 'to push back on (sth)',   pos: 'phrasal-verb', translation: 'Oponerse o contradecir (educadamente) una idea o framing, sin rechazarla por completo.',                                                                example: 'I\'d push back on that framing.',                                                      definition: 'to politely resist or challenge an idea without flatly rejecting it' },
        { id: 'v7',  word: 'granted',                 pos: 'phrase', translation: 'Concedido / de acuerdo — marcador de concesión educada antes de contraatacar.',                                                                      example: 'Granted — but isn\'t the deeper issue the framing?',                                   definition: 'short discourse marker that concedes a point just made, before pivoting to a counter-move' },
        { id: 'v8',  word: 'insofar as',              pos: 'phrase',  translation: 'En la medida en que — subordinador C1 que limita el alcance de una afirmación.',                                                                       example: 'Insofar as the US can rely on federal tax revenue, it doesn\'t have to do this.',       definition: 'advanced subordinator that marks the scope within which a claim holds' },
        { id: 'v9',  word: 'to hold up (under sth)',  pos: 'phrasal-verb', translation: 'Resistir, aguantar (bajo presión, bajo escrutinio, bajo precio más alto).',                                                                               example: 'Foreign visitation holds up remarkably well under higher fees.',                        definition: 'to withstand pressure or scrutiny over time' },
        { id: 'v10', word: 'on principle',            pos: 'phrase',       translation: 'Por principio — por una convicción general, no por un cálculo caso-a-caso.',                                                                             example: 'Some tourists object to dual pricing on principle, not just on cost.',                  definition: 'because of a general moral conviction, not because of the specific numbers involved' },
      ],
      quiz: [
        {
          kind: 'mcq',
          id: 'vq1',
          prompt: '"Willingness-to-pay" captures the idea that…',
          options: [
            { id: 'a', text: 'different buyers have different maximum prices they\'d accept for the same good' },
            { id: 'b', text: 'a consumer should always pay the lowest price the market offers' },
            { id: 'c', text: 'every good has a single fair price fixed by regulators' },
          ],
          correct: 'a',
          explain: 'WTP is a dispersion measure — different buyers hit their limit at different prices for the same thing.',
        },
        {
          kind: 'mcq',
          id: 'vq2',
          prompt: 'When Camila says she\'ll "push back on that framing", she means she…',
          options: [
            { id: 'a', text: 'flatly rejects what Ben just said' },
            { id: 'b', text: 'accepts his point and moves on' },
            { id: 'c', text: 'politely challenges his framing without rejecting him' },
          ],
          correct: 'c',
          explain: '"Push back on" = polite challenge. Softer than "disagree with"; harder than "hedge".',
        },
        {
          kind: 'mcq',
          id: 'vq3',
          prompt: 'Which sentence uses "insofar as" correctly?',
          options: [
            { id: 'a', text: 'Insofar as the policy is widely used, we should never question it.' },
            { id: 'b', text: 'Insofar as the policy raises revenue for conservation, it serves its intended purpose.' },
            { id: 'c', text: 'Insofar as, the policy is controversial among tourists.' },
          ],
          correct: 'b',
          explain: '"Insofar as" marks the SCOPE of a claim — "to the extent that X, Y". Option A over-generalises; option C uses it as a connector.',
        },
      ],
    },

    // ─── Step 3 · Prediction ─────────────────────────────────
    {
      kind:  'prediction',
      title: 'What will you hear?',
      intro: 'Ben is a tourist, Camila is the economist who designed the fee he just paid. Before pressing play, commit to a few guesses — the conversation is more rewarding if you already have a hypothesis to test.',
      questions: [
        {
          kind: 'mcq',
          id: 'p1',
          prompt: 'What will Camila\'s FIRST line of defence likely be?',
          options: [
            { id: 'a', text: 'a national-pride argument about who deserves access' },
            { id: 'b', text: 'an environmental argument about visitor carrying capacity' },
            { id: 'c', text: 'an economic argument about two different demand curves' },
          ],
          correct: 'c',
        },
        {
          kind: 'mcq',
          id: 'p2',
          prompt: 'What objection is Camila MOST likely to concede as the hardest?',
          options: [
            { id: 'a', text: 'that the principle doesn\'t have a tidy stopping point — where does it end?' },
            { id: 'b', text: 'that tourists feel insulted by paying more' },
            { id: 'c', text: 'that revenue is embezzled and never reaches conservation' },
          ],
          correct: 'a',
        },
        {
          kind: 'mcq',
          id: 'p3',
          prompt: 'Asked if she\'d defend a doubled fee, Camila\'s answer will probably be…',
          options: [
            { id: 'a', text: 'yes, categorically — the park can always charge more' },
            { id: 'b', text: 'no, categorically — the current price is already the ceiling' },
            { id: 'c', text: 'a qualified "up to a point" with reference to empirical evidence' },
          ],
          correct: 'c',
        },
      ],
    },

    // ─── Step 4 · Gist ───────────────────────────────────────
    {
      kind:      'gist',
      title:     'Listen for the gist',
      intro:     'Press play and listen to the whole exchange ONCE. Don\'t pause. Catch the shape of Camila\'s argument — details come next.',
      listenFor: [
        'The core economic reason Camila gives for dual pricing',
        'The objection she takes most seriously against her own position',
        'Whether she thinks the current price is the "right" price',
      ],
      allowTranscript: false,
      questions: [
        {
          kind: 'mcq',
          id: 'g1',
          prompt: 'The core economic argument Camila makes is that…',
          options: [
            { id: 'a', text: 'foreigners should pay more because they consume more resources' },
            { id: 'b', text: 'dual pricing is designed to discourage mass tourism' },
            { id: 'c', text: 'a single uniform price would either price locals out or leave foreign willingness-to-pay uncaptured' },
          ],
          correct: 'c',
        },
        {
          kind: 'mcq',
          id: 'g2',
          prompt: 'Which objection does Camila name as the one she takes most seriously?',
          options: [
            { id: 'a', text: 'tourists feel personally offended' },
            { id: 'b', text: 'the revenue doesn\'t actually reach conservation' },
            { id: 'c', text: 'the principle has no obvious stopping point — bus tickets? hospital bills?' },
          ],
          correct: 'c',
        },
        {
          kind:    'true-false',
          id:      'g3',
          prompt:  'Camila explicitly admits she does NOT know what the exactly-right fee should be.',
          correct: 'T',
          explain: 'Her own words: "The right price is empirical. We don\'t know it. We\'re calibrating." Reframed to positive so the two T/F prompts don\'t both land as F.',
        },
      ],
    },

    // ─── Step 5 · Detail ─────────────────────────────────────
    {
      kind:             'detail',
      title:            'Listen for detail',
      intro:            'Now listen again, pausing where you need to. Open the transcript to help.',
      allowTranscript:  true,
      questions: [
        {
          kind: 'mcq',
          id: 'd1',
          prompt: 'Roughly what did Ben pay to enter Torres del Paine, in US dollars?',
          options: [
            { id: 'a', text: 'about fifteen' },
            { id: 'b', text: 'about forty-five' },
            { id: 'c', text: 'about ninety' },
          ],
          correct: 'b',
          explain: 'Direct quote: "I paid about forty-five dollars to enter the park."',
        },
        {
          kind: 'mcq',
          id: 'd2',
          prompt: 'Why can\'t Chile simply use the US funding model, according to Camila?',
          options: [
            { id: 'a', text: 'Chilean parks are smaller and don\'t need the money' },
            { id: 'b', text: 'the US model is illegal under Chilean law' },
            { id: 'c', text: 'CONAF can\'t rely on federal tax revenue the way the US park service can — it depends more on gate fees' },
          ],
          correct: 'c',
        },
        {
          kind:     'gap-fill',
          id:       'd3',
          sentence: 'Camila cites elasticity studies from Nepal and ___ to argue that foreign visitation holds up at higher fees.',
          answers:  ['Costa Rica'],
          alts:     [['costa rica']],
        },
        {
          kind: 'mcq',
          id: 'd4',
          prompt: 'What is the FIRST of the two objections Camila concedes she takes seriously?',
          options: [
            { id: 'a', text: 'enforcement is messy — edge cases like Chileans living abroad and foreign residents' },
            { id: 'b', text: 'the fee is visibly higher than Yosemite\'s' },
            { id: 'c', text: 'rangers are underpaid' },
          ],
          correct: 'a',
        },
        {
          kind: 'mcq',
          id: 'd5',
          prompt: 'The SECOND objection Camila concedes is that…',
          options: [
            { id: 'a', text: 'tourists are starting to boycott Chilean parks' },
            { id: 'b', text: 'CONAF is privatising the parks' },
            { id: 'c', text: 'the principle has no obvious stopping point — it would extend uneasily to bus tickets, hospital bills, coffee' },
          ],
          correct: 'c',
          explain: 'This is the "slippery slope" objection most C1 students will instinctively see too — Camila flags it as one economists have no tidy answer to.',
        },
        {
          kind:    'true-false',
          id:      'd6',
          prompt:  'If the foreigner fee doubled to around ninety dollars, Camila says she would still defend it unconditionally.',
          correct: 'F',
          explain: 'She hedges: "Up to a point, yes. Past a point, no — you\'d start deterring the mid-budget backpackers who contribute most to local businesses." Classic C1 bounded concession.',
        },
        {
          kind: 'mcq',
          id: 'd7',
          prompt: 'What group does Camila warn would be deterred FIRST if the foreign fee rose too high?',
          options: [
            { id: 'a', text: 'luxury tour operators' },
            { id: 'b', text: 'mid-budget backpackers, who contribute the most to local businesses' },
            { id: 'c', text: 'school groups from neighbouring countries' },
          ],
          correct: 'b',
        },
        {
          kind: 'mcq',
          id: 'd8',
          prompt: 'Camila\'s honest summary of what the "right" fee is, is…',
          options: [
            { id: 'a', text: 'a number already set by international convention' },
            { id: 'b', text: 'something empirical — they don\'t know it, they\'re calibrating' },
            { id: 'c', text: 'whatever the market will bear, no upper limit' },
          ],
          correct: 'b',
        },
      ],
    },

    // ─── Step 6 · Language Awareness ─────────────────────────
    {
      kind:  'language-awareness',
      title: 'Notice these expressions',
      intro: 'Five C1 moves that let you argue like Camila — concede what deserves conceding, push back without flat rejection, hedge the limits of your own claim. Lift them straight into your Writing or Speaking.',
      chunks: [
        {
          id:       'c1',
          chunk:    'Concede-then-pivot: "Granted. But…"',
          category: 'discourse-marker',
          gloss:    'conceder un punto educadamente antes de pivotear al contraargumento',
          example:  '"Granted. But isn\'t the deeper issue that you\'re treating me as a walking wallet?"',
          notice:   'Short, decisive concession followed by a counter-move. Classic C1 debating pattern. Alternative openers: "Fair enough.", "True.", "That\'s a fair point." Always paired with a pivot — "but / yet / however / that said". Sounds more mature than ignoring the point.',
        },
        {
          id:       'c2',
          chunk:    'Push back on + framing',
          category: 'collocation',
          gloss:    'oponerse o contradecir (educadamente) la forma en que se plantea un argumento',
          example:  '"I\'d push back on that framing."',
          notice:   'Note what she pushes back on — the FRAMING, not the person or even the content. C1 move: when an argument is built on a loaded premise, challenge the premise before the conclusion. Related: "I\'d question that premise", "I\'d resist that characterisation".',
        },
        {
          id:       'c3',
          chunk:    'Insofar as X, Y — bounded claim',
          category: 'grammar-pattern',
          gloss:    'subordinador C1 que marca el rango dentro del cual una afirmación es válida',
          example:  '"Insofar as the US can rely on federal tax revenue, it doesn\'t have to."',
          notice:   'Marks the scope within which your claim holds. Formal, precise, impossible to mistake for casual register. Siblings: "to the extent that…", "provided that…", "where X holds". One per paragraph is plenty — overuse sounds academic-performative.',
        },
        {
          id:       'c4',
          chunk:    'Nominalisation for intellectual authority',
          category: 'register',
          gloss:    'pasar un verbo o adjetivo a sustantivo para sonar más técnico y preciso (p. ej. "pricing against two demand curves", "the carrying capacity")',
          example:  '"The capture of foreign willingness-to-pay directly subsidises local access."',
          notice:   'Three nominalisations stacked — "the capture", "willingness-to-pay", "local access". Raw verb version would be: "When we charge foreigners more, locals get in cheaper." Both are true; the nominalised version signals expertise. Use it when you want to hedge contested claims as if they were technical facts.',
        },
        {
          id:       'c5',
          chunk:    'Bounded concession: "Up to a point, yes. Past a point, no."',
          category: 'register',
          gloss:    'conceder de forma limitada — aceptar hasta cierto umbral, resistir más allá',
          example:  '"Up to a point, yes. Past a point, no — you\'d start deterring exactly the mid-budget backpackers."',
          notice:   'Rhetorical move that lets you avoid both "yes" and "no" without hedging weakly. Two-stage structure: (1) accept the premise within a range, (2) specify the breaking point and why. Shows you\'ve actually thought about where your position fails — which paradoxically makes it stronger.',
        },
      ],
    },

    // ─── Step 7 · Controlled Practice ────────────────────────
    {
      kind:  'controlled-practice',
      title: 'Guided practice',
      intro: 'Reuse the chunks in short tasks a researcher, policy analyst or just a careful speaker uses every week.',
      activities: [
        {
          kind:     'gap-fill',
          id:       'cp1',
          sentence: '"The budget was cut unilaterally." — "___. But the alternative was shutting the office entirely."',
          answers:  ['Granted'],
          hint:     'C1 concession marker, one word, capitalised. See chunk c1.',
        },
        {
          kind:     'gap-fill',
          id:       'cp2',
          sentence: 'I\'d ___ back on the assumption that remote work always hurts productivity — the evidence is messier than that.',
          answers:  ['push'],
          hint:     'Phrasal-verb for "challenge politely without flat rejection". Infinitive after "would".',
        },
        {
          kind: 'mcq',
          id: 'cp3',
          prompt: 'Which sentence uses "insofar as" most naturally?',
          options: [
            { id: 'a', text: 'Insofar as the drug has been tested only in adults, we can\'t yet claim it\'s safe for children.' },
            { id: 'b', text: 'Insofar as, the drug has been tested only in adults.' },
            { id: 'c', text: 'The drug has been tested only in adults insofar as.' },
          ],
          correct: 'a',
          explain: '"Insofar as" opens a clause that BOUNDS a follow-up claim: "Insofar as X holds, Y follows."',
        },
        {
          kind: 'mcq',
          id: 'cp4',
          prompt: 'Which version sounds most like a C1 policy analyst?',
          options: [
            { id: 'a', text: '"The thing that gets captured is the money people would pay anyway."' },
            { id: 'b', text: '"The capture of consumer surplus is the point of the policy."' },
            { id: 'c', text: '"The policy captures money from people, basically."' },
          ],
          correct: 'b',
          explain: 'Nominalisation ("the capture of consumer surplus") + technical noun phrase gives the sentence intellectual authority. See chunk c4.',
        },
        {
          kind: 'mcq',
          id: 'cp5',
          prompt: 'A colleague asks: "Should we raise the fee again next year?" The most C1 bounded-concession answer is:',
          options: [
            { id: 'a', text: '"Maybe."' },
            { id: 'b', text: '"Up to a point, yes — the elasticity evidence supports another small increase. Past a point, no — once we lose mid-budget visitors we lose the local businesses they feed."' },
            { id: 'c', text: '"Yes, definitely, higher is better."' },
          ],
          correct: 'b',
          explain: 'Classic two-stage structure from chunk c5: accept the premise within a range, name the breaking point and why.',
        },
        {
          kind:     'gap-fill',
          id:       'cp6',
          sentence: 'The policy, ___ it generates revenue for conservation, is defensible. But if the revenue is diverted, the ethical case collapses.',
          answers:  ['insofar as'],
          hint:     'Two-word C1 subordinator that bounds the claim — see chunk c3.',
        },
      ],
    },

    // ─── Step 8 · Production ─────────────────────────────────
    {
      kind:         'production',
      title:        'Now you',
      intro:        'Take a side. Not the side you think is right — the side that will push your English hardest. Pick the position you find yourself resisting instinctively, and argue it. 90 seconds.',
      mode:         'speaking',
      prompt:       'Pick ONE position and defend it for 90 seconds: either (a) dual pricing is a legitimate tool of conservation economics and should be used more widely, or (b) dual pricing is a form of discrimination that happens to be convenient for governments. Cover: (1) your position in one sentence; (2) the strongest argument on your side; (3) ONE concession to the other side (what they get right); (4) your bounded-concession line — up to what point you agree, past what point you don\'t; (5) a one-sentence close. Use at least THREE of: "Granted. But…", "I\'d push back on that framing", "insofar as X, Y", nominalisation ("the capture of X", "the X of Y"), "Up to a point, yes. Past a point, no".',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minSeconds:   90,
    },
  ],
};
