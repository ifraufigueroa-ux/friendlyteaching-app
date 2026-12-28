// Friendlistenings® — B2 · Why the climate strike worked where others failed
//
// A ~2:30 radio interview. Dr Noor Haddad, a sociologist of social
// movements, is asked by host Ivan Ruiz what specifically the 2026
// climate strike did differently from the dozens of earlier mobilisations
// that fizzled out. Her answer refuses the moral framing and insists
// on strategic specificity.
//
// CEFR: B2 — nominalisation moderate, phrasal verbs figurative
// (fizzle out, hollow out, back off, walk back), concede-then-pivot,
// hedged quantification, 3rd conditional.

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB2ClimateStrikeWorked: FLLesson = {
  id:           'b2-climate-strike-worked',
  title:        'Why the climate strike worked where others failed',
  subtitle:     'A social-movements sociologist on strategy, not slogans',
  level:        'B2',
  topic:        'Social movements · strategy · climate politics',
  scenario:     'Dr Noor Haddad studies why some social movements translate attention into policy and others don\'t. Asked by Ivan Ruiz about the 2026 climate strike that forced a cabinet reshuffle in three European governments, she refuses the moral framing and points at five specific moves the organisers made that most earlier strikes missed.',
  estimatedMin: 40,
  tags:         ['social-movements', 'strategy', 'nominalisation', 'phrasal-verbs', 'critical-thinking'],
  createdAt:    '2026-12-18',

  cover: { accent: '#2F6B4F', emoji: '🌡' },

  references: [
    { citation: 'Chenoweth, E., & Stephan, M. J. (2011). Why Civil Resistance Works. Columbia University Press.', note: 'Benchmark text on what distinguishes movements that succeed from those that don\'t.' },
    { citation: 'Jasper, J. M. (2014). Protest: A Cultural Introduction to Social Movements. Polity.', note: 'Framing-vs-strategy distinction Noor leans on.' },
    { citation: 'Fisher, D. R. (2024). Saving Ourselves: From Climate Shocks to Climate Action. Columbia University Press.', note: 'Post-2020 data on the shift from symbolic to disruptive climate action.' },
  ],

  audio: {
    durationSec: 128,
    speakers: [
      { id: 'ivan', displayName: 'Ivan',  accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'cjVigY5qzO86Huf0OWal', name: 'Eric', note: 'ElevenLabs · mature US male — host who\'s read the research and wants her to be specific.' } },
      { id: 'noor', displayName: 'Noor',  accent: 'UK', gender: 'f',
        suggestedVoice: { voiceId: 'XB0fDUnXU5powFXDhCwa', name: 'Charlotte', note: 'ElevenLabs · British female, precise — reads as a researcher who is tired of explaining the same point and will finally name the specifics.' } },
    ],
    script: [
      { speakerId: 'ivan', approxStartSec:   0, text: 'Noor, the 2026 climate strike shifted three cabinets in Europe. Every previous version of this movement generated marches, headlines, hashtags — and then nothing. What did the organisers do differently this time?' },
      { speakerId: 'noor', approxStartSec:  14, text: 'Let me resist the frame of your question for a second. It\'s tempting to say they finally "did it right", as if there was some moral shortcoming before. By and large, the earlier movements were strategically poorer, not morally weaker. What changed is five specific moves, and they\'re all boring in the way real political strategy is boring.' },
      { speakerId: 'ivan', approxStartSec:  39, text: 'Name them.' },
      { speakerId: 'noor', approxStartSec:  42, text: 'First, they held their fire. They refused to announce dates for eleven months while the coalition got built, which meant that when the strike came, it was already national and cross-sector. Second, they identified a measurable, revocable demand — not "climate justice", which doesn\'t fit on a parliamentary vote, but the specific industrial permits already granted to three new gas projects. Something a minister could actually walk back by Tuesday.' },
      { speakerId: 'ivan', approxStartSec:  76, text: 'That\'s two. Keep going.' },
      { speakerId: 'noor', approxStartSec:  80, text: 'Third, they hollowed out the business case against them. Six weeks before the strike, they published a credible fiscal counter-model. That took the "but it will cost jobs" line out of the minister\'s mouth. Fourth, they cultivated a defection — a mid-career civil servant from the energy ministry who resigned on camera the morning of the strike. That did more than ten thousand protestors. And fifth, they set a sunset clause on the action. They announced in advance that if the permits weren\'t rescinded within seven days, the action would end anyway. That took the "they\'ll never stop" fear off the table.' },
      { speakerId: 'ivan', approxStartSec: 123, text: 'The counter-argument is: this won\'t scale. You can\'t pull off five specific strategic moves every time.' },
      { speakerId: 'noor', approxStartSec: 132, text: 'Granted. But the honest version of that counter-argument is: most climate strikes until now haven\'t pulled off any of the five. If a movement can deliver two or three of them consistently, the base rate changes. That\'s what we\'re watching.' },
    ],
  },

  steps: [
    {
      kind: 'lead-in', title: 'Before we start', hookEmoji: '🌡',
      intro: 'Social movements that succeed don\'t usually do so because they were morally louder than earlier ones — they do it because they made strategic choices the earlier ones didn\'t. Today, sociologist Noor Haddad explains exactly which strategic choices the 2026 climate strike made, and refuses the moral framing on the way in. Sources below.',
      openQuestions: [
        { id: 'li1', prompt: 'When a protest movement in your country succeeded or failed, could you name the STRATEGIC reason why — or do you tend to say "the public wasn\'t ready"?' },
        { id: 'li2', prompt: 'Is there a moral problem with treating activism as strategy? Why do we flinch from that framing?' },
        { id: 'li3', prompt: 'Which of Noor\'s five moves — holding fire, measurable demand, business counter-case, inside defection, sunset clause — do you think is easiest to replicate in another context?' },
      ],
    },
    {
      kind: 'vocab', title: 'Key vocabulary', intro: '10 B2 items.',
      items: [
        { id: 'v1', word: 'to fizzle out',           pos: 'phrasal-verb', translation: 'Apagarse, perder fuerza.', example: 'The earlier mobilisations fizzled out.', definition: 'to lose energy gradually and come to nothing' },
        { id: 'v2', word: 'to hold (one\'s) fire',   pos: 'idiom', translation: 'Contener el fuego / esperar antes de actuar.', example: 'They held their fire for eleven months.', definition: 'to delay a decisive action deliberately, for tactical reasons' },
        { id: 'v3', word: 'a measurable demand',     pos: 'noun', translation: 'Una demanda medible.', example: 'A measurable, revocable demand.', definition: 'a request specific enough that you can check whether it was met' },
        { id: 'v4', word: 'to walk (something) back',pos: 'phrasal-verb', translation: 'Retroceder / revertir algo.', example: 'Something a minister could actually walk back by Tuesday.', definition: 'to reverse a public position or decision' },
        { id: 'v5', word: 'to hollow out',           pos: 'phrasal-verb', translation: 'Vaciar de contenido.', example: 'They hollowed out the business case against them.', definition: 'to empty something of its substance while leaving the shell' },
        { id: 'v6', word: 'to cultivate a defection',pos: 'phrase', translation: 'Cultivar una deserción (interna).', example: 'They cultivated a defection — a mid-career civil servant.', definition: 'to encourage an insider to publicly change sides' },
        { id: 'v7', word: 'a sunset clause',         pos: 'noun', translation: 'Una cláusula de caducidad.', example: 'They set a sunset clause on the action.', definition: 'a built-in end date after which something stops automatically' },
        { id: 'v8', word: 'the base rate',           pos: 'noun', translation: 'La tasa base.', example: 'The base rate changes.', definition: 'the typical level of something across many cases — a statistical baseline' },
        { id: 'v9', word: 'to resist the frame (of)', pos: 'phrase', translation: 'Rebatir el marco (de).', example: 'Let me resist the frame of your question.', definition: 'to refuse to answer inside the assumptions of a question' },
        { id: 'v10', word: 'strategically poorer, not morally weaker', pos: 'phrase', translation: 'Más pobres en estrategia, no más débiles moralmente.', example: 'The earlier movements were strategically poorer, not morally weaker.', definition: 'a B2 reframing move that separates tactics from ethics' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: 'If a movement "fizzles out", it…',
          options: [{ id: 'a', text: 'grows very quickly' },
{ id: 'b', text: 'becomes very powerful' },
{ id: 'c', text: 'slowly loses energy' }
          ],
          correct: 'c', explain: 'The host describes it: marches, headlines, hashtags, "and then nothing".' },
        { kind: 'mcq', id: 'vq2', prompt: 'A "sunset clause" is…',
          options: [{ id: 'a', text: 'a decoration in the text of a law' },
{ id: 'b', text: 'a rule about working after dark' },
{ id: 'c', text: 'a fixed date when something ends' }
          ],
          correct: 'c', explain: 'The organisers said the action "would end anyway" after seven days.' },
        { kind: 'mcq', id: 'vq3', prompt: '"To hold one\'s fire" means…',
          options: [{ id: 'a', text: 'to attack as soon as possible' },
{ id: 'b', text: 'to wait on purpose before acting' },
{ id: 'c', text: 'to protect something from a fire' }
          ],
          correct: 'b', explain: 'The organisers "refused to announce dates for eleven months" while they built the coalition.' },
      ],
    },
    {
      kind: 'prediction', title: 'What will you hear?', intro: 'Guess.',
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'Noor\'s opening move will be to…',
          options: [
            { id: 'a', text: 'agree with the host\'s framing and say the movement was finally "doing it right"' },
            { id: 'b', text: 'resist the moral framing and reframe it as strategic specificity' },
            { id: 'c', text: 'refuse to answer' }
          ],
          correct: 'b', explain: 'Listen for "Let me resist the frame of your question". She prefers to talk about strategy, not morality.' },
        { kind: 'mcq', id: 'p2', prompt: 'When Ivan says the counter-argument is "this won\'t scale", Noor will…',
          options: [
            { id: 'a', text: 'concede partially — "Granted, but the honest version is that most earlier strikes hit zero of the five"' },
            { id: 'b', text: 'ignore it' },
            { id: 'c', text: 'accept the full point and give up' }
          ],
          correct: 'a', explain: 'Listen for "Granted. But…": she accepts part of the objection and then answers it.' },
      ],
    },
    {
      kind: 'gist', title: 'Listen for the big picture', intro: 'First listen.',
      listenFor: ['Noor\'s refusal of the moral frame', 'The 5 specific strategic moves she names', 'Her reply to the "won\'t scale" objection'],
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'Noor\'s overall reframe is that earlier climate strikes were…',
          options: [
            { id: 'a', text: 'strategically poorer, not morally weaker' },
            { id: 'b', text: 'morally weaker and strategically fine' },
            { id: 'c', text: 'equally effective' }
          ],
          correct: 'a', explain: 'Noor says "the earlier movements were strategically poorer, not morally weaker".' },
        { kind: 'mcq', id: 'g2', prompt: 'Which of the following is NOT one of Noor\'s five moves?',
          options: [
            { id: 'a', text: 'waiting eleven months before announcing dates' },
            { id: 'b', text: 'asking for something that can be measured' },
            { id: 'c', text: 'raising ten million euros for advertising' },
            { id: 'd', text: 'winning over someone from the ministry' }
          ],
          correct: 'c', explain: 'Noor never talks about advertising. The other three are her first, second and fourth moves.' },
        { kind: 'true-false', id: 'g3', prompt: 'Noor says the sunset clause took the "they\'ll never stop" fear off the table.',
          correct: 'T', explain: 'Verbatim framing.' },
        { kind: 'mcq', id: 'g4', prompt: 'Noor\'s closing response to the "this won\'t scale" objection is:',
          options: [
            { id: 'a', text: 'even two or three of the moves would change the results' },
            { id: 'b', text: 'she agrees that the movement will never work so well again' },
            { id: 'c', text: 'she doesn\'t know, and nobody has studied the question yet' }
          ],
          correct: 'a', explain: 'Noor says "If a movement can deliver two or three of them consistently, the base rate changes."' },
      ],
      allowTranscript: false,
    },
    {
      kind: 'detail', title: 'Listen for the details', intro: 'Second listen.', allowTranscript: true,
      questions: [
        { kind: 'gap-fill', id: 'd1', sentence: 'The organisers refused to announce strike dates for ___ months while they built the coalition.',
          answers: ['eleven'], alts: [['11']], hint: 'Exact number.' },
        { kind: 'mcq', id: 'd2', prompt: 'Why does Noor reject "climate justice" as a demand?',
          options: [
            { id: 'a', text: 'A parliament can\'t vote on it' },
            { id: 'b', text: 'It is already too popular' },
            { id: 'c', text: 'It is not moral enough' }
          ],
          correct: 'a', explain: 'Noor says it "doesn\'t fit on a parliamentary vote". The gas permits do.' },
        { kind: 'gap-fill', id: 'd3', sentence: 'Six weeks before the strike, the organisers published a credible fiscal ___-model.',
          answers: ['counter'], hint: 'A specific document that took the "it will cost jobs" line away.' },
        { kind: 'mcq', id: 'd4', prompt: 'The inside defection was from…',
          options: [
            { id: 'a', text: 'a professor from a public university' },
            { id: 'b', text: 'an actor who is famous in Europe' },
            { id: 'c', text: 'a civil servant from the ministry' }
          ],
          correct: 'c', explain: 'Noor describes "a mid-career civil servant from the energy ministry who resigned on camera".' },
        { kind: 'true-false', id: 'd5', prompt: 'The sunset clause was set at seven days: if permits weren\'t rescinded, the action would end anyway.',
          correct: 'T', explain: 'Exact mechanism.' },
        { kind: 'gap-fill', id: 'd6', sentence: 'The organisers refused to announce dates for ___ months while they built the coalition.',
          answers: ['eleven'], alts: [['11']], hint: 'The exact number Noor gives for the silent-build phase.' },
      ],
    },
    {
      kind: 'language-awareness', title: 'Notice these expressions', intro: 'Five expressions from the conversation that you can reuse.',
      chunks: [
        { id: 'c1', chunk: 'let me resist the frame of your question', category: 'discourse-marker', gloss: 'Permíteme rebatir el marco de la pregunta.', example: 'Let me resist the frame of your question for a second.', notice: 'B2 researcher move. You refuse the assumption inside the question before you answer. Keeps you from being trapped into a false binary.' },
        { id: 'c2', chunk: 'strategically poorer, not morally weaker', category: 'collocation', gloss: 'Más pobres estratégicamente, no más débiles moralmente.', example: 'The earlier movements were strategically poorer, not morally weaker.', notice: 'B2 parallel "not X, but Y" move. Separates two dimensions that the questioner was conflating.' },
        { id: 'c3', chunk: 'to hollow out / to walk back', category: 'phrasal-verb', gloss: 'Vaciar de contenido / retroceder públicamente.', example: 'They hollowed out the business case. Something a minister could walk back by Tuesday.', notice: 'Two B2 strategic phrasal verbs. Both figurative, both common in professional analysis of politics and policy.' },
        { id: 'c4', chunk: 'that took X off the table', category: 'collocation', gloss: 'Eso dejó X fuera de la mesa.', example: 'That took the "but it will cost jobs" line out of the minister\'s mouth. That took the "they\'ll never stop" fear off the table.', notice: 'B2 negotiation metaphor. "Off the table" = no longer available as an argument or option.' },
        { id: 'c5', chunk: 'the honest version of that counter-argument is', category: 'discourse-marker', gloss: 'La versión honesta de ese contraargumento es…', example: 'The honest version of that counter-argument is: most climate strikes until now haven\'t pulled off any of the five.', notice: 'B2 concession-reframe. Admits the objection, then restates it in a way that favours your position without dismissing it.' },
      ],
    },
    {
      kind: 'controlled-practice', title: 'Guided practice', intro: 'Use the expressions from Step 6 in short tasks.',
      activities: [
        { kind: 'mcq', id: 'cp1', prompt: 'Which sentence uses "hollow out" correctly as an argument move?',
          options: [
            { id: 'a', text: 'The report hollowed out their cost estimate with new data.' },
            { id: 'b', text: 'The report hollowed out the shoes of the other politicians.' },
            { id: 'c', text: 'The report hollowed out the dinner of the whole opposition.' }
          ],
          correct: 'a', explain: 'Hollow out an argument = empty it of substance.' },
        { kind: 'gap-fill', id: 'cp2', sentence: 'By publishing the audit, the committee took the "we had no data" excuse ___ the table.',
          answers: ['off'], hint: 'A small word that shows separation. The whole phrase means "no longer available as an option".' },
        { kind: 'mcq', id: 'cp3', prompt: 'Which sentence uses "walk back" correctly?',
          options: [
            { id: 'a', text: 'The minister had to walk back her promise.' },
            { id: 'b', text: 'The minister walked back to her office slowly.' },
            { id: 'c', text: 'The minister walked back the rain that day.' }
          ],
          correct: 'a', explain: 'Walk back = reverse a public position.' },
        { kind: 'gap-fill', id: 'cp4', sentence: 'The bill has a built-in ___ clause — it expires in three years unless renewed.',
          answers: ['sunset'], hint: 'A specific policy term.' },
        { kind: 'mcq', id: 'cp5', prompt: 'Which is a correct bounded concession?',
          options: [
            { id: 'a', text: 'Granted I don\'t understand the question that you are asking me.' },
            { id: 'b', text: 'Granted, the rollout was uneven. But it exceeded the plan.' },
            { id: 'c', text: 'Granted the rollout was uneven, so we cancelled the project.' }
          ],
          correct: 'b', explain: 'It accepts a weakness, and then "But" introduces the stronger fact.' },
        { kind: 'gap-fill', id: 'cp6', sentence: 'The earlier campaigns ___ out before reaching parliament.',
          answers: ['fizzled'], hint: 'Phrasal verb for quiet failure.' },
        { kind: 'mcq', id: 'cp7', prompt: 'Which move would "take an objection off the table"?',
          options: [
            { id: 'a', text: 'publishing data that answers it in advance' },
            { id: 'b', text: 'shouting at the person who raises it' },
            { id: 'c', text: 'ignoring it until people forget about it' }
          ],
          correct: 'a', explain: 'Noor\'s example is the fiscal model that "took the \'but it will cost jobs\' line out of the minister\'s mouth".' },
      ],
    },
    {
      kind: 'production', title: 'Now you',
      intro: '2 minutes speaking or 140 words writing.',
      mode: 'speaking',
      prompt: 'Think of a movement, a campaign at work, or an attempt to change something at your university or company that SUCCEEDED or FAILED. Separate the strategic reasons from the moral ones. Which of Noor\'s five moves — holding fire, measurable demand, hollowing out the counter-case, cultivating a defection, sunset clause — were present, and which were missing? Use at least one "resist the frame" move, one phrasal verb from the lesson, and one bounded concession.',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minSeconds: 120,
    },
  ],
};
