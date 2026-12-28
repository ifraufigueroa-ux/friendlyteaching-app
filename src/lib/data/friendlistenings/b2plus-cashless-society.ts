// Friendlistenings® — B2+ · Who gets left behind in a cashless society
//
// A ~2:40 phone-in segment on a public radio show. Mia, a digital-
// inclusion researcher at a Nordic university, is pushed by Hugo, the
// host, to defend a position that cashless systems have specific,
// identifiable victims — and that Sweden's 2030 cashless target is a
// policy risk, not a modernisation win.
//
// Register: B2+ critical-register — nominalisation, hedged normative
// claims, concede-then-pivot, scope subordinators.

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB2PlusCashlessSociety: FLLesson = {
  id:           'b2plus-cashless-society',
  title:        'Who gets left behind',
  subtitle:     'A digital-inclusion researcher on the cashless-society blind spots',
  level:        'B2+',
  topic:        'Digital inclusion · financial policy · the ethics of infrastructure removal',
  scenario:     'Mia, a digital-inclusion researcher in Stockholm, is pushed on a public-radio call-in show by Hugo, the host, to defend her claim that Sweden\'s cashless transition excludes specific groups of people — and that convenience for the majority is not the right frame.',
  estimatedMin: 55,
  tags:         ['policy', 'ethics', 'digital-inclusion', 'critical-thinking', 'nominalisation', 'hedging'],
  createdAt:    '2026-12-15',

  cover: { accent: '#1E3A8A', emoji: '💳' },

  references: [
    { citation: 'Arvidsson, N. (2019). Building a Cashless Society: The Swedish Route to the Future of Cash Payments. SpringerBriefs in Economics.', url: 'https://doi.org/10.1007/978-3-030-10689-8', note: 'Longitudinal study of Sweden\'s transition — the source Mia cites for the "elderly left behind" claim.' },
    { citation: 'Riksbank (2024). Payments Report 2024. Sveriges Riksbank.', url: 'https://www.riksbank.se/en-gb/payments--cash/payments-in-sweden/', note: 'Official Swedish central bank report tracking how many Swedes still rely on cash — particularly those over 65.' },
    { citation: 'Kaya, O., & Schildbach, J. (2022). Fintech, financial inclusion, and the shadow economy. Deutsche Bank Research.', note: 'Comparative data on whether digital finance reaches migrants without bank accounts — one of the groups Mia names.' },
    { citation: 'Natile, S. (2020). The Exclusionary Politics of Digital Financial Inclusion. Routledge.', url: 'https://doi.org/10.4324/9780429435416', note: 'Theoretical anchor — the argument that "inclusion" rhetoric masks new forms of exclusion. Mia leans on this when she pushes back on the host\'s framing.' },
    { citation: 'Hancock, A.-M. (2007). When Multiplication Doesn\'t Equal Quick Addition: Examining Intersectional Approaches. Perspectives on Politics, 5(1), 63-79.', url: 'https://doi.org/10.1017/S1537592707070065', note: 'Classic methodological piece on why single-dimension inclusion metrics (e.g. "90% have a bank account") hide concentrated harms at intersections (e.g. undocumented elderly women).' },
    { citation: 'EU Commission (2024). Study on the Role of Cash in the Euro Area. DG ECFIN.', url: 'https://economy-finance.ec.europa.eu/', note: 'Cross-country evidence that cash still protects victims of coercive control in domestic violence contexts — the third group Mia names.' },
  ],

  audio: {
    durationSec: 160,
    speakers: [
      { id: 'mia',  displayName: 'Mia',  accent: 'UK', gender: 'f',
        suggestedVoice: { voiceId: 'ThT5KcBeYPX3keUQqHPh', name: 'Dorothy', note: 'ElevenLabs · British female, deliberate — reads as a Nordic researcher pushed on radio: calm, specific, pivots without aggression.' } },
      { id: 'hugo', displayName: 'Hugo', accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'iP95p4xoKVk53GoZ742B', name: 'Chris', note: 'ElevenLabs · casual US male — reads as a radio host who\'s done this a thousand times, polite but testing her position.' } },
    ],
    script: [
      { speakerId: 'hugo', approxStartSec:   0, text: 'Mia, you\'ve written that Sweden\'s cashless transition is a policy failure in waiting. Most of our listeners would say it\'s pure convenience. Make the case.' },
      { speakerId: 'mia',  approxStartSec:  10, text: 'The case isn\'t against digital payments. It\'s against treating the removal of cash as infrastructure neutral. Cash is the only payment instrument that works without a bank, without a phone, without a credit history, and crucially, without a trail. Remove it, and you remove access for three groups who show up in every piece of EU and Riksbank data we have.' },
      { speakerId: 'hugo', approxStartSec:  35, text: 'Name them.' },
      { speakerId: 'mia',  approxStartSec:  37, text: 'The elderly who never built the digital habit — roughly a third of Swedes over seventy-five use cash as their primary payment method. Migrants and undocumented workers without bank access — the Deutsche Bank numbers are consistent across Europe. And victims of coercive financial control in domestic violence situations, who often rely on cash precisely because it leaves no record.' },
      { speakerId: 'hugo', approxStartSec:  64, text: 'Granted, those are real groups. But aren\'t those edge cases a reason to patch the system, not to keep legacy cash infrastructure running at national scale?' },
      { speakerId: 'mia',  approxStartSec:  78, text: 'I\'d push back on the word "edge". What looks like an edge to a central bank is the main surface of someone\'s life. And the patches you\'re imagining — digital inclusion programmes, prepaid cards, special migrant accounts — have been tried for a decade in Sweden. They don\'t close the gap for any of the three groups. They narrow it, insofar as users can be found and persuaded to enrol, but they don\'t close it.' },
      { speakerId: 'hugo', approxStartSec: 106, text: 'What about the surveillance argument? Is that just privacy paranoia?' },
      { speakerId: 'mia',  approxStartSec: 113, text: 'It\'s a real concern, but it\'s not the strongest one. The strongest one is distributional. If every transaction leaves a trace, then enforcement — welfare fraud detection, immigration checks, child support garnishment — becomes frictionless. That changes the risk calculus for exactly the populations I just named. It doesn\'t affect you and me in any meaningful way.' },
      { speakerId: 'hugo', approxStartSec: 140, text: 'If Sweden were your call tomorrow, what would you do?' },
      { speakerId: 'mia',  approxStartSec: 147, text: 'I\'d treat cash the way you treat emergency infrastructure — hospitals, free legal aid. You don\'t measure its value by average daily use. You measure it by what breaks when it\'s gone, and who gets caught in the break.' },
    ],
  },

  steps: [
    {
      kind: 'lead-in', title: 'Before we start', hookEmoji: '💳',
      intro: 'Sweden is on a legislated path to a near-cashless economy by 2030. Over 97% of transactions are already digital. The surface story is convenience. The quieter story is who the transition quietly excludes — and whether a critical minority can be sacrificed for the efficiency of the majority. Today you\'ll hear a researcher pushed on radio about exactly that. Peer-reviewed sources at the bottom of this card.',
      openQuestions: [
        { id: 'li1', prompt: 'In your own context, who still relies on cash — and what would change for them if it disappeared tomorrow?' },
        { id: 'li2', prompt: 'If a system excludes a small minority but benefits a large majority, what\'s the threshold at which the exclusion becomes a reason to slow down the transition?' },
        { id: 'li3', prompt: 'Which is more honest — an "inclusive" policy that leaves gaps the system never closes, or an explicit opt-out for groups the policy can\'t serve?', hint: 'Both have real costs. The C1 move is to name them, not resolve them too fast.' },
      ],
    },
    {
      kind: 'vocab', title: 'Key vocabulary',
      intro: 'Ten items — five policy-ethics nouns and five C1 moves for arguing about exclusion without sounding either alarmist or dismissive.',
      items: [
        { id: 'v1', word: 'infrastructure-neutral', pos: 'adjective', translation: 'Neutral en términos de infraestructura — una decisión presentada como "solo" tecnológica.', example: 'Treating the removal of cash as infrastructure-neutral hides its distributional effects.', definition: 'presented as a purely technical/logistical change with no social consequences' },
        { id: 'v2', word: 'a distributional effect', pos: 'noun', translation: 'Un efecto distributivo — cómo se reparten los costos/beneficios entre grupos.', example: 'The strongest argument is distributional, not privacy-based.', definition: 'an effect that falls differently on different groups within a population' },
        { id: 'v3', word: 'coercive control', pos: 'noun', translation: 'Control coercitivo — forma de abuso donde la víctima pierde autonomía financiera o de movimiento.', example: 'Cash protects victims of coercive financial control.', definition: 'a pattern of abuse in which one person restricts another\'s autonomy, often financial' },
        { id: 'v4', word: 'to leave a trail', pos: 'phrase', translation: 'Dejar rastro — registro verificable de una transacción o acción.', example: 'Cash is the only payment that doesn\'t leave a trail.', definition: 'to produce a record that can later be inspected' },
        { id: 'v5', word: 'to close a gap', pos: 'phrase', translation: 'Cerrar una brecha — resolver completamente una disparidad.', example: 'Digital-inclusion programmes narrow the gap but don\'t close it.', definition: 'to fully resolve a disparity, as opposed to merely reducing it' },
        { id: 'v6', word: 'to push back on (sth)', pos: 'phrasal-verb', translation: 'Oponerse o contradecir (educadamente) un framing.', example: 'I\'d push back on the word "edge".', definition: 'to politely challenge a claim or framing' },
        { id: 'v7', word: 'granted', pos: 'phrase', translation: 'Concedido — concesión educada antes de pivotear.', example: 'Granted, those are real groups. But…', definition: 'C1 concession opener; pairs with a pivot' },
        { id: 'v8', word: 'insofar as', pos: 'phrase', translation: 'En la medida en que.', example: 'Programmes narrow the gap insofar as users can be found.', definition: 'subordinator marking the scope within which a claim holds' },
        { id: 'v9', word: 'the risk calculus', pos: 'noun', translation: 'El cálculo de riesgo — forma en que se ponderan costos probables.', example: 'Removing cash changes the risk calculus for undocumented workers.', definition: 'the weighting of likely costs and benefits a person uses to decide what\'s safe' },
        { id: 'v10', word: 'frictionless', pos: 'adjective', translation: 'Sin fricción — sin barreras ni costos de transacción.', example: 'Enforcement becomes frictionless when every transaction is traced.', definition: 'achievable with effectively zero cost or resistance' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: 'When Mia says "cash leaves no trail", she means it…', options: [{ id: 'a', text: 'produces no verifiable record of the transaction' }, { id: 'b', text: 'physically falls out of the user\'s pocket' }, { id: 'c', text: 'carries contagious germs' }], correct: 'a', explain: 'Here a trail is a record that lets someone follow what you did. Digital payments leave one, cash does not.' },
        { kind: 'mcq', id: 'vq2', prompt: '"A distributional effect" is one that…', options: [{ id: 'a', text: 'affects a company\'s shipping logistics' }, { id: 'b', text: 'falls differently on different groups in a population' }, { id: 'c', text: 'is evenly distributed and therefore ignorable' }], correct: 'b', explain: '"Distributional" is about who gains and who loses, not only about the average.' },
        { kind: 'mcq', id: 'vq3', prompt: 'If a programme "narrows a gap but doesn\'t close it", that means…', options: [{ id: 'a', text: 'the gap is smaller but still there' }, { id: 'b', text: 'the gap has disappeared completely' }, { id: 'c', text: 'the programme has failed completely' }], correct: 'a', explain: '"Narrow" means make smaller and "close" means remove. Only the first one happened.' },
      ],
    },
    {
      kind: 'prediction', title: 'What will you hear?',
      intro: 'A researcher on a call-in show. Before pressing play, guess the shape of her argument.',
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'What will Mia name as her core objection to the cashless transition?', options: [{ id: 'a', text: 'it\'s less convenient than the government says' }, { id: 'b', text: 'it concentrates harms on specific excluded groups' }, { id: 'c', text: 'it causes inflation' }], correct: 'b' },
        { kind: 'mcq', id: 'p2', prompt: 'Which group is she NOT likely to name as excluded?', options: [{ id: 'a', text: 'the elderly who never built the digital habit' }, { id: 'b', text: 'migrants without bank access' }, { id: 'c', text: 'young tech-fluent professionals' }], correct: 'c' },
        { kind: 'mcq', id: 'p3', prompt: 'How will Mia frame the privacy / surveillance concern?', options: [{ id: 'a', text: 'as the single biggest objection' }, { id: 'b', text: 'as real but subordinate to the distributional one' }, { id: 'c', text: 'as paranoid and irrelevant' }], correct: 'b' },
      ],
    },
    {
      kind: 'gist', title: 'Listen for the gist',
      intro: 'One pass, no transcript.',
      listenFor: ['The three groups Mia names as excluded', 'What she pushes back on in the word "edge"', 'What the strongest argument is, in her view'],
      allowTranscript: false,
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'The three groups Mia names are…', options: [{ id: 'a', text: 'children, university students and pensioners' }, { id: 'b', text: 'older people, migrants and abuse victims' }, { id: 'c', text: 'farmers, foreign tourists and immigrants' }], correct: 'b', explain: 'She names the elderly, migrants without bank access and victims of "coercive financial control".' },
        { kind: 'mcq', id: 'g2', prompt: 'When Hugo calls them "edge cases", Mia responds that…', options: [{ id: 'a', text: 'they are only edge cases, statistically speaking' }, { id: 'b', text: 'for the people affected, it is their whole life' }, { id: 'c', text: 'the sample is too small for any conclusion' }], correct: 'b', explain: 'Mia says "What looks like an edge to a central bank is the main surface of someone\'s life."' },
        { kind: 'true-false', id: 'g3', prompt: 'Mia claims privacy is her strongest argument against cashless.', correct: 'F', explain: 'She explicitly says the distributional argument is stronger than the privacy one.' },
      ],
    },
    {
      kind: 'detail', title: 'Listen for detail',
      intro: 'Listen again, transcript available.',
      allowTranscript: true,
      questions: [
        { kind: 'mcq', id: 'd1', prompt: 'Roughly what proportion of Swedes over seventy-five use cash as their primary payment method, per Mia?', options: [{ id: 'a', text: 'about one-third' }, { id: 'b', text: 'about two-thirds' }, { id: 'c', text: 'virtually none' }], correct: 'a', explain: 'Mia says "roughly a third of Swedes over seventy-five".' },
        { kind: 'mcq', id: 'd2', prompt: 'Which policy attempts have been tried in Sweden to close the gap?', options: [{ id: 'a', text: 'free cash deliveries and subsidised cash machines' }, { id: 'b', text: 'inclusion programmes, prepaid cards and accounts' }, { id: 'c', text: 'mandatory digital classes in all public schools' }], correct: 'b', explain: 'Mia lists "digital inclusion programmes, prepaid cards, special migrant accounts".' },
        { kind: 'mcq', id: 'd3', prompt: 'According to Mia, those patches have…', options: [{ id: 'a', text: 'closed the gap completely' }, { id: 'b', text: 'had no effect at all' }, { id: 'c', text: 'only made the gap smaller' }], correct: 'c', explain: 'Mia says "They narrow it", but "they don\'t close it".' },
        { kind: 'gap-fill', id: 'd4', sentence: 'For undocumented workers, removing cash changes the ___ calculus — enforcement becomes frictionless.', answers: ['risk'] },
        { kind: 'mcq', id: 'd5', prompt: 'Mia\'s closing analogy is that cash should be treated like…', options: [{ id: 'a', text: 'emergency services, like hospitals' }, { id: 'b', text: 'old objects that belong in a museum' }, { id: 'c', text: 'a luxury that few people need' }], correct: 'a', explain: 'Mia says "I\'d treat cash the way you treat emergency infrastructure — hospitals, free legal aid."' },
        { kind: 'true-false', id: 'd6', prompt: 'Mia says the privacy/surveillance argument is the single strongest case against cashless.', correct: 'F' },
        { kind: 'true-false', id: 'd7', prompt: 'Mia argues against ALL digital payments.', correct: 'F', explain: 'Opening line: "The case isn\'t against digital payments. It\'s against treating the removal of cash as infrastructure-neutral."' },
      ],
    },
    {
      kind: 'language-awareness', title: 'Notice these expressions',
      intro: 'Five C1 moves for reframing an opponent without flat rejection.',
      chunks: [
        { id: 'c1', chunk: 'Reframe the word, not the claim', category: 'register', gloss: 'contradecir la palabra elegida por el oponente antes que la sustancia', example: '"I\'d push back on the word \'edge\'. What looks like an edge to a central bank is the main surface of someone\'s life."', notice: 'Challenge the loaded word (edge / savings / disruption / efficiency) before engaging the argument. Forces the speaker to defend their framing, not just their conclusion.' },
        { id: 'c2', chunk: 'Granted. But…', category: 'discourse-marker', gloss: 'conceder un punto antes de pivotear', example: '"Granted, those are real groups. But aren\'t those edge cases a reason to patch, not preserve?"', notice: 'Classic concede-then-pivot. Used by BOTH speakers here — the host concedes the groups, the researcher concedes the sincerity before pivoting back.' },
        { id: 'c3', chunk: 'Narrow vs close the gap', category: 'collocation', gloss: 'distinción C1 entre reducir una brecha y eliminarla', example: '"They narrow it … but they don\'t close it."', notice: 'Precise policy register. "Narrow" = reduce; "close" = fully resolve. Use the contrast to concede improvement without conceding success.' },
        { id: 'c4', chunk: 'Rank your own arguments', category: 'register', gloss: 'ordenar explícitamente tus propios argumentos por fuerza', example: '"It\'s a real concern, but it\'s not the strongest one. The strongest one is distributional."', notice: 'Flags that you have more than one argument AND that you can rank them. Reads as intellectually honest — makes the strongest argument land harder.' },
        { id: 'c5', chunk: 'Design-criterion closer', category: 'register', gloss: 'cerrar nombrando el criterio por el que algo debería juzgarse', example: '"You don\'t measure its value by average daily use. You measure it by what breaks when it\'s gone, and who gets caught in the break."', notice: 'C1 closing move: name the WRONG criterion being used and replace it with the RIGHT one. Reads as both principled and practical.' },
      ],
    },
    {
      kind: 'controlled-practice', title: 'Guided practice', intro: 'Reuse the chunks.',
      activities: [
        { kind: 'gap-fill', id: 'cp1', sentence: '"Those are edge cases." — "I\'d push ___ on the word \'edge\'. What looks like an edge to you is the whole surface of someone\'s life."', answers: ['back'] },
        { kind: 'gap-fill', id: 'cp2', sentence: '___, the programme has reduced the gap. But reducing isn\'t the same as closing it.', answers: ['Granted'] },
        { kind: 'mcq', id: 'cp3', prompt: 'Which pair uses the "narrow vs close" distinction correctly?', options: [{ id: 'a', text: 'The reform narrowed the gap but failed to close it entirely.' }, { id: 'b', text: 'The reform closed the gap but failed to narrow it.' }, { id: 'c', text: 'The reform narrowed the gap and the gap.' }], correct: 'a', explain: '"Narrowed" reduces the gap and "failed to close" says that some of it remains. A gap that is closed is already narrow.' },
        { kind: 'mcq', id: 'cp4', prompt: 'A C1-register way to rank your own arguments is:', options: [{ id: 'a', text: '"They\'re all equally important."' }, { id: 'b', text: '"X is real, but Y is the stronger case."' }, { id: 'c', text: '"My strongest argument is my only argument."' }], correct: 'b', explain: 'It accepts the first argument and then tells the listener which one matters most.' },
        { kind: 'gap-fill', id: 'cp5', sentence: 'You don\'t measure a public library by its daily footfall; you measure it by what ___ when it\'s gone.', answers: ['breaks'], hint: 'Same closing move as Mia\'s.' },
      ],
    },
    {
      kind: 'production', title: 'Now you', mode: 'speaking', minSeconds: 90,
      intro: 'Pick a public infrastructure and argue against its removal on distributional grounds.',
      prompt: 'Pick ONE public infrastructure (cash, physical bank branches, printed newspapers, public libraries, printed bus timetables, in-person government counters, free-to-air TV) and argue for 90 seconds that removing it would concentrate harms on specific groups. Cover: (1) one-sentence claim; (2) three groups specifically affected; (3) one honest concession to the "modernisation" side; (4) rank your strongest argument against your weakest; (5) a design-criterion closing line ("you don\'t measure X by Y, you measure it by Z"). Use at least THREE of the five target chunks.',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
    },
  ],
};
