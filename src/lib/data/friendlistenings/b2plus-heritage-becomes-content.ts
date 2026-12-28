// Friendlistenings® — B2+ · When heritage becomes content
//
// A ~2:45 radio debate. Ines Caravaggio, a travel ethicist who used
// to run tours to indigenous communities in the Andes and quit, is
// pushed on a Sunday-morning programme by host Marcus to defend her
// claim that the shift from "visitors" to "content creators" has
// fundamentally changed what heritage tourism does to the places it
// touches — and who it harms.
//
// CEFR: B2+ — nominalisation (advanced), scope subordinators (insofar
// as, to the extent that), concede-then-pivot, hedged quantification,
// bounded concession, reframe-the-word, modal perfects. Still
// readable — no full C1 inversion or cleft overload.

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB2PlusHeritageBecomesContent: FLLesson = {
  id:           'b2plus-heritage-becomes-content',
  title:        'When heritage becomes content',
  subtitle:     'A travel ethicist on the shift from visitor to content creator',
  level:        'B2+',
  topic:        'Tourism ethics · content extraction · indigenous communities · war tourism',
  scenario:     'Ines Caravaggio, a travel ethicist who used to run small-group tours to indigenous communities in the Andes and quit the industry, is pushed by Sunday-morning host Marcus to defend her claim that the "content turn" has broken something that previous forms of heritage tourism — however imperfect — hadn\'t broken.',
  estimatedMin: 42,
  tags:         ['tourism-ethics', 'content-extraction', 'nominalisation', 'critical-thinking', 'bounded-concession', 'scope-subordinators'],
  createdAt:    '2026-12-18',

  cover: { accent: '#4A6A82', emoji: '📸' },

  references: [
    { citation: 'Tucker, H., & Shelton, E. (2018). Travel Industry and the Politics of Heritage. Annals of Tourism Research, 71, 1–12.', url: 'https://doi.org/10.1016/j.annals.2018.04.001', note: 'Foundational framing of heritage as a politically contested category — Ines leans on this when she distinguishes "visiting" from "extracting".' },
    { citation: 'Tzanelli, R. (2020). The Interruption of Heritage: Shock, Memory and the Politics of Tourism. Routledge.', note: 'Core text on "shock tourism" to war zones — one of the categories Ines names.' },
    { citation: 'Smith, L. (2006). Uses of Heritage. Routledge.', url: 'https://doi.org/10.4324/9780203602263', note: 'Classic account of how heritage becomes a performance — directly relevant to the content turn.' },
    { citation: 'Duffy, R. (2015). Nature-based tourism and neoliberalism: concealing contradictions. Tourism Geographies, 17(4), 529–543.', url: 'https://doi.org/10.1080/14616688.2015.1053972', note: 'On extraction framing — "concealing contradictions" is the phrase Ines nearly uses when Marcus pushes back on "extraction".' },
    { citation: 'UNESCO (2023). World Heritage and Visitor Behaviour Report.', note: 'The quantitative data Ines cites on social-media-driven surges at previously quiet heritage sites.' },
  ],

  audio: {
    durationSec: 165,
    speakers: [
      {
        id: 'marcus', displayName: 'Marcus', accent: 'UK', gender: 'm',
        suggestedVoice: { voiceId: 'flq6f7yk4E4fJM5XTYuZ', name: 'Michael', note: 'ElevenLabs · American male narrator-register — reads as a Sunday-morning host who\'s read the piece and wants to test, not ambush.' },
      },
      {
        id: 'ines', displayName: 'Ines', accent: 'UK', gender: 'f',
        suggestedVoice: { voiceId: 'ThT5KcBeYPX3keUQqHPh', name: 'Dorothy', note: 'ElevenLabs · British female, deliberate — reads as a researcher who left the industry and now talks about it with weight.' },
      },
    ],
    script: [
      { speakerId: 'marcus', approxStartSec:   0, text: 'Ines, you\'ve written that what you call "heritage tourism" has crossed a line — that the shift from travellers to content creators isn\'t a difference of degree, it\'s a difference of kind. Most of our listeners would say every generation complains about the one after it. Make the case.' },
      { speakerId: 'ines',   approxStartSec:  16, text: 'I\'d push back on the framing, actually. The complaint isn\'t about generations. It\'s about what happens when the economic logic of a visit becomes content extraction rather than exchange. Insofar as a traveller stayed in a community for three days, learned the names of the people hosting them, and paid for a service, we were in one kind of relationship. The moment the dominant visit is forty seconds long and ends in a vertical video, we are in a different one.' },
      { speakerId: 'marcus', approxStartSec:  46, text: 'That\'s a strong charge. Are you really saying a tourist taking a photo is extraction?' },
      { speakerId: 'ines',   approxStartSec:  52, text: 'Not a tourist taking a photo. The industrial production of short-form content by people who did not pay for the thing they are now monetising. Admittedly the previous tourism model had its own harms — I\'m not here to defend small-group heritage tours uncritically. But the earlier model at least transacted. The current one often doesn\'t. The community hosts the visibility, the platforms host the ads, and the creator keeps the revenue.' },
      { speakerId: 'marcus', approxStartSec:  82, text: 'What about war tourism? You name it in the paper. Why does that sit under the same umbrella?' },
      { speakerId: 'ines',   approxStartSec:  91, text: 'Because the mechanism is the same. A creator flies to a place three weeks after a conflict ends. They film a destroyed market in front of a woman who has lost her sister. They post it with a caption about "unbreakable spirit" and move on. The woman is not asked. She is not paid. She is not even named. The content creator leaves with the thing of value — the attention — and the community keeps the aftermath.' },
      { speakerId: 'marcus', approxStartSec: 118, text: 'Granted, those are extreme cases. But couldn\'t you argue that visibility actually helps these communities? Donations, attention, international pressure?' },
      { speakerId: 'ines',   approxStartSec: 130, text: 'You could argue it, and to the extent that attention has translated into resources on the ground, I\'d concede the point. But the evidence on that is thin. What the UNESCO data shows is that attention, by itself, produces footfall — not funding. And footfall, in heritage contexts, is often what breaks the site.' },
      { speakerId: 'marcus', approxStartSec: 155, text: 'Last question. What do you tell someone who\'s going anyway?' },
      { speakerId: 'ines',   approxStartSec: 159, text: 'Before you post, ask who in the frame hasn\'t been asked. If you can\'t answer, the post isn\'t ready.' },
    ],
  },

  steps: [
    {
      kind:      'lead-in',
      title:     'Before we start',
      intro:     'The question Ines Caravaggio sits with isn\'t "is tourism bad?" — it\'s whether the shift from visitors to content creators has changed heritage tourism into something categorically different. On a Sunday-morning programme, host Marcus pushes her to defend that distinction against the standard "every generation complains about the one after it" rebuttal. Sources at the bottom of this card.',
      hookEmoji: '📸',
      openQuestions: [
        { id: 'li1', prompt: 'Have you ever watched a travel video on social media and felt unsure about whether the creator should be there? What specifically felt off?' },
        { id: 'li2', prompt: 'Is there a moral difference between a tourist taking a photo and a content creator filming the same scene for a vertical video? Where would you draw the line?' },
        { id: 'li3', prompt: 'If visibility brings attention to a community but almost never brings funding, is the attention net-positive or net-negative?', hint: 'Ines will side with one view, but the answer is not obvious.' },
      ],
    },

    {
      kind:  'vocab',
      title: 'Key vocabulary',
      intro: '10 B2+ items — five analytical nouns + five argument moves.',
      items: [
        { id: 'v1', word: 'heritage',                 pos: 'noun',   translation: 'Patrimonio (cultural, histórico, natural).',          example: 'Heritage tourism has crossed a line.',             definition: 'historical or cultural things inherited from the past that a group values' },
        { id: 'v2', word: 'extraction',               pos: 'noun',   translation: 'Extracción — llevarse valor sin dejar compensación.',  example: 'Content extraction rather than exchange.',          definition: 'taking value from a place or group without giving anything back in proportion' },
        { id: 'v3', word: 'footfall',                 pos: 'noun',   translation: 'Flujo de visitantes (literal: pisadas).',             example: 'Attention produces footfall, not funding.',         definition: 'the volume of people physically visiting a place' },
        { id: 'v4', word: 'the aftermath',            pos: 'noun',   translation: 'Las secuelas / lo que queda después.',                 example: 'The community keeps the aftermath.',                definition: 'what remains after a destructive or difficult event' },
        { id: 'v5', word: 'the dominant model',       pos: 'noun',   translation: 'El modelo dominante.',                                 example: 'The dominant visit is forty seconds long.',          definition: 'the pattern that governs the majority of cases now' },
        { id: 'v6', word: 'to push back on (the framing)', pos: 'phrase', translation: 'Rebatir / objetar (la forma en que se plantea).',  example: 'I\'d push back on the framing.',                      definition: 'to reject the way a question is posed before answering it' },
        { id: 'v7', word: 'insofar as',               pos: 'phrase', translation: 'En la medida en que.',                                 example: 'Insofar as a traveller stayed three days, we were in one kind of relationship.', definition: 'to the degree that; sets a precise scope for a claim' },
        { id: 'v8', word: 'to the extent that',       pos: 'phrase', translation: 'En la medida en que.',                                 example: 'To the extent that attention has translated into resources, I\'d concede the point.', definition: 'bounded concession — concedes only within a specific scope' },
        { id: 'v9', word: 'admittedly',               pos: 'phrase', translation: 'Es cierto que… / Reconozco que…',                       example: 'Admittedly the previous model had its own harms.', definition: 'concession marker before pivoting' },
        { id: 'v10', word: 'a difference of degree vs. of kind', pos: 'phrase', translation: 'Una diferencia de grado vs. de naturaleza.', example: 'It isn\'t a difference of degree, it\'s a difference of kind.', definition: 'arguing that something is not just "more of the same" but qualitatively different' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: '"Insofar as" is used to…',
          options: [
            { id: 'a', text: 'reject a question entirely' },
            { id: 'b', text: 'limit how far a claim goes' },
            { id: 'c', text: 'repeat the question back' }
          ],
          correct: 'b', explain: 'Scope subordinator — the claim is true "to this degree, not beyond".' },
        { kind: 'mcq', id: 'vq2', prompt: '"To push back on the framing" means…',
          options: [
            { id: 'a', text: 'to question the way it was asked' },
            { id: 'b', text: 'to push someone out of the way' },
            { id: 'c', text: 'to pause the conversation a bit' }
          ],
          correct: 'a', explain: 'B2+ debate move — contest the question itself, not just give an answer.' },
        { kind: 'mcq', id: 'vq3', prompt: 'A "difference of kind" vs "of degree" argument says…',
          options: [
            { id: 'a', text: 'one thing is just more of the other' },
            { id: 'b', text: 'two things are different in nature' },
            { id: 'c', text: 'one is kind and the other is cruel' }
          ],
          correct: 'b', explain: '"Degree" means more or less of the same thing. "Kind" means a different type of thing.' },
        { kind: 'mcq', id: 'vq4', prompt: '"Footfall" in a tourism context refers to…',
          options: [
            { id: 'a', text: 'the noise that tourists make' },
            { id: 'b', text: 'the number of people visiting' },
            { id: 'c', text: 'the money that tourists spend' }
          ],
          correct: 'b', explain: 'Literal "footsteps" → metaphor for visitor volume.' },
      ],
    },

    {
      kind:  'prediction',
      title: 'What will you hear?',
      intro: 'You know Ines will defend a strong position. Before you listen, guess what she pushes back on.',
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'What is Marcus\'s opening framing that Ines will probably push back on?',
          options: [
            { id: 'a', text: '"Every generation complains about the one after it"' },
            { id: 'b', text: '"Tourism is good for the economy"' },
            { id: 'c', text: '"All photos are extraction"' }
          ],
          correct: 'a', explain: 'That\'s the standard dismissal of her argument, and he opens with it.' },
        { kind: 'mcq', id: 'p2', prompt: 'How will Ines treat the previous (pre-content) model of heritage tourism?',
          options: [
            { id: 'a', text: 'she will defend it as morally clean' },
            { id: 'b', text: 'she will concede it had harms but argue it at least transacted — exchange, not pure extraction' },
            { id: 'c', text: 'she will refuse to compare the two' }
          ],
          correct: 'b', explain: 'Classic B2+ bounded concession — concede, then pivot.' },
      ],
    },

    {
      kind:  'gist',
      title: 'Listen for the big picture',
      intro: 'First listen. Focus on Ines\'s main distinction and her closing question.',
      listenFor: ['How Ines reframes Marcus\'s opening question', 'The distinction between exchange and extraction', 'Her closing instruction to anyone going anyway'],
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'Ines\'s core distinction is between…',
          options: [
            { id: 'a', text: 'summer tourism and winter tourism in small towns' },
            { id: 'b', text: 'local tourists and international tourists online' },
            { id: 'c', text: 'exchange with a community and extraction from it' }
          ],
          correct: 'c', explain: 'The exchange-vs-extraction frame is her whole argument.' },
        { kind: 'mcq', id: 'g2', prompt: 'When Marcus suggests visibility helps communities, Ines…',
          options: [
            { id: 'a', text: 'rejects the idea entirely and gives no reason for it' },
            { id: 'b', text: 'agrees with him and does not add any conditions' },
            { id: 'c', text: 'accepts it only where attention brought real resources' }
          ],
          correct: 'c', explain: 'Classic bounded concession tied to the evidence.' },
        { kind: 'true-false', id: 'g3', prompt: 'Ines claims attention produces funding.',
          correct: 'F', explain: 'She says the opposite: "attention produces footfall — not funding".' },
        { kind: 'mcq', id: 'g4', prompt: 'What does Ines tell someone who\'s going anyway?',
          options: [
            { id: 'a', text: '"Donate something to the community before you leave."' },
            { id: 'b', text: '"Before you post, ask who in the frame hasn\'t been asked."' },
            { id: 'c', text: '"Just don\'t go, because every visit does some damage."' }
          ],
          correct: 'b', explain: 'Ines adds "If you can\'t answer, the post isn\'t ready."' },
      ],
      allowTranscript: false,
    },

    {
      kind:  'detail',
      title: 'Listen for the details',
      intro: 'Second listen, transcript on.',
      allowTranscript: true,
      questions: [
        { kind: 'gap-fill', id: 'd1', sentence: 'Ines says the dominant visit is ___ seconds long and ends in a vertical video.',
          answers: ['forty'], alts: [['40']], hint: 'The exact length she gives for a modern visit.' },
        { kind: 'mcq', id: 'd2', prompt: 'When Marcus asks if a tourist taking a photo is extraction, Ines…',
          options: [
            { id: 'a', text: 'refuses to answer because the question is unfair' },
            { id: 'b', text: 'says yes, because every photo takes something away' },
            { id: 'c', text: 'says no, she means content produced on a large scale' }
          ],
          correct: 'c', explain: 'Classic reframe — narrows the scope of her own claim to the industrialised, monetised form.' },
        { kind: 'mcq', id: 'd3', prompt: 'In the war-tourism example, Ines emphasises that the woman filmed is NOT…',
          options: [
            { id: 'a', text: 'asked, paid or named' },
            { id: 'b', text: 'thanked by the viewers' },
            { id: 'c', text: 'photographed very well' }
          ],
          correct: 'a', explain: 'The exact three words she lists.' },
        { kind: 'true-false', id: 'd4', prompt: 'Ines says the UNESCO data shows that attention produces funding.',
          correct: 'F', explain: '"Attention produces footfall — not funding."' },
        { kind: 'mcq', id: 'd5', prompt: 'When Ines uses "insofar as", she is…',
          options: [
            { id: 'a', text: 'rejecting the whole question that Marcus asked' },
            { id: 'b', text: 'showing where the old kind of tourism held true' },
            { id: 'c', text: 'agreeing with Marcus completely on this point' }
          ],
          correct: 'b', explain: 'Scope subordinator — the claim holds TO THIS DEGREE.' },
        { kind: 'gap-fill', id: 'd6', sentence: 'Ines says before you post, ask who in the frame hasn\'t been ___.',
          answers: ['asked'], hint: 'The closing instruction.' },
      ],
    },

    {
      kind:  'language-awareness',
      title: 'Notice these expressions',
      intro: 'Five B2+ argument moves this debate uses. All transfer to professional meetings, essays, and policy writing.',
      chunks: [
        {
          id: 'c1', chunk: 'I\'d push back on the framing',
          category: 'discourse-marker',
          gloss: 'Rebatiría la forma en que se plantea la pregunta.',
          example: 'I\'d push back on the framing, actually.',
          notice: 'B2+ debate move. Instead of answering a loaded question, you contest the question itself. Use "the framing", not "the question" — more precise.',
        },
        {
          id:       'c2',
          chunk:    'insofar as / to the extent that',
          category: 'discourse-marker',
          gloss:    'En la medida en que — delimita el alcance de una afirmación.',
          example:  'Insofar as a traveller stayed three days, we were in one kind of relationship.',
          notice:   'Scope subordinator. Lets you concede PART of a claim without conceding the whole thing. "To the extent that X, Y. Past that line, not."',
        },
        {
          id: 'c3', chunk: 'not a difference of degree, but of kind',
          category: 'collocation',
          gloss: 'No es una diferencia de grado, sino de naturaleza.',
          example: 'It isn\'t a difference of degree, it\'s a difference of kind.',
          notice: 'B2+ critical-thinking phrase. Signals "this isn\'t just MORE of the same — it\'s qualitatively different". High-impact in essays and debates.',
        },
        {
          id: 'c4', chunk: 'admittedly / granted, X. But Y.',
          category: 'discourse-marker',
          gloss: 'Reconozco que X. Pero Y. — concesión + pivote.',
          example: 'Admittedly the previous model had its own harms. But the earlier model at least transacted.',
          notice: 'Bounded concession. Prevents you from sounding defensive. Stronger version: "You could argue it, and to the extent that X, I\'d concede the point. But Y."',
        },
        {
          id: 'c5', chunk: 'ask who in the frame hasn\'t been asked',
          category: 'collocation',
          gloss: 'Pregúntate a quién de los que aparecen no se le ha preguntado.',
          example: 'Before you post, ask who in the frame hasn\'t been asked.',
          notice: 'B2+ passive-voice closer — note the double passive ("hasn\'t been asked" + implicit "by whom"). The structure itself performs the point: the ethical weight is in who is NOT the subject.',
        },
      ],
    },

    {
      kind:  'controlled-practice',
      title: 'Guided practice',
      intro: 'Use the expressions from Step 6 in short tasks.',
      activities: [
        { kind: 'mcq', id: 'cp1', prompt: 'Which sentence uses "insofar as" correctly?',
          options: [
            { id: 'a', text: 'Insofar as I want to go there, I will go tomorrow with my family.' },
            { id: 'b', text: 'Insofar as the trial covered small businesses, the finding holds.' },
            { id: 'c', text: 'Insofar as it is raining a lot today, so we are staying at home.' }
          ],
          correct: 'b', explain: 'Scope subordinator — holds within THIS range, not beyond.' },
        { kind: 'gap-fill', id: 'cp2', sentence: 'I\'d push back ___ the framing — we\'re not debating whether tourism exists, we\'re debating what counts as "visiting".',
          answers: ['on'], hint: 'The preposition that follows "push back".' },
        { kind: 'gap-fill', id: 'cp4', sentence: '___ the extent that the pilot produced measurable gains, I\'d concede the point.',
          answers: ['To'], hint: 'The bounded-concession opener.' },
        { kind: 'mcq', id: 'cp5', prompt: 'Which linker combination signals concession + pivot?',
          options: [
            { id: 'a', text: 'Admittedly X. But Y.' },
            { id: 'b', text: 'Because X is true, Y.' },
            { id: 'c', text: 'Despite of X, but Y.' }
          ],
          correct: 'a', explain: '"Admittedly" accepts a point and "But" turns to your own argument.' },
        { kind: 'gap-fill', id: 'cp6', sentence: 'What the data shows is that visibility produces ___, not funding.',
          answers: ['footfall'], alts: [['traffic', 'visitors']], hint: 'The word Ines uses for "volume of people on the site".' },
        { kind: 'mcq', id: 'cp7', prompt: 'A speaker says "Insofar as the report covers the US market, the conclusion holds." What is she implicitly signalling?',
          options: [
            { id: 'a', text: 'the conclusion applies to every market' },
            { id: 'b', text: 'it may not hold outside the US' },
            { id: 'c', text: 'the report is wrong about the US' }
          ],
          correct: 'b', explain: 'Scope subordinators simultaneously assert and LIMIT the claim.' },
        { kind: 'gap-fill', id: 'cp8', sentence: 'Before you make the call, ask who in the room hasn\'t ___ asked.',
          answers: ['been'], hint: 'Passive voice — the structure Ines uses to shift weight to the unnamed.' },
        {
          kind: 'mcq',
          id: 'cp9',
          prompt: 'Which sentence says that something has changed completely, not just increased?',
          options: [
            { id: 'a', text: '"It isn\'t a difference of kind, it\'s a difference of degree."' },
            { id: 'b', text: '"It\'s a small difference of degree, and it grows each year."' },
            { id: 'c', text: '"It isn\'t a difference of degree, it\'s a difference of kind."' }
          ],
          correct: 'c',
          explain: 'Degree is "more or less of the same"; kind means it is now a different thing.',
        },
      ],
    },

    {
      kind:         'production',
      title:        'Now you',
      intro:        '2 minutes speaking or 140 words writing — pick one.',
      mode:         'speaking',
      prompt:       'Think of a form of tourism in your own country that has changed in the last decade because of social media — a lookout, a cafe, a neighbourhood, a festival. First describe what has changed. Then push back on the easy framing ("tourists have always existed"): what, if anything, is a difference of KIND, not degree? Use at least one scope subordinator (insofar as / to the extent that), one concession (admittedly / granted), and one hedged quantification. Close with Ines\'s question: who in the frame hasn\'t been asked?',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minSeconds:   120,
    },
  ],
};
