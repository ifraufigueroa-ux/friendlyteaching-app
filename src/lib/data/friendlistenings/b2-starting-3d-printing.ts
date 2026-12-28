// Friendlistenings® — B2 · Starting 3D printing
//
// A ~2:45 casual conversation. Diana is about to buy her first 3D printer
// for Christmas but keeps going down review rabbit-holes. She corners Max
// — a friend who's been printing for ~3 years — and asks him to walk her
// through it like she's five. Max compares the two go-to beginner
// options (Bambu A1 vs Creality Ender 3 V3) using first and second
// conditionals and a lot of comparatives, then walks her through
// filament (PLA first), hidden costs, and free slicer software.
//
// B2 grammar surface: first conditional advice ("if you go Bambu, you
// get plug and play"), second conditional hypotheticals ("if you had
// $500"), third conditional for lessons learned ("if I'd known at the
// start, I would've budgeted…"), and lots of comparatives ("cheaper
// than", "a steeper learning curve", "the smarter buy", "best bang for
// your buck").
//
// 8-step arc, ~45-minute slot:
//   1. Lead-in     · 4 min — hobby / learning-curve schema
//   2. Vocab       · 6 min — 8 B2 chunks + 3 checks (maker / hobbyist register)
//   3. Prediction  · 3 min — what will Max recommend?
//   4. Gist        · 6 min — the core advice: printer + filament
//   5. Detail      · 10 min — specifics (prices, PLA, hidden costs, software)
//   6. Awareness   · 6 min — 5 B2 chunks for conditional / comparative reasoning
//   7. Controlled  · 5 min — reuse the chunks
//   8. Production  · 5 min — roleplay: ask your teacher about a hobby

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB2Starting3dPrinting: FLLesson = {
  id:           'b2-starting-3d-printing',
  title:        'Starting 3D printing',
  subtitle:     'A hobbyist asks a friend who already knows',
  level:        'B2',
  topic:        'Hobby advice · conditionals · comparatives · maker vocabulary',
  scenario:     'Diana wants to buy her first 3D printer and asks her friend Max, who\'s been printing for three years, which one to get and what she really needs to budget for.',
  estimatedMin: 45,
  tags:         ['hobby', '3d-printing', 'first-conditional', 'second-conditional', 'third-conditional', 'comparatives'],
  createdAt:    '2026-12-16',

  cover: {
    accent: '#F97316',
    emoji:  '🖨️',
  },

  audio: {
    durationSec: 146,
    speakers: [
      {
        id: 'diana', displayName: 'Diana', accent: 'US', gender: 'f',
        suggestedVoice: { voiceId: '21m00Tcm4TlvDq8ikWAM', name: 'Rachel', note: 'ElevenLabs · vetted natural US female — curious, eager hobbyist tone' },
      },
      {
        id: 'max', displayName: 'Max', accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'iP95p4xoKVk53GoZ742B', name: 'Chris', note: 'ElevenLabs · casual conversational US male — reads as a friendly maker who\'s been down every forum thread' },
      },
    ],
    script: [
      { speakerId: 'diana', approxStartSec:   0, text: 'Max, I need your brain for a minute. I\'m ninety-five percent sure I want to buy a 3D printer for Christmas, but every time I open a review video I end up more confused than when I started. Can you talk me through it like I\'m five?' },
      { speakerId: 'max',   approxStartSec:  16, text: 'Ha. Yeah, it\'s a rabbit hole. Quick question first — what do you actually want to print?' },
      { speakerId: 'diana', approxStartSec:  24, text: 'A bit of everything. Phone stands, some tabletop minis, and maybe eventually a spare part for my coffee machine.' },
      { speakerId: 'max',   approxStartSec:  35, text: 'OK. Then you want an FDM printer — that\'s the kind that melts plastic through a nozzle. Resin printers look sharper for minis, but they\'re messier and the resin is toxic. FDM is the easier starting point.' },
      { speakerId: 'diana', approxStartSec:  51, text: 'Fine. Brand?' },
      { speakerId: 'max',   approxStartSec:  54, text: 'If you go with a Bambu A1, you get something that\'s basically plug and play. It\'s around three hundred dollars, but you\'ll save yourself weeks of calibration headaches. If you\'d rather save money and tinker, the Creality Ender 3 V3 is cheaper — but the learning curve is steeper.' },
      { speakerId: 'diana', approxStartSec:  75, text: 'If I bought the cheaper one, what am I signing up for exactly?' },
      { speakerId: 'max',   approxStartSec:  81, text: 'Hours of YouTube. You\'d end up levelling the bed, adjusting belt tension, tuning your slicer settings. It\'s rewarding if you enjoy tinkering. If you just want to press print, the Bambu is the smarter buy. Pound for pound, it\'s the best bang for your buck right now.' },
      { speakerId: 'diana', approxStartSec: 102, text: 'Got it. What about filament?' },
      { speakerId: 'max',   approxStartSec: 106, text: 'Start with PLA. It\'s the easiest plastic to print, barely any smell, and about twenty bucks a kilo. PETG is tougher but it strings more. ABS is for advanced users — the fumes are a real thing. Honestly, if you stuck to PLA for the first six months, you\'d be completely fine.' },
      { speakerId: 'diana', approxStartSec: 128, text: 'Hidden costs? I\'ve read horror stories.' },
      { speakerId: 'max',   approxStartSec: 133, text: 'They\'re real. If I\'d known at the start what I know now, I would\'ve budgeted another hundred for a calibration kit, a few spare nozzles, and a glue stick for bed adhesion. Not huge money, but the printer isn\'t the full cost.' },
      { speakerId: 'diana', approxStartSec: 150, text: 'So if I had five hundred total — Bambu plus a few kilos of PLA plus accessories?' },
      { speakerId: 'max',   approxStartSec: 157, text: 'Exactly. You\'d be printing on day one, and you wouldn\'t hate the hobby by day five.' },
      { speakerId: 'diana', approxStartSec: 164, text: 'Perfect. Last thing — software?' },
      { speakerId: 'max',   approxStartSec: 167, text: 'Bambu Studio for the Bambu, free. Cura for the Ender, also free. Both will slice anything you download from Printables or Thingiverse. Don\'t spend a cent on paid software until you know you need it.' },
    ],
  },

  steps: [
    // ─── Step 1 · Lead-in ─────────────────────────────────────
    {
      kind:      'lead-in',
      title:     'Before we start',
      intro:     'Diana wants to start 3D printing but keeps getting lost in reviews. She asks her friend Max, who\'s been printing for three years, to walk her through it. Expect a lot of comparing one option to another — and a lot of "if…" sentences.',
      hookEmoji: '🖨️',
      openQuestions: [
        { id: 'li1', prompt: 'What hobby have you always wanted to start but kept putting off? What stopped you?' },
        { id: 'li2', prompt: 'When you buy something new and expensive, do you research it to death first or do you learn by making mistakes?' },
        { id: 'li3', prompt: 'Have you ever asked a friend to explain something "like you\'re five"? Why does that framing help?', hint: 'It gives permission to ask basic questions without feeling silly.' },
      ],
    },

    // ─── Step 2 · Vocab ───────────────────────────────────────
    {
      kind:  'vocab',
      title: 'Key vocabulary',
      intro: 'Eight chunks you\'ll hear in any hobbyist-to-beginner conversation. The register is casual and advisory — the language of a friend telling you what\'s worth it and what isn\'t.',
      items: [
        { id: 'v1', word: 'to talk (sb) through (sth)', pos: 'phrasal-verb', translation: 'Explicarle algo paso a paso, con paciencia, a alguien.',              example: 'Can you talk me through it like I\'m five?',                      definition: 'to explain something slowly and in detail to someone' },
        { id: 'v2', word: 'a rabbit hole',              pos: 'idiom',        translation: 'Un agujero de conejo — tema que, apenas lo tocas, te absorbe por horas.', example: 'Yeah, it\'s a rabbit hole.',                                      definition: 'a topic or activity that pulls you in and keeps you going deeper than you planned' },
        { id: 'v3', word: 'plug and play',              pos: 'phrase',       translation: 'Lo conectas y funciona — sin configuración complicada.',               example: 'The Bambu is basically plug and play.',                           definition: 'something you can use immediately, with no setup or calibration needed' },
        { id: 'v4', word: 'to tinker (with sth)',       pos: 'verb',         translation: 'Trastear / juguetear con algo para hacerlo funcionar mejor.',         example: 'If you\'d rather save money and tinker, the Ender is cheaper.',   definition: 'to adjust or fiddle with something in small ways, often for fun' },
        { id: 'v5', word: 'a learning curve',           pos: 'phrase',       translation: 'Curva de aprendizaje — qué tanto cuesta aprender algo.',               example: 'The learning curve is steeper with the Ender.',                   definition: 'how fast or slow you can master a new skill — "steep" = hard, "gentle" = easy' },
        { id: 'v6', word: 'bang for your buck',         pos: 'idiom',        translation: 'Lo que vale cada peso que gastas — relación calidad-precio.',         example: 'Pound for pound, it\'s the best bang for your buck right now.',   definition: 'the best value you can get for the money you spend' },
        { id: 'v7', word: 'to stick to (sth)',          pos: 'phrasal-verb', translation: 'Quedarse con / no desviarse de algo.',                                 example: 'If you stuck to PLA for the first six months, you\'d be fine.',   definition: 'to keep using the same thing without changing to something else' },
        { id: 'v8', word: 'to budget (an amount) for (sth)', pos: 'verb',   translation: 'Presupuestar / reservar dinero para algo específico.',                 example: 'I would\'ve budgeted another hundred for calibration tools.',     definition: 'to plan to spend a specific amount of money on something' },
      ],
      quiz: [
        {
          kind: 'mcq',
          id: 'vq1',
          prompt: 'When Max calls 3D printing "a rabbit hole", he means it\'s…',
          options: [
            { id: 'a', text: 'an expensive hobby you should avoid entirely until you can afford a professional setup' },
            { id: 'b', text: 'a topic that pulls you in deeper the more you look' },
            { id: 'c', text: 'a hobby only for serious engineers' },
            { id: 'd', text: 'illegal without a licence' },
          ],
          correct: 'b',
          explain: '"A rabbit hole" is the pull — the deeper you look, the more lost you get. Comes from Alice in Wonderland.',
        },
        {
          kind: 'mcq',
          id: 'vq2',
          prompt: '"The learning curve is steeper with the Ender" means…',
          options: [
            { id: 'a', text: 'the Ender is harder to learn than the Bambu' },
            { id: 'b', text: 'the Ender is easier to learn than the Bambu' },
            { id: 'c', text: 'both printers take the same time to learn' },
            { id: 'd', text: 'you can\'t learn to use the Ender' },
          ],
          correct: 'a',
          explain: 'A "steep" learning curve = hard / slow to master. A "gentle" one = easy. Opposite of what people sometimes assume.',
        },
        {
          kind: 'mcq',
          id: 'vq3',
          prompt: 'If something is "the best bang for your buck", it…',
          options: [
            { id: 'a', text: 'is the loudest or most dramatic choice available on the market' },
            { id: 'b', text: 'costs the most of all the options' },
            { id: 'c', text: 'gives you great value per dollar spent' },
            { id: 'd', text: 'is free' },
          ],
          correct: 'c',
          explain: 'Idiom for best value-for-money. Not about being cheap — about the ratio of what you get to what you pay.',
        },
      ],
    },

    // ─── Step 3 · Prediction ─────────────────────────────────
    {
      kind:  'prediction',
      title: 'What will you hear?',
      intro: 'Max is going to give Diana advice on three things: the printer, the filament, and the extras. Guess his line before you press play.',
      questions: [
        {
          kind: 'mcq',
          id: 'p1',
          prompt: 'What will Max probably ask BEFORE recommending a printer?',
          options: [
            { id: 'a', text: 'How much money she wants to spend upfront' },
            { id: 'b', text: 'Whether she\'s ever used a 3D printer before' },
            { id: 'c', text: 'What she actually wants to print' },
            { id: 'd', text: 'Where she plans to put it in her house' },
          ],
          correct: 'c',
        },
        {
          kind: 'mcq',
          id: 'p2',
          prompt: 'For a total beginner, Max\'s "plug and play" recommendation will probably be…',
          options: [
            { id: 'a', text: 'a more expensive printer that just works out of the box' },
            { id: 'b', text: 'the cheapest printer on the market, with lots of upgrades to do' },
            { id: 'c', text: 'to wait a year before buying anything at all' },
            { id: 'd', text: 'a used printer bought from a stranger online' },
          ],
          correct: 'a',
        },
        {
          kind: 'mcq',
          id: 'p3',
          prompt: 'Which hidden cost is MOST likely to come up?',
          options: [
            { id: 'a', text: 'A compulsory yearly subscription you have to pay to keep using the printer' },
            { id: 'b', text: 'A commercial licence to sell what you print' },
            { id: 'c', text: 'Insurance against fire damage' },
            { id: 'd', text: 'Accessories: nozzles, glue sticks, calibration tools' },
          ],
          correct: 'd',
        },
      ],
    },

    // ─── Step 4 · Gist ───────────────────────────────────────
    {
      kind:      'gist',
      title:     'Listen for the gist',
      intro:     'Listen to the whole conversation ONCE without pausing. Focus on the big picture, not the numbers.',
      listenFor: [
        'What Max recommends Diana buys',
        'His reason for that recommendation',
        'What he tells her to use for her first six months',
      ],
      allowTranscript: false,
      questions: [
        {
          kind: 'mcq',
          id: 'g1',
          prompt: 'What printer does Max recommend for Diana?',
          options: [
            { id: 'a', text: 'The Creality Ender 3 V3, because of its massive online community and much cheaper price tag' },
            { id: 'b', text: 'The Bambu A1 — plug and play, saves weeks of calibration' },
            { id: 'c', text: 'A used resin printer from a local maker community' },
            { id: 'd', text: 'Neither — she should wait another year' },
          ],
          correct: 'b', explain: 'Max calls the Bambu A1 "basically plug and play" and "the best bang for your buck right now".',
        },
        {
          kind: 'mcq',
          id: 'g2',
          prompt: 'Which filament does Max tell Diana to start with?',
          options: [
            { id: 'a', text: 'PETG, because it\'s tougher' },
            { id: 'b', text: 'ABS, because it\'s what advanced users prefer for strength' },
            { id: 'c', text: 'Resin, because it looks sharper for miniatures' },
            { id: 'd', text: 'PLA, because it\'s the easiest and barely smells' },
          ],
          correct: 'd', explain: 'Max says "Start with PLA. It\'s the easiest plastic to print, barely any smell."',
        },
        {
          kind:    'true-false',
          id:      'g3',
          prompt:  'Max tells Diana she will need to buy expensive paid software to use her printer.',
          correct: 'F',
          explain: 'He explicitly tells her Bambu Studio and Cura are both free and will slice anything she downloads from Printables or Thingiverse.',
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
          sentence: 'Max recommends an ___ printer — the kind that melts plastic through a nozzle.',
          answers:  ['FDM'],
          alts:     [['fdm']],
        },
        {
          kind: 'mcq',
          id: 'd2',
          prompt: 'According to Max, why is resin NOT the best starting point for Diana?',
          options: [
            { id: 'a', text: 'Resin printers are illegal in most countries' },
            { id: 'b', text: 'Resin is messier and toxic' },
            { id: 'c', text: 'Resin only works for industrial parts' },
            { id: 'd', text: 'Resin printers always cost more than two thousand dollars to get started' },
          ],
          correct: 'b', explain: 'Max says resin printers are "messier and the resin is toxic".',
        },
        {
          kind:     'gap-fill',
          id:       'd3',
          sentence: 'The Bambu A1 costs around ___ hundred dollars.',
          answers:  ['three'],
          alts:     [['3', '300']],
        },
        {
          kind: 'mcq',
          id: 'd4',
          prompt: 'What does Max say you\'d end up doing if you bought the cheaper Ender 3 V3?',
          options: [
            { id: 'a', text: 'Returning it after a week' },
            { id: 'b', text: 'Spending hours on YouTube, levelling the bed and tuning the slicer' },
            { id: 'c', text: 'Hiring a technician every time something broke down overnight in your workshop' },
            { id: 'd', text: 'Buying a second printer within the first month because the first one broke down' },
          ],
          correct: 'b', explain: 'Max says "Hours of YouTube. You\'d end up levelling the bed" and tuning the slicer settings.',
        },
        {
          kind:     'gap-fill',
          id:       'd5',
          sentence: 'A kilo of PLA costs about twenty ___.',
          answers:  ['bucks'],
          alts:     [['dollars']],
        },
        {
          kind: 'mcq',
          id: 'd6',
          prompt: 'Which extra items does Max mention he wishes he\'d budgeted for at the start?',
          options: [
            { id: 'a', text: 'A calibration kit, spare nozzles and a glue stick' },
            { id: 'b', text: 'A heated enclosure, a second printer, and a dedicated workbench' },
            { id: 'c', text: 'A CAD course and a subscription to a premium model library service' },
            { id: 'd', text: 'A filament dryer and a ventilation fan' },
          ],
          correct: 'a', explain: 'Max lists "a calibration kit, a few spare nozzles, and a glue stick for bed adhesion".',
        },
        {
          kind: 'mcq',
          id: 'd7',
          prompt: 'If Diana had five hundred dollars total, what does Max say she could get?',
          options: [
            { id: 'a', text: 'A second-hand Ender plus a professional on-site calibration service to set it up' },
            { id: 'b', text: 'A Bambu, PLA and the basic accessories' },
            { id: 'c', text: 'A resin printer plus the full safety kit and protective gear' },
            { id: 'd', text: 'Just the printer — nothing else' },
          ],
          correct: 'b', explain: 'Diana suggests "Bambu plus a few kilos of PLA plus accessories" and Max says "Exactly."',
        },
        {
          kind:    'true-false',
          id:      'd8',
          prompt:  'Max tells Diana that Bambu Studio and Cura are both free.',
          correct: 'T',
          explain: '"Bambu Studio for the Bambu, free. Cura for the Ender, also free." He adds: don\'t spend a cent on paid software until you know you need it.',
        },
      ],
    },

    // ─── Step 6 · Language Awareness ─────────────────────────
    {
      kind:  'language-awareness',
      title: 'Notice these expressions',
      intro: 'Five B2 moves that make this sound like advice from a real friend who\'s been there — not a product review.',
      chunks: [
        {
          id:       'c1',
          chunk:    'If you + present, you + future  (1st conditional advice)',
          category: 'grammar-pattern',
          gloss:    'Primer condicional — consejo práctico para una decisión real.',
          example:  '"If you go with a Bambu A1, you get plug and play."',
          notice:   'Max\'s default move when recommending something. Present tense in the if-clause, future or present in the main clause. Reads as realistic, grounded advice — not a hypothetical.',
        },
        {
          id:       'c2',
          chunk:    'If you + past, you + would  (2nd conditional hypothetical)',
          category: 'grammar-pattern',
          gloss:    'Segundo condicional — escenario imaginario, no realista o no decidido todavía.',
          example:  '"If you stuck to PLA for the first six months, you\'d be completely fine." / "If I had five hundred dollars…"',
          notice:   'For scenarios Diana hasn\'t actually committed to. Past in the if-clause doesn\'t mean past — it means "imagine this".',
        },
        {
          id:       'c3',
          chunk:    'If I\'d known…, I would\'ve…  (3rd conditional for regret / lesson learned)',
          category: 'grammar-pattern',
          gloss:    'Tercer condicional — lamento o lección aprendida sobre el pasado.',
          example:  '"If I\'d known at the start what I know now, I would\'ve budgeted another hundred."',
          notice:   'Past perfect + would have + past participle. Max uses it to share a mistake he made so Diana doesn\'t repeat it. Classic B2 move.',
        },
        {
          id:       'c4',
          chunk:    'cheaper than / steeper than / smarter than  (comparatives for evaluation)',
          category: 'register',
          gloss:    'Comparativos — forma natural de evaluar opciones una contra otra.',
          example:  '"The Ender is cheaper — but the learning curve is steeper." / "The Bambu is the smarter buy."',
          notice:   'Max never says "X is good" in isolation — he says "X is better / worse than Y". Comparatives are the native way to give consumer advice.',
        },
        {
          id:       'c5',
          chunk:    'the best bang for your buck / pound for pound  (value-for-money idioms)',
          category: 'collocation',
          gloss:    'Modismos de buena relación valor-precio.',
          example:  '"Pound for pound, it\'s the best bang for your buck right now."',
          notice:   '"Bang for your buck" = value you get per dollar spent. "Pound for pound" = when comparing fairly on equal terms. Both are informal, confident consumer language.',
        },
      ],
    },

    // ─── Step 7 · Controlled Practice ────────────────────────
    {
      kind:  'controlled-practice',
      title: 'Guided practice',
      intro: 'Reuse the conditional and comparative patterns from the conversation.',
      activities: [
        {
          kind:     'gap-fill',
          id:       'cp1',
          sentence: '"If you ___ with the Bambu, you get something plug and play."',
          answers:  ['go'],
          hint:     'First conditional — present tense in the if-clause.',
        },
        {
          kind: 'mcq',
          id: 'cp2',
          prompt: 'Which sentence uses the SECOND conditional correctly?',
          options: [
            { id: 'a', text: 'If I will have five hundred dollars, I would buy the Bambu.' },
            { id: 'b', text: 'If I have five hundred dollars, I would buy the Bambu.' },
            { id: 'c', text: 'If I had five hundred dollars, I\'d buy the Bambu.' },
            { id: 'd', text: 'If I had had five hundred dollars, I would\'ve bought the Bambu.' },
          ],
          correct: 'c',
          explain: 'Second conditional = if + past simple, would + base verb. It names a hypothetical (not actually true right now).',
        },
        {
          kind:     'gap-fill',
          id:       'cp3',
          sentence: '"If I\'d known at the start, I ___ budgeted more for accessories."',
          answers: ['would have'], alts: [['would\'ve']],
          hint:     'Third conditional — regret about the past.',
        },
        {
          kind: 'mcq',
          id: 'cp4',
          prompt: 'Which sentence uses a comparative CORRECTLY to evaluate two printers?',
          options: [
            { id: 'a', text: 'The Ender is more cheaper than the Bambu to buy.' },
            { id: 'b', text: 'The Ender is cheaper, but it is harder to learn.' },
            { id: 'c', text: 'The Ender is the most cheap of the two printers.' },
            { id: 'd', text: 'The Ender is cheaper that the Bambu, but harder.' },
          ],
          correct: 'b',
          explain: 'Short adjectives take -er + than. Double comparatives ("more cheaper") and "that" instead of "than" are the usual B2 errors.',
        },
        {
          kind:     'gap-fill',
          id:       'cp5',
          sentence: '"Pound for pound, the Bambu is the best ___ for your buck."',
          answers:  ['bang'],
          hint:     'Idiom — value-for-money.',
        },
      ],
    },

    // ─── Step 8 · Production ─────────────────────────────────
    {
      kind:         'production',
      title:        'Now you',
      intro:        'Roleplay with your teacher. You\'re thinking about starting a hobby (any hobby — 3D printing, baking sourdough, learning guitar, getting into chess). Your teacher is the friend who\'s been doing it for years. Ask for advice.',
      mode:         'speaking',
      prompt:       'Roleplay a conversation with your teacher — about 90 seconds of talking. You ask them for advice about starting a new hobby; they answer like an experienced friend. Use at least 3 of: a 1st conditional ("if I buy X, I\'ll…"), a 2nd conditional ("if I had more money, I\'d…"), a 3rd conditional ("if I\'d started earlier, I would\'ve…"), at least one comparative ("X is cheaper / harder / better than Y"), and the idiom "bang for your buck". Open it like Diana does — give yourself permission to ask the dumb question first.',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minSeconds:   90,
    },
  ],
};
