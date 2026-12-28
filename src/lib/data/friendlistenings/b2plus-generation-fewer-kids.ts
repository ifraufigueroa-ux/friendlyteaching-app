// Friendlistenings® — B2+ · When a generation decides to have fewer kids
//
// A ~2:45 radio interview. Demographer Dr Soo-jin Park is pushed by
// host Diego Vargas on why the "falling birthrate" headline keeps
// missing the point in South Korea, Japan and increasingly Chile.
// Her answer refuses both the panic framing and the "it's just
// contraception" dismissal.
//
// CEFR: B2+ — scope subordinators, bounded concession, reframe-the-
// question, nominalisation advanced, modal perfects, hedged
// quantification.

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB2PlusGenerationFewerKids: FLLesson = {
  id:           'b2plus-generation-fewer-kids',
  title:        'When a generation decides to have fewer kids',
  subtitle:     'A demographer on what the birthrate headlines keep missing',
  level:        'B2+',
  topic:        'Demography · policy · care economy · generational shift',
  scenario:     'Dr Soo-jin Park, whose research tracks the falling birth rate across East Asia and parts of Latin America, is pressed by Sunday host Diego Vargas to defend her view that the standard "panic + subsidies" response misreads what is actually a rational generational decision.',
  estimatedMin: 45,
  tags:         ['demography', 'policy', 'critical-thinking', 'scope-subordinators', 'bounded-concession'],
  createdAt:    '2026-12-18',

  cover: { accent: '#C77D9E', emoji: '👶' },

  references: [
    { citation: 'Park, S., & Rindfuss, R. R. (2024). Low Fertility in Korea: A Generational Rationality Perspective. Population and Development Review, 50(2), 341–378.', note: 'Core paper reframing fertility decline as rational response to care deficits.' },
    { citation: 'OECD (2024). Society at a Glance: Fertility and Family Policy Report.', url: 'https://www.oecd.org/social/society-at-a-glance/', note: 'Comparative data Soo-jin cites on policy response effectiveness.' },
    { citation: 'Instituto Nacional de Estadísticas (Chile) (2025). Natalidad y fecundidad 2015–2024.', note: 'Chilean trend line Diego references in the opening.' },
  ],

  audio: {
    durationSec: 165,
    speakers: [
      { id: 'diego',  displayName: 'Diego',  accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'iP95p4xoKVk53GoZ742B', name: 'Chris', note: 'ElevenLabs · casual US male — Sunday-morning host, probing but not antagonistic.' } },
      { id: 'soojin', displayName: 'Soo-jin', accent: 'US', gender: 'f',
        suggestedVoice: { voiceId: 'jSezV46tOzGqoFXOm689', name: 'Shannon', note: 'ElevenLabs · professional US female, middle-aged — explains data like a real researcher.' } },
    ],
    script: [
      { speakerId: 'diego',  approxStartSec:   0, text: 'Soo-jin, Korea\'s fertility rate hit zero-point-six last year. Japan is close behind. Chile just dropped under 1.2. The policy response everywhere is the same: panic, then subsidies. You\'ve said that\'s a misdiagnosis. Make the case.' },
      { speakerId: 'soojin', approxStartSec:  18, text: 'The case isn\'t that it\'s not a problem. It\'s that the problem the subsidies are solving is not the problem that\'s producing the number. Insofar as a cash transfer compensates a family for the direct cost of a child, it works. The decline in births is not primarily a cost decision. It\'s a care-economy decision. And a care-economy decision can\'t be moved with a cheque.' },
      { speakerId: 'diego',  approxStartSec:  45, text: 'Walk me through what you mean by "care-economy decision".' },
      { speakerId: 'soojin', approxStartSec:  50, text: 'A woman in her early thirties in Seoul, Santiago or Osaka is making a rational calculation: if I have a child now, how much of the paid work that currently structures my life will I keep? How much of it will be visible to my employer? How much of the domestic labour will actually be shared, in practice, not in principle? The answer, by and large, is grim. So she defers. By the time the deferral turns into "not at all", she\'s thirty-eight, and the decision is made by biology, not by policy.' },
      { speakerId: 'diego',  approxStartSec:  89, text: 'The conservative counter is that this is just the consequence of contraception becoming freely available. People always wanted fewer children; now they can have them.' },
      { speakerId: 'soojin', approxStartSec: 102, text: 'Admittedly contraception matters — nobody serious disputes that. But the sharp drop in East Asia happened forty years AFTER contraception became widely available. If contraception were the explanation, we\'d have seen the collapse in 1985, not 2020. The timing points at the care economy, not at biology or technology. The timing is the uncomfortable evidence most responses skip.' },
      { speakerId: 'diego',  approxStartSec: 133, text: 'If the subsidy approach is misdirected, what would actually move the number?' },
      { speakerId: 'soojin', approxStartSec: 140, text: 'Nothing can move it quickly. What has moved it, in a handful of places — France pre-2015, Sweden in the early nineties — is heavy, boring infrastructure: universal childcare starting at nine months, enforced parental leave for fathers, legal protection against career penalty. To the extent that a government is serious about the number, the signal is whether it\'s willing to pay for THOSE things, not to post a cheque. Everything else is theatre.' },
    ],
  },

  steps: [
    {
      kind: 'lead-in', title: 'Before we start', hookEmoji: '👶',
      intro: 'The "fertility crisis" conversation keeps generating the same policy response — cash transfers, baby bonuses, tax breaks — and the same disappointing outcome. Demographer Soo-jin Park argues that the standard response is solving the wrong problem. Sources at the bottom of this card.',
      openQuestions: [
        { id: 'li1', prompt: 'In your country, are people having fewer children than a generation ago? How is the public conversation about it framed — as a crisis, a choice, a problem for the economy?' },
        { id: 'li2', prompt: 'Is a cash subsidy a credible answer to the question "should I have a child?" What would it actually need to cover?' },
        { id: 'li3', prompt: 'If a government wanted to signal that it was SERIOUS about supporting parents, what single policy would be the cleanest proof?' },
      ],
    },
    {
      kind: 'vocab', title: 'Key vocabulary', intro: '10 B2+ items.',
      items: [
        { id: 'v1', word: 'fertility rate',        pos: 'noun', translation: 'Tasa de fertilidad.', example: 'Korea\'s fertility rate hit zero-point-six.', definition: 'the average number of children born per woman of reproductive age' },
        { id: 'v2', word: 'a misdiagnosis',        pos: 'noun', translation: 'Un diagnóstico erróneo.', example: 'You\'ve said that\'s a misdiagnosis.', definition: 'identifying the wrong cause of a problem' },
        { id: 'v3', word: 'a care-economy decision',pos: 'noun', translation: 'Una decisión sobre la economía del cuidado.', example: 'It\'s a care-economy decision.', definition: 'a decision shaped by how a society organises unpaid care work' },
        { id: 'v4', word: 'to defer (a decision)', pos: 'verb', translation: 'Posponer (una decisión).', example: 'She defers.', definition: 'to postpone a decision — often repeatedly' },
        { id: 'v5', word: 'domestic labour',       pos: 'noun', translation: 'Trabajo doméstico.', example: 'How much of the domestic labour will actually be shared?', definition: 'the unpaid household work needed to run a family' },
        { id: 'v6', word: 'in principle vs in practice', pos: 'phrase', translation: 'En principio vs. en la práctica.', example: 'Shared, in practice, not in principle.', definition: 'a B2+ distinction between stated and actual arrangements' },
        { id: 'v7', word: 'insofar as / to the extent that', pos: 'phrase', translation: 'En la medida en que.', example: 'Insofar as a cash transfer compensates a family… To the extent that a government is serious…', definition: 'C1-adjacent scope subordinators' },
        { id: 'v8', word: 'uncomfortable evidence',pos: 'phrase', translation: 'Evidencia incómoda.', example: 'The timing is the uncomfortable evidence most responses skip.', definition: 'evidence that doesn\'t fit the preferred narrative' },
        { id: 'v9', word: 'theatre (policy theatre)', pos: 'noun', translation: 'Teatro (político / de políticas).', example: 'Everything else is theatre.', definition: 'actions taken for visibility, not for effect' },
        { id: 'v10', word: 'legal protection against career penalty', pos: 'phrase', translation: 'Protección legal contra el castigo profesional (por maternidad).', example: 'Legal protection against career penalty.', definition: 'laws preventing employers from penalising parents for taking leave' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: '"Insofar as" signals that…',
          options: [
            { id: 'a', text: 'a claim holds true within a specific scope, not beyond' },
            { id: 'b', text: 'the speaker is making an exception' },
            { id: 'c', text: 'the speaker is rejecting the question entirely' }
          ],
          correct: 'a', explain: 'It means "to the degree that". A cash transfer works only for "the direct cost of a child".' },
        { kind: 'mcq', id: 'vq2', prompt: '"Policy theatre" describes…',
          options: [
            { id: 'a', text: 'actions taken only to be seen' },
            { id: 'b', text: 'cartoons about politicians' },
            { id: 'c', text: 'a play about a government' }
          ],
          correct: 'a', explain: 'Soo-jin says the signal is whether a government pays for real services. "Everything else is theatre."' },
        { kind: 'mcq', id: 'vq3', prompt: 'The distinction "in principle vs in practice" is often used to…',
          options: [
            { id: 'a', text: 'compare two countries that have similar laws' },
            { id: 'b', text: 'compare what is said with what really happens' },
            { id: 'c', text: 'compare two different periods of time' }
          ],
          correct: 'b', explain: 'Soo-jin asks how much housework "will actually be shared, in practice, not in principle".' },
      ],
    },
    {
      kind: 'prediction', title: 'What will you hear?', intro: 'Guess.',
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'Soo-jin will argue that falling birth rates in East Asia are mainly driven by…',
          options: [
            { id: 'a', text: 'care-economy decisions by women in their thirties' },
            { id: 'b', text: 'climate anxiety' },
            { id: 'c', text: 'contraception becoming available' }
          ],
          correct: 'a', explain: 'The topic is care and work. She says that a cheque can\'t change this kind of decision.' },
        { kind: 'mcq', id: 'p2', prompt: 'Her closing recommendation to a government that is "serious" will be…',
          options: [
            { id: 'a', text: 'advertising campaigns' },
            { id: 'b', text: 'bigger cash subsidies' },
            { id: 'c', text: 'infrastructure: universal childcare, fathers\' leave, legal protection against career penalty' }
          ],
          correct: 'c', explain: 'If the problem is care and careers, the solution has to be childcare, leave and legal protection.' },
      ],
    },
    {
      kind: 'gist', title: 'Listen for the big picture', intro: 'First listen.',
      listenFor: ['Soo-jin\'s key reframe', 'Why she rejects the contraception explanation', 'Her list of infrastructure measures'],
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'Soo-jin\'s reframe is that the fertility decline is NOT primarily a…',
          options: [{ id: 'a', text: 'biological decision' },
{ id: 'b', text: 'moral decision' },
{ id: 'c', text: 'cost decision' }
          ],
          correct: 'c', explain: '"The decline is not primarily a cost decision. It\'s a care-economy decision."' },
        { kind: 'mcq', id: 'g2', prompt: 'Why does Soo-jin reject the contraception explanation?',
          options: [
            { id: 'a', text: 'She personally dislikes contraception' },
            { id: 'b', text: 'Contraception isn\'t available in Asia' },
            { id: 'c', text: 'The drop came forty years too late' }
          ],
          correct: 'c', explain: 'Soo-jin says "we\'d have seen the collapse in 1985, not 2020" if contraception explained it.' },
        { kind: 'true-false', id: 'g3', prompt: 'Soo-jin says universal childcare, enforced fathers\' leave, and legal protection against career penalty are what has moved the number in a handful of places.',
          correct: 'T', explain: 'Verbatim.' },
        { kind: 'mcq', id: 'g4', prompt: 'Her closing line is:',
          options: [
            { id: 'a', text: '"The number will never recover."' },
            { id: 'b', text: '"The subsidies are enough."' },
            { id: 'c', text: '"Everything else is theatre."' }
          ],
          correct: 'c', explain: 'She says the real signal is paying for childcare and leave, "not to post a cheque".' },
      ],
      allowTranscript: false,
    },
    {
      kind: 'detail', title: 'Listen for the details', intro: 'Second listen.', allowTranscript: true,
      questions: [
        { kind: 'gap-fill', id: 'd1', sentence: 'Korea\'s fertility rate hit ___ last year.',
          answers: ['0.6'], alts: [['zero-point-six', 'zero point six']], hint: 'Exact figure.' },
        { kind: 'mcq', id: 'd2', prompt: 'Which places does Soo-jin give as examples where infrastructure moved the number?',
          options: [
            { id: 'a', text: 'France and Sweden, in the past' },
            { id: 'b', text: 'Germany and Russia, today' },
            { id: 'c', text: 'all of the Nordic countries' }
          ],
          correct: 'a', explain: 'France pre-2015 and Sweden early 90s — two examples.' },
        { kind: 'gap-fill', id: 'd3', sentence: 'When a woman defers childbirth repeatedly, by the time "deferral" becomes "not at all", she is around ___.',
          answers: ['38'], alts: [['thirty-eight']], hint: 'Soo-jin gives the exact age.' },
        { kind: 'true-false', id: 'd4', prompt: 'Soo-jin says the problem the subsidies are solving IS the problem producing the low birth number.',
          correct: 'F', explain: 'She says the exact opposite.' },
        { kind: 'mcq', id: 'd5', prompt: 'When Soo-jin uses "to the extent that", she is…',
          options: [
            { id: 'a', text: 'agreeing with everything that the host has said' },
            { id: 'b', text: 'saying the claim is true only on one condition' },
            { id: 'c', text: 'rejecting the question that the host has asked' }
          ],
          correct: 'b', explain: 'The condition is "whether it\'s willing to pay for THOSE things".' },
        { kind: 'gap-fill', id: 'd6', sentence: 'Korea\'s fertility rate hit zero-point-___ last year.',
          answers: ['six'], alts: [['6']], hint: 'The exact number Diego cites for Korea.' },
      ],
    },
    {
      kind: 'language-awareness', title: 'Notice these expressions', intro: 'Five expressions from the conversation that you can reuse.',
      chunks: [
        {
          id:       'c1',
          chunk:    'insofar as / to the extent that',
          category: 'discourse-marker',
          gloss:    'En la medida en que.',
          example:  'Insofar as a cash transfer compensates the direct cost of a child, it works. To the extent that a government is serious, it is willing to pay for THOSE things.',
          notice:   'B2+ scope subordinators. Signal "true within this range only" — let you concede partially without conceding fully.',
        },
        { id: 'c2', chunk: 'the problem (X) is solving is not the problem (Y) is producing', category: 'collocation', gloss: 'El problema que X resuelve no es el problema que Y produce.', example: 'The problem the subsidies are solving is not the problem that\'s producing the number.', notice: 'High-impact B2+ reframe. Separates intended target from actual cause in one sentence.' },
        { id: 'c3', chunk: 'in practice, not in principle', category: 'discourse-marker', gloss: 'En la práctica, no en el principio.', example: 'How much of the domestic labour will actually be shared, in practice, not in principle.', notice: 'B2+ reality check. Lets you point at the gap between stated commitments and lived arrangements.' },
        { id: 'c4', chunk: 'the timing is the uncomfortable evidence', category: 'collocation', gloss: 'El tiempo es la evidencia incómoda.', example: 'The timing is the uncomfortable evidence most responses skip.', notice: 'B2+ analytical move. Uses an empirical anchor (timing) to force readers back to the evidence they\'d rather not weigh.' },
        { id: 'c5', chunk: 'everything else is theatre', category: 'collocation', gloss: 'Todo lo demás es teatro.', example: 'Everything else is theatre.', notice: 'B2+ dismissive register. Compact, strong closer — signals that non-serious responses are performative, not actual policy.' },
      ],
    },
    {
      kind: 'controlled-practice', title: 'Guided practice', intro: 'Use the expressions from Step 6 in short tasks.',
      activities: [
        { kind: 'mcq', id: 'cp1', prompt: 'Which sentence uses "insofar as" correctly?',
          options: [
            { id: 'a', text: 'Insofar as it is raining a lot in the south of the country this week.' },
            { id: 'b', text: 'Insofar as I want to go to the conference, I will go there tomorrow.' },
            { id: 'c', text: 'Insofar as the study covered primary teachers, the findings hold.' }
          ],
          correct: 'c', explain: 'Scope subordinator — true "to this degree, not beyond".' },
        { kind: 'gap-fill', id: 'cp2', sentence: 'To the ___ that the government matches the pilot funding, we can continue.',
          answers: ['extent'], hint: 'Classic scope phrase.' },
        { kind: 'mcq', id: 'cp3', prompt: 'Which sentence uses the "in practice, not in principle" distinction correctly?',
          options: [
            { id: 'a', text: 'The policy is fair in principle, but in practice women are rejected more.' },
            { id: 'b', text: 'The policy is fair in practice principle, and women are rejected more often.' },
            { id: 'c', text: 'The policy is fair in principle, but not in principle for all of the women.' }
          ],
          correct: 'a', explain: '"In principle" is the rule on paper, and "in practice" is what really happens.' },
        { kind: 'gap-fill', id: 'cp4', sentence: 'The ___ is the uncomfortable evidence: housing prices rose BEFORE the migration peak, not after.',
          answers: ['timing'], hint: 'Sequence of events.' },
        { kind: 'mcq', id: 'cp5', prompt: 'Which phrase signals a bounded concession at B2+ level?',
          options: [{ id: 'a', text: 'admittedly' },
{ id: 'b', text: 'moreover' },
{ id: 'c', text: 'therefore' }
          ],
          correct: 'a', explain: '"Admittedly" concedes a point before pivoting.' },
        { kind: 'gap-fill', id: 'cp6', sentence: 'Everything else is ___ — press releases, hashtags, nothing structural.',
          answers: ['theatre'], alts: [['theater']], hint: 'Performative, not substantive.' },
        { kind: 'mcq', id: 'cp7', prompt: 'Which B2+ sentence reframes "the subsidies aren\'t working" without blaming anyone?',
          options: [
            { id: 'a', text: 'The subsidies solve a problem, but not the one behind the number.' },
            { id: 'b', text: 'The subsidies don\'t work because the people in government are bad.' },
            { id: 'c', text: 'The subsidies are stupid, and everybody has known it for many years.' }
          ],
          correct: 'a', explain: 'It moves the attention to the definition of the problem, not to the people responsible.' },
      ],
    },
    {
      kind: 'production', title: 'Now you',
      intro: '2 minutes speaking or 150 words writing.',
      mode: 'speaking',
      prompt: 'Pick a persistent policy problem in your country (healthcare, housing, pensions, education, air quality, etc.). Argue which "problem the policies are solving" and which "problem is actually producing the outcome". Use: one scope subordinator (insofar as / to the extent that), one "in practice, not in principle" distinction, and close with a serious infrastructure proposal that would be hard to fake. Be honest if you don\'t know the answer — "this is where I\'m stuck" is a B2+ move too.',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minSeconds: 120,
    },
  ],
};
