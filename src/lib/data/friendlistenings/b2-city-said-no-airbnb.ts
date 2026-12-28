// Friendlistenings® — B2 · The city that said no to Airbnb
//
// A ~2:30 journalist-and-urbanist interview. Mateo, a journalist, talks
// to Dr Alma Serra, an urban geographer at the University of Barcelona,
// about the 2026 Barcelona measure banning most short-term tourist
// rentals. Mateo tests whether this is a Barcelona story or the start
// of a pattern.
//
// CEFR: B2 — nominalisation moderate, concede-then-pivot, hedged
// quantification, phrasal verbs figurative, modal perfects, passive
// voice. Still readable — no full C1 inversion overload.

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB2CitySaidNoAirbnb: FLLesson = {
  id:           'b2-city-said-no-airbnb',
  title:        'The city that said no to Airbnb',
  subtitle:     'An urban geographer on Barcelona\'s 2026 short-term rental ban',
  level:        'B2',
  topic:        'Urban policy · housing · tourism · gentrification',
  scenario:     'Dr Alma Serra, an urban geographer, is pushed by journalist Mateo on whether Barcelona\'s 2026 decision to effectively eliminate short-term tourist rentals is a one-off rich-city luxury or the opening act of a broader pattern across European capitals.',
  estimatedMin: 40,
  tags:         ['urban-policy', 'housing', 'tourism', 'nominalisation', 'phrasal-verbs'],
  createdAt:    '2026-12-18',

  cover: { accent: '#B06E4A', emoji: '🏨' },

  references: [
    { citation: 'Wachsmuth, D., & Weisler, A. (2018). Airbnb and the rent gap: Gentrification through the sharing economy. Environment and Planning A, 50(6), 1147–1170.', url: 'https://doi.org/10.1177/0308518X18778038', note: 'Foundational framing of the rent-gap mechanism Alma cites.' },
    { citation: 'Cocola-Gant, A. (2016). Holiday rentals: The new gentrification battlefront. Sociological Research Online, 21(3), 10.', url: 'https://doi.org/10.5153/sro.4071', note: 'Barcelona-specific case data.' },
    { citation: 'Ajuntament de Barcelona (2024). Pla Especial Urbanístic d\'Allotjaments Turístics (PEUAT) — evaluation report.', note: 'The city\'s own impact assessment of the 2024 licensing freeze.' },
  ],

  audio: {
    durationSec: 136,
    speakers: [
      { id: 'mateo', displayName: 'Mateo', accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'iP95p4xoKVk53GoZ742B', name: 'Chris', note: 'ElevenLabs · casual US male — reads as a business reporter who has read the pilot reports and wants to pressure-test the claim.' } },
      { id: 'alma',  displayName: 'Alma',  accent: 'UK', gender: 'f',
        suggestedVoice: { voiceId: 'XB0fDUnXU5powFXDhCwa', name: 'Charlotte', note: 'ElevenLabs · British female — reads as a measured academic with field-work experience, precise in her claims.' } },
    ],
    script: [
      { speakerId: 'mateo', approxStartSec:   0, text: 'Alma, Barcelona has effectively banned short-term tourist rentals from the city centre. Supporters call it the first serious housing-first policy in a decade; critics call it populism against a convenient target. Which is it?' },
      { speakerId: 'alma',  approxStartSec:  14, text: 'It\'s partly both, and that\'s the uncomfortable thing. Granted, the measure is popular because tourists are an easy scapegoat. But the data the city is acting on isn\'t sentimental. Between 2015 and 2023, roughly fifteen thousand residential units moved from long-term rental to short-term listing in the central districts. If you remove fifteen thousand homes from a tight market, the rent that\'s left adjusts upward. That\'s the mechanism. Whatever you think of the politics, the mechanism is well evidenced.' },
      { speakerId: 'mateo', approxStartSec:  47, text: 'But doesn\'t this just push the problem to the suburbs? If you can\'t list in the centre, won\'t hosts just list in Gracia and Poblenou instead?' },
      { speakerId: 'alma',  approxStartSec:  58, text: 'In the short term, yes. The PEUAT evaluation already shows a measurable shift to the inner ring. The question is whether that displacement equals the harm being prevented in the centre. By our reading, it doesn\'t — the centre had become uninhabitable at ordinary salaries. The inner ring still has slack. That doesn\'t make the shift costless, but it does mean the cost is being redistributed to a tier of neighbourhoods that can absorb some of it. Which, honestly, is as good as housing policy gets.' },
      { speakerId: 'mateo', approxStartSec:  92, text: 'What about the small landlord — the person who rented out their one spare flat and used the income to help pay their own mortgage?' },
      { speakerId: 'alma',  approxStartSec: 101, text: 'That\'s the political cost of the measure, and it\'s a real one. Admittedly, that landlord exists and has a legitimate story. But the data on who actually operated in Barcelona\'s centre is that nearly seventy percent of the listings were run by operators with ten or more units. The "one spare flat" narrative is the one the industry pushed, because it polls well. The reality, by and large, was commercial.' },
      { speakerId: 'mateo', approxStartSec: 133, text: 'Last question. Will other cities follow?' },
      { speakerId: 'alma',  approxStartSec: 137, text: 'I suspect Lisbon, Porto and Amsterdam will adopt something similar within three years. The pressure is coming from residents who have stopped believing that growth will help them. That\'s the shift to watch. The policy\'s a symptom. The shift in belief is the news.' },
    ],
  },

  steps: [
    {
      kind: 'lead-in', title: 'Before we start', hookEmoji: '🏨',
      intro: 'Barcelona announced in 2026 that it was effectively eliminating short-term tourist rentals across central districts. The decision is divisive. Today, journalist Mateo pushes urban geographer Alma Serra to say whether this is a one-off, a populist move, or the start of a broader pattern. Sources at the bottom of this card.',
      openQuestions: [
        { id: 'li1', prompt: 'In your own city, has short-term rental activity (Airbnb and similar) changed who lives in central neighbourhoods? If yes, how can you tell?' },
        { id: 'li2', prompt: 'Is it the role of a city government to limit what a private owner can do with their own apartment? Where would you draw the line?' },
        { id: 'li3', prompt: 'If a policy is popular AND evidence-based, how do you weigh it against the small-landlord story that always surfaces in opposition?' },
      ],
    },
    {
      kind: 'vocab', title: 'Key vocabulary', intro: '10 B2 items — five policy nouns, five argument moves.',
      items: [
        { id: 'v1', word: 'housing-first policy', pos: 'noun', translation: 'Política orientada a la vivienda como prioridad.', example: 'The first serious housing-first policy in a decade.', definition: 'a policy that treats residents\' access to housing as the top priority above other interests' },
        { id: 'v2', word: 'a scapegoat',          pos: 'noun', translation: 'Un chivo expiatorio.', example: 'Tourists are an easy scapegoat.', definition: 'a group blamed for a problem to avoid blaming a more complicated cause' },
        { id: 'v3', word: 'the rent gap / mechanism', pos: 'noun', translation: 'La brecha de alquiler / el mecanismo.', example: 'That\'s the mechanism.', definition: 'the economic process that drives a specific market outcome' },
        { id: 'v4', word: 'displacement',         pos: 'noun', translation: 'Desplazamiento.', example: 'Whether that displacement equals the harm being prevented.', definition: 'the forced or pressured movement of people or activity from one place to another' },
        { id: 'v5', word: 'inner ring (of a city)',pos: 'noun', translation: 'Primera corona (de barrios de una ciudad).', example: 'The inner ring still has slack.', definition: 'the belt of neighbourhoods around the historic centre' },
        { id: 'v6', word: 'to push back on (something)', pos: 'phrase', translation: 'Rebatir / cuestionar algo.', example: 'Doesn\'t this just push the problem to the suburbs?', definition: 'to question a claim rather than accept it' },
        { id: 'v7', word: 'granted / admittedly', pos: 'phrase', translation: 'Reconozco que… / Es cierto que…', example: 'Granted, the measure is popular because tourists are an easy scapegoat.', definition: 'concession markers before you pivot' },
        { id: 'v8', word: 'by our reading / by and large', pos: 'phrase', translation: 'A nuestro juicio / en términos generales.', example: 'By our reading, it doesn\'t.', definition: 'B2 hedged attribution of a claim to the speaker\'s own analysis' },
        { id: 'v9', word: 'the narrative (that) the industry pushed', pos: 'phrase', translation: 'La narrativa que impulsó la industria.', example: 'The "one spare flat" narrative is the one the industry pushed.', definition: 'the specific story a lobby promoted because it was politically useful' },
        { id: 'v10', word: 'to redistribute (a cost)', pos: 'verb', translation: 'Redistribuir (un costo).', example: 'The cost is being redistributed to a tier of neighbourhoods that can absorb some of it.', definition: 'to move a burden from one group to another, usually one more able to carry it' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: 'A "scapegoat" is…',
          options: [{ id: 'a', text: 'someone blamed for a complex problem' },
{ id: 'b', text: 'someone who sells flats to tourists' },
{ id: 'c', text: 'someone who works for the government' }
          ],
          correct: 'a', explain: 'Alma says tourists are "an easy scapegoat": it is simpler to blame them than the housing market.' },
        { kind: 'mcq', id: 'vq2', prompt: '"Granted" at the start of a sentence signals…',
          options: [{ id: 'a', text: 'complete agreement with it' },
{ id: 'b', text: 'accepting a point before a "but"' },
{ id: 'c', text: 'a complete change of topic' }
          ],
          correct: 'b', explain: 'Alma says "Granted, the measure is popular…" and then "But the data…".' },
        { kind: 'mcq', id: 'vq3', prompt: '"By our reading" is a phrase used to…',
          options: [
            { id: 'a', text: 'quote a book that everyone should read' },
            { id: 'b', text: 'change the topic without being rude' },
            { id: 'c', text: 'present a claim as your own analysis' }
          ],
          correct: 'c', explain: 'It tells the listener that others could read the same data in a different way.' },
        { kind: 'mcq', id: 'vq4', prompt: 'If a policy "redistributes a cost", it…',
          options: [
            { id: 'a', text: 'adds another cost on top of it' },
            { id: 'b', text: 'makes the cost disappear at once' },
            { id: 'c', text: 'moves the cost to someone else' }
          ],
          correct: 'c', explain: 'Alma says the cost moves "to a tier of neighbourhoods that can absorb some of it".' },
      ],
    },
    {
      kind: 'prediction', title: 'What will you hear?', intro: 'Guess.',
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'Alma will probably argue that the Barcelona measure is…',
          options: [
            { id: 'a', text: 'a mistake that will be reversed' },
            { id: 'b', text: 'partly political, but acting on a well-evidenced mechanism' },
            { id: 'c', text: 'pure populism with no evidence' }
          ],
          correct: 'b', explain: 'She is a researcher, so expect her to accept part of each side and then show data.' },
        { kind: 'mcq', id: 'p2', prompt: 'On the "small landlord" question, Alma will probably…',
          options: [
            { id: 'a', text: 'admit the story is real, but show the data: 70% of listings were commercial operators' },
            { id: 'b', text: 'deny the small landlord exists' },
            { id: 'c', text: 'say the policy should be reversed to help them' }
          ],
          correct: 'a', explain: 'Listen for "Admittedly": she accepts the story first and then gives the numbers.' },
      ],
    },
    {
      kind: 'gist', title: 'Listen for the big picture', intro: 'First listen.',
      listenFor: ['Alma\'s "mechanism" framing', 'Her view on displacement', 'What she says about the small-landlord narrative'],
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'Alma\'s "mechanism" argument is:',
          options: [
            { id: 'a', text: 'tourists behave badly, so residents want them to leave' },
            { id: 'b', text: 'with fewer homes to rent, the rent of the others goes up' },
            { id: 'c', text: 'if platforms paid more taxes, rents would go down again' }
          ],
          correct: 'b', explain: 'Alma says "If you remove fifteen thousand homes from a tight market, the rent that\'s left adjusts upward."' },
        { kind: 'mcq', id: 'g2', prompt: 'On the displacement to inner-ring neighbourhoods, Alma says…',
          options: [
            { id: 'a', text: 'it doesn\'t exist, because nobody has moved there' },
            { id: 'b', text: 'it is not something that she wants to discuss' },
            { id: 'c', text: 'it is real, but those areas can absorb some of it' }
          ],
          correct: 'c', explain: 'Alma says "In the short term, yes", and adds "The inner ring still has slack."' },
        { kind: 'true-false', id: 'g3', prompt: 'Alma says nearly 70% of Barcelona\'s central listings were run by operators with ten or more units.',
          correct: 'T', explain: 'Verbatim.' },
        { kind: 'mcq', id: 'g4', prompt: 'Alma\'s prediction about other cities is that…',
          options: [
            { id: 'a', text: 'no other city in Europe will do the same' },
            { id: 'b', text: 'every large city will do it next month' },
            { id: 'c', text: 'three cities will do it in a few years' }
          ],
          correct: 'c', explain: 'Alma expects "Lisbon, Porto and Amsterdam" to follow "within three years".' },
      ],
      allowTranscript: false,
    },
    {
      kind: 'detail', title: 'Listen for the details', intro: 'Second listen, transcript on.', allowTranscript: true,
      questions: [
        { kind: 'gap-fill', id: 'd1', sentence: 'Alma says roughly ___ thousand residential units moved from long-term to short-term listing between 2015 and 2023.',
          answers: ['fifteen'], alts: [['15']], hint: 'She gives the exact figure.' },
        { kind: 'mcq', id: 'd2', prompt: 'When Mateo asks about the small landlord, Alma\'s response is…',
          options: [
            { id: 'a', text: 'to agree that the policy should be cancelled as soon as possible' },
            { id: 'b', text: 'to refuse to answer, because the question is about politics' },
            { id: 'c', text: 'to accept that they exist, but show that most were companies' }
          ],
          correct: 'c', explain: 'Classic bounded concession + data pivot.' },
        { kind: 'mcq', id: 'd3', prompt: 'When Alma says "the shift in belief is the news", she means…',
          options: [
            { id: 'a', text: 'the newspaper chose the wrong headline for the story' },
            { id: 'b', text: 'what residents now think matters more than the policy' },
            { id: 'c', text: 'she does not believe that the policy is a good one' }
          ],
          correct: 'b', explain: 'Alma says residents "have stopped believing that growth will help them". The policy is "a symptom".' },
        { kind: 'true-false', id: 'd4', prompt: 'Alma says the policy is "a symptom".',
          correct: 'T', explain: 'Verbatim framing.' },
        { kind: 'mcq', id: 'd5', prompt: 'According to Alma, what share of the listings in Barcelona\'s centre were run by operators with ten or more units?',
          options: [
            { id: 'a', text: 'about 30%' },
            { id: 'b', text: 'about 50%' },
            { id: 'c', text: 'nearly 70%' }
          ],
          correct: 'c', explain: '"Nearly seventy percent of the listings were run by operators with ten or more units."' },
        { kind: 'gap-fill', id: 'd6', sentence: 'Alma suspects Lisbon, Porto and ___ will adopt something similar within three years.',
          answers: ['Amsterdam'], hint: 'A city often named next to Lisbon and Porto in tourism conversations.' },
      ],
    },
    {
      kind: 'language-awareness', title: 'Notice these expressions', intro: 'Five expressions from the conversation that you can reuse.',
      chunks: [
        { id: 'c1', chunk: 'Granted, X. But Y. / Admittedly, X. But Y.', category: 'discourse-marker', gloss: 'Reconozco X. Pero Y. — concesión + pivote.', example: 'Granted, the measure is popular. But the data isn\'t sentimental.', notice: 'B2 bounded concession. Stops you sounding defensive while refusing to concede the whole point.' },
        { id: 'c2', chunk: 'to be well evidenced / by our reading', category: 'discourse-marker', gloss: 'Está bien documentado / a nuestro juicio.', example: 'The mechanism is well evidenced. By our reading, it doesn\'t.', notice: 'B2 hedged attribution — anchors your claim to evidence or to a specific reading without over-claiming objectivity.' },
        { id: 'c3', chunk: 'to push back on (something)', category: 'phrasal-verb', gloss: 'Objetar / cuestionar (algo).', example: 'Doesn\'t this just push the problem to the suburbs?', notice: 'B2 debate verb. "Push back on X" = to contest X rather than accept it.' },
        {
          id:       'c4',
          chunk:    'that doesn\'t make X (adjective), but it does mean Y',
          category: 'discourse-marker',
          gloss:    'Eso no hace que X sea (adj), pero sí significa Y.',
          example:  'That doesn\'t make the shift costless, but it does mean the cost is being redistributed.',
          notice:   'B2 calibration structure. Concedes a limitation and reaffirms the point in one move.',
        },
        { id: 'c5', chunk: 'to be an easy scapegoat / to poll well', category: 'collocation', gloss: 'Ser un chivo expiatorio fácil / medir bien en las encuestas.', example: 'Tourists are an easy scapegoat. The story polls well.', notice: 'B2 political collocations. Lets you name the dynamic without moralising.' },
      ],
    },
    {
      kind: 'controlled-practice', title: 'Guided practice', intro: 'Use the expressions from Step 6 in short tasks.',
      activities: [
        { kind: 'mcq', id: 'cp1', prompt: 'Which sentence uses "granted" correctly as concession?',
          options: [
            { id: 'a', text: 'Granted I don\'t agree.' },
            { id: 'b', text: 'Granted the initial results are mixed, so we cancelled the project.' },
            { id: 'c', text: 'Granted the initial results are mixed, we\'re still going to run the next phase.' }
          ],
          correct: 'c', explain: '"Granted" accepts one fact, and the second part goes in the opposite direction. "So" breaks that contrast.' },
        { kind: 'gap-fill', id: 'cp2', sentence: 'I\'d push ___ on the framing of that question — we\'re not debating whether cars are good, we\'re debating where they should park.',
          answers: ['back'], hint: 'The particle that follows "push".' },
        { kind: 'mcq', id: 'cp3', prompt: 'Which sentence uses the "X doesn\'t make Y Z, but it does mean W" structure correctly?',
          options: [
            { id: 'a', text: 'That doesn\'t make it perfect, but it does mean we have more time.' },
            { id: 'b', text: 'That makes the solution perfect, it doesn\'t means to improve it.' },
            { id: 'c', text: 'That makes the solution perfect, it doesn\'t mean improve it more.' }
          ],
          correct: 'a', explain: 'First you deny the strong claim, then you keep a smaller one with "but it does mean".' },
        { kind: 'gap-fill', id: 'cp4', sentence: 'By ___ reading, the trial has not reached statistical significance yet.',
          answers: ['our'], alts: [['my', 'their']], hint: 'B2 hedged attribution.' },
        { kind: 'mcq', id: 'cp5', prompt: 'Which word fits? "The ‘small business owner\' narrative polls ___ ; the data on who actually benefits is different."',
          options: [{ id: 'a', text: 'fastly' },
{ id: 'b', text: 'well' },
{ id: 'c', text: 'bad' }
          ],
          correct: 'b', explain: '"Poll well" = test as popular in surveys.' },
        { kind: 'gap-fill', id: 'cp6', sentence: 'The minister used the opposition as a convenient ___ for the delay in the hospital.',
          answers: ['scapegoat'], hint: 'B2 political noun.' },
        { kind: 'mcq', id: 'cp7', prompt: 'Which is a correct bounded concession?',
          options: [
            { id: 'a', text: 'Admittedly the first draft was rushed, but the final report was thorough.' },
            { id: 'b', text: 'Admittedly the first draft was rushed, because the final report was thorough.' },
            { id: 'c', text: 'Admittedly the first draft was rushed, and the final report was rushed too.' }
          ],
          correct: 'a', explain: '"Admittedly" accepts a weakness, and "but" introduces the point that matters more.' },
      ],
    },
    {
      kind: 'production', title: 'Now you',
      intro: '90 seconds speaking or 140 words writing.',
      mode: 'speaking',
      prompt: 'Pick a local policy you\'ve followed in the last two years (housing, transport, education, tax, environment). Argue whether it\'s evidence-based, popular, or both. Use: (1) one bounded concession ("Granted, X. But Y."), (2) "push back on" the easy framing, (3) one "that doesn\'t make it Z, but it does mean W" calibration, (4) one piece of hedged attribution ("by my reading…" / "by and large…"). Close with what the policy is a SYMPTOM of, in your view.',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minSeconds: 90,
    },
  ],
};
