// Friendlistenings® — B2 · Who keeps the family together
//
// A ~2:30 radio interview. Nora Álvarez, a sociologist studying
// "kinwork" (the invisible emotional labour of keeping an extended
// family connected), is interviewed by Omar, a weekend-magazine host,
// about why, across cultures, this job keeps landing on one specific
// person — and what happens the year they stop doing it.
//
// CEFR: B2 — nominalisation (moderate), hedged quantification,
// modal perfects (must have, would have), phrasal verbs (take on,
// fall apart, step up, burn out), concessions (admittedly, granted),
// 3rd conditional. No full C1 inversion, no cleft.

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB2WhoKeepsFamilyTogether: FLLesson = {
  id:           'b2-who-keeps-family-together',
  title:        'Who keeps the family together',
  subtitle:     'A sociologist on the invisible labour of "kinwork"',
  level:        'B2',
  topic:        'Emotional labour · family systems · gender',
  scenario:     'Nora Álvarez, a sociologist whose research focuses on the invisible emotional labour of family maintenance, is interviewed by weekend-magazine host Omar about why the same person usually ends up carrying this role — and what happens the year they stop.',
  estimatedMin: 40,
  tags:         ['sociology', 'family', 'gender', 'nominalisation', 'phrasal-verbs', 'critical-thinking'],
  createdAt:    '2026-12-18',

  cover: { accent: '#C77D6B', emoji: '🏡' },

  references: [
    { citation: 'di Leonardo, M. (1987). The Female World of Cards and Holidays: Women, Families, and the Work of Kinship. Signs, 12(3), 440–453.', url: 'https://www.jstor.org/stable/3174331', note: 'Foundational paper — coined "kinwork" as a distinct category of invisible labour.' },
    { citation: 'Daminger, A. (2019). The Cognitive Dimension of Household Labor. American Sociological Review, 84(4), 609–633.', url: 'https://doi.org/10.1177/0003122419859007', note: 'Mental-load research — anticipation, identification, decision-making as unseen work.' },
    { citation: 'Hochschild, A. R. (1983). The Managed Heart: Commercialization of Human Feeling. University of California Press.', note: 'Anchor text on emotional labour; Nora cites it when distinguishing kinwork from work-for-hire emotional labour.' },
  ],

  audio: {
    durationSec: 150,
    speakers: [
      {
        id: 'omar', displayName: 'Omar', accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'iP95p4xoKVk53GoZ742B', name: 'Chris', note: 'ElevenLabs · casual US male — weekend-magazine host, warm but probing.' },
      },
      {
        id: 'nora', displayName: 'Nora', accent: 'UK', gender: 'f',
        suggestedVoice: { voiceId: 'XB0fDUnXU5powFXDhCwa', name: 'Charlotte', note: 'ElevenLabs · British female — reads as a measured academic who refuses to over-claim.' },
      },
    ],
    script: [
      { speakerId: 'omar', approxStartSec:   0, text: 'Nora, your research focuses on something you call "kinwork" — the invisible job of keeping an extended family connected. Walk us through what that actually looks like on a Tuesday morning.' },
      { speakerId: 'nora', approxStartSec:  12, text: 'A Tuesday morning is a good lens, actually. Kinwork is noticing that your mother-in-law\'s birthday is on Sunday and that nobody has organised anything. It\'s remembering which cousin stopped speaking to which uncle, and routing a Christmas-dinner invitation around that. It\'s asking yourself, once a week, whose turn it is to check on your grandmother.' },
      { speakerId: 'omar', approxStartSec:  36, text: 'That does sound like work. Is it work, though, or is it just being close to your family?' },
      { speakerId: 'nora', approxStartSec:  44, text: 'Granted, it feels indistinguishable from caring. That\'s part of why it stays invisible. But if you measure it the way we measure other work — hours spent anticipating, deciding, co-ordinating — it adds up to the equivalent of a part-time job for most families we studied. On top of paid work, by the way.' },
      { speakerId: 'omar', approxStartSec:  64, text: 'And it falls on one person.' },
      { speakerId: 'nora', approxStartSec:  67, text: 'In roughly four out of five families, yes. And in over ninety percent of those cases, it\'s a woman — typically the oldest daughter or the mother of the family unit. Admittedly the pattern is shifting among younger couples, but slowly, and often the shift just means she does slightly less of it, not that someone else is doing it instead.' },
      { speakerId: 'omar', approxStartSec:  90, text: 'Why her specifically? It can\'t be biology.' },
      { speakerId: 'nora', approxStartSec:  94, text: 'It isn\'t. It\'s a learned script. She was socialised to notice. From childhood, she was the one asked to remember birthdays, to pick out cards, to call the grandmother. The notice gets rehearsed until it feels like personality rather than labour. And she wouldn\'t have been praised for refusing, whereas her brother wouldn\'t have been punished.' },
      { speakerId: 'omar', approxStartSec: 117, text: 'What happens if she stops? Say she burns out, or just decides to step back.' },
      { speakerId: 'nora', approxStartSec: 124, text: 'In the first six months, the family doesn\'t fall apart — it just stops functioning in the ways only she was holding up. Birthdays slip. The grandmother gets forgotten for a week. A sibling rift that was being managed suddenly becomes public. What\'s striking is that the family often blames her for the fall-off, not the system that had been relying on her.' },
      { speakerId: 'omar', approxStartSec: 145, text: 'That\'s a brutal line. What\'s your call to the audience?' },
      { speakerId: 'nora', approxStartSec: 148, text: 'Notice who notices. And if it\'s always the same person in your family, that isn\'t her gift. It\'s your system.' },
    ],
  },

  steps: [
    {
      kind:      'lead-in',
      title:     'Before we start',
      intro:     'In most families, there is one person who remembers the birthdays, routes the awkward dinner invitations, and knows which cousin is not speaking to which uncle. Sociologists have a name for the invisible job this person does — "kinwork". Today Nora Álvarez, who has spent a decade studying it, explains why it keeps falling on one specific person — and what happens the year they decide to stop. Sources at the bottom of this card.',
      hookEmoji: '🏡',
      openQuestions: [
        { id: 'li1', prompt: 'In your own family, who remembers the birthdays, routes the invitations, and holds everyone together? Is it always the same person?' },
        { id: 'li2', prompt: 'Is "caring" the same as "working"? Where would you draw the line?' },
        { id: 'li3', prompt: 'If the person doing the kinwork in your family stopped tomorrow, what would break first?', hint: 'Not necessarily something dramatic — maybe something small and quiet.' },
      ],
    },

    {
      kind:  'vocab',
      title: 'Key vocabulary',
      intro: '10 B2 items — six substantive nouns + four argument moves.',
      items: [
        { id: 'v1', word: 'kinwork',                pos: 'noun',      translation: 'Trabajo invisible de mantener a una familia conectada (término académico).', example: 'Kinwork is noticing that your mother-in-law\'s birthday is on Sunday.', definition: 'the unseen labour of organising and maintaining extended-family relationships' },
        { id: 'v2', word: 'invisible labour',       pos: 'noun',      translation: 'Trabajo invisible.',                                  example: 'That\'s part of why it stays invisible.',        definition: 'work that is real but not noticed or counted as work' },
        { id: 'v3', word: 'the mental load',        pos: 'noun',      translation: 'La carga mental.',                                     example: 'The mental load of managing a family.',          definition: 'the cognitive weight of anticipating and co-ordinating' },
        { id: 'v4', word: 'a learned script',       pos: 'noun',      translation: 'Un guión aprendido (comportamiento internalizado).',  example: 'It\'s a learned script.',                         definition: 'behaviour you were taught until it feels like personality' },
        { id: 'v5', word: 'to burn out',            pos: 'phrasal-verb', translation: 'Quemarse, agotarse.',                               example: 'Say she burns out, or just decides to step back.', definition: 'to become exhausted from sustained pressure' },
        { id: 'v6', word: 'to step back',           pos: 'phrasal-verb', translation: 'Dar un paso al costado, retirarse.',                 example: 'She decides to step back.',                       definition: 'to stop being actively involved in something' },
        { id: 'v7', word: 'to fall apart',          pos: 'phrasal-verb', translation: 'Derrumbarse, desmoronarse.',                        example: 'The family doesn\'t fall apart.',                 definition: 'to break into pieces; to stop working' },
        { id: 'v8', word: 'granted / admittedly',   pos: 'phrase',    translation: 'Reconozco que… / Es cierto que…',                     example: 'Granted, it feels indistinguishable from caring.', definition: 'concession markers before you pivot to your point' },
        { id: 'v9', word: 'to add up (to)',         pos: 'phrasal-verb', translation: 'Sumar hasta llegar a.',                             example: 'It adds up to the equivalent of a part-time job.', definition: 'to total a surprising amount when counted together' },
        { id: 'v10', word: 'to rely on (someone)',  pos: 'phrasal-verb', translation: 'Depender de alguien.',                              example: 'The system had been relying on her.',             definition: 'to depend on someone doing something consistently' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: '"Invisible labour" is work that…',
          options: [{ id: 'a', text: 'only machines and robots can do' },
{ id: 'b', text: 'is real, but nobody counts it' },
{ id: 'c', text: 'nobody actually does any more' }
          ],
          correct: 'b', explain: 'Invisible labour = real but unrecognised work.' },
        { kind: 'mcq', id: 'vq2', prompt: 'If someone "burns out", they…',
          options: [{ id: 'a', text: 'become exhausted by long pressure' },
{ id: 'b', text: 'leave a job in an angry way' },
{ id: 'c', text: 'lose interest in a new hobby' }
          ],
          correct: 'a', explain: 'Burn out = exhaustion from long-term pressure.' },
        { kind: 'mcq', id: 'vq3', prompt: '"Granted" at the start of a sentence signals that the speaker is…',
          options: [{ id: 'a', text: 'ending the conversation politely' },
{ id: 'b', text: 'agreeing with every single word' },
{ id: 'c', text: 'accepting a point before a "but"' }
          ],
          correct: 'c', explain: 'Nora says "Granted, it feels indistinguishable from caring", and then gives her own argument.' },
        { kind: 'mcq', id: 'vq4', prompt: 'If something "adds up to" a part-time job, it…',
          options: [{ id: 'a', text: 'is a small task that anyone can do' },
{ id: 'b', text: 'takes that much time in total' },
{ id: 'c', text: 'happens once and then is over' }
          ],
          correct: 'b', explain: '"Adds up to" = totals, often surprisingly.' },
      ],
    },

    {
      kind:  'prediction',
      title: 'What will you hear?',
      intro: 'You know Nora studies kinwork. Guess before you listen.',
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'Nora will argue that kinwork falls disproportionately on…',
          options: [{ id: 'a', text: 'one specific person per family, usually a woman' },
{ id: 'b', text: 'retired men' },
{ id: 'c', text: 'teenagers' }
          ],
          correct: 'a', explain: 'Listen for the numbers: in about four of five families it falls on one person, and usually on a woman.' },
        { kind: 'mcq', id: 'p2', prompt: 'When Nora talks about what happens if that person stops, she will probably say…',
          options: [
            { id: 'a', text: 'nothing changes' },
            { id: 'b', text: 'the family falls apart completely' },
            { id: 'c', text: 'the family stops functioning in specific ways and often blames her' }
          ],
          correct: 'c', explain: 'The finding is both subtler and more unfair than "the family collapses".' },
      ],
    },

    {
      kind:  'gist',
      title: 'Listen for the big picture',
      intro: 'One listen. Focus on Nora\'s three main claims.',
      listenFor: ['What kinwork is', 'Who does it and why', 'What happens when they stop'],
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'Which best describes kinwork according to Nora?',
          options: [
            { id: 'a', text: 'physical housework, like cleaning and cooking for relatives' },
            { id: 'b', text: 'paid work that a person does from home for the family' },
            { id: 'c', text: 'the mental work of keeping an extended family connected' }
          ],
          correct: 'c', explain: 'Nora distinguishes it from housework and from paid emotional labour.' },
        { kind: 'mcq', id: 'g2', prompt: 'According to Nora, the person doing kinwork tends to be…',
          options: [
            { id: 'a', text: 'the oldest daughter or the mother' },
            { id: 'b', text: 'a grandparent who has retired' },
            { id: 'c', text: 'the oldest son or the father' }
          ],
          correct: 'a', explain: 'Nora says "it\'s a woman — typically the oldest daughter or the mother of the family unit".' },
        { kind: 'true-false', id: 'g3', prompt: 'Nora argues that kinwork is rooted in biology.',
          correct: 'F', explain: 'She explicitly rejects the biology framing — "it isn\'t".' },
        { kind: 'mcq', id: 'g4', prompt: 'What is Nora\'s closing message to the audience?',
          options: [
            { id: 'a', text: '"Pay her for all the hours of work that she does."' },
            { id: 'b', text: '"If it\'s always the same person, that\'s your system."' },
            { id: 'c', text: '"Appreciate your mother more, and tell her so today."' }
          ],
          correct: 'b', explain: 'Nora says "Notice who notices" and adds "that isn\'t her gift. It\'s your system."' },
      ],
      allowTranscript: false,
    },

    {
      kind:  'detail',
      title: 'Listen for the details',
      intro: 'Second listen, transcript on.',
      allowTranscript: true,
      questions: [
        { kind: 'gap-fill', id: 'd1', sentence: 'Nora says kinwork adds up to the equivalent of a ___ job for most families.',
          answers: ['part-time'], alts: [['part time']], hint: 'A category of employment.' },
        { kind: 'gap-fill', id: 'd2', sentence: 'In roughly ___ out of five families, one person does all the kinwork.',
          answers: ['four'], alts: [['4']], hint: 'Nora gives this specific ratio.' },
        { kind: 'mcq', id: 'd3', prompt: 'Nora says the person who ends up doing kinwork learned it from…',
          options: [
            { id: 'a', text: 'reading books about family systems' },
            { id: 'b', text: 'childhood — she was socialised to notice' },
            { id: 'c', text: 'a professional training course' }
          ],
          correct: 'b', explain: 'Nora says "She was socialised to notice. From childhood, she was the one asked to remember birthdays."' },
        { kind: 'true-false', id: 'd4', prompt: 'Nora says that when the main kin-worker steps back, the family blames her for the fall-off.',
          correct: 'T', explain: '"The family often blames her for the fall-off, not the system that had been relying on her."' },
        { kind: 'mcq', id: 'd5', prompt: 'When Nora says the shift among younger couples is "slow, and often just means she does slightly less", she is using…',
          options: [
            { id: 'a', text: 'sarcasm about how older couples live' },
            { id: 'b', text: 'unconditional praise of young couples' },
            { id: 'c', text: 'a concession with a limit to it' }
          ],
          correct: 'c', explain: 'She admits a change with "Admittedly the pattern is shifting", but then says it is small and slow.' },
        { kind: 'gap-fill', id: 'd6', sentence: 'The first six months after she stops, Nora says the family doesn\'t ___ apart.',
          answers: ['fall'], hint: 'Phrasal verb.' },
      ],
    },

    {
      kind:  'language-awareness',
      title: 'Notice these expressions',
      intro: '5 B2 moves that this interview leans on — all high-transfer to debate, meetings, and academic writing.',
      chunks: [
        {
          id: 'c1', chunk: 'Granted, X. But Y.',
          category: 'discourse-marker',
          gloss: 'Reconozco que X. Pero Y. — concesión + pivote.',
          example: 'Granted, it feels indistinguishable from caring. But if you measure it, it adds up to a part-time job.',
          notice: 'B2 concession-then-pivot. "Granted" (or "Admittedly") accepts something, THEN you turn to your actual point. Keeps you sounding reasonable, not defensive.',
        },
        {
          id: 'c2', chunk: 'it adds up to (X)',
          category: 'phrasal-verb',
          gloss: 'Suma hasta llegar a (X).',
          example: 'It adds up to the equivalent of a part-time job.',
          notice: 'Used to reveal that small, invisible items TOTAL something significant. Classic B2 move when quantifying unseen work.',
        },
        {
          id: 'c3', chunk: 'she wouldn\'t have been praised for refusing',
          category: 'grammar-pattern',
          gloss: 'Condicional 3 + pasiva.',
          example: 'She wouldn\'t have been praised for refusing, whereas her brother wouldn\'t have been punished.',
          notice: 'Third conditional in passive voice. "Would have been + past participle" — imagined past outcome done TO someone.',
        },
        {
          id: 'c4', chunk: 'what\'s striking is (that)',
          category: 'discourse-marker',
          gloss: 'Lo llamativo es (que)…',
          example: 'What\'s striking is that the family often blames her, not the system.',
          notice: 'B2 hedged highlight. Signals "this is the surprising finding" without over-claiming "this is shocking".',
        },
        {
          id: 'c5', chunk: 'to rely on (someone/something)',
          category: 'phrasal-verb',
          gloss: 'Depender de alguien/algo.',
          example: 'The system that had been relying on her.',
          notice: 'Note the past perfect continuous: "had been relying" — the depending started before and continued up to the moment she stopped. B2 time-layer.',
        },
      ],
    },

    {
      kind:  'controlled-practice',
      title: 'Guided practice',
      intro: '8 items — all drill the concession, quantification and third-conditional moves.',
      activities: [
        { kind: 'mcq', id: 'cp1', prompt: 'Which sentence uses "granted" correctly as a concession?',
          options: [
            { id: 'a', text: 'Granted the salary is good, so I\'m staying here for now.' },
            { id: 'b', text: 'Granted I don\'t agree with you about the new salary.' },
            { id: 'c', text: 'Granted the salary is good, I\'m still looking elsewhere.' }
          ],
          correct: 'c', explain: 'Concede-then-pivot: concede the good salary, pivot to still looking.' },
        { kind: 'gap-fill', id: 'cp2', sentence: 'Five minutes a day for ten years ___ up to a lot of hours.',
          answers: ['adds'], hint: '"___ up to" = totals.' },
        { kind: 'mcq', id: 'cp3', prompt: 'Which sentence is a correct third conditional in the passive?',
          options: [
            { id: 'a', text: 'If she had applied, she would have been hired.' },
            { id: 'b', text: 'If she applied, she would be hired.' },
            { id: 'c', text: 'If she had applied, she would have hired.' }
          ],
          correct: 'a', explain: '"would have been + past participle" — passive of the third conditional.' },
        { kind: 'gap-fill', id: 'cp4', sentence: '___\'s striking is that the pattern repeats across cultures.',
          answers: ['What'], hint: 'B2 highlight starter.' },
        { kind: 'mcq', id: 'cp5', prompt: 'Which linker signals a concession?',
          options: [{ id: 'a', text: 'moreover' },
{ id: 'b', text: 'admittedly' },
{ id: 'c', text: 'therefore' }
          ],
          correct: 'b', explain: '"Admittedly" = I concede this point.' },
        { kind: 'gap-fill', id: 'cp6', sentence: 'The company had been ___ on three big clients when one of them pulled out.',
          answers: ['relying'], alts: [['depending']], hint: 'Past perfect continuous of a "depend" phrasal verb.' },
        { kind: 'mcq', id: 'cp7', prompt: 'Which sentence uses "burn out" correctly?',
          options: [
            { id: 'a', text: 'She burned out after three years.' },
            { id: 'b', text: 'She is burning out a candle.' },
            { id: 'c', text: 'She burned out of the room.' }
          ],
          correct: 'a', explain: '"Burn out" = become exhausted from sustained pressure.' },
        { kind: 'gap-fill', id: 'cp8', sentence: 'Granted the first version was rushed, ___ the final report was thorough.',
          answers: ['but'], hint: 'The pivot word after a concession.' },
      ],
    },

    {
      kind:         'production',
      title:        'Now you',
      intro:        '90 seconds speaking or 120 words writing — pick one.',
      mode:         'speaking',
      prompt:       'Who does the kinwork in YOUR family? Describe what they do in a typical month — not the big things (weddings, funerals) but the small, repetitive ones. Then use a concession ("Granted, …") before you answer: do you think this is a gift, a learned script, or a system that relies on them too much? Use at least one third conditional.',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minSeconds:   90,
    },
  ],
};
