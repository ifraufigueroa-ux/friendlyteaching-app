// Friendlistenings® — B2 · Cities that don't want more tourists
//
// A ~2:30 interview. Lara Ferretti, an economist at a Barcelona
// think-tank, is pushed on why cities like Barcelona, Lisbon and
// Kyoto are publicly discouraging tourism. B2 — nominalisation,
// phrasal verbs figurative, bounded concession, modal perfects.

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB2CitiesDontWantTourists: FLLesson = {
  id:           'b2-cities-dont-want-tourists',
  title:        'Cities that don\'t want more tourists',
  subtitle:     'An urban economist on Barcelona, Lisbon and Kyoto',
  level:        'B2',
  topic:        'Urban policy · over-tourism · the carrying-capacity debate',
  scenario:     'Lara Ferretti, a Barcelona-based urban economist, is pushed by host Matteo on why three cities are publicly asking people NOT to come. She rejects the "ungrateful" framing and names three structural causes.',
  estimatedMin: 40,
  tags:         ['urban-policy', 'tourism', 'critical-thinking', 'nominalisation', 'phrasal-verbs'],
  createdAt:    '2026-12-19',

  cover: { accent: '#C06A8B', emoji: '🏨' },

  references: [
    { citation: 'Dodds, R., & Butler, R. (2019). Overtourism: Issues, Realities and Solutions. De Gruyter.', note: 'Reference text for the carrying-capacity framing.' },
    { citation: 'Ajuntament de Barcelona (2024). Pla Especial Urbanístic d\'Allotjaments Turístics (PEUAT) evaluation.', note: 'Policy anchor Lara cites.' },
  ],

  audio: {
    durationSec: 150,
    speakers: [
      { id: 'matteo', displayName: 'Matteo', accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'iP95p4xoKVk53GoZ742B', name: 'Chris', note: 'ElevenLabs · casual US male — curious journalist.' } },
      { id: 'lara',   displayName: 'Lara',   accent: 'UK', gender: 'f',
        suggestedVoice: { voiceId: 'XB0fDUnXU5powFXDhCwa', name: 'Charlotte', note: 'ElevenLabs · British female — economist precise with claims.' } },
    ],
    script: [
      { speakerId: 'matteo', approxStartSec:   0, text: 'Lara, Barcelona, Lisbon and Kyoto have each publicly discouraged tourism this year. The international press has called it "ungrateful". Is it?' },
      { speakerId: 'lara',   approxStartSec:  12, text: 'That framing says more about the press than about the cities. These are places that depend on tourism for serious fractions of GDP. They would not scare it away on principle. What they are doing is signalling that the current model has reached what we\'d call a carrying capacity, and the costs now outweigh the benefits at the margin.' },
      { speakerId: 'matteo', approxStartSec:  36, text: 'Costs to whom?' },
      { speakerId: 'lara',   approxStartSec:  39, text: 'To residents, mainly. Housing in the central districts is unaffordable at local salaries. Grocery shops have been converted into souvenir outlets. The water, waste and transit systems were designed for a population that\'s now doubled or tripled on peak weekends. Granted, those are old complaints; what\'s new is that the data is now hard enough to make it into the policy record.' },
      { speakerId: 'matteo', approxStartSec:  66, text: 'What about the argument that the tourists just go elsewhere if you push back?' },
      { speakerId: 'lara',   approxStartSec:  73, text: 'That\'s partly true, and the cities know that. The shift is towards the inner ring — Gracia in Barcelona, Alfama in Lisbon. That\'s not costless, but it buys the central districts time to reset rents and re-permit housing. By our reading, it\'s a managed redistribution of the externality rather than a cure. Nobody is pretending otherwise.' },
      { speakerId: 'matteo', approxStartSec: 100, text: 'And the broader lesson?' },
      { speakerId: 'lara',   approxStartSec: 103, text: 'The broader lesson is about the vocabulary of growth. For forty years, "more visitors" was treated as self-evidently good. What the three cases together show is that there is a specific threshold — not a vague one — past which more visitors mean fewer functioning neighbourhoods. The honest move, which Barcelona at least is now making, is to say that threshold out loud and defend it. That doesn\'t make the city ungrateful. It makes the city serious.' },
    ],
  },

  steps: [
    {
      kind: 'lead-in', title: 'Before we start', hookEmoji: '🏨',
      intro: 'A city that officially discourages its visitors is a strange sight. Today Lara Ferretti pushes back on the easy "ungrateful" label and names what Barcelona, Lisbon and Kyoto are actually doing when they say "fewer, please". The vocabulary is "carrying capacity" and "externality".',
      openQuestions: [
        { id: 'li1', prompt: 'Has over-tourism visibly changed a city or neighbourhood you know?' },
        { id: 'li2', prompt: 'Is it reasonable for a city to say "fewer visitors, please", or is that unfair to the people whose jobs depend on tourism?' },
        { id: 'li3', prompt: 'Lara says "more visitors was treated as self-evidently good for forty years". Can you think of other things we treated as good without a threshold?' },
      ],
    },
    {
      kind: 'vocab', title: 'Key vocabulary', intro: '10 B2 items.',
      items: [
        { id: 'v1', word: 'to discourage',             pos: 'verb',    translation: 'Desincentivar / desalentar.',   example: 'Barcelona has discouraged tourism this year.',        definition: 'to try to make people choose not to do something' },
        { id: 'v2', word: 'a fraction of GDP',          pos: 'phrase',  translation: 'Una fracción del PIB.',          example: 'Depends on tourism for serious fractions of GDP.',     definition: 'a measurable share of a country\'s economic output' },
        { id: 'v3', word: 'carrying capacity',          pos: 'noun',    translation: 'Capacidad de carga.',           example: 'The current model has reached a carrying capacity.',  definition: 'the maximum sustainable level before damage starts' },
        { id: 'v4', word: 'to outweigh the benefits',   pos: 'phrase',  translation: 'Superar los beneficios.',       example: 'The costs now outweigh the benefits at the margin.',    definition: 'to be larger than the benefits' },
        { id: 'v5', word: 'unaffordable',               pos: 'adjective', translation: 'Inasequible.',                example: 'Unaffordable at local salaries.',                      definition: 'too expensive for most people to buy' },
        { id: 'v6', word: 'an externality',             pos: 'noun',    translation: 'Una externalidad.',             example: 'A managed redistribution of the externality.',         definition: 'a cost (or benefit) borne by people who didn\'t choose it' },
        { id: 'v7', word: 'self-evidently good',        pos: 'phrase',  translation: 'Evidentemente bueno (sin discusión).', example: 'More visitors was treated as self-evidently good.', definition: 'treated as obviously good without needing argument' },
        { id: 'v8', word: 'a threshold',                pos: 'noun',    translation: 'Un umbral.',                    example: 'There is a specific threshold.',                       definition: 'the level at which something changes meaningfully' },
        { id: 'v9', word: 'to buy (something) time',    pos: 'phrase',  translation: 'Ganar tiempo para (algo).',     example: 'It buys the central districts time to reset rents.',    definition: 'to create space for a slow process to happen' },
        { id: 'v10', word: 'to defend (a decision) out loud', pos: 'phrase', translation: 'Defender (una decisión) en público.', example: 'To say that threshold out loud and defend it.', definition: 'to argue for a controversial choice publicly, not quietly' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: '"Carrying capacity" means…',
          options: [
            { id: 'a', text: 'the maximum sustainable level before damage starts' },
            { id: 'b', text: 'the number of tourists in a hotel' },
            { id: 'c', text: 'the amount an elevator can hold' }
          ],
          correct: 'a', explain: 'B2 environmental / policy term.' },
        { kind: 'mcq', id: 'vq2', prompt: 'An "externality" in economics is…',
          options: [
            { id: 'a', text: 'a tax on imports' },
            { id: 'b', text: 'a cost (or benefit) borne by people who didn\'t choose it' },
            { id: 'c', text: 'something outside the country' }
          ],
          correct: 'b', explain: 'B2 economics vocabulary.' },
        { kind: 'mcq', id: 'vq3', prompt: '"To buy X time" means to…',
          options: [
            { id: 'a', text: 'create space for a slow process to happen' },
            { id: 'b', text: 'purchase a timer' },
            { id: 'c', text: 'arrive early' }
          ],
          correct: 'a', explain: 'B2 strategy phrase.' },
      ],
    },
    {
      kind: 'prediction', title: 'What will you hear?', intro: 'Guess.',
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'How will Lara respond to "ungrateful"?',
          options: [
            { id: 'a', text: 'reject it: it says more about the press than the cities' },
            { id: 'b', text: 'refuse to answer' },
            { id: 'c', text: 'agree' }
          ],
          correct: 'a', explain: 'The B2 reframe.' },
        { kind: 'mcq', id: 'p2', prompt: 'What phrase will she use for "too much tourism"?',
          options: [
            { id: 'a', text: 'a tourism bubble' },
            { id: 'b', text: 'moral panic' },
            { id: 'c', text: 'carrying capacity + externality' }
          ],
          correct: 'c', explain: 'B2 analytical register.' },
      ],
    },
    {
      kind: 'gist', title: 'Listen for the big picture', intro: 'First listen.',
      listenFor: ['Lara\'s core reframe (carrying capacity)', 'Who bears the costs', 'The "serious city" closer'],
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'What does Lara say the cities are signalling?',
          options: [
            { id: 'a', text: 'the current model has reached a carrying capacity; costs outweigh benefits at the margin' },
            { id: 'b', text: 'they want higher taxes' },
            { id: 'c', text: 'they hate foreigners' }
          ],
          correct: 'a', explain: 'Core reframe.' },
        { kind: 'mcq', id: 'g2', prompt: 'Who pays the current costs?',
          options: [
            { id: 'a', text: 'the tourists themselves' },
            { id: 'b', text: 'residents: unaffordable housing, converted shops, overloaded utilities' },
            { id: 'c', text: 'the federal government' }
          ],
          correct: 'b', explain: 'The distributional map.' },
        { kind: 'true-false', id: 'g3', prompt: 'Lara agrees the shift of visitors to the inner-ring neighbourhoods is a cure, not a managed redistribution.',
          correct: 'F', explain: 'She says the opposite — it\'s a managed redistribution, not a cure.' },
        { kind: 'mcq', id: 'g4', prompt: 'What is Lara\'s closing move?',
          options: [
            { id: 'a', text: 'past a specific threshold, more visitors mean fewer functioning neighbourhoods; saying that threshold out loud makes a city serious, not ungrateful' },
            { id: 'b', text: 'she refuses to close' },
            { id: 'c', text: 'the cities should ban all tourism' }
          ],
          correct: 'a', explain: 'Verbatim closer.' },
      ],
      allowTranscript: false,
    },
    {
      kind: 'detail', title: 'Listen for the details', intro: 'Second listen.', allowTranscript: true,
      questions: [
        { kind: 'mcq', id: 'd1', prompt: 'Lara mentions THREE things the central-district infrastructure was NOT designed for. Which three?',
          options: [
            { id: 'a', text: 'parks, beaches and museums' },
            { id: 'b', text: 'schools, hospitals and libraries' },
            { id: 'c', text: 'water, waste and transit systems carrying 2-3x their design population on peak weekends' }
          ],
          correct: 'c', explain: 'Verbatim infrastructure list.' },
        { kind: 'gap-fill', id: 'd2', sentence: 'Grocery shops have been converted into ___ outlets.',
          answers: ['souvenir'], hint: 'Tourist-oriented shop type.' },
        { kind: 'gap-fill', id: 'd3', sentence: 'The shift is towards the inner ring — ___ in Barcelona, Alfama in Lisbon.',
          answers: ['Gracia'], alts: [['Grácia']], hint: 'A Barcelona neighbourhood.' },
        { kind: 'true-false', id: 'd4', prompt: 'Lara says "more visitors" was treated as self-evidently good for FORTY years.',
          correct: 'T', explain: 'Verbatim.' },
        { kind: 'mcq', id: 'd5', prompt: 'When Lara says "the costs now outweigh the benefits at the margin", she is using…',
          options: [
            { id: 'a', text: 'moral register' },
            { id: 'b', text: 'economics register — talking about the NEXT additional visitor, not all visitors' },
            { id: 'c', text: 'legal register' }
          ],
          correct: 'b', explain: '"At the margin" = at the edge where the next decision is made.' },
        { kind: 'gap-fill', id: 'd6', sentence: 'Lara says the shift is towards the inner ring — Gracia in Barcelona and ___ in Lisbon.',
          answers: ['Alfama'], hint: 'The Lisbon neighbourhood Lara names.' },
      ],
    },
    {
      kind: 'language-awareness', title: 'Notice these expressions', intro: '5 B2 moves.',
      chunks: [
        { id: 'c1', chunk: 'that framing says more about X than Y', category: 'discourse-marker', gloss: 'Ese planteamiento dice más sobre X que sobre Y.', example: 'That framing says more about the press than about the cities.', notice: 'B2 reframe move. Rejects the metaphor behind a question before answering.' },
        { id: 'c2', chunk: 'costs outweigh benefits at the margin', category: 'collocation', gloss: 'Los costos superan los beneficios al margen.', example: 'The costs now outweigh the benefits at the margin.', notice: 'B2 economics phrase. "At the margin" = at the NEXT decision point, not the overall total.' },
        { id: 'c3', chunk: 'granted, X; what\'s new is Y', category: 'grammar-pattern', gloss: 'Reconozco X; lo nuevo es Y.', example: 'Granted, those are old complaints; what\'s new is that the data is now hard enough.', notice: 'B2 bounded concession + pivot. Concedes a long-standing point to make space for a fresh one.' },
        { id: 'c4', chunk: 'by our reading, X is Y (not Z)', category: 'collocation', gloss: 'A nuestro juicio, X es Y (no Z).', example: 'By our reading, it\'s a managed redistribution of the externality rather than a cure.', notice: 'B2 hedged attribution. Signals a specific analysis, not objective truth.' },
        { id: 'c5', chunk: 'that doesn\'t make X ungrateful. It makes X serious', category: 'collocation', gloss: 'Eso no hace que X sea ingrato. Hace que X sea serio.', example: 'That doesn\'t make the city ungrateful. It makes the city serious.', notice: 'B2 reframe closer. Rejects a label and names a better one.' },
      ],
    },
    {
      kind: 'controlled-practice', title: 'Guided practice', intro: '7 drills.',
      activities: [
        { kind: 'mcq', id: 'cp1', prompt: 'Which sentence uses "at the margin" correctly?',
          options: [
            { id: 'a', text: 'The car has no margin.' },
            { id: 'b', text: 'Adding a tenth seat to the car makes it worse at the margin.' },
            { id: 'c', text: 'The margin on the car is ten.' }
          ],
          correct: 'b', explain: 'B2 economics phrase.' },
        { kind: 'gap-fill', id: 'cp2', sentence: 'That framing says more ___ the newspaper than about the policy.',
          answers: ['about'], hint: '"Says more about X than…".' },
        { kind: 'mcq', id: 'cp3', prompt: 'Which sentence uses "granted X; what\'s new is Y" correctly?',
          options: [
            { id: 'a', text: 'Granted the complaints what\'s new.' },
            { id: 'b', text: 'The complaints new.' },
            { id: 'c', text: 'Granted, the complaints are old; what\'s new is the data behind them.' }
          ],
          correct: 'c', explain: 'B2 bounded concession.' },
        { kind: 'gap-fill', id: 'cp4', sentence: 'By ___ reading, the trial is still too small to generalise.',
          answers: ['our'], alts: [['my', 'their']], hint: 'B2 hedged attribution.' },
        { kind: 'mcq', id: 'cp5', prompt: 'Which sentence uses the "doesn\'t make X ungrateful, makes X serious" reframe correctly?',
          options: [
            { id: 'a', text: 'That doesn\'t make the committee weak. It makes the committee careful.' },
            { id: 'b', text: 'Both are correct, but the two-sentence version is the B2-register one.' },
            { id: 'c', text: 'The committee is not weak but careful.' }
          ],
          correct: 'b', explain: 'The reframe pattern upgrades register and precision.' },
        { kind: 'gap-fill', id: 'cp6', sentence: 'The extra investment buys us ___ to retrain the team.',
          answers: ['time'], hint: 'B2 phrase: "buys us ___".' },
        { kind: 'mcq', id: 'cp7', prompt: 'Which sentence uses "carrying capacity" correctly?',
          options: [
            { id: 'a', text: 'The park has a carrying.' },
            { id: 'b', text: 'The park carries five tourists.' },
            { id: 'c', text: 'The national park has clearly reached its carrying capacity.' }
          ],
          correct: 'c', explain: 'B2 environmental / policy term.' },
      ],
    },
    {
      kind: 'production', title: 'Now you',
      intro: '2 minutes speaking or 140 words writing.',
      mode: 'speaking',
      prompt: 'Pick a place in your country where tourism has clearly changed daily life (a city, a beach town, a cultural site). Argue whether the costs now outweigh the benefits "at the margin" for residents. Use at least one bounded concession ("Granted, X; what\'s new is Y"), one "by our/my reading" attribution, and one reframe closer ("That doesn\'t make it X. It makes it Y").',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minSeconds: 120,
    },
  ],
};
