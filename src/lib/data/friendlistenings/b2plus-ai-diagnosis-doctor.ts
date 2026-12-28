// Friendlistenings® — B2+ · When AI and the doctor disagree
//
// A ~2:45 conversation between Dr Laila Hassan, an emergency-medicine
// physician who runs an AI oversight committee at a London teaching
// hospital, and Tom, a journalist researching medical-AI liability.
// The question isn't whether AI belongs in medicine — it does — but
// what happens when AI and a human clinician disagree.

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB2PlusAIDiagnosisDoctor: FLLesson = {
  id:           'b2plus-ai-diagnosis-doctor',
  title:        'When AI and the doctor disagree',
  subtitle:     'An emergency physician on where responsibility lands when the model overrules the clinician',
  level:        'B2+',
  topic:        'Medical AI · professional liability · the ethics of algorithmic authority',
  scenario:     'Tom, a journalist researching medical-AI liability, interviews Dr Laila Hassan, an emergency-medicine physician who chairs the AI oversight committee at a London teaching hospital. They work through what happens when the model flags something the clinician has already ruled out.',
  estimatedMin: 55,
  tags:         ['medicine', 'ai', 'ethics', 'liability', 'critical-thinking', 'bounded-concession'],
  createdAt:    '2026-12-15',

  cover: { accent: '#7F1D1D', emoji: '🩺' },

  references: [
    { citation: 'Rajpurkar, P., et al. (2022). AI in health and medicine. Nature Medicine, 28, 31-38.', url: 'https://doi.org/10.1038/s41591-021-01614-0', note: 'Benchmark review — current performance of medical AI across imaging, pathology, and clinical decision support.' },
    { citation: 'Wong, A., et al. (2021). External validation of a widely implemented proprietary sepsis prediction model in hospitalized patients. JAMA Internal Medicine, 181(8), 1065-1070.', url: 'https://doi.org/10.1001/jamainternmed.2021.2626', note: 'The Epic Sepsis Model paper Laila cites — real-world performance much worse than vendor claims, hospital clinicians over-rely on it anyway.' },
    { citation: 'Topol, E. J. (2019). High-performance medicine: the convergence of human and artificial intelligence. Nature Medicine, 25(1), 44-56.', url: 'https://doi.org/10.1038/s41591-018-0300-7', note: 'Classic framing of AI as augmentation rather than replacement — Laila references this when discussing the asymmetry of trust.' },
    { citation: 'Cabitza, F., et al. (2017). Unintended consequences of machine learning in medicine. JAMA, 318(6), 517-518.', url: 'https://doi.org/10.1001/jama.2017.7797', note: 'Short piece naming the "automation bias" problem — clinicians defer to AI even when the AI is wrong, and over-trust the AI even when they should second-guess it.' },
    { citation: 'Price, W. N., Gerke, S., & Cohen, I. G. (2019). Potential liability for physicians using artificial intelligence. JAMA, 322(18), 1765-1766.', url: 'https://doi.org/10.1001/jama.2019.15064', note: 'The Price/Gerke/Cohen liability paper — the "damned if you follow it, damned if you don\'t" asymmetry that Laila names as the core problem.' },
    { citation: 'FDA (2024). Good Machine Learning Practice for Medical Device Development: Guiding Principles. US FDA, in collaboration with Health Canada and MHRA.', url: 'https://www.fda.gov/medical-devices/software-medical-device-samd/', note: 'The regulatory anchor Laila references for emerging "clinician-in-the-loop" standards.' },
  ],

  audio: {
    durationSec: 165,
    speakers: [
      { id: 'laila', displayName: 'Dr Hassan', accent: 'UK', gender: 'f',
        suggestedVoice: { voiceId: 'ThT5KcBeYPX3keUQqHPh', name: 'Dorothy', note: 'ElevenLabs · British female, deliberate — reads as an ED physician who chairs committees: calm under pressure, precise about what the data supports and what it doesn\'t.' } },
      { id: 'tom',   displayName: 'Tom',       accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'iP95p4xoKVk53GoZ742B', name: 'Chris', note: 'ElevenLabs · casual US male — reads as a thoughtful journalist on deadline who\'s read the Price/Gerke paper and wants the clinical view.' } },
    ],
    script: [
      { speakerId: 'tom',   approxStartSec:   0, text: 'Laila, the headline medical-AI story is always "AI beats radiologist on cancer detection". The story I want is quieter. What happens on your ward when the model flags something you\'ve already ruled out?' },
      { speakerId: 'laila', approxStartSec:  18, text: 'That\'s the question nobody asks, and it\'s the one we spend committee meetings on. Shortest honest answer: I\'m in a trap either way. If I follow the model and it\'s wrong, I harmed a patient by overriding my own judgement. If I ignore the model and it was right, I harmed a patient by overriding a signal I had. Price, Gerke and Cohen named this in JAMA in 2019 — physicians are liable in both directions.' },
      { speakerId: 'tom',   approxStartSec:  48, text: 'Granted. But the Epic Sepsis Model paper from Wong et al suggested clinicians over-rely on these tools even when they\'re demonstrably miscalibrated. Isn\'t the practical answer just to train clinicians to distrust them more?' },
      { speakerId: 'laila', approxStartSec:  69, text: 'I\'d push back on that framing. Distrust is not the opposite of over-reliance. Both are forms of automation bias — one defers, the other defies, both skip the clinical reasoning step. What we actually need is calibrated trust — knowing which of the model\'s claims are well-validated and which aren\'t, for a patient who looks like the one in front of me.' },
      { speakerId: 'tom',   approxStartSec:  97, text: 'And is that calibrated trust achievable in a thirty-second ED decision window?' },
      { speakerId: 'laila', approxStartSec: 107, text: 'Honestly, no, not in thirty seconds. Insofar as the clinician has time and the model exposes its uncertainty clearly, calibrated trust is achievable. In a crashing patient at 3am, it isn\'t. That\'s why the FDA\'s 2024 guidance talks about "clinician-in-the-loop" rather than "clinician-approves-every-call" — the second is a pretence.' },
      { speakerId: 'tom',   approxStartSec: 135, text: 'Last question. Who should carry the liability when AI and clinician disagree and the patient is harmed?' },
      { speakerId: 'laila', approxStartSec: 145, text: 'Shared, with the vendor carrying the share the law currently doesn\'t ask them to. Up to a point, clinicians should remain accountable because they integrate the model into the whole patient picture. Past that point — when the model is miscalibrated, poorly documented, or black-box opaque — the vendor\'s share should be larger. We don\'t have that regime yet. Until we do, the asymmetry Tom started with is the problem, not the solution.' },
    ],
  },

  steps: [
    {
      kind: 'lead-in', title: 'Before we start', hookEmoji: '🩺',
      intro: 'Medical AI now outperforms clinicians at specific tasks in controlled studies. In the ward, the story is messier — the model flags something the doctor has ruled out; the model misses something the doctor caught; and when a patient is harmed, both the law and the hospital look at the human who was holding the pen. Today you\'ll hear an emergency-medicine physician walk through where responsibility actually lands. Peer-reviewed sources at the bottom of this card.',
      openQuestions: [
        { id: 'li1', prompt: 'If a diagnostic AI with 95% accuracy disagrees with your doctor, whose judgement do you trust — and what information would change your answer?' },
        { id: 'li2', prompt: 'Is there a principled difference between a doctor over-relying on an AI tool and a pilot over-relying on autopilot? If yes, what?' },
        { id: 'li3', prompt: 'When professional expertise and algorithmic recommendation conflict, who should bear the cost if the outcome is bad — the professional, the vendor, both?', hint: 'A C1 answer starts with "it depends" and then specifies what it depends on.' },
      ],
    },
    {
      kind: 'vocab', title: 'Key vocabulary',
      intro: 'Ten items — five medical-AI nouns and five C1 moves for arguing about expertise and responsibility.',
      items: [
        { id: 'v1', word: 'calibrated trust', pos: 'noun', translation: 'Confianza calibrada — nivel de confianza ajustado a la evidencia específica.', example: 'What we need is calibrated trust, not blanket trust or blanket distrust.', definition: 'trust that is tuned to the specific evidence for a specific claim, not a general stance' },
        { id: 'v2', word: 'automation bias', pos: 'noun', translation: 'Sesgo de automatización — tendencia a deferir a un sistema automatizado incluso cuando se equivoca.', example: 'Over-reliance and knee-jerk distrust are both forms of automation bias.', definition: 'the systematic tendency to over-defer (or over-reject) automated recommendations relative to their actual accuracy' },
        { id: 'v3', word: 'to override (sth)', pos: 'verb', translation: 'Anular, invalidar una decisión o señal.', example: 'If I override the model and it was right, I harmed a patient.', definition: 'to cancel or overrule a signal, decision, or control' },
        { id: 'v4', word: 'miscalibrated', pos: 'adjective', translation: 'Mal calibrado — cuyo nivel de confianza no corresponde a su precisión real.', example: 'Clinicians over-rely on these tools even when they\'re demonstrably miscalibrated.', definition: 'producing confidence levels that don\'t match actual accuracy — often overconfident' },
        { id: 'v5', word: 'clinician-in-the-loop', pos: 'noun', translation: 'Clínico en el circuito — modelo donde el profesional supervisa y puede intervenir, pero no aprueba cada decisión.', example: 'FDA guidance talks about "clinician-in-the-loop" rather than "clinician-approves-every-call".', definition: 'a regulatory/design pattern where a human professional supervises an automated system without needing to approve every action' },
        { id: 'v6', word: 'to push back on (sth)', pos: 'phrasal-verb', translation: 'Oponerse o contradecir (educadamente).', example: 'I\'d push back on that framing.', definition: 'to politely challenge a claim or premise' },
        { id: 'v7', word: 'granted', pos: 'phrase', translation: 'Concedido — concesión educada.', example: 'Granted. But Wong et al. suggests clinicians over-rely.', definition: 'C1 concession opener' },
        { id: 'v8', word: 'insofar as', pos: 'phrase', translation: 'En la medida en que.', example: 'Insofar as the clinician has time, calibrated trust is achievable.', definition: 'subordinator marking the scope within which a claim holds' },
        { id: 'v9', word: 'asymmetry', pos: 'noun', translation: 'Asimetría — desequilibrio entre lados comparables.', example: 'Physicians are liable in both directions — that\'s the asymmetry.', definition: 'an unequal distribution between two sides of a situation that logically ought to be balanced' },
        { id: 'v10', word: 'a pretence', pos: 'noun', translation: 'Una ficción, una apariencia que no refleja la realidad.', example: '"Clinician-approves-every-call" is a pretence when the ED is full.', definition: 'a stated claim or process that doesn\'t match what actually happens in practice' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: 'When a model is "miscalibrated", it is…', options: [{ id: 'a', text: 'broken and returning random results' }, { id: 'b', text: 'more or less confident than it should be' }, { id: 'c', text: 'using training data from many years ago' }], correct: 'b', explain: 'Calibration compares confidence with accuracy. A model that is "90% sure" should be right 90% of the time.' },
        { kind: 'mcq', id: 'vq2', prompt: '"Calibrated trust" differs from "general trust" because it is…', options: [{ id: 'a', text: 'always higher than general trust' }, { id: 'b', text: 'always lower than general trust' }, { id: 'c', text: 'adjusted to each specific claim' }], correct: 'c', explain: 'Laila describes it as "knowing which of the model\'s claims are well-validated and which aren\'t".' },
        { kind: 'mcq', id: 'vq3', prompt: 'The "clinician-in-the-loop" model means the professional…', options: [{ id: 'a', text: 'approves every single decision that the AI makes' }, { id: 'b', text: 'is completely replaced by the AI once it is trained' }, { id: 'c', text: 'supervises the AI and can step in when needed' }], correct: 'c', explain: 'Laila contrasts it with "clinician-approves-every-call", which she calls "a pretence".' },
      ],
    },
    {
      kind: 'prediction', title: 'What will you hear?',
      intro: 'A journalist and an ED physician on medical-AI liability — guess the shape.',
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'How will Laila frame her position when AI and clinician disagree?', options: [{ id: 'a', text: 'the AI should always win because it\'s less emotional' }, { id: 'b', text: 'the clinician is in a trap either way — liable for following AND for ignoring the model' }, { id: 'c', text: 'the clinician should always ignore AI recommendations' }], correct: 'b' },
        { kind: 'mcq', id: 'p2', prompt: 'When Tom suggests "just train clinicians to distrust the AI", how will Laila respond?', options: [{ id: 'a', text: 'by pushing back — distrust and over-reliance are both forms of automation bias' }, { id: 'b', text: 'by agreeing enthusiastically' }, { id: 'c', text: 'by changing the subject' }], correct: 'a' },
        { kind: 'mcq', id: 'p3', prompt: 'Her position on where liability should sit will probably be…', options: [{ id: 'a', text: 'clinicians fully liable, vendors fully protected' }, { id: 'b', text: 'vendors fully liable, clinicians protected' }, { id: 'c', text: 'shared, with vendor share larger than current law provides' }], correct: 'c' },
      ],
    },
    {
      kind: 'gist', title: 'Listen for the gist', intro: 'One pass, no transcript.',
      listenFor: ['The "trap either way" argument', 'What Laila says is wrong with "just distrust the AI"', 'Where she thinks liability should land'],
      allowTranscript: false,
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'Laila\'s core claim about current clinician liability is that she is…', options: [{ id: 'a', text: 'in a trap either way — liable for following AND for ignoring the AI' }, { id: 'b', text: 'protected from liability as long as she documents everything' }, { id: 'c', text: 'personally immune because the AI\'s vendor takes the hit' }], correct: 'a', explain: 'Laila says "I\'m in a trap either way": following or ignoring the model can harm a patient.' },
        { kind: 'mcq', id: 'g2', prompt: '"Just train clinicians to distrust AI" fails because…', options: [{ id: 'a', text: 'it would be against the rules of the health service' }, { id: 'b', text: 'it would make doctors work far too slowly at night' }, { id: 'c', text: 'distrust also skips the clinical reasoning' }], correct: 'c', explain: 'Laila says "one defers, the other defies, both skip the clinical reasoning step".' },
        { kind: 'true-false', id: 'g3', prompt: 'Laila calls the "clinician-approves-every-call" model a "pretence" when applied to a busy ED.', correct: 'T', explain: 'Her direct wording: "\'Clinician-approves-every-call\' is a pretence". Positive-framed so T/F slots don\'t both land as F.' },
      ],
    },
    {
      kind: 'detail', title: 'Listen for detail', intro: 'Listen again with transcript.',
      allowTranscript: true,
      questions: [
        { kind: 'mcq', id: 'd1', prompt: 'Which 2019 paper does Laila cite for the "liable in both directions" claim?', options: [{ id: 'a', text: 'Topol in Nature Medicine' }, { id: 'b', text: 'Wong et al. in JAMA Internal Medicine' }, { id: 'c', text: 'Price, Gerke & Cohen in JAMA' }], correct: 'c', explain: 'Laila says "Price, Gerke and Cohen named this in JAMA in 2019."' },
        { kind: 'mcq', id: 'd2', prompt: 'Which real-world tool does Tom bring up as evidence that clinicians over-rely even on miscalibrated AI?', options: [{ id: 'a', text: 'the Epic Sepsis Model' }, { id: 'b', text: 'Topol\'s imaging benchmark' }, { id: 'c', text: 'the FDA\'s 2024 guidance' }], correct: 'a', explain: 'Tom cites "the Epic Sepsis Model paper from Wong et al".' },
        { kind: 'mcq', id: 'd3', prompt: 'What does Laila name as the two failure modes of automation bias?', options: [{ id: 'a', text: 'being too confident and not confident enough' }, { id: 'b', text: 'always following it and always resisting it' }, { id: 'c', text: 'deciding too quickly and deciding too slowly' }], correct: 'b', explain: 'Laila says "one defers, the other defies". Both are automation bias.' },
        { kind: 'gap-fill', id: 'd4', sentence: 'Calibrated trust is achievable ___ ___ the clinician has time and the model exposes its uncertainty clearly.', answers: ['insofar', 'as'] },
        { kind: 'mcq', id: 'd5', prompt: 'Which regulatory body\'s 2024 guidance does Laila reference?', options: [{ id: 'a', text: 'the NHS' }, { id: 'b', text: 'the FDA' }, { id: 'c', text: 'the WHO' }], correct: 'b', explain: 'Laila mentions "the FDA\'s 2024 guidance" on keeping a clinician in the loop.' },
        { kind: 'true-false', id: 'd6', prompt: 'Laila proposes shifting liability entirely onto AI vendors.', correct: 'F', explain: 'She proposes SHARED liability with a larger vendor share than current law provides — not a full shift.' },
        { kind: 'mcq', id: 'd7', prompt: 'Laila says clinicians should remain accountable UP TO A POINT because they…', options: [{ id: 'a', text: 'have professional insurance that covers it' }, { id: 'b', text: 'see the whole picture of the patient' }, { id: 'c', text: 'are the only ones the patient can sue' }], correct: 'b', explain: 'Laila says "they integrate the model into the whole patient picture".' },
      ],
    },
    {
      kind: 'language-awareness', title: 'Notice these expressions',
      intro: 'Five C1 moves for arguing about expertise, responsibility, and shared authority.',
      chunks: [
        { id: 'c1', chunk: 'Name the symmetric trap', category: 'register', gloss: 'nombrar una situación en la que todas las opciones tienen un costo similar', example: '"If I follow the model and it\'s wrong, I harmed a patient. If I ignore the model and it was right, I harmed a patient."', notice: 'Instead of arguing for one side, show that the structure of the decision is itself unfair. Moves the debate from "what should she do" to "the system is broken". Powerful in liability/policy conversations.' },
        { id: 'c2', chunk: 'Distinction between "X" and the opposite of X', category: 'register', gloss: 'contradecir una falsa oposición — X y no-X pueden ser la misma cosa', example: '"Distrust is not the opposite of over-reliance. Both are forms of automation bias."', notice: 'C1 move that dissolves a false binary. "X is not the opposite of Y — both are instances of Z". Very common in ethics writing. Use when an opponent frames your choice as X-or-not-X.' },
        {
          id:       'c3',
          chunk:    'Insofar as X, Y. In Z, it isn\'t.',
          category: 'discourse-marker',
          gloss:    'conceder dentro de un alcance y marcar explícitamente el contexto donde deja de aplicar',
          example:  '"Insofar as the clinician has time and the model exposes its uncertainty clearly, calibrated trust is achievable. In a crashing patient at 3am, it isn\'t."',
          notice:   'Extended version of "insofar as" with a concrete counter-example. The counter-example makes the scope tangible. More memorable than the abstract rule.',
        },
        { id: 'c4', chunk: 'Call out the pretence', category: 'register', gloss: 'nombrar algo como una ficción institucional cuando lo es', example: '"\'Clinician-approves-every-call\' is a pretence."', notice: 'Direct, uncomfortable label. Reserved for cases where everyone knows the stated process doesn\'t reflect actual practice. Earns the right to propose a replacement.' },
        { id: 'c5', chunk: 'Up to a point X, past that point Y', category: 'register', gloss: 'conceder hasta un umbral y marcar explícitamente dónde el balance cambia', example: '"Up to a point, clinicians should remain accountable. Past that point — when the model is miscalibrated, black-box opaque — the vendor\'s share should be larger."', notice: 'Bounded concession with a specific breaking-point and a reason. Shows you\'ve thought about where your own position stops holding.' },
      ],
    },
    {
      kind: 'controlled-practice', title: 'Guided practice', intro: 'Reuse the chunks.',
      activities: [
        { kind: 'mcq', id: 'cp1', prompt: 'Which sentence uses "the symmetric trap" move correctly?', options: [{ id: 'a', text: '"If I go, I lose focus time. If I skip it, I miss context."' }, { id: 'b', text: '"If I go, I lose focus time. Luckily, the meeting is optional."' }, { id: 'c', text: '"I always go to meetings, because I enjoy talking to people."' }], correct: 'a', explain: 'The trap needs two options and a real cost in each one. Only this sentence has both.' },
        { kind: 'gap-fill', id: 'cp2', sentence: 'Blind obedience to the algorithm is not the opposite of blanket distrust — both are forms of ___ bias.', answers: ['automation'] },
        { kind: 'gap-fill', id: 'cp3', sentence: '___ ___ the team has real metrics, agile planning is honest. Without them, it\'s theatre.', answers: ['Insofar', 'as'] },
        { kind: 'mcq', id: 'cp4', prompt: 'When a stated process everyone knows is fake, the C1 register move is:', options: [{ id: 'a', text: '"That\'s just how it is."' }, { id: 'b', text: '"Call it what it is: a pretence."' }, { id: 'c', text: '"Let\'s talk about something else."' }], correct: 'b', explain: '"Call it what it is" names the problem directly, as Laila does with "the second is a pretence".' },
        { kind: 'gap-fill', id: 'cp5', sentence: 'Up to a ___, agile ceremonies help. Past that point, they become performative overhead.', answers: ['point'] },
      ],
    },
    {
      kind: 'production', title: 'Now you', mode: 'speaking', minSeconds: 90,
      intro: 'Pick a situation where a professional and an automated/institutional recommendation might disagree.',
      prompt: 'Pick ONE pair (a teacher and a standardised exam result, a judge and a sentencing algorithm, a radiologist and an AI scan reader, a loan officer and a credit score, a hiring manager and an ATS filter) and argue for 90 seconds about how liability or authority should be distributed when the two disagree. Cover: (1) one-sentence position; (2) name the symmetric trap the professional is in; (3) dissolve a false binary ("X is not the opposite of Y"); (4) a bounded concession ("up to a point / past that point"); (5) call out one institutional pretence if there is one. Use at least THREE of the five chunks.',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
    },
  ],
};
