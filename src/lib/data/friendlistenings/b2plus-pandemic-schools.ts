// Friendlistenings® — B2+ · What survived the pandemic in schools
//
// A ~2:45 radio interview. Five years after the 2020 school closures,
// Dr Elena Ríos — a career educator and policy researcher — is asked
// by host Omar Valdés what has actually stuck. Her answer is both more
// optimistic and more uncomfortable than the standard narrative.
//
// CEFR: B2+ — nominalisation advanced, hedged quantification,
// concede-then-pivot, "narrower but more honest" reframes, phrasal
// verbs (walk back, hollow out, bed down, tail off), modal perfects.

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB2PlusPandemicSchools: FLLesson = {
  id:           'b2plus-pandemic-schools',
  title:        'What survived the pandemic in schools',
  subtitle:     'A policy researcher on what actually stuck, five years on',
  level:        'B2+',
  topic:        'Education policy · pandemic legacy · teaching',
  scenario:     'Dr Elena Ríos, who taught through the 2020 school closures and now researches post-pandemic education policy, is pushed by host Omar Valdés to separate the practices that have genuinely bedded down in classrooms from the ones that only survive in presentations.',
  estimatedMin: 45,
  tags:         ['education', 'policy', 'reflection', 'nominalisation', 'phrasal-verbs', 'bounded-concession'],
  createdAt:    '2026-12-18',

  cover: { accent: '#5A7D7A', emoji: '🏫' },

  references: [
    { citation: 'OECD (2024). Education at a Glance: Five-Year Pandemic Review Supplement.', url: 'https://www.oecd.org/education/education-at-a-glance/', note: 'Comparative data Elena cites on what retained and what reverted.' },
    { citation: 'Reimers, F. M. (2022). Primary and Secondary Education During the COVID-19 Pandemic. Springer.', url: 'https://doi.org/10.1007/978-3-030-81500-4', note: 'Longitudinal framing of adoption vs. abandonment of innovations.' },
    { citation: 'Ministerio de Educación (Chile) (2024). Estudio Nacional de Trayectorias Escolares 2019–2024.', note: 'Chilean dataset underlying the "learning loss" figures Omar references.' },
  ],

  audio: {
    durationSec: 142,
    speakers: [
      { id: 'omar',  displayName: 'Omar',  accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'iP95p4xoKVk53GoZ742B', name: 'Chris', note: 'ElevenLabs · casual US male — Sunday host, warm but testing.' } },
      { id: 'elena', displayName: 'Elena', accent: 'UK', gender: 'f',
        suggestedVoice: { voiceId: 'XB0fDUnXU5powFXDhCwa', name: 'Charlotte', note: 'ElevenLabs · British female — reads as a classroom-rooted researcher who lived through what she now studies.' } },
    ],
    script: [
      { speakerId: 'omar',  approxStartSec:   0, text: 'Elena, we\'re five years on from the first school closures. The standard account is: schools suffered a shock, classrooms innovated, and much of what was learned has been quietly abandoned. The question I keep getting asked is simpler. What actually survived?' },
      { speakerId: 'elena', approxStartSec:  14, text: 'Three things, and I want to be narrow on purpose, because the inflated version of this question — "has education been transformed?" — has done a lot of damage. Insofar as we can measure what\'s still happening in classrooms five years later, three practices have genuinely bedded down. Everything else has tailed off, no matter how often it appears in conference slides.' },
      { speakerId: 'omar',  approxStartSec:  42, text: 'Name them.' },
      { speakerId: 'elena', approxStartSec:  45, text: 'One: asynchronous content as a default scaffold. The lecture that used to be delivered live is now, in a third of secondary schools we track, pre-recorded. Class time is used for the work that\'s actually hard — the question, the mistake, the stuck student. That shift survived because it reflected what most experienced teachers already wanted to do.' },
      { speakerId: 'elena', approxStartSec:  72, text: 'Two: a quiet renegotiation of parent-teacher contact. The weekly short message replaced the termly long meeting. It\'s imperfect, and it has created workload issues nobody has resolved, but it has shifted the balance of information. Parents are no longer surprised by a child\'s results in July. That\'s structural.' },
      { speakerId: 'elena', approxStartSec:  99, text: 'Three — and this is the uncomfortable one — a serious reduction in what teachers are willing to do unpaid. The pandemic made the gap between the contractual job and the actual job visible, and a significant cohort of teachers has walked back their unpaid hours. The system runs with less goodwill cushion than it did in 2019.' },
      { speakerId: 'omar',  approxStartSec: 127, text: 'That last one sounds like a loss, not a legacy.' },
      { speakerId: 'elena', approxStartSec: 131, text: 'Granted, and it probably IS a loss for the system as it\'s currently funded. But if you believe, as I do, that the unpaid cushion was always a hidden subsidy by a mostly female workforce, then its removal is not a pandemic casualty — it\'s a long-overdue price signal. What the number is telling us is that we were running a programme the budget never properly paid for. Everything else that gets labelled "transformation" is mostly comfortable framing on top of that uncomfortable number.' },
    ],
  },

  steps: [
    {
      kind: 'lead-in', title: 'Before we start', hookEmoji: '🏫',
      intro: 'Five years after the 2020 school closures, the question "what survived?" is still being asked. The honest answer is narrower, less heroic, and more revealing than the transformation story. Today Dr Elena Ríos names the three practices that actually bedded down — and the one price signal the system is still not reckoning with.',
      openQuestions: [
        { id: 'li1', prompt: 'In schools you know (your own, your kids\', the one near you), what pandemic-era practice is still in use? What was quietly abandoned?' },
        { id: 'li2', prompt: 'How much of a job gets done through "goodwill above contract"? When that goodwill is withdrawn, what does the employer owe?' },
        { id: 'li3', prompt: 'If a government minister had to pick ONE practice from the pandemic to protect in law, which should it be — and why?' },
      ],
    },
    {
      kind: 'vocab', title: 'Key vocabulary', intro: '10 B2+ items.',
      items: [
        { id: 'v1', word: 'to bed down',          pos: 'phrasal-verb', translation: 'Consolidarse, asentarse.', example: 'Three practices have genuinely bedded down.', definition: 'to become a stable, durable part of a system' },
        { id: 'v2', word: 'to tail off',          pos: 'phrasal-verb', translation: 'Desaparecer gradualmente.', example: 'Everything else has tailed off.', definition: 'to decline slowly to nothing' },
        { id: 'v3', word: 'asynchronous content',  pos: 'noun', translation: 'Contenido asincrónico.', example: 'Asynchronous content as a default scaffold.', definition: 'content students access on their own time, not live' },
        { id: 'v4', word: 'to walk (something) back', pos: 'phrasal-verb', translation: 'Revertir, dar marcha atrás.', example: 'A significant cohort of teachers has walked back their unpaid hours.', definition: 'to withdraw a previous commitment' },
        { id: 'v5', word: 'the goodwill cushion',  pos: 'noun', translation: 'El colchón de buena voluntad.', example: 'The system runs with less goodwill cushion than it did in 2019.', definition: 'the unpaid extra work people do out of loyalty, which absorbs system shortfalls' },
        { id: 'v6', word: 'a hidden subsidy',       pos: 'noun', translation: 'Un subsidio oculto.', example: 'The unpaid cushion was always a hidden subsidy.', definition: 'an unrecognised transfer of value, usually from workers to the system' },
        { id: 'v7', word: 'a long-overdue price signal', pos: 'phrase', translation: 'Una señal de precio largamente postergada.', example: 'Its removal is a long-overdue price signal.', definition: 'a market or social indicator that forces a correction that should have come earlier' },
        { id: 'v8', word: 'narrower but more honest', pos: 'phrase', translation: 'Más acotado, pero más honesto.', example: 'I want to be narrow on purpose.', definition: 'B2+ reframe — reducing the scope of a claim to raise its credibility' },
        { id: 'v9', word: 'comfortable framing',    pos: 'noun', translation: 'Un enfoque cómodo / una narrativa fácil.', example: 'Mostly comfortable framing on top of that uncomfortable number.', definition: 'a version of events written to avoid the harder implications' },
        { id: 'v10', word: 'a pandemic casualty / a legacy', pos: 'noun', translation: 'Una víctima de la pandemia / un legado.', example: 'A pandemic casualty — or a legacy.', definition: 'two competing frames for what the pandemic left behind' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: 'If a practice "beds down", it…',
          options: [{ id: 'a', text: 'is studied by experts' },
{ id: 'b', text: 'is abandoned overnight' },
{ id: 'c', text: 'becomes a stable habit' }
          ],
          correct: 'c', explain: 'Elena says three practices "have genuinely bedded down". The opposite is "tailed off".' },
        { kind: 'mcq', id: 'vq2', prompt: '"The goodwill cushion" refers to…',
          options: [{ id: 'a', text: 'the unpaid work that keeps a system going' },
{ id: 'b', text: 'the extra pay for working at the weekend' },
{ id: 'c', text: 'the new furniture in the teachers\' room' }
          ],
          correct: 'a', explain: 'Elena talks about "unpaid hours" and calls them "a hidden subsidy".' },
        { kind: 'mcq', id: 'vq3', prompt: '"Comfortable framing" means…',
          options: [{ id: 'a', text: 'a nice frame around an old photo' },
{ id: 'b', text: 'a classroom with softer chairs' },
{ id: 'c', text: 'a story that avoids the hard part' }
          ],
          correct: 'c', explain: 'Elena says it sits "on top of that uncomfortable number", so it hides the real problem.' },
      ],
    },
    {
      kind: 'prediction', title: 'What will you hear?', intro: 'Guess.',
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'Elena\'s answer to "what survived" will be…',
          options: [
            { id: 'a', text: 'narrow and specific — three practices, named' },
            { id: 'b', text: '"nothing — everything was abandoned"' },
            { id: 'c', text: '"everything — education is transformed"' }
          ],
          correct: 'a', explain: 'She explicitly chooses the narrow answer.' },
        { kind: 'mcq', id: 'p2', prompt: 'When Omar reframes the third item as "a loss, not a legacy", Elena will…',
          options: [
            { id: 'a', text: 'accept the full point and reverse her view' },
            { id: 'b', text: 'concede partially, then reframe it as a long-overdue price signal' },
            { id: 'c', text: 'refuse to answer' }
          ],
          correct: 'b', explain: 'Listen for "Granted": she accepts that it is a loss, and then explains why it had to happen.' },
      ],
    },
    {
      kind: 'gist', title: 'Listen for the big picture', intro: 'First listen.',
      listenFor: ['The three practices Elena names', 'The third, uncomfortable one', 'Her reframe of "loss" as "price signal"'],
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'Which THREE practices does Elena say actually survived?',
          options: [
            { id: 'a', text: 'online tests, remote schooling and flipped classrooms' },
            { id: 'b', text: 'recorded lessons, short messages and less unpaid work' },
            { id: 'c', text: 'more homework, longer days and two groups per day' }
          ],
          correct: 'b', explain: 'Elena counts them: asynchronous content, contact with parents and fewer unpaid hours.' },
        { kind: 'mcq', id: 'g2', prompt: 'The "quiet renegotiation of parent-teacher contact" means…',
          options: [
            { id: 'a', text: 'parents now attend every class' },
            { id: 'b', text: 'the contact has been abolished' },
            { id: 'c', text: 'short messages replaced meetings' }
          ],
          correct: 'c', explain: 'Elena says "The weekly short message replaced the termly long meeting."' },
        { kind: 'true-false', id: 'g3', prompt: 'Elena says the third item (teachers walking back unpaid hours) is uncomfortable but is a long-overdue price signal, not a pandemic casualty.',
          correct: 'T', explain: 'Verbatim reframe.' },
        { kind: 'mcq', id: 'g4', prompt: 'Her overall conclusion is that the "transformation" talk is…',
          options: [
            { id: 'a', text: 'fully correct and well supported by data' },
            { id: 'b', text: 'a pleasant story that hides a funding gap' },
            { id: 'c', text: 'too pessimistic about what schools achieved' }
          ],
          correct: 'b', explain: 'Elena calls it "mostly comfortable framing on top of that uncomfortable number".' },
      ],
      allowTranscript: false,
    },
    {
      kind: 'detail', title: 'Listen for the details', intro: 'Second listen.', allowTranscript: true,
      questions: [
        { kind: 'gap-fill', id: 'd1', sentence: 'In roughly ___ of secondary schools Elena tracks, the lecture is now pre-recorded.',
          answers: ['a third'], alts: [['one third', '1/3']], hint: 'A fraction.' },
        { kind: 'mcq', id: 'd2', prompt: 'Elena says class time is now used for…',
          options: [
            { id: 'a', text: 'extra tests and exam practice' },
            { id: 'b', text: 'the parts that are really hard' },
            { id: 'c', text: 'silent reading and homework' }
          ],
          correct: 'b', explain: 'Elena lists "the question, the mistake, the stuck student".' },
        { kind: 'gap-fill', id: 'd3', sentence: 'Parents are no longer surprised by a child\'s results in ___.',
          answers: ['July'], hint: 'End-of-year month in the northern hemisphere.' },
        { kind: 'true-false', id: 'd4', prompt: 'Elena says the pandemic made the gap between the contractual job and the actual job visible.',
          correct: 'T', explain: 'Verbatim.' },
        { kind: 'mcq', id: 'd5', prompt: 'When Elena says "we were running a programme the budget never properly paid for", she is making…',
          options: [
            { id: 'a', text: 'presenting it as a funding problem, not a teacher problem' },
            { id: 'b', text: 'claiming that teachers were paid too much for their work' },
            { id: 'c', text: 'making a joke about how badly schools manage their money' }
          ],
          correct: 'a', explain: 'She calls the change "a long-overdue price signal", so the budget is at fault, not the teachers.' },
        { kind: 'gap-fill', id: 'd6', sentence: 'In the schools Elena tracks, pre-recorded lectures are now the default in about ___ of secondary schools.',
          answers: ['a third'], alts: [['one third']], hint: 'The exact fraction Elena cites.' },
      ],
    },
    {
      kind: 'language-awareness', title: 'Notice these expressions', intro: 'Five expressions from the conversation that you can reuse.',
      chunks: [
        { id: 'c1', chunk: 'I want to be narrow on purpose', category: 'discourse-marker', gloss: 'Quiero ser acotada/o a propósito.', example: 'I want to be narrow on purpose.', notice: 'B2+ credibility move. Pre-empts the "you\'re being modest" counter by claiming narrowness as a deliberate choice.' },
        { id: 'c2', chunk: 'to bed down / to tail off / to walk back', category: 'phrasal-verb', gloss: 'Consolidarse / desaparecer gradualmente / dar marcha atrás.', example: 'Three practices have bedded down. Everything else has tailed off. A cohort has walked back their unpaid hours.', notice: 'Three high-density B2+ institutional phrasal verbs. All figurative; all usable in professional and academic register.' },
        {
          id:       'c3',
          chunk:    'granted, and it probably IS X. But if you believe…, then Y',
          category: 'discourse-marker',
          gloss:    'Reconozco que probablemente SEA X. Pero si uno cree… entonces Y.',
          example:  'Granted, and it probably IS a loss for the system. But if you believe the unpaid cushion was always a hidden subsidy, then its removal is a price signal.',
          notice:   'B2+ deep concession. Fully concedes the surface point, then builds an alternative frame underneath.',
        },
        { id: 'c4', chunk: 'what the number is telling us is', category: 'collocation', gloss: 'Lo que el número nos está diciendo es…', example: 'What the number is telling us is that we were running a programme the budget never properly paid for.', notice: 'B2+ data-attribution. Lets you build an interpretation while keeping evidence in the foreground.' },
        { id: 'c5', chunk: 'comfortable framing on top of an uncomfortable number', category: 'collocation', gloss: 'Un enfoque cómodo encima de un número incómodo.', example: 'Mostly comfortable framing on top of that uncomfortable number.', notice: 'B2+ metaphor-as-analysis. Two abstract nouns in tension — classic C1-adjacent register.' },
      ],
    },
    {
      kind: 'controlled-practice', title: 'Guided practice', intro: 'Use the expressions from Step 6 in short tasks.',
      activities: [
        { kind: 'mcq', id: 'cp1', prompt: 'Which sentence uses "bed down" correctly?',
          options: [
            { id: 'a', text: 'The new workflow has bedded a bed.' },
            { id: 'b', text: 'The new workflow has bedded off.' },
            { id: 'c', text: 'The new workflow has bedded down.' }
          ],
          correct: 'c', explain: '"Bed down" takes no object here: the new way of working becomes normal.' },
        { kind: 'gap-fill', id: 'cp2', sentence: 'The initial excitement about the pilot programme ___ off within the first year.',
          answers: ['tailed'], hint: 'Gradual decline.' },
        { kind: 'mcq', id: 'cp3', prompt: 'Which sentence uses "walk back" correctly?',
          options: [
            { id: 'a', text: 'The minister walked back the rain.' },
            { id: 'b', text: 'The minister walked back her promise within a week.' },
            { id: 'c', text: 'The minister walked back the office slowly.' }
          ],
          correct: 'b', explain: 'Walk back = reverse a public position.' },
        { kind: 'gap-fill', id: 'cp4', sentence: 'Granted, the change is uncomfortable. But ___ you believe the old system was unfair, the discomfort is the point.',
          answers: ['if'], hint: 'B2+ conditional reframe.' },
        { kind: 'mcq', id: 'cp5', prompt: 'Which sentence uses "the number is telling us" correctly?',
          options: [
            { id: 'a', text: 'What the number is telling us is that the test was too small.' },
            { id: 'b', text: 'The number is telling us about the weather for the weekend.' },
            { id: 'c', text: 'The number is telling us a story on the phone every night.' }
          ],
          correct: 'a', explain: 'The phrase introduces your interpretation of the data, after "is that".' },
        { kind: 'gap-fill', id: 'cp6', sentence: 'The transformation narrative is mostly ___ framing on top of an uncomfortable number.',
          answers: ['comfortable'], hint: 'The word that contrasts with "uncomfortable".' },
        { kind: 'mcq', id: 'cp7', prompt: 'Which linker signals a deep concession?',
          options: [{ id: 'a', text: 'in particular, it is…' },
{ id: 'b', text: 'furthermore, it is…' },
{ id: 'c', text: 'granted, it probably is…' }
          ],
          correct: 'c', explain: 'Elena uses it to accept that the change probably IS a loss, before she gives her view.' },
      ],
    },
    {
      kind: 'production', title: 'Now you',
      intro: '2 minutes speaking or 150 words writing.',
      mode: 'speaking',
      prompt: 'Think of a crisis-era change your workplace, school, or community adopted (any crisis — pandemic, financial, political). List what has BEDDED DOWN, what has TAILED OFF, and what the people involved have WALKED BACK. Then — in the spirit of Elena\'s third item — name one "price signal" the crisis exposed that is still not being addressed. Use at least two phrasal verbs from the lesson and one deep concession.',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minSeconds: 120,
    },
  ],
};
