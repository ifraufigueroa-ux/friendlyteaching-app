// Friendlistenings® — B2+ · The passenger in 14A
//
// Two flight attendants debrief in the crew hotel in Denver, two hours
// after an unscheduled divert. Nadia (senior purser, 12 years in) and
// Kai (junior, 8 months in) walk through a mid-flight medical event:
// a male passenger in his early 60s went unresponsive at cruise; they
// paged for medical assistance, a doctor on board came forward, they
// ran the AED, started CPR, Medlink on the ground backed them, and
// the captain diverted to Denver. Paramedics met the aircraft; the
// passenger was conscious again as he was wheeled off.
//
// Register is natural B2+ professional debrief — narrative past with
// past perfect and past continuous contrasts, cleft structures
// ("What struck me was…", "It wasn't until he came round that…"),
// softening inversion ("Not once did I feel you were out of your
// depth"), phrasal verbs anchored to the scene (take over, come
// round, hold it together, kick in, step up, run through, call it in),
// and the measured hedging a senior uses to debrief without
// crushing — "by any stretch", "to be perfectly honest", "if I'm
// being candid".
//
// 8-step arc, ~45–50 min slot:
//   1. Lead-in    · 4 min  — "when have you had to perform under pressure?"
//   2. Vocab      · 8 min  — 9 chunks (aviation medical + transferable)
//   3. Prediction · 3 min  — what will the senior's verdict be?
//   4. Gist       · 6 min  — what happened + overall outcome
//   5. Detail     · 11 min — seat, timing, doctor, divert, handoff
//   6. Awareness  · 6 min  — 6 B2+ chunks for high-stakes debriefs
//   7. Controlled · 5 min  — reuse the chunks
//   8. Production · 6 min  — 75-sec speaking: your own under-pressure moment

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB2PlusCabinCrewMedicalEmergency: FLLesson = {
  id:           'b2plus-cabin-crew-medical-emergency',
  title:        'The passenger in 14A',
  subtitle:     'Two cabin crew debrief after a mid-flight medical divert',
  level:        'B2+',
  topic:        'In-flight medical emergency · divert · narrative past with cleft + inversion · professional hedging',
  scenario:     'Nadia (senior purser, 12 years in) and Kai (junior cabin crew, 8 months in) sit in the crew hotel lobby in Denver, two hours after an unscheduled divert for a passenger who went unresponsive at cruise.',
  estimatedMin: 50,
  tags:         ['aviation', 'cabin-crew', 'medical', 'divert', 'narrative-past', 'cleft', 'phrasal-verbs', 'professional-debrief'],
  createdAt:    '2026-12-10',

  cover: {
    accent: '#0F766E',
    emoji:  '✈️',
  },

  audio: {
    durationSec: 215,
    speed:       0.95,
    speakers: [
      {
        id: 'nadia', displayName: 'Nadia', accent: 'US', gender: 'f',
        suggestedVoice: { voiceId: '21m00Tcm4TlvDq8ikWAM', name: 'Rachel', note: 'ElevenLabs · calm reflective US female — top-tier natural delivery (proved on b2-law-firm-mediation-briefing and b2plus-ai-agent-breach-debrief). Reads as a senior purser twelve years in, composed, mentor-ish, authoritative without being cold. Chosen for non-synthetic feel over Matilda.' },
      },
      {
        id: 'kai', displayName: 'Kai', accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'TxGEqnHWrfWFTfGW9XjX', name: 'Josh', note: 'ElevenLabs · young US male, mid-20s — bright, casual delivery proved natural across b1-bakery-catch-up / a2-restaurant-casa-verde / b1-first-week-new-job. Reads as junior cabin crew eight months in, composed but still slightly keyed-up as he replays the close call. Chosen for non-synthetic feel over Antoni (which read synthetic on b1-datacenter-town-meeting re-bake).' },
      },
    ],
    script: [
      { speakerId: 'nadia', approxStartSec:   0, text: 'Before you go up to your room — sit for a minute. I want to walk through it with you while it\'s still fresh. You held it together up there. By any stretch of the word, you did.' },
      { speakerId: 'kai',   approxStartSec:  13, text: 'Honestly? It didn\'t feel like that at the time. When I did the drink pass on the right side and saw him slumped against the window — I froze for maybe two seconds before anything useful came out of my mouth.' },
      { speakerId: 'nadia', approxStartSec:  29, text: 'Two seconds is nothing. What I saw from the galley was you crouching down, trying to rouse him, then stepping out into the aisle and calling me on the interphone with a seat number and a status. That\'s the sequence. That\'s exactly what we train.' },
      { speakerId: 'kai',   approxStartSec:  47, text: 'I remember saying "14A, unresponsive, not breathing normally." I don\'t remember deciding to say it like that. It just came out.' },
      { speakerId: 'nadia', approxStartSec:  58, text: 'Which is what training is for. It kicks in before the thinking does. Now — the PA. Who made the call to page for medical assistance?' },
      { speakerId: 'kai',   approxStartSec:  69, text: 'You did. I\'d have fumbled the wording. You said it twice, calm, no drama, and the doctor was on her feet by the second announcement.' },
      { speakerId: 'nadia', approxStartSec:  80, text: 'Dr. Reeves. Second row of economy, travelling with her daughter. Credentials checked, hands clean, took over the primary survey like she\'d done it a hundred times — because she had. What struck me was how quickly she downgraded my anxiety by just being there and being competent.' },
      { speakerId: 'kai',   approxStartSec: 101, text: 'And the AED. That was my job and I was terrified I\'d mess up the pad placement.' },
      { speakerId: 'nadia', approxStartSec: 110, text: 'You didn\'t. You exposed the chest, you dried the skin, you placed the pads where the picture told you to place them, you stood clear when the device said stand clear. The device did its job. You did yours.' },
      { speakerId: 'kai',   approxStartSec: 127, text: 'It didn\'t advise a shock, right? I keep second-guessing that — like, did I attach it wrong?' },
      { speakerId: 'nadia', approxStartSec: 136, text: 'No. He was in a rhythm the AED couldn\'t shock — that\'s a clinical call the machine makes, not a judgement on your technique. Dr. Reeves started compressions, you swapped in at the two-minute mark, and he came round about four cycles later. That\'s the version the ground doctor will see in the report.' },
      { speakerId: 'kai',   approxStartSec: 159, text: 'And the divert — was that Medlink or the captain?' },
      { speakerId: 'nadia', approxStartSec: 165, text: 'The captain called it, on Medlink\'s advice. By the time we had a stable airway and a pulse, Denver was the nearest field that could take us with a trauma center five minutes from the gate. Had the captain not diverted when he did, we\'d be having a very different conversation now. If I\'m being candid — that was the single most important decision of the whole event, and none of it was ours.' },
      { speakerId: 'kai',   approxStartSec: 194, text: 'The handoff on the ground was a blur. Paramedics up the airstairs, he was talking by then.' },
      { speakerId: 'nadia', approxStartSec: 203, text: 'He was. Which is the outcome we wanted. Not once did I feel you were out of your depth, Kai. Write up your account tonight while you can still see it. Facts, times, what the AED said. No opinions, no "I should have". That\'s for next time. Tonight you rest.' },
    ],
  },

  steps: [
    // ─── Step 1 · Lead-in ─────────────────────────────────────
    {
      kind:      'lead-in',
      title:     'Before we start',
      intro:     'Cabin crew spend most of their working lives on the small, safe things — a drink pass, a seatbelt check — and a tiny slice of it on the moments when every second counts. In today\'s audio two flight attendants debrief in a crew hotel, two hours after a mid-flight medical emergency forced an unscheduled landing.',
      hookEmoji: '✈️',
      openQuestions: [
        { id: 'li1', prompt: 'Think of a moment at work (or studying, flying, driving, parenting) when something went wrong and you had to act in seconds. What was the sequence — what did you do first, second, third?' },
        { id: 'li2', prompt: 'In your field, what is the one piece of training you now rely on without thinking about it? Give an example.' },
        { id: 'li3', prompt: 'When a senior colleague debriefs a junior, what makes the debrief useful rather than crushing?', hint: 'Notice what Nadia does BEFORE she gives any critique.' },
      ],
    },

    // ─── Step 2 · Vocab ───────────────────────────────────────
    {
      kind:  'vocab',
      title: 'Key vocabulary',
      intro: 'Nine chunks you\'ll hear — mixing cabin-crew / medical collocations with the kind of hedging a senior professional uses during a high-stakes debrief. Most of these transfer out of aviation.',
      items: [
        { id: 'v1', word: 'unresponsive',           pos: 'adjective',    translation: 'Inconsciente / que no responde a estímulos — término clínico estándar en una llamada de emergencia.',                                              example: '"14A, unresponsive, not breathing normally."',                                   definition: 'not reacting to voice or touch — the standard clinical word for "not awake and not responding"' },
        { id: 'v2', word: 'to come round',          pos: 'phrasal-verb', translation: 'Volver en sí / recuperar la conciencia tras un desmayo o paro.',                                                                                  example: '"He came round about four cycles later."',                                       definition: 'to regain consciousness after fainting or being unconscious' },
        { id: 'v3', word: 'to take over',           pos: 'phrasal-verb', translation: 'Hacerse cargo / asumir el mando de una tarea en curso.',                                                                                           example: '"Dr. Reeves… took over the primary survey like she\'d done it a hundred times."', definition: 'to assume control of a task someone else had started' },
        { id: 'v4', word: 'to hold it together',    pos: 'phrase',       translation: 'Mantener la compostura / no desarmarse bajo presión. Transferible a cualquier situación emocional difícil.',                                      example: '"You held it together up there. By any stretch of the word, you did."',          definition: 'to keep your composure and keep functioning under emotional pressure' },
        { id: 'v5', word: 'to kick in',             pos: 'phrasal-verb', translation: 'Activarse / empezar a surtir efecto. Se usa con medicamentos, entrenamiento, instinto, adrenalina.',                                               example: '"It kicks in before the thinking does."',                                        definition: 'to start to take effect, often suddenly and automatically' },
        { id: 'v6', word: 'to page / to page for',  pos: 'verb',         translation: 'Llamar públicamente a alguien por un sistema de megafonía (PA). En aviación: "hacer un llamado" por el PA.',                                       example: '"Who made the call to page for medical assistance?"',                            definition: 'to call for someone over a loudspeaker or PA system' },
        { id: 'v7', word: 'to divert',              pos: 'verb',         translation: 'Desviar el vuelo a un aeropuerto distinto del previsto (por emergencia, clima, técnica).',                                                         example: '"Had the captain not diverted when he did…"',                                    definition: '(aviation) to redirect a flight to an airport other than the planned destination' },
        { id: 'v8', word: 'by any stretch',         pos: 'phrase',       translation: 'Por ningún lado / ni por aproximación. Frase hecha para enfatizar una valoración en absoluto; no literal, transferible fuera de aviación.',        example: '"You held it together up there. By any stretch of the word, you did."',          definition: 'under any reasonable interpretation — used to reinforce a positive or negative judgement' },
        { id: 'v9', word: 'out of your depth',      pos: 'idiom',        translation: 'Superado / fuera de tu nivel — en una situación para la que no tienes las herramientas.',                                                           example: '"Not once did I feel you were out of your depth."',                              definition: 'in a situation that exceeds your skill or experience' },
      ],
      quiz: [
        {
          kind: 'mcq',
          id: 'vq1',
          prompt: 'A passenger is described as "unresponsive". This most likely means…',
          options: [
            { id: 'a', text: 'they will not react to voice or touch.' },
            { id: 'b', text: 'they are using headphones and can\'t hear the crew.' },
            { id: 'c', text: 'they are angry and refusing to answer questions.' }
          ],
          correct: 'a',
          explain: '"Unresponsive" is the standard clinical word for "not reacting to any stimulus" — used on medical calls precisely because it is unambiguous.',
        },
        {
          kind: 'mcq',
          id: 'vq2',
          prompt: '"He came round about four cycles later." Here, "came round" means…',
          options: [
            { id: 'a', text: 'he regained consciousness.' },
            { id: 'b', text: 'he walked around the cabin.' },
            { id: 'c', text: 'he changed his opinion.' }
          ],
          correct: 'a',
          explain: '"Come round" (sometimes "come to") = regain consciousness after fainting, anaesthesia, or a cardiac event.',
        },
        {
          kind: 'mcq',
          id: 'vq3',
          prompt: 'Which sentence uses "by any stretch" correctly?',
          options: [
            { id: 'a', text: 'The flight from Denver was by any stretch three hours long.' },
            { id: 'b', text: 'By any stretch, could you please pass me the salt?' },
            { id: 'c', text: 'He is, by any stretch, one of our most reliable engineers.' }
          ],
          correct: 'c',
          explain: '"By any stretch" intensifies an evaluation. It does not mean "approximately" and it does not fit polite requests or neutral measurements.',
        },
        {
          kind: 'mcq',
          id: 'vq4',
          prompt: 'In a high-pressure moment, your training "kicks in". This means…',
          options: [
            { id: 'a', text: 'it starts to work before you have time to think.' },
            { id: 'b', text: 'it makes you react in a very emotional way.' },
            { id: 'c', text: 'it stops working because of the pressure.' }
          ],
          correct: 'a',
          explain: '"Kick in" = start to take effect, often suddenly. Common with training, medication, adrenaline, instincts.',
        },
      ],
    },

    // ─── Step 3 · Prediction ─────────────────────────────────
    {
      kind:  'prediction',
      title: 'What will you hear?',
      intro: 'Two cabin crew, just off a flight that was diverted for a medical emergency. Nadia is the senior; Kai is eight months into the job. They\'re in a hotel lobby in Denver.',
      questions: [
        {
          kind: 'mcq',
          id: 'p1',
          prompt: 'How will Nadia most likely open the debrief?',
          options: [
            { id: 'a', text: 'By listing every mistake Kai made during the emergency.' },
            { id: 'b', text: 'By blaming the captain for diverting instead of continuing.' },
            { id: 'c', text: 'By telling Kai he held it together, before walking through the sequence.' }
          ],
          correct: 'c',
        },
        {
          kind: 'mcq',
          id: 'p2',
          prompt: 'Who will probably take over the clinical care of the passenger on board?',
          options: [
            { id: 'a', text: 'The captain, by leaving the flight deck.' },
            { id: 'b', text: 'A doctor from among the passengers.' },
            { id: 'c', text: 'Kai, because he was closest when it started.' }
          ],
          correct: 'b',
        },
        {
          kind: 'mcq',
          id: 'p3',
          prompt: 'What will probably be Nadia\'s overall verdict on Kai\'s performance?',
          options: [
            { id: 'a', text: 'He was out of his depth and should not have been on the flight.' },
            { id: 'b', text: 'He did what his training trained him to do, and the outcome is what they wanted.' },
            { id: 'c', text: 'It\'s too early to say — she wants a supervisor to review the recording first.' }
          ],
          correct: 'b',
        },
      ],
    },

    // ─── Step 4 · Gist ───────────────────────────────────────
    {
      kind:      'gist',
      title:     'Listen for the gist',
      intro:     'Listen to the debrief ONCE. Catch the shape of what happened — the detail comes next.',
      listenFor: [
        'The sequence of who did what — who found the passenger, who paged, who ran the AED',
        'Whether a doctor came forward and what she did',
        'Who made the decision to divert, and why that mattered',
      ],
      allowTranscript: false,
      questions: [
        {
          kind: 'mcq',
          id: 'g1',
          prompt: 'What is the outcome by the end of the debrief?',
          options: [
            { id: 'a', text: 'The passenger did not survive the event and the handoff was to a mortician.' },
            { id: 'b', text: 'The flight continued to its original destination after the passenger stabilised.' },
            { id: 'c', text: 'The passenger regained consciousness and was talking by the time paramedics reached the aircraft.' },
            { id: 'd', text: 'The captain chose not to divert and the passenger was treated on the ground at destination.' }
          ],
          correct: 'c', explain: 'Kai says "he was talking by then", when the paramedics came up the airstairs.',
        },
        {
          kind: 'mcq',
          id: 'g2',
          prompt: 'According to Nadia, who made the decision to divert the aircraft?',
          options: [
            { id: 'a', text: 'Nadia herself, after consulting the first officer.' },
            { id: 'b', text: 'The captain, acting on Medlink\'s advice.' },
            { id: 'c', text: 'Kai, because he was managing the patient at that moment.' },
            { id: 'd', text: 'Dr. Reeves, the passenger who volunteered as a doctor.' }
          ],
          correct: 'b', explain: 'Nadia says "The captain called it, on Medlink\'s advice."',
        },
        {
          kind:    'true-false',
          id:      'g3',
          prompt:  'Nadia finishes the debrief by criticising Kai\'s technique with the AED.',
          correct: 'F',
          explain: 'She explicitly tells him he did his job, that the AED did its job, and that "not once did I feel you were out of your depth".',
        },
      ],
    },

    // ─── Step 5 · Detail ─────────────────────────────────────
    {
      kind:             'detail',
      title:            'Listen for detail',
      intro:            'Now listen again, pausing where you need to. The transcript is available on this pass.',
      allowTranscript:  true,
      questions: [
        {
          kind:     'gap-fill',
          id:       'd1',
          sentence: 'Kai gives three pieces of information on the interphone: the seat ("___"), that the passenger is unresponsive, and that he is not breathing normally.',
          answers:  ['14A'],
          alts:     [['fourteen A', 'fourteen a']],
        },
        {
          kind: 'mcq',
          id: 'd2',
          prompt: 'Kai says he "froze for maybe two seconds" before he spoke. How does Nadia respond to that?',
          options: [
            { id: 'a', text: 'She says two seconds is nothing and praises what he did next.' },
            { id: 'b', text: 'She doesn\'t respond and changes the subject to the AED.' },
            { id: 'c', text: 'She asks him to mention it in his report as a weakness.' },
            { id: 'd', text: 'She says it is a serious lapse and he should reflect on it.' }
          ],
          correct: 'a', explain: 'Nadia says "Two seconds is nothing" and lists the correct steps he followed.',
        },
        {
          kind: 'mcq',
          id: 'd3',
          prompt: 'Who made the PA announcement calling for medical assistance?',
          options: [
            { id: 'a', text: 'Kai, from the galley interphone.' },
            { id: 'b', text: 'Nadia, who said it twice, calmly.' },
            { id: 'c', text: 'Dr. Reeves, before she identified herself.' },
            { id: 'd', text: 'The captain, from the flight deck.' }
          ],
          correct: 'b', explain: 'Kai tells Nadia "You did", and adds "You said it twice, calm, no drama."',
        },
        {
          kind:     'gap-fill',
          id:       'd4',
          sentence: 'The doctor who volunteered is Dr. ___, travelling with her ___.',
          answers:  ['Reeves', 'daughter'],
        },
        {
          kind: 'mcq',
          id: 'd5',
          prompt: 'Why did the AED NOT deliver a shock?',
          options: [
            { id: 'a', text: 'Dr. Reeves asked Kai to turn the device off before it analysed.' },
            { id: 'b', text: 'Kai placed the pads in the wrong position, so the device could not analyse the rhythm.' },
            { id: 'c', text: 'The device decided the passenger\'s heart rhythm was one it could not shock — a clinical call the machine makes.' },
            { id: 'd', text: 'The batteries in the aircraft AED had expired that morning.' }
          ],
          correct: 'c', explain: 'Nadia says "He was in a rhythm the AED couldn\'t shock". Kai placed the pads correctly.',
        },
        {
          kind: 'mcq',
          id: 'd6',
          prompt: 'How long after the AED cycle did the passenger come round?',
          options: [
            { id: 'a', text: 'Immediately, on the first shock.' },
            { id: 'b', text: 'Only after landing, in the ambulance.' },
            { id: 'c', text: 'Roughly twenty seconds later.' },
            { id: 'd', text: 'Around four cycles of chest compressions later.' }
          ],
          correct: 'd', explain: 'Nadia says "he came round about four cycles later", after the compressions started.',
        },
        {
          kind:    'true-false',
          id:      'd7',
          prompt:  'Nadia believes the captain\'s decision to divert was the single most important decision of the whole event.',
          correct: 'T',
          explain: '"That was the single most important decision of the whole event, and none of it was ours." She explicitly singles it out as the event-defining call.',
        },
        {
          kind:     'gap-fill',
          id:       'd8',
          sentence: 'Nadia tells Kai to write up his account tonight: facts, times, what the AED said — no opinions, no "I ___ have".',
          answers:  ['should'],
          hint:     'A specific self-criticism verb Nadia wants OUT of tonight\'s report.',
        },
      ],
    },

    // ─── Step 6 · Language Awareness ─────────────────────────
    {
      kind:  'language-awareness',
      title: 'Notice these expressions',
      intro: 'Six B2+ chunks that do the heavy lifting in any high-stakes professional debrief — not just cabin crew. Each one lifts cleanly into a medical, legal, operational or incident post-mortem at work.',
      chunks: [
        {
          id:       'c1',
          chunk:    'to walk through it (while it\'s still fresh)',
          category: 'collocation',
          gloss:    'Repasarlo paso a paso (mientras todavía está fresco en la memoria)',
          example:  '"I want to walk through it with you while it\'s still fresh."',
          notice:   'Classic opener for the GOOD kind of debrief. Instead of accusing, the senior proposes to retrace the sequence together. The "while it\'s still fresh" lines up perfectly with what sports psychology calls the hot debrief — within minutes/hours of the event.',
        },
        {
          id:       'c2',
          chunk:    'What struck me was + clause',
          category: 'grammar-pattern',
          gloss:    'Lo que me impactó / lo que me llamó la atención fue que…',
          example:  '"What struck me was how quickly she downgraded my anxiety by just being there and being competent."',
          notice:   'Cleft construction (it-cleft / what-cleft). Pulls one feature of the event into focus without raising the volume. Very useful in debriefs because it signals "of all the things, THIS one is what I want you to notice".',
        },
        {
          id:       'c3',
          chunk:    'X kicks in before Y does',
          category: 'phrasal-verb',
          gloss:    'X se activa antes que Y (entrenamiento antes que pensamiento, instinto antes que razón)',
          example:  '"Training kicks in before the thinking does."',
          notice:   'Compact way to say "the automatic response beat the conscious response to the punch". Widely transferable — you can say the same of medication, caffeine, adrenaline, muscle memory.',
        },
        {
          id:       'c4',
          chunk:    'Had X not Y, we\'d be having a very different conversation now',
          category: 'grammar-pattern',
          gloss:    'Si X no hubiera Y, ahora estaríamos teniendo una conversación muy distinta',
          example:  '"Had the captain not diverted when he did, we\'d be having a very different conversation now."',
          notice:   'Inverted third-conditional with no "if". Dramatic counterfactual — paints the version of events that didn\'t happen. The inversion is more formal / debrief-y than the standard "If the captain hadn\'t diverted…".',
        },
        {
          id:       'c5',
          chunk:    'If I\'m being candid, …',
          category: 'discourse-marker',
          gloss:    'Si soy sincero / con sinceridad',
          example:  '"If I\'m being candid — that was the single most important decision of the whole event."',
          notice:   'Signals that the next clause is a stronger, more personal opinion than what came before. Softer than "to be brutally honest"; more weighted than "honestly". Use sparingly — it earns attention precisely because it\'s rare.',
        },
        {
          id:       'c6',
          chunk:    'Not once did I feel + clause',
          category: 'grammar-pattern',
          gloss:    'Ni una sola vez sentí que… (negación con inversión para énfasis)',
          example:  '"Not once did I feel you were out of your depth, Kai."',
          notice:   'Negative adverb + inversion. The structure is: NEGATIVE ADVERBIAL + AUX + SUBJECT + VERB. Common slots: "Not once did he…", "Rarely have I seen…", "At no point were we…". Reserve it for landing a strong positive judgement — it draws every ear in the room.',
        },
      ],
    },

    // ─── Step 7 · Controlled Practice ────────────────────────
    {
      kind:  'controlled-practice',
      title: 'Guided practice',
      intro: 'Use the chunks from the previous step to complete these.',
      activities: [
        {
          kind: 'mcq',
          id: 'cp1',
          prompt: 'A senior nurse at the end of a difficult shift wants to debrief a junior on a difficult patient. The most natural B2+ opener is…',
          options: [
            { id: 'a', text: '"Tell me everything that you did wrong today, from the start."' },
            { id: 'b', text: '"Before you go — sit for a minute. Let\'s walk through it."' },
            { id: 'c', text: '"I will write the incident report myself, so you can go now."' }
          ],
          correct: 'b',
          explain: 'Compare directly with Nadia\'s opening. The invitation to walk through it together, while it\'s still fresh, is the hallmark of a constructive debrief.',
        },
        {
          kind:     'gap-fill',
          id:       'cp2',
          sentence: '"___ ___ me was how the entire team swapped roles without anyone saying a word — they just… did it."',
          answers:  ['What', 'struck'],
          hint: 'Cleft structure. Start with a question word, then the past form of a verb that means "impressed".',
        },
        {
          kind:     'gap-fill',
          id:       'cp3',
          sentence: 'In a real emergency, you don\'t have time to deliberate — your training ___ ___ before the thinking does.',
          answers:  ['kicks', 'in'],
        },
        {
          kind:     'gap-fill',
          id:       'cp4',
          sentence: '"___ the surgeon ___ intervened when she did, we\'d be having a very different conversation now."',
          answers:  ['Had', 'not'],
          hint:     'Inverted third-conditional without "if".',
        },
        {
          kind: 'mcq',
          id: 'cp5',
          prompt: 'A manager in a post-mortem meeting wants to soften a very personal, strong opinion. The most natural B2+ opener is…',
          options: [
            { id: 'a', text: '"If I\'m being candid, we should never have hired that vendor."' },
            { id: 'b', text: '"To be brutally frank with everyone here, that vendor is useless."' },
            { id: 'c', text: '"To tell you the truth all along, that vendor was a mistake."' }
          ],
          correct: 'a',
          explain: '"If I\'m being candid" is the measured B2+ hedge for a personal, strongly held opinion. The other two either overstate ("brutally frank") or are ungrammatical as openers.',
        },
        {
          kind:     'gap-fill',
          id:       'cp6',
          sentence: 'The senior partner, ending the review on a positive note: "___ ___ did I feel you were out of your depth on this case."',
          answers:  ['Not', 'once'],
          hint:     'Negative-adverb inversion. Reserved for landing a strong POSITIVE judgement.',
        },
      ],
    },

    // ─── Step 8 · Production ─────────────────────────────────
    {
      kind:         'production',
      title:        'Now you',
      intro:        'Pick a moment in your professional life (or in sport, driving, caregiving, studying) where you had to perform under real pressure — or where you watched a colleague do so and had to debrief with them afterwards.',
      mode:         'speaking',
      prompt:       'Record 75 seconds debriefing an imaginary junior colleague about a high-pressure event. Cover: (1) what you want them to retrace, (2) one thing that struck you about their performance, (3) a counterfactual — what would have happened if someone had NOT made the key decision, (4) one personal, strong opinion flagged with hedging, and (5) a closing judgement using negative-adverb inversion. Use at least 4 of: "walk through it while it\'s still fresh", "What struck me was…", "X kicks in before Y does", "Had X not Y, we\'d be having a very different conversation now", "If I\'m being candid…", "Not once did I feel…".',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5', 'c6'],
      minSeconds:   75,
    },
  ],
};
