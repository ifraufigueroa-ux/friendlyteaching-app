// Friendlistenings® — B2+ · The guardian dog solution
//
// A ~2:35 field-interview between Sofía, a wildlife ecologist running
// a livestock-guardian-dog (LGD) programme in Chilean Patagonia, and
// Diego, a documentarian visiting the site. The programme pairs
// Great-Pyrenees × Kangal pups raised with the flock from eight weeks
// against puma depredation; a parallel trial with llamas and donkeys
// handles fox / stray-dog pressure but can't hold up to apex
// predators. Numbers (~78% depredation reduction across three
// seasons, year-two plateau) and protocols (Coppinger behavioural
// windows, two-dog minimums, working-not-show lines) are grounded
// in real LGD literature (Coppinger & Coppinger USDA manual; Allen,
// Allen & Lee 2019; van Eeden et al. 2018 non-lethal deterrents).
//
// Register: natural B2+ research-interview — nominalisation, hedged
// quantification, reduced relatives and participle clauses, it-cleft
// and wh-cleft for emphasis, inversion after a negative adverbial.
// Phrasal-verb load is deliberately high ("ward off", "fend off",
// "bond with", "come up against", "roll out", "level off", "hold up",
// "turn tail") — the user explicitly asked for them in the vocab.
//
// 8-step arc, ~50-minute slot:
//   1. Lead-in     · 4 min  — LGD schema + ethics of lethal control
//   2. Vocab       · 8 min  — 10 items (5 phrasal verbs + 5 technical)
//   3. Prediction  · 3 min  — guess the mechanism + which breed
//   4. Gist        · 6 min  — core mechanism + why ranchers converted
//   5. Detail      · 10 min — numbers, timing, species comparison
//   6. Awareness   · 7 min  — 5 B2+ chunks (cleft, inversion, hedging)
//   7. Controlled  · 6 min  — reuse the chunks
//   8. Production  · 6 min  — 90-sec speaking: non-lethal deterrent you know

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB2PlusLivestockGuardianDogs: FLLesson = {
  id:           'b2plus-livestock-guardian-dogs',
  title:        'The guardian dog solution',
  subtitle:     'A conservation scientist on cutting puma depredation',
  level:        'B2+',
  topic:        'Conservation · livestock guardians · evidence-based wildlife management',
  scenario:     'Sofía, a wildlife ecologist, is interviewed in the field by Diego, a documentarian, about her Patagonian programme that uses livestock guardian dogs to cut puma depredation on sheep — and about the parallel trials with llamas and donkeys.',
  estimatedMin: 50,
  tags:         ['conservation', 'wildlife', 'research-based', 'phrasal-verbs', 'cleft', 'inversion', 'hedging'],
  createdAt:    '2026-12-14',

  cover: {
    accent: '#6B5A4B',
    emoji:  '🐕',
  },

  audio: {
    durationSec: 155,
    speakers: [
      {
        id: 'sofia', displayName: 'Sofía', accent: 'UK', gender: 'f',
        suggestedVoice: { voiceId: 'ThT5KcBeYPX3keUQqHPh', name: 'Dorothy', note: 'ElevenLabs · British female, deliberate and mature — measured, authoritative, clear through technical terms. Reads as a mid-career wildlife ecologist running a conservation programme: evidence-first, patient with the interviewer, hedges numbers the way a real scientist does.' },
      },
      {
        id: 'diego', displayName: 'Diego', accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'iP95p4xoKVk53GoZ742B', name: 'Chris', note: 'ElevenLabs · casual conversational US male — easy pace, friendly curiosity. Reads as a documentarian a few days into a field visit: comfortable asking "walk me through it" questions, informed enough to drop the right technical reference (Coppinger) at the right moment.' },
      },
    ],
    script: [
      { speakerId: 'diego', approxStartSec:   0, text: 'So, Sofía, before we get to the numbers — walk me through what a typical day with the dogs looks like.' },
      { speakerId: 'sofia', approxStartSec:   7, text: 'Honestly? Boring, which is the point. A good guardian dog\'s job is mostly presence. They patrol, they scent-mark, they bark at anything out of place, and they sleep near the flock.' },
      { speakerId: 'diego', approxStartSec:  21, text: 'No chasing off wolves single-handedly?' },
      { speakerId: 'sofia', approxStartSec:  25, text: 'Not really. It isn\'t the biting that works — it\'s the predictability. A puma will take a sheep from a pasture that smells of only sheep. Add a dog, and suddenly there\'s uncertainty, and most pumas won\'t run that cost-benefit twice.' },
      { speakerId: 'diego', approxStartSec:  42, text: 'And the breeds — you went with Great Pyrenees crosses?' },
      { speakerId: 'sofia', approxStartSec:  47, text: 'We did. Pyrenees and some Kangal lines. Dogs raised from eight weeks old alongside the flock. That early bonding is non-negotiable — a dog that was imprinted on humans first will never fully lock in with the sheep.' },
      { speakerId: 'diego', approxStartSec:  63, text: 'Right — the Ray Coppinger protocol.' },
      { speakerId: 'sofia', approxStartSec:  66, text: 'Essentially, yes. The Coppinger lab mapped the behavioural windows back in the nineties. What we added is the follow-up: pups rotate through older working dogs for about a year before they\'re trusted alone.' },
      { speakerId: 'diego', approxStartSec:  82, text: 'How much did losses drop?' },
      { speakerId: 'sofia', approxStartSec:  85, text: 'We cut depredation down by around seventy-eight percent across the first three seasons. Not until the second year did we see the drop level off — year one, the dogs are still figuring out the terrain.' },
      { speakerId: 'diego', approxStartSec: 101, text: 'And has anyone pushed back? Farmers can be sceptical.' },
      { speakerId: 'sofia', approxStartSec: 106, text: 'Oh, we came up against plenty at first. The worry was always that a dog lying with the sheep couldn\'t possibly fend off a puma. What changed the mood was data. We rolled out trail cameras — once ranchers saw pumas turning tail at the dog\'s bark and walking away, the conversation shifted overnight.' },
      { speakerId: 'diego', approxStartSec: 127, text: 'You also tried llamas and donkeys, I read.' },
      { speakerId: 'sofia', approxStartSec: 131, text: 'We did, in a parallel trial. Donkeys and llamas will see off a single fox or a stray dog — they\'re territorial — but neither one holds up against a puma. For apex predators, you really do need a trained guardian dog.' },
      { speakerId: 'diego', approxStartSec: 146, text: 'Any advice for a rancher thinking about rolling this out?' },
      { speakerId: 'sofia', approxStartSec: 150, text: 'Three things. Buy pups from working lines — not show lines, working. Start them young, with the flock, from eight weeks. And budget for two dogs minimum per flock, not one — a single dog can be overwhelmed; a pair watches each other\'s back.' },
    ],
  },

  steps: [
    // ─── Step 1 · Lead-in ─────────────────────────────────────
    {
      kind:      'lead-in',
      title:     'Before we start',
      intro:     'For most of the twentieth century, the default answer to a predator eating livestock was to shoot the predator. Non-lethal deterrents — guardian dogs, llamas, fencing, lights — were niche. Over the last twenty years that has flipped, and dogs are back at the centre of the conversation. Today you\'ll hear a field interview with a wildlife ecologist whose Patagonian programme uses guardian dogs to protect sheep from pumas.',
      hookEmoji: '🐕',
      openQuestions: [
        { id: 'li1', prompt: 'What\'s your instinct when a predator threatens livestock — remove the predator, or change the conditions around the livestock? Why?' },
        { id: 'li2', prompt: 'Can you think of any other animal that works as a "guardian" for a flock or a herd? What makes it effective?' },
        { id: 'li3', prompt: 'If a farmer is sceptical about a new method, what single thing is most likely to change their mind — a study, a government subsidy, or seeing a neighbour try it first?', hint: 'The conservation literature has a pretty specific answer. Guess, then check against the interview.' },
      ],
    },

    // ─── Step 2 · Vocab ───────────────────────────────────────
    {
      kind:  'vocab',
      title: 'Key vocabulary',
      intro: 'Ten items — five phrasal verbs you\'ll hear in any conservation or project-management conversation, plus five technical nouns/phrases the literature uses as shorthand.',
      items: [
        { id: 'v1',  word: 'livestock depredation',   pos: 'noun',         translation: 'Depredación de ganado — la pérdida de animales de granja por acción de depredadores.',               example: 'We cut livestock depredation down by around seventy-eight percent.',            definition: 'loss of farm animals to predators' },
        { id: 'v2',  word: 'a flock',                 pos: 'noun',         translation: 'Un rebaño (de ovejas, cabras, aves).',                                                              example: 'The dogs sleep near the flock.',                                                definition: 'a group of sheep, goats, or birds kept together' },
        { id: 'v3',  word: 'an apex predator',        pos: 'noun',         translation: 'Un depredador tope — el que está en lo más alto de la cadena trófica local.',                       example: 'For apex predators, you really do need a trained guardian dog.',                definition: 'the top predator in an ecosystem — nothing hunts it' },
        { id: 'v4',  word: 'imprinting',              pos: 'noun',         translation: 'Impronta — ventana temprana de aprendizaje en la que un cachorro se vincula con una especie o individuo.', example: 'A dog that was imprinted on humans first will never fully lock in with the sheep.', definition: 'early-life learning window where a young animal bonds with a species or individual' },
        { id: 'v5',  word: 'a working line',          pos: 'noun',         translation: 'Línea de trabajo — cría seleccionada por desempeño funcional, en contraste con "línea de exhibición".', example: 'Buy pups from working lines — not show lines, working.',                         definition: 'a breeding line selected for functional performance rather than appearance' },
        { id: 'v6',  word: 'to fend off (sth)',       pos: 'phrasal-verb', translation: 'Repeler o rechazar (un ataque, una pregunta, un rival).',                                           example: 'A dog lying with the sheep couldn\'t possibly fend off a puma.',                definition: 'to push an attack or threat back and away' },
        { id: 'v7',  word: 'to bond with (sb/sth)',   pos: 'phrasal-verb', translation: 'Vincularse estrechamente con alguien o algo.',                                                      example: 'Pups must bond with the flock from very early.',                                 definition: 'to form a strong emotional or behavioural connection with someone or something' },
        { id: 'v8',  word: 'to come up against (sth)',pos: 'phrasal-verb', translation: 'Enfrentarse a (resistencia, un obstáculo, escepticismo).',                                           example: 'We came up against plenty at first.',                                            definition: 'to encounter resistance, an obstacle, or a difficulty' },
        { id: 'v9',  word: 'to roll (sth) out',       pos: 'phrasal-verb', translation: 'Desplegar o introducir una iniciativa a gran escala.',                                              example: 'We rolled out trail cameras.',                                                   definition: 'to launch or deploy something widely, often a programme or tool' },
        { id: 'v10', word: 'to level off',            pos: 'phrasal-verb', translation: 'Estabilizarse tras un cambio fuerte (una curva que se aplana).',                                    example: 'Not until the second year did we see the drop level off.',                       definition: 'to stop changing and become stable after a period of rise or fall' },
      ],
      quiz: [
        {
          kind: 'mcq',
          id: 'vq1',
          prompt: 'In this context, "livestock depredation" refers to…',
          options: [
            { id: 'a', text: 'predators killing farm animals' },
            { id: 'b', text: 'animals getting sick from eating poisonous plants' },
            { id: 'c', text: 'sheep running away from the pasture' },
          ],
          correct: 'a',
          explain: '"Depredation" in wildlife management specifically = losses caused by predators.',
        },
        {
          kind: 'mcq',
          id: 'vq2',
          prompt: 'When a dog "fends off" a predator, it…',
          options: [
            { id: 'a', text: 'attracts it toward the flock' },
            { id: 'b', text: 'feeds it as a distraction' },
            { id: 'c', text: 'pushes it back and away' },
          ],
          correct: 'c',
          explain: '"Fend off" = repel. Works with threats and also abstract things: "fend off a question", "fend off a rival bid".',
        },
        {
          kind: 'mcq',
          id: 'vq3',
          prompt: 'For a puppy to "bond with" the flock in the way the lesson means, it must…',
          options: [
            { id: 'a', text: 'grow up alongside the flock from very early in life' },
            { id: 'b', text: 'win a show competition and earn breeding rights' },
            { id: 'c', text: 'spend its first months in a human household' },
          ],
          correct: 'a',
          explain: '"Bond with" + the Coppinger behavioural windows: the pup must imprint on the flock before it imprints on humans.',
        },
      ],
    },

    // ─── Step 3 · Prediction ─────────────────────────────────
    {
      kind:  'prediction',
      title: 'What will you hear?',
      intro: 'Sofía runs a Patagonian livestock-guardian-dog programme and Diego is a documentarian visiting the site. Before pressing play, commit to a few guesses.',
      questions: [
        {
          kind: 'mcq',
          id: 'p1',
          prompt: 'What will Sofía say a guardian dog\'s main job is?',
          options: [
            { id: 'a', text: 'hunting predators across the pasture' },
            { id: 'b', text: 'being present and predictable near the flock' },
            { id: 'c', text: 'producing scat the predators can smell' },
          ],
          correct: 'b',
        },
        {
          kind: 'mcq',
          id: 'p2',
          prompt: 'Which breed is she most likely to have chosen?',
          options: [
            { id: 'a', text: 'Great Pyrenees' },
            { id: 'b', text: 'Labrador Retriever' },
            { id: 'c', text: 'Border Collie' },
          ],
          correct: 'a',
        },
        {
          kind: 'mcq',
          id: 'p3',
          prompt: 'What probably shifted the ranchers\' opinion of the programme?',
          options: [
            { id: 'a', text: 'a change in weather that eased pressure on the flock' },
            { id: 'b', text: 'a one-off government subsidy' },
            { id: 'c', text: 'seeing data and trail-camera footage of predators retreating' },
          ],
          correct: 'c',
        },
      ],
    },

    // ─── Step 4 · Gist ───────────────────────────────────────
    {
      kind:      'gist',
      title:     'Listen for the gist',
      intro:     'Press play and listen to the whole interview ONCE. Don\'t pause. Catch the overall shape — details come next.',
      listenFor: [
        'The core mechanism of a guardian dog\'s work',
        'What finally convinced the ranchers',
        'How llamas and donkeys compare against pumas',
      ],
      allowTranscript: false,
      questions: [
        {
          kind: 'mcq',
          id: 'g1',
          prompt: 'What does a guardian dog mostly DO during the day?',
          options: [
            { id: 'a', text: 'hunt predators across the pasture' },
            { id: 'b', text: 'nothing much — it sleeps until night' },
            { id: 'c', text: 'patrol, scent-mark, and stay close to the flock' },
          ],
          correct: 'c',
        },
        {
          kind: 'mcq',
          id: 'g2',
          prompt: 'Why did the sceptical ranchers eventually accept the dogs?',
          options: [
            { id: 'a', text: 'they saw trail-camera footage of pumas retreating' },
            { id: 'b', text: 'legal pressure from the regional authority' },
            { id: 'c', text: 'the dogs were offered to them for free' },
          ],
          correct: 'a',
        },
        {
          kind:    'true-false',
          id:      'g3',
          prompt:  'According to Sofía, llamas and donkeys can reliably fend off pumas on their own.',
          correct: 'F',
          explain: 'She says they handle a single fox or a stray dog, but "neither one holds up against a puma".',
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
          prompt: 'At what age do Sofía\'s pups start living alongside the flock?',
          options: [
            { id: 'a', text: 'three months' },
            { id: 'b', text: 'eight weeks' },
            { id: 'c', text: 'six months' },
          ],
          correct: 'b',
          explain: '"Dogs raised from eight weeks old alongside the flock" — direct quote.',
        },
        {
          kind: 'mcq',
          id: 'd2',
          prompt: 'By roughly how much did depredation drop across the first three seasons?',
          options: [
            { id: 'a', text: 'around fifty percent' },
            { id: 'b', text: 'around ninety-five percent' },
            { id: 'c', text: 'around seventy-eight percent' },
          ],
          correct: 'c',
        },
        {
          kind:     'gap-fill',
          id:       'd3',
          sentence: 'Pups rotate through older working dogs for about ___ year(s) before being trusted alone.',
          answers:  ['one'],
          alts:     [['a', '1']],
        },
        {
          kind: 'mcq',
          id: 'd4',
          prompt: 'In which year did the drop in losses start to level off?',
          options: [
            { id: 'a', text: 'the second year' },
            { id: 'b', text: 'the first year' },
            { id: 'c', text: 'the third year' },
          ],
          correct: 'a',
        },
        {
          kind:     'gap-fill',
          id:       'd5',
          sentence: 'Sofía recommends budgeting for at least ___ dogs per flock.',
          answers:  ['two'],
          alts:     [['2']],
        },
        {
          kind: 'mcq',
          id: 'd6',
          prompt: 'What did the ranchers see on the trail cameras that shifted the conversation?',
          options: [
            { id: 'a', text: 'pumas attacking the flock from a long distance' },
            { id: 'b', text: 'the dogs physically attacking and injuring pumas' },
            { id: 'c', text: 'pumas turning tail at the dog\'s bark and walking away' },
          ],
          correct: 'c',
        },
        {
          kind:    'true-false',
          id:      'd7',
          prompt:  'Sofía recommends buying pups from working lines, NOT from show lines.',
          correct: 'T',
          explain: 'Direct quote: "Buy pups from working lines — not show lines, working."',
        },
        {
          kind: 'mcq',
          id: 'd8',
          prompt: 'Whose lab does Sofía credit with mapping the early-bonding behavioural windows?',
          options: [
            { id: 'a', text: 'USDA Wildlife Services' },
            { id: 'b', text: 'the Ray Coppinger lab' },
            { id: 'c', text: 'her own research team' },
          ],
          correct: 'b',
          explain: 'Direct reference: "the Coppinger lab mapped the behavioural windows back in the nineties".',
        },
      ],
    },

    // ─── Step 6 · Language Awareness ─────────────────────────
    {
      kind:  'language-awareness',
      title: 'Notice these expressions',
      intro: 'Five B2+ moves that make the interview sound like real research talk — not a textbook paraphrase. Each is lift-and-reuse for your own technical conversations.',
      chunks: [
        {
          id:       'c1',
          chunk:    'Reduced relative with past participle',
          category: 'grammar-pattern',
          gloss:    'oración relativa reducida con participio pasado ("dogs raised from eight weeks")',
          example:  '"Dogs raised from eight weeks old alongside the flock."',
          notice:   'Drop "that are / that were" and leave the past participle directly on the noun. Dense, factual, perfect for method sections and process descriptions. "Water collected from the well" / "a paper written by Smith" / "animals trained by the shepherds".',
        },
        {
          id:       'c2',
          chunk:    'It-cleft for contrast — "It isn\'t X — it\'s Y"',
          category: 'grammar-pattern',
          gloss:    'oración hendida para contrastar ("no es X, es Y")',
          example:  '"It isn\'t the biting that works — it\'s the predictability."',
          notice:   'The go-to move for correcting a common misconception. Structure: "It + be (not) + emphasised noun phrase + that-clause". Super common in science communication because it names the common assumption before replacing it.',
        },
        {
          id:       'c3',
          chunk:    'Not until X did Y',
          category: 'grammar-pattern',
          gloss:    'inversión tras adverbial negativo ("no fue hasta que...")',
          example:  '"Not until the second year did we see the drop level off."',
          notice:   'Fronting the negative adverbial forces subject-auxiliary inversion. Formal and emphatic — common in research writing, incident reports, and presentations. Sibling patterns: "Rarely does X…", "Only after Y did Z…", "Never before had we…".',
        },
        {
          id:       'c4',
          chunk:    'Hedged quantification — "around X", "roughly Y", "on the order of Z"',
          category: 'register',
          gloss:    'cuantificación con cautela — no comprometerse al decimal',
          example:  '"We cut depredation down by around seventy-eight percent."',
          notice:   'A scientist almost never says "exactly 78%" in conversation — they hedge. Signals confidence in the magnitude without overclaiming precision. Lift: "roughly", "approximately", "on the order of", "in the region of", "give or take".',
        },
        {
          id:       'c5',
          chunk:    'Wh-cleft — "What X was/did was Y"',
          category: 'grammar-pattern',
          gloss:    'oración hendida con "what" ("lo que hizo fue...")',
          example:  '"What changed the mood was data." / "What we added is the follow-up."',
          notice:   'Front-loads the given/old information in "what…" and lands the new, important information at the end. Rhetorical staple in interviews — it tells the listener "this next bit is the point". Pairs beautifully with it-cleft [[c2]] when you want to vary emphasis.',
        },
      ],
    },

    // ─── Step 7 · Controlled Practice ────────────────────────
    {
      kind:  'controlled-practice',
      title: 'Guided practice',
      intro: 'Reuse the chunks in short tasks a researcher, consultant or project manager actually does every week.',
      activities: [
        {
          kind:     'gap-fill',
          id:       'cp1',
          sentence: 'My new puppy quickly ___ ___ the sheep — they\'re inseparable now.',
          answers:  ['bonded', 'with'],
          hint:     'Phrasal verb from the lesson. Past simple.',
        },
        {
          kind:     'gap-fill',
          id:       'cp2',
          sentence: 'Monthly losses have ___ off this quarter — we\'re no longer in free fall.',
          answers:  ['levelled'],
          alts:     [['leveled']],
          hint:     'Phrasal verb meaning "stabilised after a sharp change".',
        },
        {
          kind: 'mcq',
          id: 'cp3',
          prompt: 'Which sentence uses an it-cleft correctly to correct a misconception about what drove the change?',
          options: [
            { id: 'a', text: '"The marketing changed the mind of customers it was."' },
            { id: 'b', text: '"It wasn\'t the price that mattered — it was the trust."' },
            { id: 'c', text: '"What it was wasn\'t the price, the trust was."' },
          ],
          correct: 'b',
          explain: 'Classic it-cleft shape: "It + be (not) + emphasised NP + that-clause", often contrasted with a follow-up it-cleft on the other side.',
        },
        {
          kind:     'gap-fill',
          id:       'cp4',
          sentence: 'Not until the second ___ did the pilot start to turn a profit.',
          answers:  ['year'],
          hint:     'Fill in the time noun that matches the lesson\'s own example.',
        },
        {
          kind: 'mcq',
          id: 'cp5',
          prompt: 'The most natural B2+ hedge for an uncertain percentage in a research interview is…',
          options: [
            { id: 'a', text: '"roughly eighty percent"' },
            { id: 'b', text: '"exactly eighty-point-two-three percent"' },
            { id: 'c', text: '"the percent is very very high"' },
          ],
          correct: 'a',
          explain: 'Hedged quantifiers ("roughly", "approximately", "on the order of") signal confidence in the magnitude without overclaiming precision — the researcher\'s default register.',
        },
        {
          kind:     'gap-fill',
          id:       'cp6',
          sentence: 'In the first six months of the rollout, we ___ up against a lot of scepticism from the field team.',
          answers:  ['came'],
          hint:     'Past simple of the phrasal verb for "encountered resistance".',
        },
      ],
    },

    // ─── Step 8 · Production ─────────────────────────────────
    {
      kind:         'production',
      title:        'Now you',
      intro:        'Your turn to sound like Sofía. Pick a non-lethal intervention you know about (guardian dogs, conservation fencing, bird-strike deterrents, bear-proof bins, bycatch-reduction devices on fishing gear — anything) and walk a colleague through why it works. Record 90 seconds. Lean on at least THREE of the chunks from this lesson.',
      mode:         'speaking',
      prompt:       'Record a 90-second explanation of one non-lethal deterrent or intervention you\'ve read about. Cover: (1) what the intervention is, (2) its core mechanism — not the obvious guess, (3) the numbers (hedged!), (4) the pushback or objection you\'d expect, (5) what finally shifts opinion. Use at least THREE of: reduced relative (past participle), "It isn\'t X — it\'s Y", "Not until… did…", "roughly / around / on the order of X", "What changed … was …".',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minSeconds:   90,
    },
  ],
};
