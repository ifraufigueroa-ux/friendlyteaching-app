// Friendlistenings® — B1+ · We keep losing dock slots
//
// A ~2:30 vendor-sync call. Ryan, Dispatch Operations Director at a
// US third-party logistics (3PL) company in Atlanta, is bleeding
// money on missed delivery appointments. His dispatchers juggle six
// retailer portals by hand (Target, Walmart, Home Depot, Lowe's,
// Kroger, Costco) and nobody sees a reschedule until a driver
// arrives at the dock and gets turned away. Dev, a senior solutions
// consultant at a Network Appointment Schedule (NAS) platform
// vendor, proposes integrating every retailer portal through one
// NAS dashboard: book once, get reschedule alerts automatically,
// and push the appointments straight into Ryan's TMS so dispatch
// sees the live window on the load board.
//
// Register is B1+ with a 3PL / dispatch bent — present perfect
// ("we've already eaten thirty K in detention"), mixed conditional
// ("if we'd rolled this out last quarter, we wouldn't be chasing
// reschedules now"), hedged business framing ("I'm not loving the
// per-appointment fee"), phrasal verbs ("roll something out",
// "walk X back to Y"), and a clean "that's covered" that mirrors
// the TMS lesson's reassurance move.
//
// 8-step arc, ~55-minute slot:
//   1. Lead-in     · 4 min — appointments slip, detention piles up
//   2. Vocab       · 8 min — 8 dispatch / business chunks + 3 checks
//   3. Prediction  · 3 min — how will Dev frame the integration?
//   4. Gist        · 6 min — the single-dashboard proposal
//   5. Detail      · 12 min — portals, alerts, TMS, cutover
//   6. Awareness   · 8 min — 5 B1+ business chunks
//   7. Controlled  · 7 min — reuse the chunks
//   8. Production  · 7 min — 90-sec speaking: your own scheduling call

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB1PlusNasLogisticsUpgrade: FLLesson = {
  id:           'b1plus-nas-logistics-upgrade',
  title:        'We keep losing dock slots',
  subtitle:     'A 3PL needs a single Network Appointment Schedule',
  level:        'B1+',
  topic:        'Network Appointment Schedule (NAS) · dock scheduling · retailer portal integration',
  scenario:     'Ryan runs dispatch ops at a US 3PL. His dispatchers juggle six retailer scheduling portals by hand — Target, Walmart, Home Depot, Lowe\'s, Kroger, Costco — and nobody sees a reschedule until a driver gets turned away at the dock. Detention fees are climbing. Dev proposes integrating every portal through one Network Appointment Schedule (NAS) dashboard: book once, get reschedule alerts automatically, and feed the live appointment windows straight into Ryan\'s TMS.',
  estimatedMin: 55,
  tags:         ['business', 'logistics', 'dispatch', 'NAS', 'appointments', 'mixed-conditional', 'hedging'],
  createdAt:    '2026-11-30',

  cover: {
    accent: '#0369a1',
    emoji:  '📋',
  },

  audio: {
    durationSec: 150,
    speakers: [
      {
        id: 'ryan', displayName: 'Ryan', accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'iP95p4xoKVk53GoZ742B', name: 'Chris', note: 'ElevenLabs · casual conversational US male — easy pace, friendly curiosity. Reads as a mid-career dispatch director who\'s been fielding detention complaints one too many times this quarter.' },
      },
      {
        id: 'dev', displayName: 'Dev', accent: 'IN', gender: 'm',
        suggestedVoice: { voiceId: 'zgqefOY5FPQ3bB7OZTVR', name: 'Niraj', note: 'ElevenLabs · Indian-English male, mid-career consultant — composed, patient, explains without talking down.' },
      },
    ],
    script: [
      { speakerId: 'ryan', approxStartSec:   0, text: 'Dev, thanks. Quick summary: my dispatchers are maxed out. Six retailer portals, every appointment booked by hand, and we only hear about a reschedule when the driver pulls up to the dock. We\'ve already eaten thirty K in detention this quarter.' },
      { speakerId: 'dev',  approxStartSec:  11, text: 'Understood. Before I pitch — out of those six portals, how many push you a real-time alert when a receiver moves your slot?' },
      { speakerId: 'ryan', approxStartSec:  22, text: 'Two of them email us, eventually. The other four, we find out when the driver\'s already on-site burning the clock.' },
      { speakerId: 'dev',  approxStartSec:  32, text: 'Right. What I\'d propose is a single Network Appointment Schedule — one dashboard that talks to all six portals through their APIs. Your dispatchers book once, reschedules push to them in seconds, and the live window feeds straight into your TMS load board.' },
      { speakerId: 'ryan', approxStartSec:  50, text: 'I\'m following, but I\'m not loving the per-appointment fee — if we do eight hundred appointments a week, what does that add up to?' },
      { speakerId: 'dev',  approxStartSec:  61, text: 'Mid four figures a month at your volume. Weigh that against your thirty K per quarter in detention — the maths tends to make itself. We can also cap it with a monthly ceiling.' },
      { speakerId: 'ryan', approxStartSec:  77, text: 'And if a retailer\'s portal goes down — are my dispatchers locked out?' },
      { speakerId: 'dev',  approxStartSec:  83, text: 'That\'s covered. We keep the last known schedule cached in the NAS, and dispatchers can keep working from it. Writes queue until the portal\'s back, then sync automatically. No one is ever blocked.' },
      { speakerId: 'ryan', approxStartSec: 101, text: 'If we\'d rolled this out last quarter, we wouldn\'t be chasing reschedules every single morning now.' },
      { speakerId: 'dev',  approxStartSec: 110, text: 'Probably not. How much downtime can dispatch absorb for the cutover?' },
      { speakerId: 'ryan', approxStartSec: 117, text: 'A weekend works. Dispatch is quiet from Saturday noon. Back live by five AM Monday.' },
      { speakerId: 'dev',  approxStartSec: 126, text: 'Workable. Staged Saturday-Sunday cutover — we test the TMS sync before Monday\'s first load.' },
      { speakerId: 'ryan', approxStartSec: 136, text: 'Good. Put it in a one-pager I can walk back to my CFO. I need it by Wednesday.' },
      { speakerId: 'dev',  approxStartSec: 145, text: 'You\'ll have it by end of Tuesday.' },
    ],
  },

  steps: [
    // ─── Step 1 · Lead-in ─────────────────────────────────────
    {
      kind:      'lead-in',
      title:     'Before we start',
      intro:     'NAS stands for Network Appointment Schedule — the system a 3PL uses to book delivery slots (or "appointments") at every retailer distribution centre it serves. Big retailers run their own portals: Target has one, Walmart has one, Home Depot has one. A NAS platform plugs into all of them at once, so dispatch doesn\'t have to tab between six websites, and a last-minute reschedule from a receiver lands on the dispatcher\'s screen in seconds — not when the driver arrives at the dock.',
      hookEmoji: '📋',
      openQuestions: [
        { id: 'li1', prompt: 'Think of the last appointment you had to book — a doctor, a haircut, a repair, a visa interview. How did you do it, and was it easy or a hassle?' },
        { id: 'li2', prompt: 'Have you ever shown up for something and found out it had been moved, and nobody told you in time? What happened — and what did it cost you (time, money, trust, a day off)?' },
        { id: 'li3', prompt: 'How many different apps or websites do you check every week just to keep your schedule straight — calendar, email, WhatsApp, work tools? Does it feel like too many?', hint: 'In English, we often say "I\'m juggling five tools" — juggle = handle many things at once without dropping any.' },
      ],
    },

    // ─── Step 2 · Vocab ───────────────────────────────────────
    {
      kind:  'vocab',
      title: 'Key chunks',
      intro: 'Eight chunks that anyone running dispatch or working the dock will hear in an appointment-scheduling conversation.',
      items: [
        { id: 'v1', word: 'to be maxed out',            pos: 'phrase',        translation: 'Estar al límite / a tope — sin margen (personas, sistemas, capacidad).',                                 example: 'My dispatchers are maxed out juggling six portals.',              definition: 'to be at full capacity, with no room left' },
        { id: 'v2', word: 'to roll (something) out',    pos: 'phrasal-verb',  translation: 'Desplegar o lanzar algo (un sistema, un proceso, una política) en producción, a escala.',                 example: 'If we\'d rolled this out last quarter, we wouldn\'t be chasing reschedules every morning now.', definition: 'to deploy or launch something fully — not a test, the real thing' },
        { id: 'v3', word: 'to chase (something)',       pos: 'verb',          translation: 'Andar atrás de algo que deberías tener resuelto — cobranzas, confirmaciones, decisiones, reagendamientos.', example: 'My dispatchers are chasing reschedules every single morning.',                                  definition: 'to keep pursuing something (an invoice, a decision, a reply) that should already be settled' },
        { id: 'v4', word: 'detention (fee)',            pos: 'noun',          translation: 'Lo que se le cobra al cliente cuando el camión espera más del tiempo gratis en el dock.',                example: 'We\'ve eaten thirty K in detention this quarter.',                definition: 'the fee charged when a truck waits too long at a dock' },
        { id: 'v5', word: 'a dock door / dock slot',    pos: 'noun',          translation: 'Una de las puertas de descarga del almacén; el slot es su ventana de tiempo asignada.',                example: 'Each retailer gives us a specific dock door and a 30-minute slot.', definition: 'a specific loading bay at a warehouse, or its assigned time window' },
        { id: 'v6', word: 'to eat (a cost / fees)',     pos: 'idiom',         translation: 'Absorber una pérdida o un gasto — pagarlo uno sin trasladárselo al cliente.',                           example: 'We\'ve already eaten thirty K in detention this quarter.',           definition: 'to absorb a cost or loss yourself — pay it without passing it on' },
        { id: 'v7', word: 'to feed into (something)',   pos: 'phrasal-verb',  translation: 'Que una información o datos entren automáticamente a otro sistema.',                                   example: 'The live window feeds straight into our TMS load board.',         definition: 'for data to flow automatically from one system into another' },
        { id: 'v8', word: 'a cutover (window)',         pos: 'noun',          translation: 'La ventana de tiempo donde se hace el cambio del sistema viejo al nuevo.',                               example: 'We need a weekend cutover window, back live by Monday 5 AM.',     definition: 'the scheduled time to switch from an old system to a new one' },
      ],
      quiz: [
        {
          kind: 'mcq',
          id: 'vq1',
          prompt: '"My dispatchers are maxed out" means the dispatchers are…',
          options: [
            { id: 'a', text: 'fully trained and extremely productive since the latest onboarding round' },
            { id: 'b', text: 'at full capacity, with no room left to take on more' },
            { id: 'c', text: 'absent from work today' },
            { id: 'd', text: 'about to be replaced by software' },
          ],
          correct: 'b',
          explain: '"Maxed out" = at full capacity. Not broken, not absent — simply no room left to take on more.',
        },
        {
          kind: 'mcq',
          id: 'vq2',
          prompt: 'Why does Ryan care about "detention"?',
          options: [
            { id: 'a', text: 'A per-hour fee his company absorbs when a truck waits too long at a dock' },
            { id: 'b', text: 'A refund the driver receives for arriving at the dock before the appointment window' },
            { id: 'c', text: 'A government fine for late paperwork filed with the receiving facility' },
            { id: 'd', text: 'The cost of renting the dock door for the full working day' },
          ],
          correct: 'a',
          explain: 'Detention is the per-hour fee a 3PL absorbs when a truck sits at a dock beyond the free window — Ryan says "we\'ve eaten thirty K in detention", i.e. his company has paid it, not someone charging him.',
        },
        {
          kind: 'mcq',
          id: 'vq3',
          prompt: '"The live window feeds straight into our TMS" means the appointment data…',
          options: [
            { id: 'a', text: 'is printed out at the end of each shift and handed physically to the TMS team on paper' },
            { id: 'b', text: 'is entered into the TMS once a day by a dispatcher' },
            { id: 'c', text: 'flows from the NAS into the TMS with no manual re-entry' },
            { id: 'd', text: 'is only visible to the carrier, not to dispatch' },
          ],
          correct: 'c',
          explain: '"Feeds into" = automatic data flow between systems — no one types it twice.',
        },
      ],
    },

    // ─── Step 3 · Prediction ─────────────────────────────────
    {
      kind:  'prediction',
      title: 'What will you hear?',
      intro: 'Ryan\'s dispatch is drowning in portals. Guess how Dev will handle the sales call.',
      questions: [
        {
          kind: 'mcq',
          id: 'p1',
          prompt: 'How will Dev open the conversation?',
          options: [
            { id: 'a', text: 'Launch straight into his pre-written product pitch deck without any questions' },
            { id: 'b', text: 'Offer the most expensive pricing tier by default' },
            { id: 'c', text: 'Blame Ryan for not switching to a NAS platform sooner' },
            { id: 'd', text: 'Ask Ryan how reschedules reach dispatch today' },
          ],
          correct: 'd',
        },
        {
          kind: 'mcq',
          id: 'p2',
          prompt: 'What will Ryan\'s main concern probably be?',
          options: [
            { id: 'a', text: 'Running out of retailer customers to ship appointments to in the next quarter entirely' },
            { id: 'b', text: 'Whether the dashboard looks nice' },
            { id: 'c', text: 'The per-appointment fee against his detention bill' },
            { id: 'd', text: 'Whether his dispatchers will like the new logo' },
          ],
          correct: 'c',
        },
        {
          kind: 'mcq',
          id: 'p3',
          prompt: 'What shape will Dev\'s proposal probably take?',
          options: [
            { id: 'a', text: 'Hire more dispatchers and keep the six portals exactly as they are today' },
            { id: 'b', text: 'Drop the hardest two retailers from Ryan\'s book of business' },
            { id: 'c', text: 'Delay the whole project by at least a year' },
            { id: 'd', text: 'One NAS dashboard that integrates every retailer portal via API' },
          ],
          correct: 'd',
        },
      ],
    },

    // ─── Step 4 · Gist ───────────────────────────────────────
    {
      kind:      'gist',
      title:     'Listen for the gist',
      intro:     'Listen to the whole call ONCE without pausing. Catch the big picture.',
      listenFor: [
        'What exactly is going wrong in Ryan\'s dispatch today',
        'Dev\'s core proposal',
        'What Ryan commits to by the end',
      ],
      allowTranscript: false,
      questions: [
        {
          kind: 'mcq',
          id: 'g1',
          prompt: 'What is Dev\'s core proposal?',
          options: [
            { id: 'a', text: 'Drop four of the six retailer portals entirely and focus only on Ryan\'s two biggest customer retailers next quarter' },
            { id: 'b', text: 'A single NAS dashboard that talks to all six portals via API, feeding reschedules into the TMS' },
            { id: 'c', text: 'Hire a dedicated dispatcher for each retailer portal' },
            { id: 'd', text: 'Replace the TMS with the retailer portals themselves' },
          ],
          correct: 'b', explain: 'Dev offers "one dashboard that talks to all six portals through their APIs".',
        },
        {
          kind: 'mcq',
          id: 'g2',
          prompt: 'What does Ryan commit to by the end of the call?',
          options: [
            { id: 'a', text: 'Signing the full contract right there on the live sales call with Dev' },
            { id: 'b', text: 'Writing all six API integrations himself' },
            { id: 'c', text: 'Firing the dispatch team' },
            { id: 'd', text: 'Walking a one-page summary to his CFO' },
          ],
          correct: 'd', explain: 'Ryan asks for "a one-pager I can walk back to my CFO". He has not signed anything.',
        },
        {
          kind:    'true-false',
          id:      'g3',
          prompt:  'Ryan is happy with the current situation.',
          correct: 'F',
          explain: 'He opens by saying his dispatchers are maxed out and the company has already eaten thirty K in detention this quarter.',
        },
      ],
    },

    // ─── Step 5 · Detail ─────────────────────────────────────
    {
      kind:             'detail',
      title:            'Listen for detail',
      intro:            'Listen again. Pause when you need to. The transcript is available.',
      allowTranscript:  true,
      questions: [
        {
          kind:     'gap-fill',
          id:       'd1',
          sentence: 'The 3PL currently books appointments across ___ different retailer portals.',
          answers:  ['6'],
          alts:     [['six']],
        },
        {
          kind: 'mcq',
          id: 'd2',
          prompt: 'How does Ryan\'s team typically find out about a reschedule today?',
          options: [
            { id: 'a', text: 'Every retailer portal sends them a real-time push alert within seconds of any receiver\'s schedule change' },
            { id: 'b', text: 'Two portals email eventually; for the other four, the driver finds out on-site' },
            { id: 'c', text: 'Dispatch always hears before the driver does' },
            { id: 'd', text: 'Only Target and Walmart notify them, via SMS' },
          ],
          correct: 'b',
          explain: 'No portal pushes real-time alerts today — two email eventually, and for the remaining four, Ryan\'s team only learns about the reschedule when the driver is already at the dock "burning the clock".',
        },
        {
          kind:     'gap-fill',
          id:       'd3',
          sentence: 'The live appointment window feeds straight into Ryan\'s ___ load board.',
          answers:  ['TMS'],
          alts:     [['tms']],
        },
        {
          kind: 'mcq',
          id: 'd4',
          prompt: 'How does Dev justify the per-appointment fee?',
          options: [
            { id: 'a', text: 'He waives it entirely for the first full year' },
            { id: 'b', text: 'The monthly cost is small vs the thirty K per quarter lost to detention' },
            { id: 'c', text: 'Retailers reimburse 3PLs for every single detention fee incurred that quarter automatically' },
            { id: 'd', text: 'He charges only for Target and Walmart appointments' },
          ],
          correct: 'b', explain: 'Dev says to weigh the fee "against your thirty K per quarter in detention".',
        },
        {
          kind: 'mcq',
          id: 'd5',
          prompt: 'What happens in Dev\'s plan if one of the retailer portals goes down?',
          options: [
            { id: 'a', text: 'Dispatchers keep working from the cached schedule; writes sync when the portal is back' },
            { id: 'b', text: 'Dispatch is locked out of the system entirely until the retailer restores their own portal' },
            { id: 'c', text: 'Appointments default to the next morning at 8 AM' },
            { id: 'd', text: 'Dev\'s team phones each retailer manually' },
          ],
          correct: 'a', explain: 'Dev says dispatchers keep working from the cached schedule and "Writes queue until the portal\'s back".',
        },
        {
          kind:     'gap-fill',
          id:       'd6',
          sentence: 'If they had rolled this out last quarter, they wouldn\'t be chasing ___ every morning now.',
          answers:  ['reschedules'],
          alts:     [['reschedule']],
        },
        {
          kind: 'mcq',
          id: 'd7',
          prompt: 'What cutover window does Ryan agree to?',
          options: [
            { id: 'a', text: 'Dispatch quiet from Saturday noon, back live by Monday 5 AM' },
            { id: 'b', text: 'A weeknight between 10 PM and 4 AM, back live by sunrise the next day sharply' },
            { id: 'c', text: 'The week after Thanksgiving' },
            { id: 'd', text: 'There is no downtime allowed' },
          ],
          correct: 'a', explain: 'Ryan says "Dispatch is quiet from Saturday noon. Back live by five AM Monday."',
        },
        {
          kind:    'true-false',
          id:      'd8',
          prompt:  'Dev commits to delivering the one-pager one day before Ryan\'s requested deadline.',
          correct: 'T',
          explain: 'Ryan asks for Wednesday; Dev responds "You\'ll have it by end of Tuesday" — one day earlier than requested.',
        },
      ],
    },

    // ─── Step 6 · Language Awareness ─────────────────────────
    {
      kind:  'language-awareness',
      title: 'Notice these expressions',
      intro: 'Five B1+ chunks that make this sound like a real dispatch-vendor call, not a textbook.',
      chunks: [
        {
          id:       'c1',
          chunk:    'to be maxed out',
          category: 'phrasal-verb',
          gloss:    'Estar al límite / a tope — capacidad llena, sin margen',
          example:  '"My dispatchers are maxed out juggling six portals."',
          notice:   'Direct way to say "we\'ve hit the ceiling". Works for people AND systems. The passive form is the standard business usage — "dispatchers are maxed out", "the dock is maxed out" — not "dispatchers max out".',
        },
        {
          id:       'c2',
          chunk:    'If X had been Y, we\'d already be Z',
          category: 'grammar-pattern',
          gloss:    'Condicional mixto: pasado irreal → presente irreal',
          example:  '"If we\'d rolled this out last quarter, we wouldn\'t be chasing reschedules every morning now."',
          notice:   'Past perfect in the if-clause + "would + base verb" in the main clause. Lets you say "a different past would have given us a different present" — classic post-mortem language in a dispatch review.',
        },
        {
          id:       'c3',
          chunk:    'I\'m not loving + noun',
          category: 'register',
          gloss:    'No me encanta — desacuerdo suavizado, maduro',
          example:  '"I\'m not loving the per-appointment fee."',
          notice:   'B1+ hedged disapproval. Softer than "I don\'t like" and more professional than "I hate". A senior stakeholder\'s way of saying "I disagree" without burning the room down.',
        },
        {
          id:       'c4',
          chunk:    '(something) is covered',
          category: 'collocation',
          gloss:    'Eso ya está cubierto — "ya tenemos solución para eso"',
          example:  '"That\'s covered. We keep the last known schedule cached in the NAS."',
          notice:   'Short, reassuring answer to a worry. Pairs with "we\'ve got X covered" when you want to be more active. Avoids the weaker "yes, we\'ve thought about it" — "that\'s covered" says the work is already done.',
        },
        {
          id:       'c5',
          chunk:    'to walk (something) back to (someone)',
          category: 'phrasal-verb',
          gloss:    'Llevar algo de vuelta / presentar algo cara a cara a un stakeholder',
          example:  '"Can you put this in a one-pager I can walk back to my CFO?"',
          notice:   'Always "walk X back to Y" — Y is the person upstream (CFO, VP, CEO). Signals an owned, face-to-face handover of a decision, not a cold email.',
        },
      ],
    },

    // ─── Step 7 · Controlled Practice ────────────────────────
    {
      kind:  'controlled-practice',
      title: 'Guided practice',
      intro: 'Reuse the chunks in short tasks.',
      activities: [
        {
          kind:     'gap-fill',
          id:       'cp1',
          sentence: '"My dispatchers are ___ ___ — I can\'t give them one more retailer portal to watch."',
          answers:  ['maxed', 'out'],
          hint:     'Capacity is full, no room left.',
        },
        {
          kind: 'mcq',
          id: 'cp2',
          prompt: 'Which sentence uses the mixed conditional correctly?',
          options: [
            { id: 'a', text: 'If we had integrated the portals last year, we wouldn\'t have lost all those slots now.' },
            { id: 'b', text: 'If we integrate the portals last year, we wouldn\'t be losing slots now.' },
            { id: 'c', text: 'If we had integrated the portals last year, we wouldn\'t be losing slots now.' },
            { id: 'd', text: 'If we would have integrated the portals last year, we wouldn\'t be losing slots now.' },
          ],
          correct: 'c',
          explain: '"If + past perfect, would + base verb" maps a past change to a present result.',
        },
        {
          kind:     'gap-fill',
          id:       'cp3',
          sentence: '"I\'m ___ ___ the per-appointment fee, Dev. Can we cap it?"',
          answers:  ['not', 'loving'],
          hint:     'Hedged professional disagreement.',
        },
        {
          kind: 'mcq',
          id: 'cp4',
          prompt: 'Which response is the strongest reassurance?',
          options: [
            { id: 'a', text: '"We\'ve thought about this internally and will come back to you with a complete plan within the next week."' },
            { id: 'b', text: '"That\'s on our radar — we\'ll come back to you on it soon."' },
            { id: 'c', text: '"That\'s covered — dispatchers work from the cache and writes sync when the portal is back."' },
            { id: 'd', text: '"We can look into it."' },
          ],
          correct: 'c',
          explain: '"That\'s covered" + the mechanism = the work is DONE, not just considered.',
        },
        {
          kind:     'gap-fill',
          id:       'cp5',
          sentence: '"Send me the numbers in a one-pager so I can ___ it ___ to my CFO before Thursday."',
          answers:  ['walk', 'back'],
          hint:     'Present it in person to someone upstream.',
        },
      ],
    },

    // ─── Step 8 · Production ─────────────────────────────────
    {
      kind:         'production',
      title:        'Now you',
      intro:        'You\'re the dispatch lead at a 3PL (or any operations role you know — pick one). A manual, high-volume process you own is eating people\'s time and costing real money. Record 90 seconds explaining the situation and the plan to a vendor you\'re on a call with.',
      mode:         'speaking',
      prompt:       'Record 90 seconds. Cover: (1) a one-line "we\'re maxed out on…" opener, (2) a mixed-conditional "if we\'d done X last quarter, we\'d already be Y" sentence, (3) what is slipping today and what it costs you, (4) one concern you want them to address ("I\'m not loving…"), (5) what you need from them to walk it back to your CFO. Use at least 3 of: "to be maxed out", "If X had been Y, we\'d already be Z", "I\'m not loving…", "that\'s covered", "walk it back to".',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minSeconds:   90,
    },
  ],
};
