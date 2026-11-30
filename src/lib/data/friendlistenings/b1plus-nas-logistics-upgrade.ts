// Friendlistenings® — B1+ · The storage is maxed out
//
// A ~3:30 vendor-sync call. Ryan, IT Operations Director at a US
// third-party logistics (3PL) company in Atlanta, has a file server
// from 2017 that can't keep up: 180 trucks pumping dashcam video,
// three warehouses hitting it with barcode-scanner lookups, and seven
// years of EDI documents pinned in place for customs retention. One
// drive has already failed. Dev, a senior solutions architect at a
// storage vendor, proposes a hybrid NAS — SSD-cached on-prem for the
// hot stuff, object storage in the cloud for anything older than
// 30 days, plus snapshotted backups to a second NAS off-site.
//
// Register is B1+ with a soft IT/logistics bent — present perfect
// ("we've already lost one drive"), mixed conditional ("if we'd done
// this last year, we wouldn't be down to one spare now"), hedged
// business framing ("we're hitting a bit of a wall on reads"),
// phrasal verbs ("max out", "walk X back to Y"), and a clean
// "I'm not loving the egress number" that mirrors the TMS lesson's
// pragmatic-disagreement move.
//
// 8-step arc, ~55-minute slot:
//   1. Lead-in     · 4 min — storage growing faster than budgets
//   2. Vocab       · 8 min — 8 NAS/storage chunks + 3 checks
//   3. Prediction  · 3 min — how will Dev frame the trade-off?
//   4. Gist        · 6 min — the hybrid proposal
//   5. Detail      · 12 min — specifics (feeds, tiers, retention)
//   6. Awareness   · 8 min — 5 B1+ business chunks
//   7. Controlled  · 7 min — reuse the chunks
//   8. Production  · 7 min — 90-sec speaking: your own storage call

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB1PlusNasLogisticsUpgrade: FLLesson = {
  id:           'b1plus-nas-logistics-upgrade',
  title:        'The storage is maxed out',
  subtitle:     'A 3PL needs a NAS before the next drive fails',
  level:        'B1+',
  topic:        'NAS solution · logistics storage · hybrid on-prem + cloud archive',
  scenario:     'Ryan runs IT ops at a US 3PL. Their 2017 file server is full — dashcam video from 180 trucks, scanner lookups from three warehouses, and seven years of EDI retention. One drive has already failed. Dev proposes a hybrid NAS: SSD-cached on-prem for hot data, object storage in the cloud for anything older than 30 days, snapshotted backups to a second NAS off-site.',
  estimatedMin: 55,
  tags:         ['business', 'logistics', 'IT', 'NAS', 'storage', 'mixed-conditional', 'hedging'],
  createdAt:    '2026-11-30',

  cover: {
    accent: '#0369a1',
    emoji:  '💾',
  },

  audio: {
    durationSec: 212,
    speakers: [
      {
        id: 'ryan', displayName: 'Ryan', accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'iP95p4xoKVk53GoZ742B', name: 'Chris', note: 'ElevenLabs · casual conversational US male — easy pace, friendly curiosity. Reads as a mid-career ops director who\'s been on-call one too many times this quarter.' },
      },
      {
        id: 'dev', displayName: 'Dev', accent: 'IN', gender: 'm',
        suggestedVoice: { voiceId: 'zgqefOY5FPQ3bB7OZTVR', name: 'Niraj', note: 'ElevenLabs · Indian-English male, mid-career consultant — composed, patient, explains without talking down.' },
      },
    ],
    script: [
      { speakerId: 'ryan', approxStartSec:   0, text: 'Dev, thanks for jumping on. Quick summary before you pitch — our file server is maxed out. Dashcam video, scanner logs, seven years of EDI docs, all on the same box. We\'ve already lost one drive this quarter.' },
      { speakerId: 'dev',  approxStartSec:  18, text: 'Understood, Ryan. Before I pitch anything, let me ask — how often do you actually read the older dashcam video? Last 30 days versus anything older?' },
      { speakerId: 'ryan', approxStartSec:  32, text: 'Honestly? Last 30 days, every day. Anything older, only when insurance or legal asks — maybe four, five times a month.' },
      { speakerId: 'dev',  approxStartSec:  45, text: 'Good. That changes the whole shape. What I\'d propose is a hybrid. A new NAS on-site for your hot data — the last 30 days of dashcam, all your live scanner lookups, your live EDI. SSD-cached, so the warehouse floor doesn\'t feel any lag.' },
      { speakerId: 'ryan', approxStartSec:  66, text: 'And the old stuff?' },
      { speakerId: 'dev',  approxStartSec:  69, text: 'Object storage in the cloud. Anything older than 30 days tiers out automatically. You keep the seven-year retention for customs, but you\'re not paying on-prem storage for files nobody reads.' },
      { speakerId: 'ryan', approxStartSec:  85, text: 'OK, I\'m following. But I\'m not loving the egress number — if legal pulls six months of footage for a claim, what does that cost me?' },
      { speakerId: 'dev',  approxStartSec: 100, text: 'Fair question. The tier we\'re using charges for egress, but at the frequency you just described, you\'re looking at low three figures a month on average. If a big insurance case hits, maybe four figures once. We can cap it with a monthly alert.' },
      { speakerId: 'ryan', approxStartSec: 122, text: 'And backup? If a ransomware thing locks our NAS, am I toast?' },
      { speakerId: 'dev',  approxStartSec: 131, text: 'That\'s covered. We snapshot the primary NAS every four hours to a second NAS in a different building. The snapshots are immutable for 14 days — ransomware can\'t rewrite them. If the primary gets hit, we fail over to the secondary while we rebuild.' },
      { speakerId: 'ryan', approxStartSec: 152, text: 'If we\'d done this last year, we wouldn\'t be down to one working drive right now.' },
      { speakerId: 'dev',  approxStartSec: 161, text: 'Probably not. How much downtime can you absorb for the cutover?' },
      { speakerId: 'ryan', approxStartSec: 167, text: 'Weekend is fine. Scanners don\'t run Sunday. We\'d need to be back live by five AM Monday.' },
      { speakerId: 'dev',  approxStartSec: 178, text: 'Workable. We can do a staged cutover across a Saturday-Sunday window. Dashcams keep writing to the old server until we flip; scanners we\'ll test in the morning before you open.' },
      { speakerId: 'ryan', approxStartSec: 192, text: 'Good. Can you put all this in a one-pager I can walk back to my CFO? Costs, migration risk, the lot. I need it by Wednesday.' },
      { speakerId: 'dev',  approxStartSec: 204, text: 'You\'ll have it by end of Tuesday.' },
    ],
  },

  steps: [
    // ─── Step 1 · Lead-in ─────────────────────────────────────
    {
      kind:      'lead-in',
      title:     'Before we start',
      intro:     'NAS stands for Network-Attached Storage — a file server that sits on your network and lets every machine (laptops, scanners, servers, cameras) read and write the same files. In logistics, a NAS is where dashcam video, EDI documents, and warehouse scans quietly pile up until the day it runs out of room.',
      hookEmoji: '💾',
      openQuestions: [
        { id: 'li1', prompt: 'How much data does your team create in a week? Think photos, video, logs, documents.' },
        { id: 'li2', prompt: 'Have you ever lost a file because a drive failed? What changed in how you store things after that?' },
        { id: 'li3', prompt: 'Cloud storage or your own server — which do you trust more, and why?', hint: 'The answer usually changes once you look at the egress bill or the recovery time.' },
      ],
    },

    // ─── Step 2 · Vocab ───────────────────────────────────────
    {
      kind:  'vocab',
      title: 'Key chunks',
      intro: 'Eight chunks that anyone running IT for a warehouse or fleet will hear in a storage conversation.',
      items: [
        { id: 'v1', word: 'to be maxed out',           pos: 'phrase',        translation: 'Estar al límite / lleno a tope (capacidad, carga, uso).',                                           example: 'Our file server is maxed out.',                                   definition: 'to be at full capacity, with no room left' },
        { id: 'v2', word: 'hot data vs cold data',     pos: 'noun',          translation: 'Datos "calientes" (muy usados) vs. "fríos" (archivo, rara vez leídos).',                             example: 'Keep hot data on the NAS, tier cold data to the cloud.',          definition: 'frequently-read data vs. rarely-read archive data' },
        { id: 'v3', word: 'to tier (sth) out',         pos: 'phrasal-verb',  translation: 'Mover datos automáticamente a un storage más barato por edad / uso.',                              example: 'Anything older than 30 days tiers out to object storage.',        definition: 'to move older data to a cheaper storage class automatically' },
        { id: 'v4', word: 'egress (vs ingress)',       pos: 'noun',          translation: 'Lo que se te cobra por SACAR datos del cloud (ingress = subir, suele ser gratis).',                 example: 'The egress number is what worries my CFO.',                       definition: 'the cost of reading data back OUT of cloud storage' },
        { id: 'v5', word: 'a snapshot',                pos: 'noun',          translation: 'Una "foto" del estado de los datos en un momento — permite restaurar si algo se corrompe.',          example: 'We snapshot the primary NAS every four hours.',                   definition: 'a read-only copy of a filesystem at a point in time' },
        { id: 'v6', word: 'to fail over (to sth)',     pos: 'phrasal-verb',  translation: 'Pasar automáticamente al sistema de respaldo cuando el principal cae.',                              example: 'We fail over to the secondary while we rebuild the primary.',     definition: 'to switch to a backup system when the main one fails' },
        { id: 'v7', word: 'retention policy',          pos: 'noun',          translation: 'La regla "cuánto tiempo guardamos esto". Típicamente fijada por ley o contrato.',                   example: 'Customs asks for seven years of EDI retention.',                  definition: 'the rule for how long data must be kept before deletion' },
        { id: 'v8', word: 'a cutover (window)',        pos: 'noun',          translation: 'La ventana de tiempo donde se hace el cambio del sistema viejo al nuevo.',                           example: 'We need a weekend cutover window, back live by Monday 5 AM.',     definition: 'the scheduled time to switch from an old system to a new one' },
      ],
      quiz: [
        {
          kind: 'mcq',
          id: 'vq1',
          prompt: '"Our file server is maxed out" means the server is…',
          options: [
            { id: 'a', text: 'brand new and fast' },
            { id: 'b', text: 'at full capacity, with no room left' },
            { id: 'c', text: 'offline because of a power cut' },
            { id: 'd', text: 'about to be replaced with a cloud service' },
          ],
          correct: 'b',
          explain: '"Maxed out" = at full capacity. It\'s not broken; it simply has no more room.',
        },
        {
          kind: 'mcq',
          id: 'vq2',
          prompt: 'Why does Ryan worry about "the egress number"?',
          options: [
            { id: 'a', text: 'He gets charged every time his team READS data back from the cloud' },
            { id: 'b', text: 'He gets charged every time his team WRITES data to the cloud' },
            { id: 'c', text: 'The cloud deletes data after 30 days' },
            { id: 'd', text: 'The warehouse scanners run too slowly' },
          ],
          correct: 'a',
          explain: 'Egress = data leaving the cloud. Most cloud providers charge for egress; ingress (writing in) is usually free.',
        },
        {
          kind: 'mcq',
          id: 'vq3',
          prompt: '"Anything older than 30 days tiers out automatically" means…',
          options: [
            { id: 'a', text: 'old files get deleted' },
            { id: 'b', text: 'old files get moved to a cheaper storage tier without someone doing it by hand' },
            { id: 'c', text: 'old files get sent back to the original device' },
            { id: 'd', text: 'old files get flagged for legal review' },
          ],
          correct: 'b',
          explain: 'Tiering is automatic age-based movement to cheaper storage. The file still exists — it just lives somewhere less expensive.',
        },
      ],
    },

    // ─── Step 3 · Prediction ─────────────────────────────────
    {
      kind:  'prediction',
      title: 'What will you hear?',
      intro: 'Ryan\'s server is dying. Guess how Dev will handle the sales call.',
      questions: [
        {
          kind: 'mcq',
          id: 'p1',
          prompt: 'How will Dev open the conversation?',
          options: [
            { id: 'a', text: 'Launch straight into his product pitch' },
            { id: 'b', text: 'Ask Ryan how he actually uses his data' },
            { id: 'c', text: 'Blame Ryan for not upgrading sooner' },
            { id: 'd', text: 'Offer the most expensive option by default' },
          ],
          correct: 'b',
        },
        {
          kind: 'mcq',
          id: 'p2',
          prompt: 'What will Ryan\'s main concern probably be?',
          options: [
            { id: 'a', text: 'Running out of hard-drive brands' },
            { id: 'b', text: 'Whether the cloud will be slower than on-prem' },
            { id: 'c', text: 'The cost of reading old files back from the cloud' },
            { id: 'd', text: 'Whether his team will like the new vendor' },
          ],
          correct: 'c',
        },
        {
          kind: 'mcq',
          id: 'p3',
          prompt: 'What shape will Dev\'s proposal probably take?',
          options: [
            { id: 'a', text: 'Everything on-prem, no cloud at all' },
            { id: 'b', text: 'Everything in the cloud, decommission the server' },
            { id: 'c', text: 'A hybrid — hot data on-prem, cold data in the cloud' },
            { id: 'd', text: 'Delay the whole upgrade by a year' },
          ],
          correct: 'c',
        },
      ],
    },

    // ─── Step 4 · Gist ───────────────────────────────────────
    {
      kind:      'gist',
      title:     'Listen for the gist',
      intro:     'Listen to the whole call ONCE without pausing. Catch the big picture.',
      listenFor: [
        'What exactly is the problem with Ryan\'s current setup',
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
            { id: 'a', text: 'Move everything into the cloud and retire the on-site server' },
            { id: 'b', text: 'A hybrid — a new on-prem NAS for hot data, cloud for anything older than 30 days' },
            { id: 'c', text: 'Add a bigger single server with more hard drives' },
            { id: 'd', text: 'Keep the old server and simply back it up more often' },
          ],
          correct: 'b',
        },
        {
          kind: 'mcq',
          id: 'g2',
          prompt: 'What does Ryan commit to by the end of the call?',
          options: [
            { id: 'a', text: 'Signing the contract on the call' },
            { id: 'b', text: 'Walking a one-page summary to his CFO' },
            { id: 'c', text: 'Replacing his whole IT team' },
            { id: 'd', text: 'Writing the migration plan himself' },
          ],
          correct: 'b',
        },
        {
          kind:    'true-false',
          id:      'g3',
          prompt:  'Ryan is happy with the current situation.',
          correct: 'F',
          explain: 'He opens by saying the server is maxed out and they\'ve already lost a drive this quarter.',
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
          sentence: 'Ryan reads the last ___ days of dashcam video every day.',
          answers:  ['30'],
          alts:     [['thirty']],
        },
        {
          kind: 'mcq',
          id: 'd2',
          prompt: 'How often does Ryan actually need to read dashcam video that\'s MORE than 30 days old?',
          options: [
            { id: 'a', text: 'Every day' },
            { id: 'b', text: 'Never' },
            { id: 'c', text: 'Only when insurance or legal asks — maybe four or five times a month' },
            { id: 'd', text: 'Every weekend during audits' },
          ],
          correct: 'c',
        },
        {
          kind:     'gap-fill',
          id:       'd3',
          sentence: 'Dev\'s on-prem NAS will be ___-cached so the warehouse floor doesn\'t feel any lag.',
          answers:  ['SSD'],
          alts:     [['ssd']],
        },
        {
          kind: 'mcq',
          id: 'd4',
          prompt: 'Why does Dev say the egress cost will stay low on average?',
          options: [
            { id: 'a', text: 'The cloud provider has waived egress for Ryan\'s account' },
            { id: 'b', text: 'Ryan rarely reads old data — mostly only when insurance or legal asks' },
            { id: 'c', text: 'The hot data on-prem is free to access' },
            { id: 'd', text: 'Egress is only charged after midnight' },
          ],
          correct: 'b',
        },
        {
          kind: 'mcq',
          id: 'd5',
          prompt: 'How does Dev\'s plan protect against ransomware?',
          options: [
            { id: 'a', text: 'Snapshots every four hours to a second NAS in a different building, immutable for 14 days' },
            { id: 'b', text: 'Antivirus software on every scanner' },
            { id: 'c', text: 'A full re-install of the operating system every quarter' },
            { id: 'd', text: 'Taking the NAS offline during the weekend' },
          ],
          correct: 'a',
        },
        {
          kind:     'gap-fill',
          id:       'd6',
          sentence: 'If they had done the upgrade last year, they wouldn\'t be down to one ___ drive now.',
          answers:  ['working'],
          alts:     [['spare'], ['live']],
        },
        {
          kind: 'mcq',
          id: 'd7',
          prompt: 'What cutover window does Ryan agree to?',
          options: [
            { id: 'a', text: 'A weeknight between 10 PM and 4 AM' },
            { id: 'b', text: 'A full Saturday-Sunday window, back live by Monday 5 AM' },
            { id: 'c', text: 'Christmas week, when the warehouse is shut' },
            { id: 'd', text: 'There is no downtime allowed' },
          ],
          correct: 'b',
        },
        {
          kind:    'true-false',
          id:      'd8',
          prompt:  'Dev will deliver the one-page summary for Ryan\'s CFO by end of Wednesday.',
          correct: 'F',
          explain: 'Ryan asks for Wednesday; Dev commits to "end of Tuesday" — one day earlier.',
        },
      ],
    },

    // ─── Step 6 · Language Awareness ─────────────────────────
    {
      kind:  'language-awareness',
      title: 'Notice these expressions',
      intro: 'Five B1+ chunks that make this sound like a real IT-vendor call, not a textbook.',
      chunks: [
        {
          id:       'c1',
          chunk:    'to be maxed out',
          category: 'phrasal-verb',
          gloss:    'Estar al límite / a tope — capacidad llena, sin margen',
          example:  '"Our file server is maxed out."',
          notice:   'Direct way to say "we\'ve hit the ceiling". Works for people too ("I\'m maxed out this week"). The passive form is the standard business usage — "the server is maxed out", not "the server maxes out".',
        },
        {
          id:       'c2',
          chunk:    'If X had been Y, we\'d already be Z',
          category: 'grammar-pattern',
          gloss:    'Condicional mixto: pasado irreal → presente irreal',
          example:  '"If we\'d done this last year, we wouldn\'t be down to one working drive right now."',
          notice:   'Past perfect in the if-clause + "would + base verb" in the main clause. Lets you say "a different past would have given us a different present" — classic post-mortem language in meetings.',
        },
        {
          id:       'c3',
          chunk:    'I\'m not loving + noun',
          category: 'register',
          gloss:    'No me encanta — desacuerdo suavizado, maduro',
          example:  '"I\'m not loving the egress number."',
          notice:   'B1+ hedged disapproval. Softer than "I don\'t like" and more professional than "I hate". A senior stakeholder\'s way of saying "I disagree" without burning the room down.',
        },
        {
          id:       'c4',
          chunk:    '(something) is covered',
          category: 'collocation',
          gloss:    'Eso ya está cubierto — "ya tenemos solución para eso"',
          example:  '"That\'s covered. We snapshot the primary NAS every four hours."',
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
          sentence: '"The dashcam folder is ___ ___ — we can\'t even write today\'s videos to it."',
          answers:  ['maxed', 'out'],
          hint:     'Capacity is full, no room left.',
        },
        {
          kind: 'mcq',
          id: 'cp2',
          prompt: 'Which sentence uses the mixed conditional correctly?',
          options: [
            { id: 'a', text: 'If we had swapped the drives last year, we wouldn\'t have been in this mess now.' },
            { id: 'b', text: 'If we swap the drives last year, we wouldn\'t be in this mess now.' },
            { id: 'c', text: 'If we had swapped the drives last year, we wouldn\'t be in this mess now.' },
            { id: 'd', text: 'If we would have swapped the drives last year, we wouldn\'t be in this mess now.' },
          ],
          correct: 'c',
          explain: '"If + past perfect, would + base verb" maps a past change to a present result.',
        },
        {
          kind:     'gap-fill',
          id:       'cp3',
          sentence: '"I\'m ___ ___ the egress numbers, Dev. Can we cap them?"',
          answers:  ['not', 'loving'],
          hint:     'Hedged professional disagreement.',
        },
        {
          kind: 'mcq',
          id: 'cp4',
          prompt: 'Which response is the strongest reassurance?',
          options: [
            { id: 'a', text: '"We\'ve thought about that."' },
            { id: 'b', text: '"That\'s on our radar."' },
            { id: 'c', text: '"That\'s covered — we snapshot every four hours to a second NAS."' },
            { id: 'd', text: '"We can look into it."' },
          ],
          correct: 'c',
          explain: '"That\'s covered" + the mechanism = the work is DONE, not just considered.',
        },
        {
          kind:     'gap-fill',
          id:       'cp5',
          sentence: '"Send me the costs in a one-pager so I can ___ it ___ to my CFO before Thursday."',
          answers:  ['walk', 'back'],
          hint:     'Present it in person to someone upstream.',
        },
      ],
    },

    // ─── Step 8 · Production ─────────────────────────────────
    {
      kind:         'production',
      title:        'Now you',
      intro:        'You\'re the IT lead. A system you own (a file server, a database, a CRM, a camera archive — pick one you know) is running out of room or breaking under load. Record 90 seconds explaining the situation and the plan to a vendor you\'re on a call with.',
      mode:         'speaking',
      prompt:       'Record 90 seconds. Cover: (1) a one-line "we\'re maxed out on…" opener, (2) a mixed-conditional "if we\'d done X last year, we\'d already be Y" sentence, (3) what your hot data is vs cold data, (4) one concern you want them to address ("I\'m not loving…"), (5) what you need from them to walk it back to your CFO. Use at least 3 of: "to be maxed out", "If X had been Y, we\'d already be Z", "I\'m not loving…", "that\'s covered", "walk it back to".',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minSeconds:   90,
    },
  ],
};
