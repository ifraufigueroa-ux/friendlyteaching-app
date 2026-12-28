// Friendlistenings® — B2 · Before the mediation
//
// A ~2:30 pre-mediation briefing inside a law firm. Harper, a mid-career
// associate, walks senior partner Marcus through the state of play on a
// breach-of-contract case before Marcus meets the client at eleven. Marcus
// pushes back: the case law is solid, but the real question is what the
// client actually wants out of mediation — and Harper has been pricing the
// move like a trial lawyer, not a negotiator.
//
// Rich B2 surface for a working lawyer:
//   - Counterfactual "would have + past participle" (assumed damages model)
//   - Hedging with soft estimates ("something like a third", "on a good day")
//   - Discourse markers ("The problem is…", "The thing is…", "Between the lines…")
//   - Negotiation idioms ("put it on the table", "see who flinches",
//     "walk away", "a token figure")
//   - Advice-shaped framing ("lead with X, not Y")
//
// 8-step arc, ~45 minute slot:
//   1. Lead-in     · 4 min — advice/negotiation schema
//   2. Vocab       · 7 min — 8 B2 chunks, half legal / half negotiation
//   3. Prediction  · 3 min — what will Marcus push Harper to see?
//   4. Gist        · 6 min — the strategic insight + Marcus's verdict
//   5. Detail      · 10 min — specifics (clause, numbers, people, instructions)
//   6. Awareness   · 6 min — 5 chunks for hypothetical + hedged advice
//   7. Controlled  · 5 min — reuse the chunks
//   8. Production  · 5 min — 60-sec speaking: brief a boss on a decision

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB2LawFirmMediationBriefing: FLLesson = {
  id:           'b2-law-firm-mediation-briefing',
  title:        'Before the mediation',
  subtitle:     'A pre-meeting briefing at a law firm',
  level:        'B2',
  topic:        'Legal strategy · negotiation framing · hedged advice',
  scenario:     'Harper, a mid-career associate, briefs senior partner Marcus on a breach-of-contract case thirty minutes before he sees the client to prepare for mediation.',
  estimatedMin: 45,
  tags:         ['legal', 'negotiation', 'counterfactual', 'hedging', 'discourse-markers'],
  createdAt:    '2026-12-02',

  cover: {
    accent: '#3B4C6B',
    emoji:  '⚖️',
  },

  audio: {
    durationSec: 112,
    speakers: [
      {
        id: 'marcus', displayName: 'Marcus', accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'cjVigY5qzO86Huf0OWal', name: 'Eric', note: 'ElevenLabs · mature US male — one of the most natural-sounding voices in the library; reads as a seasoned senior partner, steady, slightly dry, asks the questions that cut to the point' },
      },
      {
        id: 'harper', displayName: 'Harper', accent: 'US', gender: 'f',
        suggestedVoice: { voiceId: '21m00Tcm4TlvDq8ikWAM', name: 'Rachel', note: 'ElevenLabs · calm, reflective US female — top-tier natural delivery; reads as a prepared mid-career associate who has done the homework but is still learning the strategic layer on top of the law' },
      },
    ],
    script: [
      { speakerId: 'marcus', approxStartSec:   0, text: 'Harper. Come in. Walk me through where we are on Harland Dynamics before I see them at eleven.' },
      { speakerId: 'harper', approxStartSec:   7, text: 'Right. So — short version: our case for breach is solid. The exclusivity clause in Schedule Three is unambiguous, and we\'ve got the email trail showing Promerica knew exactly what they were signing.' },
      { speakerId: 'marcus', approxStartSec:  22, text: 'And they signed anyway.' },
      { speakerId: 'harper', approxStartSec:  25, text: 'They signed anyway. The problem is quantum. The damages model Harland\'s CFO sent through assumes they would have won the Latin American contract. We can argue that, but I don\'t think a mediator will buy it on these numbers.' },
      { speakerId: 'marcus', approxStartSec:  42, text: 'What\'s your realistic figure?' },
      { speakerId: 'harper', approxStartSec:  46, text: 'Something like a third of what they\'re asking. Maybe forty percent on a good day.' },
      { speakerId: 'marcus', approxStartSec:  52, text: 'Hm. And have you asked them what they actually want?' },
      { speakerId: 'harper', approxStartSec:  57, text: 'They want the money.' },
      { speakerId: 'marcus', approxStartSec:  59, text: 'Do they? Because the last time I spoke to their general counsel, what she said — between the lines — was that they want the exclusivity restored. The money would be nice. The market share is what keeps her job.' },
      { speakerId: 'harper', approxStartSec:  75, text: 'Right. But legally, we\'re in a stronger position on damages than on specific performance. A court isn\'t going to force Promerica back into exclusivity.' },
      { speakerId: 'marcus', approxStartSec:  88, text: 'We\'re not going to court tomorrow, Harper. We\'re going to mediation. Which means our best outcome might not be the one with the biggest number on it.' },
      { speakerId: 'harper', approxStartSec: 100, text: 'So — you\'d put a restored contract plus a smaller settlement on the table?' },
      { speakerId: 'marcus', approxStartSec: 106, text: 'I\'d put it on the table and see who flinches. If Promerica is desperate to keep the competitor deal, they\'ll pay to walk away. If they\'re not, we take exclusivity and a token figure for the breach, and the client gets what they actually came for.' },
      { speakerId: 'harper', approxStartSec: 123, text: 'Understood. I\'ll redraft the opening ask before eleven.' },
      { speakerId: 'marcus', approxStartSec: 129, text: 'Good. And Harper — when you brief them, lead with the strategy, not the legal analysis. They don\'t care that the clause is airtight. They care about next quarter.' },
      { speakerId: 'harper', approxStartSec: 143, text: 'Got it.' },
      { speakerId: 'marcus', approxStartSec: 145, text: 'Off you go.' },
    ],
  },

  steps: [
    // ─── Step 1 · Lead-in ─────────────────────────────────────
    {
      kind:      'lead-in',
      title:     'Before we start',
      intro:     'In law, winning the case and getting the client what they actually need aren\'t always the same thing. Today you\'ll hear a senior partner, Marcus, push a sharp associate, Harper, to see that difference before she walks into a mediation.',
      hookEmoji: '⚖️',
      openQuestions: [
        { id: 'li1', prompt: 'Think of a tough negotiation or settlement you\'ve been part of (your own client\'s, or one you\'ve read about). What did your client say they wanted — and what did they actually want?' },
        { id: 'li2', prompt: 'When you brief a senior lawyer or a client, do you lead with the legal analysis or with the strategy? Why?' },
        { id: 'li3', prompt: 'Have you ever had a case where the strongest legal argument wasn\'t the best outcome to push for? What did you end up doing?', hint: 'This is exactly the tension Marcus is forcing Harper to see.' },
      ],
    },

    // ─── Step 2 · Vocab ───────────────────────────────────────
    {
      kind:  'vocab',
      title: 'Key vocabulary',
      intro: 'Eight B2 chunks — half legal register, half the negotiation / advice language a senior lawyer uses when they\'re not in court.',
      items: [
        { id: 'v1', word: 'breach of contract',            pos: 'phrase',      translation: 'Incumplimiento de contrato.',                                                                 example: 'Our case for breach is solid.',                                            definition: 'the act of breaking the terms of a contract' },
        { id: 'v2', word: 'quantum',                       pos: 'noun',        translation: 'Cuantía / monto de los daños (término legal, viene del latín).',                              example: 'The problem is quantum.',                                                   soundsLike: 'KWON-tum',       definition: 'in law, the amount of damages claimed or awarded' },
        { id: 'v3', word: 'the email trail',               pos: 'phrase',      translation: 'El rastro / la cadena de correos que prueba algo.',                                            example: 'We\'ve got the email trail showing they knew what they were signing.',      definition: 'the sequence of emails that documents who said what, and when' },
        { id: 'v4', word: 'between the lines',             pos: 'idiom',       translation: 'Entre líneas — lo que alguien da a entender sin decirlo.',                                     example: 'What she said — between the lines — was that they want exclusivity.',       definition: 'the implied meaning, not the literal words' },
        { id: 'v5', word: 'specific performance',          pos: 'phrase',      translation: 'Cumplimiento específico — remedio en el que el juez ordena hacer lo pactado, no indemnizar.',  example: 'We\'re in a stronger position on damages than on specific performance.',    definition: 'a court order forcing a party to do what they promised in a contract' },
        { id: 'v6', word: 'to flinch',                     pos: 'verb',        translation: 'Ceder, encogerse, reaccionar sin querer (en negociación: dar señales de debilidad).',           example: 'Put it on the table and see who flinches.',                                 soundsLike: 'FLINCH',         definition: 'to react visibly to pressure — in a negotiation, to show you don\'t want to walk away' },
        { id: 'v7', word: 'airtight',                      pos: 'adjective',   translation: 'Hermético / impecable — un argumento o cláusula sin fisuras.',                                 example: 'They don\'t care that the clause is airtight.',                             definition: 'so well-constructed that it cannot be challenged' },
        { id: 'v8', word: 'to walk away (from a deal)',    pos: 'phrasal-verb',translation: 'Retirarse, abandonar una negociación o trato.',                                                example: 'They\'ll pay to walk away.',                                                definition: 'to end involvement in a deal, usually by choice' },
      ],
      quiz: [
        {
          kind: 'mcq',
          id: 'vq1',
          prompt: 'In the sentence "The problem is quantum", quantum refers to…',
          options: [
            { id: 'a', text: 'the type of breach' },
            { id: 'b', text: 'the physics of the contract' },
            { id: 'c', text: 'the amount of damages being claimed' },
          ],
          correct: 'c',
          explain: 'In legal English, "quantum" is the amount side of a damages claim. Separate from liability ("did they breach?") which Harper says is settled.',
        },
        {
          kind: 'mcq',
          id: 'vq2',
          prompt: '"Put it on the table and see who flinches" in a negotiation means…',
          options: [
            { id: 'a', text: 'wait and see which side shows weakness first' },
            { id: 'b', text: 'physically place a document on a desk' },
            { id: 'c', text: 'reject the other side\'s offer immediately' },
          ],
          correct: 'a',
          explain: 'Classic negotiation move: name a position and read the other side\'s reaction. Whoever flinches (reacts, worries) reveals they care more about the point than they\'re letting on.',
        },
        {
          kind: 'mcq',
          id: 'vq3',
          prompt: 'A clause that is "airtight"…',
          options: [
            { id: 'a', text: 'is very hard for anyone to challenge' },
            { id: 'b', text: 'has not been signed by both parties yet' },
            { id: 'c', text: 'is written in very technical language' },
          ],
          correct: 'a',
          explain: 'Airtight = no gaps, no weak drafting a counterparty can exploit. Marcus\'s point: the clause being airtight doesn\'t mean the mediation strategy should be built around it.',
        },
      ],
    },

    // ─── Step 3 · Prediction ─────────────────────────────────
    {
      kind:  'prediction',
      title: 'What will you hear?',
      intro: 'Harper has a strong legal case. Marcus is a veteran. The mediation is in a few hours.',
      questions: [
        {
          kind: 'mcq',
          id: 'p1',
          prompt: 'What will Marcus most likely push Harper to think about?',
          options: [
            { id: 'a', text: 'The legal theory behind the breach' },
            { id: 'b', text: 'How to word the written claim more precisely' },
            { id: 'c', text: 'What the client actually wants out of this' },
          ],
          correct: 'c',
        },
        {
          kind: 'mcq',
          id: 'p2',
          prompt: 'Where is the real tension in the conversation likely to be?',
          options: [
            { id: 'a', text: 'Whether Harper has read the contract carefully' },
            { id: 'b', text: 'Whether to accept or reject the mediation entirely' },
            { id: 'c', text: 'Legal argument vs. client\'s real goal' },
          ],
          correct: 'c',
        },
        {
          kind: 'mcq',
          id: 'p3',
          prompt: 'By the end of the briefing, Marcus will probably ask Harper to…',
          options: [
            { id: 'a', text: 'rewrite the opening position before the client meeting' },
            { id: 'b', text: 'cancel the mediation and prepare for court' },
            { id: 'c', text: 'send a letter of apology to the other side' },
          ],
          correct: 'a',
        },
      ],
    },

    // ─── Step 4 · Gist ───────────────────────────────────────
    {
      kind:      'gist',
      title:     'Listen for the gist',
      intro:     'Listen all the way through ONCE. Catch the big picture — the strategic move Marcus is making. Specifics come next.',
      listenFor: [
        'What Marcus thinks the client really wants',
        'How Marcus wants Harper to open the mediation',
        'The last thing Marcus tells Harper before she leaves',
      ],
      allowTranscript: false,
      questions: [
        {
          kind: 'mcq',
          id: 'g1',
          prompt: 'What does Marcus believe the client actually wants most?',
          options: [
            { id: 'a', text: 'The maximum cash damages a mediator will accept' },
            { id: 'b', text: 'The exclusivity deal restored — with some money on top' },
            { id: 'c', text: 'A public statement from Promerica admitting fault' },
          ],
          correct: 'b', explain: 'Marcus says the counsel wants "the exclusivity restored. The money would be nice."',
        },
        {
          kind: 'mcq',
          id: 'g2',
          prompt: 'Marcus\'s advice on how to brief the client is to…',
          options: [
            { id: 'a', text: 'walk them through the legal analysis in detail' },
            { id: 'b', text: 'lead with the strategic plan, not the legal reasoning' },
            { id: 'c', text: 'prepare them for a long court battle' },
          ],
          correct: 'b', explain: 'Marcus says "lead with the strategy, not the legal analysis".',
        },
        {
          kind:    'true-false',
          id:      'g3',
          prompt:  'Marcus thinks the best outcome tomorrow is the one with the biggest cash figure.',
          correct: 'F',
          explain: '"Our best outcome might not be the one with the biggest number on it." He wants the outcome that gets the client what they really need — restored exclusivity.',
        },
      ],
    },

    // ─── Step 5 · Detail ─────────────────────────────────────
    {
      kind:             'detail',
      title:            'Listen for detail',
      intro:            'Now listen again, pausing as needed. The transcript is available this time.',
      allowTranscript:  true,
      questions: [
        {
          kind:     'gap-fill',
          id:       'd1',
          sentence: 'The exclusivity clause is in Schedule ___.',
          answers:  ['Three'],
          alts:     [['three', '3', 'III', 'iii']],
          hint:     'Harper names it by number.',
        },
        {
          kind: 'mcq',
          id: 'd2',
          prompt: 'How does Harper describe her realistic damages estimate, compared to what Harland is asking for?',
          options: [
            { id: 'a', text: 'About the same figure' },
            { id: 'b', text: 'Around a third, maybe forty percent on a good day' },
            { id: 'c', text: 'Almost double what the CFO is asking for' },
          ],
          correct: 'b', explain: 'Harper says "Something like a third of what they\'re asking. Maybe forty percent on a good day."',
        },
        {
          kind: 'mcq',
          id: 'd3',
          prompt: 'Why does Harper doubt the CFO\'s damages model?',
          options: [
            { id: 'a', text: 'It assumes that Harland would have won a contract' },
            { id: 'b', text: 'It uses the wrong currency for the Latin American deal' },
            { id: 'c', text: 'It ignores the exclusivity clause in Schedule Three' },
          ],
          correct: 'a',
          explain: 'The model is counterfactual: "they would have won the Latin American contract". A mediator won\'t accept that as fact.',
        },
        {
          kind: 'mcq',
          id: 'd4',
          prompt: 'Who at the client did Marcus last speak to?',
          options: [
            { id: 'a', text: 'The CEO' },
            { id: 'b', text: 'The general counsel' },
            { id: 'c', text: 'The head of sales' },
          ],
          correct: 'b', explain: 'Marcus mentions "the last time I spoke to their general counsel".',
        },
        {
          kind: 'mcq',
          id: 'd5',
          prompt: 'Why does Marcus say exclusivity matters more to the general counsel than money?',
          options: [
            { id: 'a', text: 'Because the money is small compared to the market share' },
            { id: 'b', text: 'Because her bonus depends on cash damages' },
            { id: 'c', text: 'Because her job depends on protecting the market share' },
          ],
          correct: 'c',
          explain: '"The money would be nice. The market share is what keeps her job."',
        },
        {
          kind:     'gap-fill',
          id:       'd6',
          sentence: 'Marcus says a ___ isn\'t going to force Promerica back into exclusivity.',
          answers:  ['court'],
          hint:     'He\'s contrasting what a judge can do with what mediation can do.',
        },
        {
          kind:    'true-false',
          id:      'd7',
          prompt:  'Marcus tells Harper to brief the client by starting with the legal analysis.',
          correct: 'F',
          explain: '"Lead with the strategy, not the legal analysis."',
        },
      ],
    },

    // ─── Step 6 · Language Awareness ─────────────────────────
    {
      kind:  'language-awareness',
      title: 'Notice these expressions',
      intro: 'Five chunks that do the heavy lifting in advice conversations like this one — the kind of language partners use with associates, and associates will soon need with clients.',
      chunks: [
        {
          id:       'c1',
          chunk:    'would have + past participle',
          category: 'grammar-pattern',
          gloss:    'Habría / hubiera + participio — hipotético pasado',
          example:  '"The model assumes they would have won the Latin American contract."',
          notice:   'Counterfactual past: a result that didn\'t happen but is assumed for the sake of the argument. In damages work, half the fight is over "would-have" scenarios — what would the client\'s revenue have been if the other side hadn\'t breached?',
        },
        {
          id:       'c2',
          chunk:    'between the lines',
          category: 'idiom',
          gloss:    'Entre líneas — lo implícito, no lo literal',
          example:  '"What she said — between the lines — was that they want the exclusivity restored."',
          notice:   'Signals that the speaker is reading the subtext, not quoting the words. Very common in professional advice: "between the lines, the judge isn\'t going to like this", "reading between the lines, they\'re already preparing to walk."',
        },
        {
          id:       'c3',
          chunk:    'something like X / maybe Y on a good day',
          category: 'register',
          gloss:    'Estimación suavizada — aproximado y realista',
          example:  '"Something like a third of what they\'re asking. Maybe forty percent on a good day."',
          notice:   'Hedged estimates. A confident lawyer won\'t say "exactly 33%". The softeners ("something like", "maybe", "on a good day") show you know the number is an estimate without undermining it.',
        },
        {
          id:       'c4',
          chunk:    'put X on the table / see who flinches',
          category: 'idiom',
          gloss:    'Poner algo sobre la mesa / ver quién cede primero',
          example:  '"I\'d put it on the table and see who flinches."',
          notice:   'Negotiation vocabulary. "Put something on the table" = propose it openly. "See who flinches" = watch who reacts, because the reaction reveals the real priority. Partners use it; students should.',
        },
        {
          id:       'c5',
          chunk:    'lead with X, not Y',
          category: 'discourse-marker',
          gloss:    'Empieza por X, no por Y — fórmula de encuadre',
          example:  '"When you brief them, lead with the strategy, not the legal analysis."',
          notice:   'A high-utility advice pattern. "Lead with the outcome, not the process." "Lead with what you\'ll do, not what you\'ve found." Perfect for briefing clients or partners who are short on time.',
        },
      ],
    },

    // ─── Step 7 · Controlled Practice ────────────────────────
    {
      kind:  'controlled-practice',
      title: 'Guided practice',
      intro: 'Reuse the chunks from the previous step. Short exercises, close to the kind of language you\'ll use with a senior lawyer or a client.',
      activities: [
        {
          kind: 'mcq',
          id: 'cp1',
          prompt: 'Which sentence uses the counterfactual "would have" correctly?',
          options: [
            { id: 'a', text: 'If they hadn\'t breached, we would win the contract.' },
            { id: 'b', text: 'If they hadn\'t breached, we would have won the contract.' },
            { id: 'c', text: 'If they didn\'t breach, we would have won the contract.' },
          ],
          correct: 'b',
          explain: 'Third conditional: If + past perfect, would have + past participle. The standard pattern for "what would have happened if things had been different" — everywhere in damages arguments.',
        },
        {
          kind:     'gap-fill',
          id:       'cp2',
          sentence: 'She didn\'t say it outright, but ___ the ___, she\'s already decided to settle.',
          answers:  ['between', 'lines'],
          hint:     'The idiom for implied meaning.',
        },
        {
          kind:     'gap-fill',
          id:       'cp3',
          sentence: 'Realistic number? ___ like a hundred and twenty thousand. Maybe a hundred and fifty ___ a good ___.',
          answers:  ['Something', 'on', 'day'],
          hint:     'Hedged estimate — three softeners.',
        },
        {
          kind: 'mcq',
          id: 'cp4',
          prompt: 'In a negotiation, "let\'s see who flinches" means…',
          options: [
            { id: 'a', text: 'let\'s see who reacts first under pressure' },
            { id: 'b', text: 'let\'s reject the offer loudly and leave' },
            { id: 'c', text: 'let\'s ask the mediator to decide for us' },
          ],
          correct: 'a',
          explain: 'Reading the counterparty\'s reaction is the point. The one who flinches has given up information about their real priority.',
        },
        {
          kind:     'gap-fill',
          id:       'cp5',
          sentence: 'When you update the client on Friday, ___ ___ the plan for next quarter, ___ the paperwork from last month.',
          answers:  ['lead', 'with', 'not'],
          hint:     'Framing advice — three slots, one chunk.',
        },
      ],
    },

    // ─── Step 8 · Production ─────────────────────────────────
    {
      kind:         'production',
      title:        'Now you',
      intro:        'Think of a real decision you\'ve had to brief someone on — a partner, a client, a manager — where the legal answer and the best outcome didn\'t line up perfectly.',
      mode:         'speaking',
      prompt:       'Record 60 seconds briefing an imaginary senior partner on a case or decision you\'re working through. Cover: (1) where you are on the legal argument, (2) your realistic estimate of the outcome, (3) what the client / counterparty actually seems to want (reading between the lines), (4) what you plan to put on the table. Use at least 3 of: "would have…", "between the lines", "something like X, maybe Y on a good day", "put it on the table and see who flinches", "lead with X, not Y".',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minSeconds:   60,
    },
  ],
};
