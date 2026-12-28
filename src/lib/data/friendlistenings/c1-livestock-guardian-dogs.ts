// Friendlistenings® — C1 · The guardian dog solution
//
// A ~2:55 field-interview between Sofía, a wildlife ecologist running
// a livestock-guardian-dog (LGD) programme in Chilean Patagonia, and
// Diego, a documentarian visiting the site. The programme pairs
// Great-Pyrenees × Kangal pups raised with the flock from eight weeks
// against puma depredation; a parallel trial with llamas and donkeys
// handles fox / stray-dog pressure but can't hold up against apex
// predators.
//
// C1 register: academic hedging, nominalisation ("presence as
// deterrence", "the cost-benefit calculation"), citation moves
// ("characterised as", "what X documented"), subordinators that
// signal advanced register ("insofar as", "whereas"), it-cleft /
// wh-cleft for emphasis, inversion after "Not until", reduced
// relatives with past participle, and metaphor-style shorthand
// ("the behavioural trajectory is already set"). Phrasal-verb load
// is still deliberately high — level up, don't trade them away.
//
// Content is anchored in the LGD literature — Coppinger & Coppinger
// on critical bonding windows; Rigg's worldwide survey; Gehring et
// al. on 21st-century LGD programmes; van Eeden et al.'s meta-analysis
// of non-lethal deterrents. See the lesson's `references` block.
//
// 8-step arc, ~55-minute slot:
//   1. Lead-in     · 5 min  — LGD schema + ethics of lethal control
//                             + collapsible sources block
//   2. Vocab       · 9 min  — 10 items (5 phrasal verbs + 5 technical)
//   3. Prediction  · 3 min  — mechanism + breed + behaviour-change lever
//   4. Gist        · 6 min  — core mechanism + what shifted the ranchers
//   5. Detail      · 12 min — numbers, timing, species comparison,
//                             working-vs-show lines, who credited for the
//                             behavioural-window protocol
//   6. Awareness   · 8 min  — 5 C1 chunks (cleft, inversion, "insofar
//                             as", citation hedging, participle)
//   7. Controlled  · 6 min  — reuse the chunks
//   8. Production  · 6 min  — 90-sec speaking: non-lethal deterrent

import type { FLLesson } from '@/types/friendlistenings';

export const lessonC1LivestockGuardianDogs: FLLesson = {
  id:           'c1-livestock-guardian-dogs',
  title:        'The guardian dog solution',
  subtitle:     'A conservation scientist on cutting puma depredation',
  level:        'C1',
  topic:        'Conservation · livestock guardians · evidence-based wildlife management',
  scenario:     'Sofía, a wildlife ecologist, is interviewed in the field by Diego, a documentarian, about her Patagonian programme that cuts puma depredation on sheep with livestock guardian dogs — and the parallel trials with llamas and donkeys against smaller predators.',
  estimatedMin: 55,
  tags:         ['conservation', 'wildlife', 'research-based', 'phrasal-verbs', 'cleft', 'inversion', 'academic-hedging', 'nominalisation'],
  createdAt:    '2026-12-14',

  cover: {
    accent: '#6B5A4B',
    emoji:  '🐕',
  },

  references: [
    {
      citation: 'Coppinger, R., Lorenz, J., & Coppinger, L. (1983). Introducing livestock guarding dogs to sheep and goat producers. Proceedings of the Eastern Wildlife Damage Control Conference, 1, 129-132.',
      note:     'The Hampshire College field studies that mapped the pup-to-flock critical bonding window — the foundation Sofía refers to as "the Coppinger protocol".',
    },
    {
      citation: 'Coppinger, R. & Coppinger, L. (2001). Dogs: A Startling New Understanding of Canine Origin, Behavior and Evolution. Scribner.',
      note:     'Longer-form synthesis of the above, including the behavioural-trajectory argument the lesson leans on ("a dog imprinted on humans first will never fully lock onto the flock").',
    },
    {
      citation: 'Rigg, R. (2001). Livestock guarding dogs: their current use world wide. IUCN/SSC Canid Specialist Group Occasional Paper No. 1.',
      url:      'https://www.canids.org/occasionalpapers/',
      note:     'Worldwide survey of LGD programmes across Europe, the Americas and Africa — context for Sofía\'s breed choices (Great Pyrenees and Kangal lines).',
    },
    {
      citation: 'Gehring, T. M., VerCauteren, K. C., & Landry, J.-M. (2010). Livestock Protection Dogs in the 21st Century: Is an Ancient Tool Relevant to Modern Conservation Challenges? BioScience, 60(4), 299-308.',
      url:      'https://doi.org/10.1525/bio.2010.60.4.8',
      note:     'The paper that flags the long-apprenticeship piece Sofía credits her programme with — pups rotating through adult working dogs for about a year before being trusted solo.',
    },
    {
      citation: 'van Eeden, L. M., Crowther, M. S., Dickman, C. R., Macdonald, D. W., Ripple, W. J., Ritchie, E. G., & Newsome, T. M. (2018). Carnivore conservation needs evidence-based livestock protection. PLOS Biology, 16(9), e2005577.',
      url:      'https://doi.org/10.1371/journal.pbio.2005577',
      note:     'Meta-analysis of non-lethal deterrents — the behaviour-change pattern after ranchers see evidence (trail-camera footage) matches what Sofía describes.',
    },
    {
      citation: 'Allen, L. R., Allen, B. L., Andrén, H., Ballard, G., Boitani, L., Engeman, R. M., Fleming, P. J. S., et al. (2019). Guardian dogs for livestock protection: a review. Journal for Nature Conservation, 51, 125736.',
      url:      'https://doi.org/10.1016/j.jnc.2019.125736',
      note:     'Multi-country review of LGD effectiveness, including the species-ceiling result the lesson cites for llamas and donkeys against apex predators.',
    },
  ],

  audio: {
    durationSec: 212,
    speakers: [
      {
        id: 'sofia', displayName: 'Sofía', accent: 'UK', gender: 'f',
        suggestedVoice: { voiceId: 'ThT5KcBeYPX3keUQqHPh', name: 'Dorothy', note: 'ElevenLabs · British female, deliberate and mature — measured, authoritative, clear through technical terms. Reads as a mid-career wildlife ecologist running a conservation programme: evidence-first, patient with the interviewer, hedges numbers the way a real scientist does. Teacher-approved for this series.' },
      },
      {
        id: 'diego', displayName: 'Diego', accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'iP95p4xoKVk53GoZ742B', name: 'Chris', note: 'ElevenLabs · casual conversational US male — easy pace, friendly curiosity. Reads as a documentarian a few days into a field visit: comfortable asking "walk me through it" questions, informed enough to drop the right technical reference (Coppinger) at the right moment. Teacher-approved for this series.' },
      },
    ],
    script: [
      { speakerId: 'diego', approxStartSec:   0, text: 'Sofía, before we unpack the numbers — give me the one-minute version of what a working guardian dog actually does, day to day.' },
      { speakerId: 'sofia', approxStartSec:   7, text: 'Genuinely? Not a great deal, which is precisely the point. The dog patrols, scent-marks, barks at anything out of keeping, and sleeps with the flock. It\'s presence as deterrence — the mechanism is predictability, not combat.' },
      { speakerId: 'diego', approxStartSec:  24, text: 'So no heroic chasing-off of a wolf, single-handedly?' },
      { speakerId: 'sofia', approxStartSec:  29, text: 'Almost never. It isn\'t the biting that keeps a puma away — it\'s the uncertainty. A puma will enter a pasture whose scent-profile is pure sheep. Add a dog, and the cost-benefit calculation tips the other way. Few individuals will run that experiment twice.' },
      { speakerId: 'diego', approxStartSec:  49, text: 'You went with Great Pyrenees crosses?' },
      { speakerId: 'sofia', approxStartSec:  53, text: 'Pyrenees and Kangal lines, yes. All pups raised alongside the flock from eight weeks, through what Coppinger and Coppinger characterised as the critical bonding window. A pup imprinted on humans first will never fully lock onto the flock — the behavioural trajectory is already set.' },
      { speakerId: 'diego', approxStartSec:  73, text: 'The Coppinger protocol — classic ethology, essentially.' },
      { speakerId: 'sofia', approxStartSec:  77, text: 'Essentially. What our programme adds is a longer apprenticeship: pups spend roughly a year rotating through adult working dogs before they\'re trusted solo. Gehring and colleagues flagged that as the piece most pilot programmes under-invest in, and we saw the same.' },
      { speakerId: 'diego', approxStartSec:  95, text: 'How much did you bring losses down?' },
      { speakerId: 'sofia', approxStartSec:  99, text: 'We cut depredation by somewhere in the region of seventy-eight percent across the first three seasons. Not until the second year did the drop level off — in year one the dogs are still learning the terrain, and the predators are still probing.' },
      { speakerId: 'diego', approxStartSec: 117, text: 'Were the ranchers on board from the start?' },
      { speakerId: 'sofia', approxStartSec: 121, text: 'Hardly. We came up against a fair amount of resistance — the intuition that a dog lying with the sheep couldn\'t possibly deter an apex predator is a hard one to argue against in the abstract. What shifted the mood was evidence. We rolled out trail cameras, and once ranchers could see pumas turning tail at the first bark, the conversation changed overnight. That mirrors the pattern van Eeden and colleagues documented across their meta-analysis of non-lethal deterrents.' },
      { speakerId: 'diego', approxStartSec: 148, text: 'You ran a parallel trial with llamas and donkeys, I gather.' },
      { speakerId: 'sofia', approxStartSec: 152, text: 'We did. Both species will see off a single fox or a stray dog — they\'re territorial — but neither holds up against a confirmed puma. So the honest advice, insofar as apex predators are the limiting factor, is: use a trained guardian dog, and don\'t substitute.' },
      { speakerId: 'diego', approxStartSec: 168, text: 'Any takeaways for a producer thinking about adopting this?' },
      { speakerId: 'sofia', approxStartSec: 172, text: 'Three, if I\'m being disciplined. One — source pups from working lines, categorically not show lines; the behavioural phenotype has diverged. Two — start them young and with the flock, from eight weeks, no later. Three — budget for a minimum of two dogs per flock; a solo dog can be overwhelmed, whereas a pair can rotate and cover one another\'s blind spots.' },
    ],
  },

  steps: [
    // ─── Step 1 · Lead-in ─────────────────────────────────────
    {
      kind:      'lead-in',
      title:     'Before we start',
      intro:     'For most of the twentieth century, the default response to a predator taking livestock was to remove the predator. Over the last two decades that consensus has reversed — trained guardian dogs now sit at the centre of evidence-based protection, and the conversation has shifted from "control the predator" to "change the pasture\'s risk profile". Today you\'ll hear Sofía, a wildlife ecologist, on her Patagonian programme against puma depredation. Sources below.',
      hookEmoji: '🐕',
      openQuestions: [
        { id: 'li1', prompt: 'What\'s your instinct when a predator threatens livestock — remove the predator, or re-engineer the conditions around the livestock? Why?' },
        { id: 'li2', prompt: 'Can you think of a context where an "ancient" low-tech solution has quietly out-performed a more modern alternative? What made it hold up?' },
        { id: 'li3', prompt: 'If a farmer or operator is sceptical of a non-obvious method, what single intervention is most likely to shift their mind — a peer-reviewed study, a government subsidy, or watching a neighbour succeed first?', hint: 'Behaviour-change research has a fairly consistent answer. Guess, then check it against the interview and against the van Eeden et al. meta-analysis in the sources list.' },
      ],
    },

    // ─── Step 2 · Vocab ───────────────────────────────────────
    {
      kind:  'vocab',
      title: 'Key vocabulary',
      intro: 'Ten items — five phrasal verbs that do the heavy lifting in any research or project conversation at C1, plus five technical / ethology nouns the LGD literature treats as shorthand.',
      items: [
        { id: 'v1',  word: 'livestock depredation',       pos: 'noun',         translation: 'Depredación de ganado — pérdida de animales de granja por acción de depredadores (término técnico de manejo de fauna).',    example: 'We cut livestock depredation by around seventy-eight percent.',                         definition: 'the loss of farm animals to predators (wildlife-management term of art)' },
        { id: 'v2',  word: 'a non-lethal deterrent',      pos: 'noun',         translation: 'Un disuasivo no letal — método que desalienta al depredador sin matarlo (perros, llamas, cercas, luces).',                   example: 'The meta-analysis of non-lethal deterrents backs up what we saw in the field.',          definition: 'any intervention that discourages a predator without killing it (dogs, llamas, fencing, lights)' },
        { id: 'v3',  word: 'an apex predator',            pos: 'noun',         translation: 'Un depredador tope — el que está en lo más alto de la cadena trófica local.',                                                 example: 'For apex predators, you really do need a trained guardian dog.',                         definition: 'the top predator in an ecosystem — nothing hunts it in turn' },
        { id: 'v4',  word: 'imprinting / critical window',pos: 'noun',         translation: 'Impronta / ventana crítica — período temprano del desarrollo en el que un cachorro se vincula con una especie o individuo.', example: 'Coppinger characterised eight weeks as part of the critical bonding window.',             definition: 'the early-life learning window during which a young animal bonds with a species or individual' },
        { id: 'v5',  word: 'a working line (vs show line)',pos: 'noun',        translation: 'Línea de trabajo (vs. línea de exhibición) — cría seleccionada por desempeño funcional, no por apariencia.',                  example: 'The behavioural phenotype of working lines has diverged from show lines.',               definition: 'a breeding line selected for functional performance, as opposed to appearance ("show line")' },
        { id: 'v6',  word: 'to see (sth/sb) off',         pos: 'phrasal-verb', translation: 'Ahuyentar, hacer retirar (a un intruso, un competidor).',                                                                    example: 'Donkeys and llamas will see off a single fox or a stray dog.',                            definition: 'to drive an intruder or competitor away, often through display' },
        { id: 'v7',  word: 'to come up against (sth)',    pos: 'phrasal-verb', translation: 'Enfrentarse a (resistencia, un obstáculo, escepticismo).',                                                                   example: 'We came up against a fair amount of resistance at first.',                                definition: 'to encounter resistance, an obstacle, or a difficulty' },
        { id: 'v8',  word: 'to roll (sth) out',           pos: 'phrasal-verb', translation: 'Desplegar o implementar una iniciativa a escala.',                                                                            example: 'We rolled out trail cameras across the pilot sites.',                                    definition: 'to launch or deploy something widely, often a programme or tool' },
        { id: 'v9',  word: 'to level off',                pos: 'phrasal-verb', translation: 'Estabilizarse tras un cambio fuerte (una curva que se aplana).',                                                              example: 'Not until the second year did the drop level off.',                                      definition: 'to stop changing and become stable after a period of rise or fall' },
        { id: 'v10', word: 'to hold up (against)',        pos: 'phrasal-verb', translation: 'Resistir, aguantar (una presión, un depredador, el tiempo).',                                                                 example: 'Neither llamas nor donkeys hold up against a confirmed puma.',                            definition: 'to withstand pressure or scrutiny over time' },
      ],
      quiz: [
        {
          kind: 'mcq',
          id: 'vq1',
          prompt: 'In wildlife-management usage, "livestock depredation" refers specifically to…',
          options: [
            { id: 'a', text: 'losses of farm animals caused by predators' },
            { id: 'b', text: 'livestock dying from disease or malnutrition' },
            { id: 'c', text: 'overgrazing of a shared pasture' },
          ],
          correct: 'a',
          explain: '"Depredation" in the technical sense = predator-caused losses specifically — not disease, weather, or management issues.',
        },
        {
          kind: 'mcq',
          id: 'vq2',
          prompt: 'A "non-lethal deterrent" is best characterised as…',
          options: [
            { id: 'a', text: 'a baited trap that euthanises the predator cleanly' },
            { id: 'b', text: 'a lightly regulated firearm issued to ranchers' },
            { id: 'c', text: 'any method that discourages a predator without killing it' },
          ],
          correct: 'c',
          explain: 'Non-lethal = the predator is dissuaded, not removed. Guardian dogs, llamas, fencing, flashing lights, fladry all qualify.',
        },
        {
          kind: 'mcq',
          id: 'vq3',
          prompt: 'In the Coppinger framework, "imprinting" refers to…',
          options: [
            { id: 'a', text: 'an early window in which a pup bonds with a species' },
            { id: 'b', text: 'an award given to the most obedient dog in a show' },
            { id: 'c', text: 'a scent mark that a predator leaves on a fence post' },
          ],
          correct: 'a',
          explain: 'The behavioural-ecology sense: the pup\'s social attachment is laid down during a narrow developmental window. Miss it, and a flock-bonded guardian is no longer achievable.',
        },
      ],
    },

    // ─── Step 3 · Prediction ─────────────────────────────────
    {
      kind:  'prediction',
      title: 'What will you hear?',
      intro: 'Sofía runs a Patagonian livestock-guardian-dog programme and Diego is a documentarian visiting the site. Before pressing play, commit to a few guesses — the lesson scores better when you have a hypothesis to test.',
      questions: [
        {
          kind: 'mcq',
          id: 'p1',
          prompt: 'What will Sofía say the guardian dog\'s main job actually is, day to day?',
          options: [
            { id: 'a', text: 'hunting predators across the pasture' },
            { id: 'b', text: 'being present and predictable near the flock' },
            { id: 'c', text: 'producing scat the predators can smell at distance' },
          ],
          correct: 'b',
        },
        {
          kind: 'mcq',
          id: 'p2',
          prompt: 'Which breed is she most likely to have selected?',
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
          prompt: 'What most plausibly shifted the sceptical ranchers\' opinion of the programme?',
          options: [
            { id: 'a', text: 'a change in weather that briefly eased the pressure on the flock' },
            { id: 'b', text: 'a one-off government subsidy attached to the programme' },
            { id: 'c', text: 'direct evidence — trail-camera footage of predators retreating' },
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
        'What finally convinced the sceptical ranchers',
        'How llamas and donkeys compare against pumas',
      ],
      allowTranscript: false,
      questions: [
        {
          kind: 'mcq',
          id: 'g1',
          prompt: 'How does Sofía characterise the guardian dog\'s core mechanism?',
          options: [
            { id: 'a', text: 'physical combat with any predator that enters the pasture' },
            { id: 'b', text: 'chasing predators away from the flock over long distances' },
            { id: 'c', text: 'a steady presence that makes an attack a bad bet' },
          ],
          correct: 'c', explain: 'Sofía says "It\'s presence as deterrence — the mechanism is predictability, not combat."',
        },
        {
          kind: 'mcq',
          id: 'g2',
          prompt: 'Why did the sceptical ranchers eventually accept the dogs?',
          options: [
            { id: 'a', text: 'they saw trail-camera footage of pumas retreating at the dog\'s bark' },
            { id: 'b', text: 'regional authorities issued a legal requirement' },
            { id: 'c', text: 'the dogs were offered to them at no cost through the programme' },
          ],
          correct: 'a', explain: 'Trail cameras let ranchers "see pumas turning tail at the first bark".',
        },
        {
          kind:    'true-false',
          id:      'g3',
          prompt:  'According to Sofía, llamas and donkeys can reliably fend off pumas on their own.',
          correct: 'F',
          explain: 'She says they see off a single fox or a stray dog but "neither holds up against a confirmed puma". For apex predators the honest advice is to use a trained guardian dog and not substitute.',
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
          explain: 'Direct quote: "All pups raised alongside the flock from eight weeks".',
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
          correct: 'c', explain: 'Sofía says "somewhere in the region of seventy-eight percent across the first three seasons".',
        },
        {
          kind:     'gap-fill',
          id:       'd3',
          sentence: 'Pups rotate through older working dogs for about ___ year(s) before being trusted solo.',
          answers:  ['one'],
          alts:     [['a', '1']],
        },
        {
          kind: 'mcq',
          id: 'd4',
          prompt: 'In which year did the drop in losses begin to level off?',
          options: [
            { id: 'a', text: 'the second year' },
            { id: 'b', text: 'the first year' },
            { id: 'c', text: 'the third year' },
          ],
          correct: 'a', explain: 'Sofía says "Not until the second year did the drop level off." In year one the dogs are still learning.',
        },
        {
          kind:     'gap-fill',
          id:       'd5',
          sentence: 'Sofía recommends budgeting for a minimum of ___ dogs per flock.',
          answers:  ['two'],
          alts:     [['2']],
        },
        {
          kind: 'mcq',
          id: 'd6',
          prompt: 'What did the ranchers see on the trail cameras that shifted the conversation?',
          options: [
            { id: 'a', text: 'pumas approaching the flock from a long distance' },
            { id: 'b', text: 'the dogs physically attacking and injuring pumas' },
            { id: 'c', text: 'pumas turning tail at the dog\'s first bark and walking away' },
          ],
          correct: 'c', explain: 'The footage showed "pumas turning tail at the first bark". There was no fight.',
        },
        {
          kind:    'true-false',
          id:      'd7',
          prompt:  'Sofía recommends sourcing pups from working lines, NOT from show lines.',
          correct: 'T',
          explain: 'Direct quote: "source pups from working lines, categorically not show lines; the behavioural phenotype has diverged".',
        },
        {
          kind: 'mcq',
          id: 'd8',
          prompt: 'Whose work does Sofía credit with characterising the critical bonding window?',
          options: [
            { id: 'a', text: 'USDA Wildlife Services' },
            { id: 'b', text: 'Coppinger and Coppinger' },
            { id: 'c', text: 'her own research team' },
          ],
          correct: 'b',
          explain: 'Direct reference: "what Coppinger and Coppinger characterised as the critical bonding window". She credits Gehring et al. for a separate point about the length of the apprenticeship.',
        },
      ],
    },

    // ─── Step 6 · Language Awareness ─────────────────────────
    {
      kind:  'language-awareness',
      title: 'Notice these expressions',
      intro: 'Five C1 moves that make the interview sound like real research talk, not a textbook paraphrase. Each is lift-and-reuse for your own academic or technical conversations.',
      chunks: [
        {
          id:       'c1',
          chunk:    'Reduced relative with past participle',
          category: 'grammar-pattern',
          gloss:    'oración relativa reducida con participio pasado ("pups raised from eight weeks")',
          example:  '"All pups raised alongside the flock from eight weeks…" / "A pup imprinted on humans first…"',
          notice:   'Drop "that are / that were" and leave the past participle directly on the noun. Dense, factual, perfect for method sections and process descriptions. Common in research abstracts: "data collected over three seasons", "sheep treated with the vaccine", "a protocol developed in the nineties".',
        },
        {
          id:       'c2',
          chunk:    'It-cleft for contrast — "It isn\'t X — it\'s Y"',
          category: 'grammar-pattern',
          gloss:    'oración hendida para contrastar ("no es X, es Y")',
          example:  '"It isn\'t the biting that keeps a puma away — it\'s the uncertainty."',
          notice:   'The go-to move for naming and then replacing a common misconception. Structure: "It + be (not) + emphasised noun phrase + that-clause". Super common in science communication and policy writing; pairs beautifully with wh-cleft [[c5]] when you want to vary emphasis.',
        },
        {
          id:       'c3',
          chunk:    'Inversion after a negative adverbial — "Not until X did Y"',
          category: 'grammar-pattern',
          gloss:    'inversión tras adverbial negativo ("no fue hasta que...")',
          example:  '"Not until the second year did the drop level off."',
          notice:   'Fronting the negative adverbial forces subject-auxiliary inversion. Formal, emphatic, at home in research writing and incident reports. Sibling patterns worth owning: "Rarely does X…", "Only after Y did Z…", "Never before had we…", "Seldom is it the case that…".',
        },
        {
          id:       'c4',
          chunk:    'Academic citation hedging — "X characterised Y as…"',
          category: 'register',
          gloss:    'citar atribuyendo autoría y haciendo propia la caracterización ("X caracterizó / describió Y como...")',
          example:  '"…what Coppinger and Coppinger characterised as the critical bonding window." / "Gehring and colleagues flagged that as the piece most pilot programmes under-invest in."',
          notice:   'Three C1 moves bundled: a wh-cleft frames the citation ("what X characterised as Y"), the reporting verb is specific and non-neutral (characterised ≠ said), and "and colleagues" is the idiomatic way to append co-authors mid-sentence. Pure academic-register signalling.',
        },
        {
          id:       'c5',
          chunk:    'Subordinator "insofar as" — hedged conditional',
          category: 'discourse-marker',
          gloss:    'subordinador C1 que limita o condiciona una afirmación ("en la medida en que")',
          example:  '"…the honest advice, insofar as apex predators are the limiting factor, is: use a trained guardian dog."',
          notice:   'Marks the scope within which a claim holds. Formal, precise, impossible to mistake for casual register — a reliable signal that the speaker is thinking carefully. Siblings: "to the extent that…", "provided that…", "where X holds". Use sparingly; one per paragraph is already a lot.',
        },
      ],
    },

    // ─── Step 7 · Controlled Practice ────────────────────────
    {
      kind:  'controlled-practice',
      title: 'Guided practice',
      intro: 'Reuse the chunks in short tasks a researcher, consultant or programme lead actually does every week.',
      activities: [
        {
          kind:     'gap-fill',
          id:       'cp1',
          sentence: 'In the first six months of the rollout, we ___ up against significant scepticism from the field team.',
          answers:  ['came'],
          hint:     'Past simple of the phrasal verb for "encountered resistance".',
        },
        {
          kind:     'gap-fill',
          id:       'cp2',
          sentence: 'Monthly losses have ___ off this quarter — we\'re no longer in free fall.',
          answers:  ['levelled'],
          alts:     [['leveled']],
          hint:     'Phrasal verb meaning "stabilised after a sharp change". UK spelling by default.',
        },
        {
          kind: 'mcq',
          id: 'cp3',
          prompt: 'Which sentence uses an it-cleft correctly to correct a common misconception about what drove the change?',
          options: [
            { id: 'a', text: 'The marketing changed the mind of customers it was.' },
            { id: 'b', text: 'It wasn\'t the price that shifted buyers — it was the trust.' },
            { id: 'c', text: 'What it was wasn\'t the price, the trust was.' },
          ],
          correct: 'b',
          explain: 'Classic it-cleft shape: "It + be (not) + emphasised NP + that-clause", often paired with a follow-up it-cleft on the opposing side for contrast.',
        },
        {
          kind:     'gap-fill',
          id:       'cp4',
          sentence: 'Not until the second ___ did the pilot start to turn a measurable profit.',
          answers:  ['year'],
          hint:     'Fill in the time noun that matches the lesson\'s own example of inverted syntax.',
        },
        {
          kind: 'mcq',
          id: 'cp5',
          prompt: 'The most natural C1 subordinator for "limiting a claim to the context where it holds" is…',
          options: [
            { id: 'a', text: '"insofar as this condition applies"' },
            { id: 'b', text: '"because this condition applies"' },
            { id: 'c', text: '"when this condition applies maybe"' },
          ],
          correct: 'a',
          explain: '"Insofar as" explicitly marks the scope within which an assertion is valid. "Because" asserts a cause; "when… maybe" is a casual hedge that reads as uncertainty, not restriction.',
        },
        {
          kind: 'mcq',
          id: 'cp6',
          prompt: 'Which citation phrasing sounds most natural in an academic-register interview?',
          options: [
            { id: 'a', text: '"What Smith and Lee characterised as a tipping point…"' },
            { id: 'b', text: '"Smith and Lee said in their paper that it is a tipping point."' },
            { id: 'c', text: '"The Smith-Lee paper from the paper is a tipping point."' },
          ],
          correct: 'a',
          explain: 'A wh-cleft ("what X characterised as Y") lets the speaker both credit the authors and lightly endorse their framing — the register move Sofía uses with Coppinger and with Gehring.',
        },
      ],
    },

    // ─── Step 8 · Production ─────────────────────────────────
    {
      kind:         'production',
      title:        'Now you',
      intro:        'Your turn to sound like Sofía. Pick a non-lethal intervention you know about — conservation fencing, bird-strike deterrents, bear-proof bins, bycatch-reduction devices, cool-pavement coatings, anything — and walk a colleague through why it works. Record 90 seconds. Lean on at least THREE of the chunks from this lesson.',
      mode:         'speaking',
      prompt:       'Record a 90-second explanation of one non-lethal / non-coercive intervention you\'ve read about. Cover: (1) what the intervention is, in one sentence; (2) its core mechanism — the non-obvious piece, not the surface description; (3) the numbers, hedged ("roughly…", "in the region of…"); (4) the sceptical objection you\'d expect; (5) what, specifically, shifts the mood. Use at least THREE of: reduced relative (past participle), "It isn\'t X — it\'s Y", "Not until… did…", "insofar as X, Y", "What X characterised as Y".',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minSeconds:   90,
    },
  ],
};
