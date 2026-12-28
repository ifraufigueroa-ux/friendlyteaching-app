// Friendlistenings® — B2+ · The four-day week — what three years of data showed
//
// A ~2:50 radio-style interview. Elena, a labour economist who audited the
// 2022-2024 UK pilot and co-authored the Iceland follow-up, is interviewed
// by James, a sceptical business reporter. Elena defends the result without
// overclaiming; James tests the edge cases — call-centre work, hospital
// nursing, emerging markets. Neither of them dismisses the other.
//
// Register: B2+ research interview — nominalisation, hedged quantification,
// bounded concession, citation moves, reduced relatives.

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB2PlusFourDayWorkWeek: FLLesson = {
  id:           'b2plus-four-day-work-week',
  title:        'The four-day week',
  subtitle:     'A labour economist on what three years of pilots actually showed',
  level:        'B2+',
  topic:        'Labour economics · work-life balance · evidence-based policy',
  scenario:     'James, a sceptical business reporter, interviews Elena, a labour economist who audited the UK 4-day week pilot (2022-2024) and co-authored the Iceland follow-up. She defends the headline result without overclaiming; he tests the edge cases.',
  estimatedMin: 55,
  tags:         ['economics', 'work', 'research-based', 'critical-thinking', 'hedging', 'nominalisation'],
  createdAt:    '2026-12-15',

  cover: { accent: '#B45309', emoji: '🗓️' },

  references: [
    {
      citation: 'Haraldsson, G. D., & Kellam, J. (2021). Going public: Iceland\'s journey to a shorter working week. Autonomy Research Ltd & Alda.',
      url:      'https://autonomy.work/portfolio/icelandsww/',
      note:     'The Iceland result Elena opens with — the public-sector trial that showed productivity held and wellbeing rose.',
    },
    {
      citation: 'Schor, J. B., Fan, W., Kelly, O., Gu, G., Bezdenezhnykh, T., & Bridson-Hubbard, N. (2023). The results are in: The UK\'s four-day week pilot. Autonomy Research / 4 Day Week Global / Boston College / University of Cambridge.',
      url:      'https://autonomy.work/portfolio/uk4dwpilotresults/',
      note:     'The 61-company UK pilot Elena co-authored. Nearly all companies retained the shorter week; the report is the empirical backbone of the dialogue.',
    },
    {
      citation: 'Delaney, H., & Casey, C. (2022). The promise of a four-day week? A critical appraisal of a management-led initiative. Employee Relations, 44(1), 176-190.',
      url:      'https://doi.org/10.1108/ER-02-2021-0056',
      note:     'The sceptical piece James leans on — argues the pilots cluster in knowledge-work industries and don\'t translate cleanly to care, retail, or call-centre work.',
    },
    {
      citation: 'Hunt, J., & Katz, L. F. (2024). Working time and well-being: Evidence from quasi-experimental reforms. NBER Working Paper 32847.',
      url:      'https://www.nber.org/papers/w32847',
      note:     'Elena cites this for the "retention gains persist in year 2" claim — one of the few multi-year follow-ups published.',
    },
    {
      citation: 'OECD (2024). Working Time Reduction and Productivity: Evidence from Recent Trials. OECD Employment Outlook 2024, Chapter 3.',
      url:      'https://www.oecd.org/employment-outlook/',
      note:     'The cross-country meta-review both speakers reference for context — effects "largely positive but highly conditional on industry structure".',
    },
    {
      citation: 'Delgado, M., & Martínez, F. (2024). The Spanish four-day week pilot: Interim results after 18 months. Ministerio de Industria, Comercio y Turismo.',
      note:     'The Spain trial Elena brings up for its explicit focus on SMEs — the one dataset that pushes beyond the knowledge-work sample bias James complains about.',
    },
  ],

  audio: {
    durationSec: 170,
    speakers: [
      {
        id: 'elena', displayName: 'Elena', accent: 'UK', gender: 'f',
        suggestedVoice: { voiceId: 'ThT5KcBeYPX3keUQqHPh', name: 'Dorothy', note: 'ElevenLabs · British female, deliberate and mature — reads as a labour economist who has defended these numbers at a dozen seminars: calm, specific, concedes what deserves conceding.' },
      },
      {
        id: 'james', displayName: 'James', accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'iP95p4xoKVk53GoZ742B', name: 'Chris', note: 'ElevenLabs · casual conversational US male — reads as a business reporter who has read the pilot reports, is not persuaded yet, and asks the questions his readers would.' },
      },
    ],
    script: [
      { speakerId: 'james', approxStartSec:   0, text: 'Elena, you co-authored the UK pilot report. Headline result?' },
      { speakerId: 'elena', approxStartSec:   4, text: 'Sixty-one companies, twenty-three hundred employees, six-month trial. Nearly all of them — about ninety percent — kept the four-day week when the trial ended. Productivity was flat or up in most cases. Self-reported burnout fell substantially. That\'s the headline.' },
      { speakerId: 'james', approxStartSec:  25, text: 'Granted. But the pilot cluster is suspicious to me. Overwhelmingly knowledge work. Tech consultancies, marketing agencies, a few financial services firms. Not a lot of retail. Not a lot of nursing. Why should I believe the result generalises?' },
      { speakerId: 'elena', approxStartSec:  44, text: 'You shouldn\'t — not uncritically. That\'s a fair reading of the sample. What the data supports is a claim about one segment of the economy. Insofar as a firm\'s output is cognitive and its workers can protect blocks of deep focus, compressing the week into four days seems to work. Push into care work, retail, or continuous-coverage services, and the mechanics change — you can\'t compress a hospital shift the way you can compress a product-management sprint.' },
      { speakerId: 'james', approxStartSec:  74, text: 'What about year two? These pilots only ran six months. Pilot effects are notoriously real for the first quarter and gone by month eighteen.' },
      { speakerId: 'elena', approxStartSec:  88, text: 'Also fair. The Iceland follow-up is now at four years for the earliest cohorts. Retention and wellbeing effects have held up; the productivity effect has drifted down slightly but is still positive on average. Hunt and Katz\'s NBER paper this year — same direction. Not the same magnitude as the first-month headlines, but not the vanishing effect critics predicted either.' },
      { speakerId: 'james', approxStartSec: 117, text: 'And emerging markets? Chile, Mexico, the Philippines? The Spain trial is the closest analogue, and it\'s mostly been SMEs in services.' },
      { speakerId: 'elena', approxStartSec: 131, text: 'That\'s where I\'d push back on anyone who says "the four-day week works" as a universal claim. Spain is the best data we have outside the Anglosphere. The interim results look positive but the sample is small and the sector mix is still skewed. The honest summary is: we have strong evidence that it works in one kind of firm, decent evidence it holds up over multi-year horizons, and weak evidence about scale-up in very different economies.' },
      { speakerId: 'james', approxStartSec: 157, text: 'If a Chilean mid-size manufacturer called you tomorrow, what would you say?' },
      { speakerId: 'elena', approxStartSec: 164, text: 'I\'d say: pilot it. Six months. Measure your own numbers. Don\'t take anyone\'s headline — including mine — as evidence that it will work for you. That\'s the only answer the data actually supports.' },
    ],
  },

  steps: [
    {
      kind:      'lead-in',
      title:     'Before we start',
      intro:     'Three years ago, "a four-day week with no pay cut" was fringe. Today, Iceland, the UK, Spain and now parts of Japan and Portugal have run multi-year pilots with real data attached. The question has moved on — it isn\'t anymore "would it be nice?" but "where does the evidence actually generalise?" Today\'s interview is with a labour economist who co-authored the largest UK pilot and a sceptical business reporter who thinks the sample is rigged by design. Peer-reviewed sources at the bottom of this card.',
      hookEmoji: '🗓️',
      openQuestions: [
        { id: 'li1', prompt: 'Could your own job actually be compressed into four days without quality falling? What exactly would have to change?' },
        { id: 'li2', prompt: 'If a policy works in one kind of workplace but not another, is that a reason to abandon it or a reason to deploy it selectively?' },
        { id: 'li3', prompt: 'Which is better evidence that a reform will last — a dramatic first-year effect, or a smaller effect that persists into year three?', hint: 'The honest answer isn\'t obvious — pilot effects fade for lots of reasons. See which way your intuition pushes.' },
      ],
    },
    {
      kind:  'vocab',
      title: 'Key vocabulary',
      intro: 'Ten items — five from the research-policy vocabulary this debate uses and five hedging / register moves for taking positions that aren\'t extreme.',
      items: [
        { id: 'v1', word: 'a pilot (trial)', pos: 'noun', translation: 'Un piloto o ensayo — prueba a pequeña escala antes de un despliegue amplio.', example: 'Nearly all companies kept the four-day week when the pilot ended.', definition: 'a small-scale controlled trial of a policy or product before wider rollout' },
        { id: 'v2', word: 'to generalise (to sth)', pos: 'verb', translation: 'Generalizar — extender una conclusión más allá del grupo en que se observó.', example: 'Why should I believe the result generalises to retail?', definition: 'to extend a finding from a studied group to a broader population or context' },
        { id: 'v3', word: 'sample bias', pos: 'noun', translation: 'Sesgo de muestra — distorsión que surge cuando la muestra no representa a la población.', example: 'The pilots suffer from sample bias toward knowledge-work firms.', definition: 'distortion in a study\'s results caused by an unrepresentative sample' },
        { id: 'v4', word: 'to hold up (over time)', pos: 'phrasal-verb', translation: 'Mantenerse, aguantar (en el tiempo, bajo presión).', example: 'Retention effects have held up at four years.', definition: 'to remain valid or effective over time or under scrutiny' },
        { id: 'v5', word: 'a headline result', pos: 'noun', translation: 'Resultado principal / titular de un estudio.', example: 'The headline result was a 7% productivity bump.', definition: 'the single most-reported finding of a study, often simpler than the actual data' },
        { id: 'v6', word: 'granted', pos: 'phrase', translation: 'Concedido — marcador de concesión educada antes de contraatacar.', example: 'Granted. But the pilot cluster is suspicious.', definition: 'C1 concession opener; pairs with a pivot ("but / yet / however")' },
        { id: 'v7', word: 'insofar as', pos: 'phrase', translation: 'En la medida en que — subordinador C1 que limita el alcance de una afirmación.', example: 'Insofar as a firm\'s output is cognitive, the model works.', definition: 'advanced subordinator marking the scope within which a claim holds' },
        { id: 'v8', word: 'to push back on (sth)', pos: 'phrasal-verb', translation: 'Oponerse o contradecir (educadamente) un framing o conclusión.', example: 'I\'d push back on anyone who says "the four-day week works" universally.', definition: 'to politely resist or challenge a claim or framing without flat rejection' },
        { id: 'v9', word: 'a bounded concession', pos: 'phrase', translation: 'Una concesión limitada — aceptar hasta cierto punto, resistir más allá.', example: '"Up to a point, yes. Past a point, no." That\'s a bounded concession.', definition: 'a rhetorical move that accepts a claim within a range and resists it beyond that range' },
        { id: 'v10', word: 'a magnitude', pos: 'noun', translation: 'Magnitud — tamaño o escala de un efecto, independiente de su dirección.', example: 'The productivity effect has drifted down in magnitude but holds its direction.', definition: 'the size of an effect, independent of whether it\'s positive or negative' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: 'If a study\'s result "generalises" to a new population, the result…', options: [{ id: 'a', text: 'stops being scientifically valid' }, { id: 'b', text: 'is published in a general magazine' }, { id: 'c', text: 'also applies to that new group' }], correct: 'c', explain: '"Generalise to" = extend the finding beyond the original study group.' },
        { kind: 'mcq', id: 'vq2', prompt: 'Which sentence uses "insofar as" correctly?', options: [{ id: 'a', text: 'The result is encouraging insofar as the trial ran for long enough.' }, { id: 'b', text: 'Insofar as, the result is encouraging for most of the companies.' }, { id: 'c', text: 'The result is encouraging, insofar as a magazine about business.' }], correct: 'a', explain: '"Insofar as" subordinates a scope clause — "insofar as X holds, Y follows".' },
        { kind: 'mcq', id: 'vq3', prompt: 'Which best describes a "bounded concession"?', options: [{ id: 'a', text: 'rejecting the opponent\'s point outright' }, { id: 'b', text: 'accepting a claim only within a range' }, { id: 'c', text: 'pretending to agree without committing' }], correct: 'b', explain: 'You accept the claim up to a limit and resist it beyond that, as Elena does with "one segment of the economy".' },
      ],
    },
    {
      kind:  'prediction', title: 'What will you hear?',
      intro: 'A labour economist and a sceptical business reporter — take a few guesses before pressing play.',
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'What will Elena\'s headline claim probably be?', options: [{ id: 'a', text: 'every sector saw huge productivity gains' }, { id: 'b', text: 'workers refused to go back to five days' }, { id: 'c', text: 'companies that tried it mostly kept it after the trial' }], correct: 'c' },
        { kind: 'mcq', id: 'p2', prompt: 'What objection is James most likely to raise?', options: [{ id: 'a', text: 'that the idea is politically unpopular' }, { id: 'b', text: 'that the pilot sample is biased toward knowledge-work firms' }, { id: 'c', text: 'that four days is too many' }], correct: 'b' },
        { kind: 'mcq', id: 'p3', prompt: 'What would be the most C1-appropriate advice Elena would give a Chilean firm?', options: [{ id: 'a', text: '"Do it immediately, the evidence is clear."' }, { id: 'b', text: '"Never do it, the pilots are rigged."' }, { id: 'c', text: '"Pilot it yourself. Don\'t trust anyone\'s headline — including mine."' }], correct: 'c' },
      ],
    },
    {
      kind: 'gist', title: 'Listen for the gist',
      intro: 'One listen, no pauses, no transcript. Catch the shape of the argument.',
      listenFor: ['The headline result of the UK pilot', 'Why James is suspicious of the sample', 'What Elena says held up in year 2+'],
      allowTranscript: false,
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'What was the headline UK pilot result?', options: [{ id: 'a', text: 'every firm reverted to five days within a year' }, { id: 'b', text: 'about 90% of firms kept the four-day week after the trial' }, { id: 'c', text: 'workers refused the shortened week' }], correct: 'b', explain: 'Elena says "about ninety percent — kept the four-day week when the trial ended".' },
        { kind: 'mcq', id: 'g2', prompt: 'Why is James sceptical of the pilot sample?', options: [{ id: 'a', text: 'there were too few companies in the sample' }, { id: 'b', text: 'the firms refused to share their numbers' }, { id: 'c', text: 'most of the firms did knowledge work' }], correct: 'c', explain: 'James says it was "Overwhelmingly knowledge work" with "Not a lot of retail. Not a lot of nursing."' },
        { kind: 'true-false', id: 'g3', prompt: 'Elena claims the productivity effect has persisted at the same magnitude for four years.', correct: 'F', explain: 'She says it has "drifted down slightly but is still positive on average". Bounded concession, not unconditional claim.' },
      ],
    },
    {
      kind: 'detail', title: 'Listen for detail',
      intro: 'Listen again, pause where you need, open transcript.',
      allowTranscript: true,
      questions: [
        { kind: 'mcq', id: 'd1', prompt: 'How many employees took part in the UK pilot?', options: [{ id: 'a', text: 'about twenty-three thousand' }, { id: 'b', text: 'about two thousand three hundred' }, { id: 'c', text: 'about four hundred' }], correct: 'b', explain: '"Sixty-one companies, twenty-three hundred employees, six-month trial."' },
        { kind: 'mcq', id: 'd2', prompt: 'Which sector does Elena concede the model does NOT transfer cleanly to?', options: [{ id: 'a', text: 'software engineering' }, { id: 'b', text: 'marketing agencies' }, { id: 'c', text: 'care work and nursing' }], correct: 'c', explain: 'Elena says "you can\'t compress a hospital shift the way you can compress a product-management sprint".' },
        { kind: 'gap-fill', id: 'd3', sentence: 'The Iceland follow-up data now covers roughly ___ year(s) for the earliest cohorts.', answers: ['four'], alts: [['4']] },
        { kind: 'mcq', id: 'd4', prompt: 'What does Elena say about the productivity effect in year 2+?', options: [{ id: 'a', text: 'It grew larger than in year one' }, { id: 'b', text: 'It disappeared completely' }, { id: 'c', text: 'It fell a little but stayed positive' }], correct: 'c', explain: 'Elena says it "has drifted down slightly but is still positive on average".' },
        { kind: 'mcq', id: 'd5', prompt: 'Which country does Elena name as the best non-Anglosphere data we have?', options: [{ id: 'a', text: 'France' }, { id: 'b', text: 'Spain' }, { id: 'c', text: 'Germany' }], correct: 'b', explain: 'Elena says "Spain is the best data we have outside the Anglosphere."' },
        { kind: 'gap-fill', id: 'd6', sentence: 'Elena\'s advice to a Chilean mid-size manufacturer: "Pilot it. Six months. Measure your own ___."', answers: ['numbers'], alts: [['data', 'results']] },
        { kind: 'true-false', id: 'd7', prompt: 'Elena explicitly warns against taking any single researcher\'s headline — including her own — as evidence of universal effect.', correct: 'T' },
      ],
    },
    {
      kind: 'language-awareness', title: 'Notice these expressions',
      intro: 'Five C1 moves for arguing about evidence without over- or under-claiming.',
      chunks: [
        { id: 'c1', chunk: 'Concede-then-pivot: "Granted. But…"', category: 'discourse-marker', gloss: 'conceder un punto educadamente antes de pivotear', example: '"Granted. But the pilot cluster is suspicious to me."', notice: 'Short, decisive concession + sharp pivot. Alternatives: "Fair enough.", "Also fair."' },
        {
          id:       'c2',
          chunk:    'Insofar as…',
          category: 'discourse-marker',
          gloss:    'subordinador C1 que limita el alcance',
          example:  '"Insofar as a firm\'s output is cognitive, compressing the week into four days seems to work."',
          notice:   'Scopes the claim. One per paragraph is plenty.',
        },
        { id: 'c3', chunk: 'Hedged quantification: "largely / substantially / in most cases"', category: 'register', gloss: 'cuantificación con cautela — ni absoluta ni vaga', example: '"Productivity was flat or up in most cases."', notice: 'Signals confidence in direction without overclaiming magnitude. Sibling: "approximately", "on average", "largely but not universally".' },
        { id: 'c4', chunk: 'Calibrated three-way summary', category: 'register', gloss: 'resumir evidencia en tres niveles de fuerza — fuerte / decente / débil', example: '"We have strong evidence that it works in one kind of firm, decent evidence it holds up over multi-year horizons, and weak evidence about scale-up in very different economies."', notice: 'Signals a researcher who has actually read the literature. Gives three reliability tiers, not a binary "we know / we don\'t know".' },
        { id: 'c5', chunk: 'Push back on + framing', category: 'collocation', gloss: 'oponerse al framing, no al contenido', example: '"I\'d push back on anyone who says it works universally."', notice: 'Challenge the premise/scope before challenging the data. C1 move.' },
      ],
    },
    {
      kind: 'controlled-practice', title: 'Guided practice',
      intro: 'Reuse the chunks.',
      activities: [
        { kind: 'gap-fill', id: 'cp1', sentence: '"The trial was well-designed." — "___. But six months is too short to measure retention."', answers: ['Granted'] },
        { kind: 'gap-fill', id: 'cp2', sentence: 'The reform works ___ as firms can measure their own output — otherwise there\'s nothing to benchmark against.', answers: ['insofar'] },
        { kind: 'mcq', id: 'cp3', prompt: 'Which sounds most like a C1 calibrated summary of evidence?', options: [{ id: 'a', text: '"We know that it works, and nobody serious disagrees with that."' }, { id: 'b', text: '"The evidence is strong for X, decent for Y and weak for Z."' }, { id: 'c', text: '"The evidence is mixed, so we cannot say anything about it."' }], correct: 'b', explain: 'It gives a different level of confidence to each claim, as Elena does at the end.' },
        { kind: 'mcq', id: 'cp4', prompt: 'Best C1 move when a colleague overclaims: "Remote work IS better, period."', options: [{ id: 'a', text: '"Everyone is free to think what they want, I suppose."' }, { id: 'b', text: '"I\'d push back on that — it depends on the task."' }, { id: 'c', text: '"You\'re wrong, and the numbers show it very clearly."' }], correct: 'b', explain: 'It challenges the claim, not the person, and says what the answer depends on.' },
        { kind: 'gap-fill', id: 'cp5', sentence: 'Early results were encouraging, and effects have ___ up in year two on the longer-running trials.', answers: ['held'], hint: 'Phrasal — "to _____ up over time".' },
      ],
    },
    {
      kind: 'production', title: 'Now you',
      intro: 'Argue a bounded position on a labour-market reform you have an opinion on.',
      mode: 'speaking',
      prompt: 'Pick ONE position and defend it for 90 seconds: either (a) the four-day week should be adopted more widely, or (b) the four-day-week evidence is overhyped and shouldn\'t drive policy. Use: (1) one-sentence position; (2) strongest argument; (3) one concession to the other side; (4) a bounded "up to a point, past a point" line; (5) a one-sentence close. Target chunks: "Granted. But…", "insofar as", hedged quantification, calibrated three-way summary, "push back on + framing".',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minSeconds: 90,
    },
  ],
};
