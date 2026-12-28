// Friendlistenings® — C1 · Developers adapting to the AI industry
//
// A ~3:00 tech-podcast interview. Isabel Marín, CTO of a Santiago-based
// fintech with a fifteen-year engineering CV, is pushed by weekend host
// Marcus on her claim that what passes for "senior" in a 2026 codebase
// is a different animal from what counted in 2022 — and that the gap
// is not generational but structural. The host opens with the classic
// "every generation says the sky is falling" rebuttal. She reframes it.
//
// CEFR: C1 — inversion ("Rarely have we seen", "Not until last year did
// we"), it-clefts ("It isn't the junior who's struggling — it's the mid-
// level"), reduced relative clauses, nominalisation (advanced),
// academic hedging ("by and large", "arguably", "insofar as"), modal
// perfects, idioms integrated ("pull rank", "the writing on the wall",
// "earn your stripes").

import type { FLLesson } from '@/types/friendlistenings';

export const lessonC1DevelopersAdaptingToAi: FLLesson = {
  id:           'c1-developers-adapting-to-ai',
  title:        'The expertise that doesn\'t transfer',
  subtitle:     'A CTO on what AI has done to what it means to be senior',
  level:        'C1',
  topic:        'Software engineering · AI tooling · expertise redistribution',
  scenario:     'Isabel Marín, CTO of a Santiago fintech and a fifteen-year engineer, is pushed by weekend host Marcus on her claim that what counts as "senior" in the age of AI-augmented coding is not the same role it was three years ago — and that the hardest-hit tier of the profession is the one no one is talking about.',
  estimatedMin: 45,
  tags:         ['tech', 'ai-tooling', 'engineering', 'expertise', 'critical-thinking', 'inversion', 'cleft', 'academic-hedging', 'idioms-integrated'],
  createdAt:    '2026-12-18',

  cover: { accent: '#38404E', emoji: '💻' },

  references: [
    { citation: 'Peng, S., Kalliamvakou, E., Cihon, P., & Demirer, M. (2023). The Impact of AI on Developer Productivity: Evidence from GitHub Copilot. arXiv:2302.06590.', url: 'https://doi.org/10.48550/arXiv.2302.06590', note: 'The "55% faster task completion" claim Marcus will reach for. Isabel reframes the headline.' },
    { citation: 'Bird, C., Ford, D., Zimmermann, T., et al. (2023). Taking Flight with Copilot. Communications of the ACM, 66(5), 56–62.', url: 'https://doi.org/10.1145/3589996', note: 'Qualitative follow-up — where Copilot helped, where it introduced new failure modes.' },
    { citation: 'Vaithilingam, P., Zhang, T., & Glassman, E. L. (2022). Expectation vs. Experience: Evaluating the Usability of Code Generation Tools. CHI 2022.', url: 'https://doi.org/10.1145/3491101.3519665', note: 'Early evidence that developers struggle to critique AI-generated code they cannot have written themselves — foundational for Isabel\'s "critique as the new fluency" argument.' },
    { citation: 'Mollick, E., & Mollick, L. (2024). AI and the Automation of Work. Wharton School Working Paper.', url: 'https://dx.doi.org/10.2139/ssrn.4414028', note: 'Cross-industry framing of the "jagged frontier" — where automation lifts productivity, and where it displaces entire tiers of a profession.' },
    { citation: 'Autor, D. (2024). Applying AI to Rebuild Middle Class Jobs. NBER Working Paper 32140.', url: 'https://doi.org/10.3386/w32140', note: 'Autor\'s argument that mid-tier knowledge work faces the sharpest adjustment — the "middle hollowing" Isabel points at when Marcus asks who is actually losing.' },
    { citation: 'Stack Overflow (2025). Developer Survey — AI Tools Section.', url: 'https://survey.stackoverflow.co/2025/', note: 'The "76% of professional devs use AI tools daily" figure Isabel cites, and the longitudinal shift in what tasks juniors are asked to do first.' },
  ],

  audio: {
    durationSec: 180,
    speakers: [
      {
        id: 'marcus', displayName: 'Marcus', accent: 'UK', gender: 'm',
        suggestedVoice: { voiceId: 'flq6f7yk4E4fJM5XTYuZ', name: 'Michael', note: 'ElevenLabs · American male narrator-register — reads as a tech-journal podcast host who has read the papers and wants to pressure-test, not dunk.' },
      },
      {
        id: 'isabel', displayName: 'Isabel', accent: 'UK', gender: 'f',
        suggestedVoice: { voiceId: 'ThT5KcBeYPX3keUQqHPh', name: 'Dorothy', note: 'ElevenLabs · British female, deliberate — reads as a CTO who built the thing she is now describing. Dry, specific, pivots without apologising.' },
      },
    ],
    script: [
      { speakerId: 'marcus', approxStartSec:   0, text: 'Isabel, you\'ve written that what passed for a senior engineer in 2022 is quietly disappearing from the market — and that the shift has very little to do with layoffs and a great deal to do with what AI tooling has done to the shape of the job. Most of my listeners will roll their eyes and say every generation announces the sky is falling. Make the case.' },
      { speakerId: 'isabel', approxStartSec:  22, text: 'The case isn\'t about collapse. It\'s about reallocation. Rarely have we seen a tool land in a profession and rewrite what counts as competence inside three years. By and large, the fluency that earned you your stripes — the ability to produce correct code quickly from a vague spec — has been commodified. What has survived, what you still get paid a premium for, is the ability to CRITIQUE a hundred lines of plausible-looking code and know, in your gut, which three are going to blow up at two in the morning.' },
      { speakerId: 'marcus', approxStartSec:  55, text: 'That sounds suspiciously like what every senior engineer has always claimed.' },
      { speakerId: 'isabel', approxStartSec:  62, text: 'Granted. But the distribution has moved. Insofar as a senior engineer in 2022 split their time roughly evenly between writing code and reviewing it, the 2026 senior is doing eighty percent review, maybe more. And the critique you need is not the critique the industry taught them. It isn\'t style. It isn\'t readability. It\'s architectural intuition against plausible-but-wrong patterns — a thing you can only earn by having shipped a lot of production code yourself, which is precisely what juniors are now not being asked to do.' },
      { speakerId: 'marcus', approxStartSec:  97, text: 'So who\'s actually hurt? Juniors, mid-levels, or the seniors you keep worrying about?' },
      { speakerId: 'isabel', approxStartSec: 104, text: 'It isn\'t the junior who\'s struggling — it\'s the mid-level. The junior is being shaped by the new tooling from day one; they\'re building a different kind of fluency, and arguably a defensible one. The senior has pattern memory the tool can\'t replicate yet. It\'s the mid-level engineer who\'s caught between the two: too experienced to be retrained cheaply, not experienced enough to critique what the AI is producing without being gradually overruled by it. That\'s the tier the discussion keeps skipping.' },
      { speakerId: 'marcus', approxStartSec: 137, text: 'What\'s the honest advice to that mid-level engineer who\'s hearing this on a Sunday afternoon?' },
      { speakerId: 'isabel', approxStartSec: 144, text: 'Stop treating AI as an autocomplete and start treating it as a very confident, slightly careless junior that reports to you. Review its output the way you\'d review theirs. Not until you internalise that framing will your taste start transferring. And the other thing — which no one will say out loud — is that the writing on the wall is clearest for the people who built their identity around typing fast. The craft you need now is noticing. Not producing.' },
    ],
  },

  steps: [
    // ─── Step 1 · Lead-in ─────────────────────────────────────
    {
      kind:      'lead-in',
      title:     'Before we start',
      intro:     'In roughly three years, AI coding tools have moved from novelty to default workflow for the majority of professional developers. The headline debate — "will AI replace coders?" — has quietly been overtaken by a stranger, less tidy one: AI hasn\'t replaced coders, but it has reshuffled what "senior" means, who gets paid a premium, and which tier of the profession is quietly carrying the cost of the adjustment. Today Isabel Marín, CTO of a Santiago fintech, is pushed by weekend host Marcus to defend that reshuffling against the easy "every generation says the sky is falling" rebuttal. Sources at the bottom of this card.',
      hookEmoji: '💻',
      openQuestions: [
        { id: 'li1', prompt: 'In your own field (or one you know well), has AI tooling redistributed expertise inside the profession — not destroyed jobs, but moved which part of the job is the one you get paid for? Describe the shift.' },
        { id: 'li2', prompt: 'Is there a meaningful distinction between being FAST at producing output and being GOOD at critiquing output? Where did you land that distinction before AI was in the room?' },
        { id: 'li3', prompt: 'When a tool quietly makes one tier of a profession redundant without touching the tier above or below it, is the right response to retrain that tier, slow the tool, or accept the hollowing out?', hint: 'All three are defensible. The C1 move is to name the trade-offs each one imposes.' },
      ],
    },

    // ─── Step 2 · Vocab ───────────────────────────────────────
    {
      kind:  'vocab',
      title: 'Key vocabulary',
      intro: '12 C1 items — six analytical nouns + six argument moves.',
      items: [
        { id: 'v1', word: 'reallocation (vs collapse)', pos: 'noun',   translation: 'Reasignación (vs. colapso).',                          example: 'The case isn\'t about collapse. It\'s about reallocation.',    definition: 'the redistribution of resources, roles or value — NOT their destruction' },
        { id: 'v2', word: 'to commodify (something)',    pos: 'verb',   translation: 'Convertir (algo) en commodity — barato, intercambiable.', example: 'The fluency that earned you your stripes has been commodified.', definition: 'to turn a previously scarce skill or product into a cheap, interchangeable one' },
        { id: 'v3', word: 'architectural intuition',     pos: 'noun',   translation: 'Intuición arquitectónica (criterio técnico profundo).', example: 'The critique you need is architectural intuition against plausible-but-wrong patterns.', definition: 'the trained ability to sense where a design will fail before it does' },
        { id: 'v4', word: 'the mid-level engineer',      pos: 'noun',   translation: 'El ingeniero de nivel intermedio.',                     example: 'It\'s the mid-level engineer who\'s caught between the two.',   definition: 'the engineer between junior and senior — 3–7 years of experience' },
        { id: 'v5', word: 'the writing on the wall',     pos: 'idiom',  translation: 'La señal de que algo va a pasar (indicio claro).',       example: 'The writing on the wall is clearest for the people who built their identity around typing fast.', definition: 'a clear sign that a difficult change is coming — Biblical idiom' },
        { id: 'v6', word: 'to earn (your) stripes',      pos: 'idiom',  translation: 'Ganarse los galones (demostrar tu nivel con esfuerzo).', example: 'The fluency that earned you your stripes.',                     definition: 'to prove your competence through hard, visible work' },
        { id: 'v7', word: 'arguably',                    pos: 'adverb', translation: 'Podría decirse que.',                                    example: 'Arguably a defensible one.',                                     definition: 'C1 hedge — signals "I believe this, but the point is contestable"' },
        { id: 'v8', word: 'by and large',                pos: 'phrase', translation: 'En general, por lo general.',                            example: 'By and large, the fluency that earned you your stripes has been commodified.', definition: 'overall; mostly; with exceptions acknowledged' },
        { id: 'v9', word: 'insofar as',                  pos: 'phrase', translation: 'En la medida en que.',                                    example: 'Insofar as a senior engineer split their time evenly between writing and reviewing…', definition: 'scope subordinator — true to this degree, not beyond' },
        { id: 'v10', word: 'to pivot (an argument)',    pos: 'verb',   translation: 'Pivotear (un argumento) — reorientarlo sin concederlo.',  example: 'She pivoted without apologising.',                              definition: 'to redirect an argument so the conversation moves without you giving ground' },
        { id: 'v11', word: 'to be overruled by (X)',    pos: 'phrase', translation: 'Ser superado por / perder el peso en una discusión con (X).', example: 'Gradually overruled by it.',                                  definition: 'to have your judgement set aside — usually by a person or a system with more weight' },
        { id: 'v12', word: 'to internalise (a framing)',pos: 'verb',   translation: 'Interiorizar (un enfoque).',                              example: 'Not until you internalise that framing will your taste start transferring.', definition: 'to make an external idea part of how you instinctively think' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: 'If a skill has been "commodified", it is now…',
          options: [
            { id: 'a', text: 'cheap and easy to find anywhere' },
            { id: 'b', text: 'rare, and therefore expensive' },
            { id: 'c', text: 'illegal to sell to other people' }
          ],
          correct: 'a', explain: 'Commodified = the scarcity has gone; it\'s a generic input now.' },
        { kind: 'mcq', id: 'vq2', prompt: '"By and large" at the start of a claim signals that the speaker is…',
          options: [
            { id: 'a', text: 'contradicting what the previous speaker said' },
            { id: 'b', text: 'making an exact and precise statement' },
            { id: 'c', text: 'giving a general view with some exceptions' }
          ],
          correct: 'c', explain: 'C1 hedge — the generalisation holds, with room for edge cases.' },
        { kind: 'mcq', id: 'vq3', prompt: 'When Isabel says "to pivot" an argument, she means…',
          options: [
            { id: 'a', text: 'to abandon it entirely and start again' },
            { id: 'b', text: 'to turn it in a new direction' },
            { id: 'c', text: 'to repeat it in a much louder voice' }
          ],
          correct: 'b', explain: 'A pivot moves the direction of the argument without giving ground.' },
        { kind: 'mcq', id: 'vq4', prompt: 'The idiom "the writing on the wall" signals that…',
          options: [
            { id: 'a', text: 'somebody has painted on a wall in the city' },
            { id: 'b', text: 'a difficult change is clearly on its way' },
            { id: 'c', text: 'something good is about to arrive very soon' }
          ],
          correct: 'b', explain: 'Classic C1 idiom — the signs of coming trouble are already visible.' },
      ],
    },

    // ─── Step 3 · Prediction ─────────────────────────────────
    {
      kind:  'prediction',
      title: 'What will you hear?',
      intro: 'You know Isabel will defend a strong position. Guess before you listen.',
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'When Marcus opens with "every generation says the sky is falling", Isabel will probably…',
          options: [
            { id: 'a', text: 'agree and soften her claim' },
            { id: 'b', text: 'refuse to engage with the question' },
            { id: 'c', text: 'reject the framing — "the case isn\'t about collapse, it\'s about reallocation"' }
          ],
          correct: 'c', explain: 'Classic C1 pushback — reframes the premise before answering.' },
        { kind: 'mcq', id: 'p2', prompt: 'Which tier of the profession will Isabel argue is paying the cost of the adjustment?',
          options: [
            { id: 'a', text: 'juniors' },
            { id: 'b', text: 'seniors' },
            { id: 'c', text: 'mid-level engineers — "caught between the two"' }
          ],
          correct: 'c', explain: 'This is the counterintuitive part of her argument.' },
      ],
    },

    // ─── Step 4 · Gist ────────────────────────────────────────
    {
      kind:  'gist',
      title: 'Listen for the big picture',
      intro: 'First listen. Focus on her three main claims and her closing advice.',
      listenFor: [
        'How she reframes Marcus\'s opening question',
        'Which tier of the profession she says is most hurt',
        'Her closing one-line advice to the mid-level engineer',
      ],
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'What is Isabel\'s core distinction between the senior engineer of 2022 and the senior engineer of 2026?',
          options: [
            { id: 'a', text: 'The 2026 senior mostly judges code instead of writing it' },
            { id: 'b', text: 'The 2026 senior writes much more code in the same time' },
            { id: 'c', text: 'The 2026 senior is a lot cheaper for companies to hire' }
          ],
          correct: 'a', explain: 'The reallocation from WRITING to CRITIQUING is the whole frame.' },
        { kind: 'mcq', id: 'g2', prompt: 'Isabel claims the junior tier is…',
          options: [
            { id: 'a', text: 'disappearing entirely from the market this year' },
            { id: 'b', text: 'growing up with the tools and learning a new skill' },
            { id: 'c', text: 'the biggest loser of the whole transition to AI' }
          ],
          correct: 'b', explain: 'Juniors are adapting WITH the tool, not against it.' },
        { kind: 'true-false', id: 'g3', prompt: 'Isabel argues the mid-level engineer is the tier the public conversation keeps missing.',
          correct: 'T', explain: '"That\'s the tier the discussion keeps skipping."' },
        { kind: 'mcq', id: 'g4', prompt: 'Isabel\'s closing one-line advice is…',
          options: [
            { id: 'a', text: '"The craft you need now is noticing. Not producing."' },
            { id: 'b', text: '"Leave tech now and find a job that AI can\'t do."' },
            { id: 'c', text: '"Learn to type faster than the tool that you use."' }
          ],
          correct: 'a', explain: 'She says that people who built their identity around "typing fast" are the most at risk.' },
      ],
      allowTranscript: false,
    },

    // ─── Step 5 · Detail ──────────────────────────────────────
    {
      kind:  'detail',
      title: 'Listen for the details',
      intro: 'Second listen, transcript on.',
      allowTranscript: true,
      questions: [
        { kind: 'gap-fill', id: 'd1', sentence: 'Isabel says the 2026 senior spends roughly ___ percent of their time on review.',
          answers: ['80'], alts: [['eighty']], hint: 'Isabel gives the exact proportion.' },
        { kind: 'mcq', id: 'd2', prompt: 'When Isabel describes the kind of critique that still pays a premium, she specifies that it is NOT…',
          options: [
            { id: 'a', text: 'measurable or easy to test' },
            { id: 'b', text: 'useful to the companies' },
            { id: 'c', text: 'about style or readability' }
          ],
          correct: 'c', explain: 'The exact words — "not style, not readability".' },
        { kind: 'mcq', id: 'd3', prompt: 'Why does Isabel say juniors are "arguably" building a defensible fluency?',
          options: [
            { id: 'a', text: 'because their skills grow together with the tools' },
            { id: 'b', text: 'because they type much faster than senior engineers' },
            { id: 'c', text: 'because they cost companies less than other levels' }
          ],
          correct: 'a', explain: 'Juniors are learning in a world where AI is the default.' },
        { kind: 'true-false', id: 'd4', prompt: 'Isabel says the mid-level engineer is "too experienced to be retrained cheaply, not experienced enough to critique what the AI is producing without being gradually overruled by it".',
          correct: 'T', explain: 'Verbatim from the script.' },
        { kind: 'mcq', id: 'd5', prompt: 'When Isabel uses "insofar as", she is…',
          options: [
            { id: 'a', text: 'setting a limit on her claim' },
            { id: 'b', text: 'quoting another researcher' },
            { id: 'c', text: 'rejecting the whole question' }
          ],
          correct: 'a', explain: '"Insofar as" means "to the degree that". Her claim is true only within that range.' },
        { kind: 'gap-fill', id: 'd6', sentence: 'Isabel says to treat AI as a very confident, slightly careless ___ that reports to you.',
          answers: ['junior'], hint: 'The analogy she offers the mid-level engineer.' },
        { kind: 'mcq', id: 'd7', prompt: 'When she says "Not until you internalise that framing will your taste start transferring", she is using…',
          options: [
            { id: 'a', text: 'a passive structure, to hide who does the action' },
            { id: 'b', text: 'inversion, to give extra force to the condition' },
            { id: 'c', text: 'a question, to make the listener think about it' }
          ],
          correct: 'b', explain: 'After "Not until…" the auxiliary goes before the subject: "will your taste start". The effect is emphasis.' },
      ],
    },

    // ─── Step 6 · Language awareness ──────────────────────────
    {
      kind:  'language-awareness',
      title: 'Notice these expressions',
      intro: '6 C1 moves this interview leans on hard — all high-transfer to debates, academic writing, and executive-level professional speech.',
      chunks: [
        {
          id: 'c1', chunk: 'Rarely have we seen (X)',
          category: 'grammar-pattern',
          gloss: 'Rara vez hemos visto (X). — inversión para énfasis.',
          example: 'Rarely have we seen a tool land in a profession and rewrite what counts as competence.',
          notice: 'C1 inversion with negative adverbials. Syntax: Rarely / Seldom / Never / Not only / Not until + auxiliary + subject + verb. Marks the strength of the claim without raising the voice.',
        },
        {
          id: 'c2', chunk: 'It isn\'t X — it\'s Y (it-cleft)',
          category: 'grammar-pattern',
          gloss: 'No es X, es Y. — cleft para contrastar.',
          example: 'It isn\'t the junior who\'s struggling — it\'s the mid-level.',
          notice: 'C1 cleft sentence. Structure: "It + be + X + that/who …". Places the whole sentence\'s emphasis on X. Combines well with a contrast ("it isn\'t X — it\'s Y") to overturn the listener\'s assumption cleanly.',
        },
        {
          id: 'c3', chunk: 'Not until (X) will/did (Y)',
          category: 'grammar-pattern',
          gloss: 'Hasta que no (X), no (Y). — inversión condicional.',
          example: 'Not until you internalise that framing will your taste start transferring.',
          notice: 'Advanced C1 inversion for conditional timing. Structure: "Not until + clause + auxiliary + subject + base verb". Signals "this will only happen AFTER that happens".',
        },
        {
          id: 'c4', chunk: 'arguably / by and large / insofar as',
          category: 'discourse-marker',
          gloss: 'Podría decirse que / en general / en la medida en que — hedged register.',
          example: 'Arguably a defensible one. By and large, the fluency has been commodified. Insofar as a senior split their time evenly…',
          notice: 'C1 academic hedging cluster. All three let you claim ground without overclaiming — essential for professional debate and essays.',
        },
        {
          id: 'c5', chunk: 'to earn your stripes / the writing on the wall',
          category: 'idiom',
          gloss: 'Ganarse los galones / la señal clara de que algo va a pasar.',
          example: 'The fluency that earned you your stripes. The writing on the wall is clearest for the people who built their identity around typing fast.',
          notice: 'Two high-register idioms integrated into argument, not decoration. "Earn your stripes" = Biblical-cultural idiom for competence earned through visible work. "Writing on the wall" (from Daniel 5) = unmistakeable warning sign. C1 learners should integrate idioms as structural moves, not decoration.',
        },
        {
          id: 'c6', chunk: 'the (noun-ification) of (noun)',
          category: 'register',
          gloss: 'La (nominalización) de (algo) — densidad conceptual C1.',
          example: 'The reallocation of competence. The commodification of fluency. The displacement of expertise.',
          notice: 'C1 nominalisation turns verbs into packed nouns. "AI has reallocated competence" → "the reallocation of competence". The nominalised form carries more analytical weight and reads as professional register.',
        },
      ],
    },

    // ─── Step 7 · Controlled practice ────────────────────────
    {
      kind:  'controlled-practice',
      title: 'Guided practice',
      intro: '9 items — all drill the inversion, cleft, hedging and nominalisation moves.',
      activities: [
        { kind: 'mcq', id: 'cp1', prompt: 'Which sentence is a correct C1 inversion?',
          options: [
            { id: 'a', text: 'Rarely we have seen a shift of this magnitude.' },
            { id: 'b', text: 'Rarely do we see a shift of this magnitude in the past.' },
            { id: 'c', text: 'Rarely have we seen a shift of this magnitude.' }
          ],
          correct: 'c', explain: 'Negative adverbial + inverted auxiliary + subject + verb. "Rarely HAVE WE SEEN".' },
        { kind: 'gap-fill', id: 'cp2', sentence: 'Not until the new policy took effect ___ the team realise how much had been lost.',
          answers: ['did'], hint: '"Not until X" triggers inversion with the auxiliary before the subject.' },
        { kind: 'mcq', id: 'cp3', prompt: 'Which sentence uses an it-cleft to overturn an assumption?',
          options: [
            { id: 'a', text: 'It isn\'t the hardware — it\'s the configuration layer.' },
            { id: 'b', text: 'It is cold today in Santiago.' },
            { id: 'c', text: 'It makes no difference what the configuration looks like.' }
          ],
          correct: 'a', explain: 'The it-cleft places emphasis on the surprising element ("the configuration layer") against the expected one ("the hardware").' },
        { kind: 'gap-fill', id: 'cp4', sentence: '___ and large, the policy has worked, with a handful of edge cases we\'re still monitoring.',
          answers: ['By'], hint: 'C1 hedged generalisation.' },
        { kind: 'mcq', id: 'cp5', prompt: 'Which word turns "AI has displaced mid-tier engineers" into a C1-register nominalisation?',
          options: [
            { id: 'a', text: 'mid-tier engineers get displaced' },
            { id: 'b', text: 'AI does displace mid-tier engineers' },
            { id: 'c', text: 'the displacement of mid-tier engineers by AI' }
          ],
          correct: 'c', explain: 'The nominalisation "the displacement of X" carries analytical weight for professional register.' },
        { kind: 'mcq', id: 'cp6',
          prompt: 'Which sentence uses C1 inversion correctly?',
          options: [
            { id: 'a', text: 'Seldom we see this pattern in production code.' },
            { id: 'b', text: 'Seldom this pattern we do see in production code.' },
            { id: 'c', text: 'Seldom do we see this pattern in production code.' }
          ],
          correct: 'c',
          explain: 'With a fronted negative adverbial ("Seldom"), the auxiliary comes before the subject.',
        },
        { kind: 'gap-fill', id: 'cp7', sentence: '___ as the data covers only the public cloud, the finding holds; beyond that scope, we can\'t say.',
          answers: ['Insofar'], hint: 'C1 scope subordinator.' },
        { kind: 'mcq', id: 'cp8', prompt: 'Which sentence uses the idiom "earn your stripes" correctly?',
          options: [
            { id: 'a', text: 'She earned her stripes on a vacation to Thailand.' },
            { id: 'b', text: 'She earned her stripes on three hostile production incidents in her first year.' },
            { id: 'c', text: 'She earned her stripes by complaining about the interview process.' }
          ],
          correct: 'b', explain: 'The idiom demands visible, hard, competence-proving work.' },
        { kind: 'mcq', id: 'cp9',
          prompt: 'Which it-cleft is correctly formed?',
          options: [
            { id: 'a', text: 'It is the mid-level who is being overruled by the tool.' },
            { id: 'b', text: 'It is the mid-level what is being overruled by the tool.' },
            { id: 'c', text: 'It is the mid-level which being overruled by the tool.' }
          ],
          correct: 'a',
          explain: 'An it-cleft on a person uses "who" (not "what" or bare "which").',
        },
      ],
    },

    // ─── Step 8 · Production ─────────────────────────────────
    {
      kind:         'production',
      title:        'Now you',
      intro:        'Two minutes of speaking, or 160–200 words of writing. Your choice.',
      mode:         'speaking',
      prompt:       'Pick a profession you know well (teaching, medicine, law, journalism, design, music production, accounting — anything). Argue whether AI tooling has reallocated expertise inside that profession the way Isabel describes software engineering — and if so, which tier is paying the cost. Structure your answer as: (1) reframe the question to avoid the "AI will replace us" trap; (2) one inversion sentence describing the shift; (3) one it-cleft identifying the hurt tier; (4) a hedged ("arguably", "by and large") concession to the obvious counter-argument; (5) a one-line closing advice that mirrors Isabel\'s "noticing, not producing".',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5', 'c6'],
      minSeconds:   120,
    },
  ],
};
