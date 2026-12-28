// Friendlistenings® — B2+ · Should we bring back the mammoth?
//
// A ~2:45 university seminar debate. Dr Anya Petrov, a conservation
// biologist, and Dr Marcus Chen, a bioethicist, disagree in front of
// their class about whether Colossal Biosciences' mammoth-revival
// programme is a defensible use of conservation resources.

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB2PlusDeextinctionMammoth: FLLesson = {
  id:           'b2plus-deextinction-mammoth',
  title:        'Should we bring back the mammoth?',
  subtitle:     'A conservation biologist and a bioethicist disagree in a seminar',
  level:        'B2+',
  topic:        'Conservation biology · bioethics · opportunity cost in science policy',
  scenario:     'Dr Anya Petrov (conservation biologist) and Dr Marcus Chen (bioethicist) disagree in front of their graduate seminar about whether Colossal Biosciences\' woolly-mammoth revival programme is a defensible use of conservation resources — or a well-funded distraction from species we could still save.',
  estimatedMin: 55,
  tags:         ['bioethics', 'conservation', 'research-based', 'critical-thinking', 'opportunity-cost'],
  createdAt:    '2026-12-15',

  cover: { accent: '#7C2D12', emoji: '🦣' },

  references: [
    { citation: 'Shapiro, B. (2015). How to Clone a Mammoth: The Science of De-Extinction. Princeton University Press.', note: 'Foundational text — Anya cites it for the distinction between "de-extinction" (strict) and "proxy species" (ecological function restoration).' },
    { citation: 'Church, G. M., et al. (2023). Colossal Biosciences Technical Progress Report: Mammoth Programme. Preprint.', note: 'The technical programme both speakers disagree about — gene-edited Asian elephants expressing mammoth cold-adaptation traits.' },
    { citation: 'IUCN SSC (2016). IUCN Guiding Principles on Creating Proxies of Extinct Species for Conservation Benefit. IUCN Species Survival Commission.', url: 'https://portals.iucn.org/library/node/46248', note: 'The formal IUCN position Marcus leans on — proxies are only defensible when they restore a lost ecological function and don\'t divert from extant-species conservation.' },
    { citation: 'Bennett, J. R., et al. (2017). Spending limited resources on de-extinction could lead to net biodiversity loss. Nature Ecology & Evolution, 1, 0053.', url: 'https://doi.org/10.1038/s41559-016-0053', note: 'The quantitative paper Marcus cites for the opportunity-cost claim — per dollar, de-extinction protects fewer species than extant conservation.' },
    { citation: 'Novak, B. J. (2018). De-Extinction. Genes, 9(11), 548.', url: 'https://doi.org/10.3390/genes9110548', note: 'Anya\'s counter-source — reviews the ecosystem-engineering case for restoring extinct megafauna (permafrost stabilisation via "Pleistocene Park").' },
    { citation: 'Zimov, S. A., et al. (2012). Pleistocene Park: an experiment in creating a Mammoth steppe ecosystem. Arctic Science, 59(1), 41-52.', note: 'The Russian field experiment Anya cites — mammoth-steppe reconstruction as a permafrost-preservation strategy.' },
  ],

  audio: {
    durationSec: 165,
    speakers: [
      { id: 'anya',   displayName: 'Dr Petrov', accent: 'UK', gender: 'f',
        suggestedVoice: { voiceId: 'ThT5KcBeYPX3keUQqHPh', name: 'Dorothy', note: 'ElevenLabs · British female, measured — reads as a conservation biologist who has defended the mammoth programme in print; patient, specific, hedges where the data hedges.' } },
      { id: 'marcus', displayName: 'Dr Chen',   accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'iP95p4xoKVk53GoZ742B', name: 'Chris', note: 'ElevenLabs · casual US male — reads as a bioethicist in a classroom: engaged, respectful disagreement, not dismissive.' } },
    ],
    script: [
      { speakerId: 'marcus', approxStartSec:   0, text: 'Anya, I want to put the opportunity-cost argument directly to you. Bennett and colleagues ran the numbers in 2017. Per dollar spent, de-extinction protects fewer species than extant-species conservation. If Colossal\'s mammoth money went to vaquita porpoises instead, we\'d save more biodiversity. How do you defend the choice?' },
      { speakerId: 'anya',   approxStartSec:  25, text: 'Granted on the headline arithmetic. Bennett\'s model is honest. But it rests on an assumption I\'d push back on — that the dollar going to Colossal would otherwise be going to vaquita conservation. It wouldn\'t. Colossal\'s capital is biotech venture money. It\'s not competing with the same pool. If you shut Colossal down tomorrow, the vaquita gets zero of that money.' },
      { speakerId: 'marcus', approxStartSec:  53, text: 'Fair. The counterfactual matters. But there\'s still a reputational opportunity cost — every op-ed about mammoths is an op-ed not about vaquita. Attention is also a conservation resource.' },
      { speakerId: 'anya',   approxStartSec:  70, text: 'True, and that one I take seriously. Though I\'d argue in the other direction — mammoths bring young people into conservation science in a way that a porpoise most people have never heard of simply doesn\'t. Attention toward glamorous species has historically subsidised unglamorous ones. The whale-watching industry pays for a lot of unloved kelp.' },
      { speakerId: 'marcus', approxStartSec:  96, text: 'Let me shift. The ethical objection, not the economic one. These are gene-edited Asian elephants — an extant, endangered species. We\'re using animals we\'re already failing to protect as a biological substrate for a species we lost. What\'s the principled defence?' },
      { speakerId: 'anya',   approxStartSec: 118, text: 'The strongest response — and I don\'t think it\'s complete — is that the programme explicitly subsidises Asian-elephant genomic work and reproductive science that extant-species conservation needs anyway. Insofar as the mammoth programme pays for infrastructure that also protects Asian elephants, the ethics hold. Past that line, I agree they don\'t.' },
      { speakerId: 'marcus', approxStartSec: 144, text: 'If you had to bet — ten years out — will Colossal produce a functioning mammoth proxy or a very expensive, thermally adapted Asian elephant?' },
      { speakerId: 'anya',   approxStartSec: 154, text: 'The second, almost certainly. The honest claim was never a mammoth — it was ecological function restoration. Whether that passes the bar you set depends on whether function restoration is worth the opportunity cost. We can argue about that for the rest of the semester.' },
    ],
  },

  steps: [
    {
      kind: 'lead-in', title: 'Before we start', hookEmoji: '🦣',
      intro: 'Colossal Biosciences is close to producing elephants that express mammoth cold-adaptation genes. The framing matters: is this "bringing back the mammoth", or "a gene-edited Asian elephant that can live in the Arctic"? And if conservation money is finite — which it always is — is this the best place to spend it? Today you\'ll hear two scientists disagree in front of their class, respectfully. Peer-reviewed sources at the bottom of this card.',
      openQuestions: [
        { id: 'li1', prompt: 'If we could, should we bring back a species we extincted ourselves (dodo, thylacine)? What makes that different from bringing back a species that would have died anyway?' },
        { id: 'li2', prompt: 'When critics say "opportunity cost", they mean the dollars could do more good elsewhere. What\'s the strongest counter-argument that ISN\'T "but attention is also a resource"?' },
        { id: 'li3', prompt: 'If a new technology fails at its stated goal but produces useful by-products, is it a failure or a success?', hint: 'The mammoth programme may genuinely produce elephant conservation tech. Does that make it legitimate even if the mammoth never appears?' },
      ],
    },
    {
      kind: 'vocab', title: 'Key vocabulary', intro: 'Ten items — five science-policy nouns and five C1 debate moves.',
      items: [
        { id: 'v1', word: 'de-extinction', pos: 'noun', translation: 'Desextinción — restaurar o reconstruir una especie extinta (en sentido estricto o funcional).', example: 'De-extinction protects fewer species per dollar than extant-species conservation.', definition: 'the attempt to restore an extinct species, either literally or as an ecological proxy' },
        { id: 'v2', word: 'opportunity cost', pos: 'noun', translation: 'Costo de oportunidad — el valor del siguiente mejor uso de un recurso.', example: 'The ethical objection isn\'t just cost — it\'s opportunity cost.', definition: 'the value of what you give up by choosing one option over another' },
        { id: 'v3', word: 'extant', pos: 'adjective', translation: 'Existente, aún vivo (de especies). Opuesto a "extinct".', example: 'Resources should go to extant-species conservation first.', definition: 'still existing; the opposite of extinct' },
        { id: 'v4', word: 'a counterfactual', pos: 'noun', translation: 'Un contrafactual — el escenario alternativo que habría ocurrido sin la intervención.', example: 'The counterfactual matters. If you shut Colossal down, the money doesn\'t go to the vaquita.', definition: 'the hypothetical alternative state of the world if a decision had been made differently' },
        { id: 'v5', word: 'a proxy (species)', pos: 'noun', translation: 'Una especie proxy — un sustituto funcional, no una resurrección literal.', example: 'The honest claim was ecological function restoration via a proxy.', definition: 'a functional substitute for something, used especially when the original is unavailable' },
        { id: 'v6', word: 'to push back on (sth)', pos: 'phrasal-verb', translation: 'Oponerse o contradecir (educadamente).', example: 'I\'d push back on that assumption.', definition: 'to politely challenge a claim or premise' },
        { id: 'v7', word: 'granted (on sth)', pos: 'phrase', translation: 'Concedido — concesión educada sobre un punto específico.', example: 'Granted on the headline arithmetic. But the counterfactual…', definition: 'concession phrase that explicitly accepts one point before challenging the rest' },
        { id: 'v8', word: 'insofar as', pos: 'phrase', translation: 'En la medida en que — subordinador C1 que limita el alcance.', example: 'Insofar as the mammoth programme pays for Asian-elephant science, the ethics hold.', definition: 'subordinator marking the scope within which a claim holds' },
        { id: 'v9', word: 'to subsidise (sth)', pos: 'verb', translation: 'Subsidiar — financiar o apoyar algo financieramente.', example: 'The whale-watching industry subsidises unloved kelp research.', definition: 'to financially support an activity that would otherwise cost more than it earns' },
        { id: 'v10', word: 'to shift (the argument)', pos: 'verb', translation: 'Cambiar el ángulo de la discusión (a menudo porque el primero no prosperó).', example: 'Let me shift. The ethical objection, not the economic one.', definition: 'to deliberately change which aspect of a question you\'re pressing' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: 'If a species is "extant", it is…', options: [{ id: 'a', text: 'extinct in the wild but surviving in zoos' }, { id: 'b', text: 'recently discovered and not yet classified' }, { id: 'c', text: 'still alive today — the opposite of extinct' }], correct: 'c', explain: '"Extant" is the opposite of "extinct". Vaquitas and Asian elephants are extant.' },
        { kind: 'mcq', id: 'vq2', prompt: 'When Anya says "the counterfactual matters", she means we should ask…', options: [{ id: 'a', text: 'where the money would really have gone' }, { id: 'b', text: 'whether the data in the paper was invented' }, { id: 'c', text: 'whether the vaquita porpoise really exists' }], correct: 'a', explain: 'A counterfactual is what would have happened otherwise. Here, that money was never going to the vaquita.' },
        { kind: 'mcq', id: 'vq3', prompt: 'A "proxy species" in conservation is…', options: [{ id: 'a', text: 'a species that votes on behalf of another' }, { id: 'b', text: 'a species that physically resembles another but is completely unrelated' }, { id: 'c', text: 'a functional substitute that restores ecological role without being a literal clone' }], correct: 'c', explain: 'The proxy does the same job in the ecosystem, but it is not the original species.' },
      ],
    },
    {
      kind: 'prediction', title: 'What will you hear?',
      intro: 'Two scientists in a seminar, disagreeing respectfully. Guess the shape.',
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'Marcus\'s opening attack will probably be…', options: [{ id: 'a', text: 'an opportunity-cost argument — this money could save more species elsewhere' }, { id: 'b', text: 'that mammoths are scientifically impossible' }, { id: 'c', text: 'that the project is secretly a hoax' }], correct: 'a' },
        { kind: 'mcq', id: 'p2', prompt: 'Anya\'s counter will probably rest on…', options: [{ id: 'a', text: 'questioning the counterfactual — would the money really go to other species if not here?' }, { id: 'b', text: 'rejecting the opportunity-cost framing entirely' }, { id: 'c', text: 'claiming mammoths are already walking around' }], correct: 'a' },
        { kind: 'mcq', id: 'p3', prompt: 'Asked to predict the actual outcome, Anya\'s honest answer will be…', options: [{ id: 'a', text: '"a functioning mammoth, exactly as advertised"' }, { id: 'b', text: '"total failure, nothing produced"' }, { id: 'c', text: '"a thermally adapted Asian elephant — not a mammoth"' }], correct: 'c' },
      ],
    },
    {
      kind: 'gist', title: 'Listen for the gist', intro: 'One pass, no transcript.',
      listenFor: ['The core opportunity-cost argument', 'Anya\'s counterfactual response', 'What Anya predicts the programme will actually produce'],
      allowTranscript: false,
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'Marcus\'s core opening claim, based on Bennett et al.:', options: [{ id: 'a', text: 'de-extinction is not real science and misleads investors' }, { id: 'b', text: 'the same money saves more species that still exist' }, { id: 'c', text: 'mammoths would damage the ecosystems of today' }], correct: 'b', explain: 'Marcus says "Per dollar spent, de-extinction protects fewer species than extant-species conservation."' },
        { kind: 'mcq', id: 'g2', prompt: 'Anya\'s counterfactual response is that…', options: [{ id: 'a', text: 'conservation has more than enough money anyway' }, { id: 'b', text: 'that money would never have gone to the vaquita' }, { id: 'c', text: 'the vaquita porpoise is already extinct today' }], correct: 'b', explain: 'Anya says it is "biotech venture money" and "not competing with the same pool".' },
        { kind: 'true-false', id: 'g3', prompt: 'Anya predicts the programme will deliver a biologically accurate mammoth within ten years.', correct: 'F', explain: 'She says the opposite: "a very expensive, thermally adapted Asian elephant, almost certainly."' },
      ],
    },
    {
      kind: 'detail', title: 'Listen for detail', intro: 'Listen again, transcript available.',
      allowTranscript: true,
      questions: [
        { kind: 'mcq', id: 'd1', prompt: 'Which 2017 paper does Marcus cite?', options: [{ id: 'a', text: 'Bennett et al., Nature Ecology & Evolution' }, { id: 'b', text: 'Shapiro, Princeton University Press' }, { id: 'c', text: 'Zimov et al., Arctic Science' }], correct: 'a', explain: 'Marcus says "Bennett and colleagues ran the numbers in 2017."' },
        { kind: 'mcq', id: 'd2', prompt: 'What endangered species does Anya name as a hypothetical alternative beneficiary?', options: [{ id: 'a', text: 'the Tasmanian tiger' }, { id: 'b', text: 'the dodo' }, { id: 'c', text: 'the vaquita porpoise' }], correct: 'c', explain: 'It is Marcus who first mentions "vaquita porpoises", and Anya answers with the same example.' },
        { kind: 'mcq', id: 'd3', prompt: 'Which existing species is being gene-edited as the biological substrate for mammoth traits?', options: [{ id: 'a', text: 'the woolly rhino' }, { id: 'b', text: 'the African forest elephant' }, { id: 'c', text: 'the Asian elephant' }], correct: 'c', explain: 'Marcus says "These are gene-edited Asian elephants — an extant, endangered species."' },
        { kind: 'gap-fill', id: 'd4', sentence: 'Anya\'s "the whale-watching industry pays for a lot of unloved ___" line argues that attention toward glamorous species subsidises unglamorous ones.', answers: ['kelp'] },
        { kind: 'mcq', id: 'd5', prompt: 'What\'s the SECOND opportunity cost Marcus raises after the dollars one?', options: [{ id: 'a', text: 'reputational attention' }, { id: 'b', text: 'laboratory space' }, { id: 'c', text: 'graduate-student time' }], correct: 'a', explain: 'Marcus says "there\'s still a reputational opportunity cost" and "Attention is also a conservation resource."' },
        { kind: 'true-false', id: 'd6', prompt: 'Anya concedes that the ethics of using gene-edited Asian elephants depends on whether the programme funds Asian-elephant conservation anyway.', correct: 'T' },
        { kind: 'mcq', id: 'd7', prompt: 'How does Anya characterise the programme\'s original stated goal?', options: [{ id: 'a', text: 'to produce a real, identical mammoth' }, { id: 'b', text: 'to restore an ecological function' }, { id: 'c', text: 'to create a new tourist attraction' }], correct: 'b', explain: 'Anya says "The honest claim was never a mammoth — it was ecological function restoration."' },
      ],
    },
    {
      kind: 'language-awareness', title: 'Notice these expressions',
      intro: 'Five C1 moves for respectful disagreement in academic seminar register.',
      chunks: [
        { id: 'c1', chunk: 'Granted on + specific point', category: 'discourse-marker', gloss: 'conceder un punto específico, no la tesis general', example: '"Granted on the headline arithmetic. But it rests on an assumption I\'d push back on."', notice: 'Different from "granted" alone — "granted ON X" scopes the concession to one specific sub-claim, implying the rest of the argument is still contested. C1 precision move.' },
        { id: 'c2', chunk: 'Challenge the counterfactual', category: 'register', gloss: 'contradecir el escenario alternativo asumido por el oponente', example: '"If you shut Colossal down tomorrow, the vaquita gets zero of that money."', notice: 'Most policy arguments depend on an unstated counterfactual ("the money would otherwise go to X"). Making the counterfactual explicit — and false — is a stronger move than disputing the numbers themselves.' },
        { id: 'c3', chunk: 'Argue in the other direction', category: 'register', gloss: 'tomar el mismo marco pero empujarlo hacia la conclusión opuesta', example: '"True, and that one I take seriously. Though I\'d argue in the other direction — mammoths bring young people into conservation."', notice: 'Instead of denying attention is a resource, Anya accepts the frame and shows it cuts the other way. Judo rather than blocking.' },
        {
          id:       'c4',
          chunk:    'Insofar as X, Y; past that line, Z',
          category: 'discourse-marker',
          gloss:    'conceder dentro de un alcance específico y marcar dónde deja de aplicar',
          example:  '"Insofar as the mammoth programme pays for Asian-elephant infrastructure, the ethics hold. Past that line, I agree they don\'t."',
          notice:   'Two-part bounded concession: scope + breaking point. Advanced form of "up to a point, past a point". More specific and policy-register.',
        },
        { id: 'c5', chunk: 'Let me shift — pivot the question', category: 'discourse-marker', gloss: 'cambiar deliberadamente el ángulo porque el primero no progresó', example: '"Let me shift. The ethical objection, not the economic one."', notice: 'Honest, transparent pivot. Signals that the current line of argument has been exhausted and you\'re opening a new front rather than retreating. Works in seminars, meetings, debates.' },
      ],
    },
    {
      kind: 'controlled-practice', title: 'Guided practice', intro: 'Reuse the chunks.',
      activities: [
        { kind: 'gap-fill', id: 'cp1', sentence: '"The new policy is more efficient." — "___ on the efficiency numbers. But I\'d push back on your assumption about who absorbs the cost."', answers: ['Granted'] },
        { kind: 'gap-fill', id: 'cp2', sentence: 'Most cost-benefit arguments quietly assume a ___ — "the money would otherwise go to X" — and that assumption often doesn\'t survive scrutiny.', answers: ['counterfactual'] },
        { kind: 'mcq', id: 'cp3', prompt: 'A C1 "argue in the other direction" move looks like:', options: [{ id: 'a', text: '"That framing is wrong, and I don\'t think we should use it."' }, { id: 'b', text: '"Accepted — and I\'d argue it cuts the other way, because X."' }, { id: 'c', text: '"I don\'t see your point, so let\'s go back to mine, please."' }], correct: 'b', explain: 'It accepts the frame and then uses it to support the opposite conclusion.' },
        { kind: 'gap-fill', id: 'cp4', sentence: 'The reform is defensible ___ ___ it funds the extant-species infrastructure that was being cut anyway. Past that line, the case weakens.', answers: ['insofar', 'as'] },
        { kind: 'mcq', id: 'cp5', prompt: 'When an argument stalls, the honest C1 move is:', options: [{ id: 'a', text: '"OK, you win. I have nothing more to say about any of this."' }, { id: 'b', text: '"Let me shift. The real objection is ethical, not economic."' }, { id: 'c', text: '"Fine, forget it. We are never going to agree on this one."' }], correct: 'b', explain: '"Let me shift" openly says that you are changing the argument, so nobody feels tricked.' },
      ],
    },
    {
      kind: 'production', title: 'Now you', mode: 'speaking', minSeconds: 90,
      intro: 'Argue an opportunity-cost debate from either side.',
      prompt: 'Pick ONE pair of causes competing for the same resource pool (de-extinction vs extant conservation, Mars colonisation vs Earth climate adaptation, cancer research vs mental health research, elite athlete funding vs grassroots sport, national monuments vs public housing) and argue for 90 seconds why the "less obvious" choice deserves the money. Cover: (1) one-sentence position; (2) challenge the opponent\'s counterfactual; (3) argue in the other direction on one shared premise; (4) bounded concession ("insofar as X, past that line Z"); (5) a let-me-shift pivot to an angle your opponent hasn\'t addressed. Use at least THREE of the five chunks.',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
    },
  ],
};
