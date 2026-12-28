// Friendlistenings® — B2+ · The 02:17 alert
//
// A ~2:30 morning debrief after a nation-state AI-orchestrated intrusion
// attempt on a mid-size SaaS company. Grant, the Head of Security, sits
// Elise (SOC lead) down to walk through what happened overnight. Inspired
// by the pattern reported in Anthropic's November 2025 disclosure of the
// first large-scale AI-agent cyberattack campaign — an agent doing recon,
// branching, pivoting, chaining services at near-machine speed.
//
// Target student: an expert programmer. The technical register (SIEM,
// VPC, IAM, S3, Cloudflare tunnel, volumetric rule) is NOT what the
// lesson teaches — the student already handles that in English. The
// teaching focus is the SURROUNDING language a native security engineer
// uses when they tell this story out loud:
//
//   - Phrasal verbs for incident narration (tip off, back off, work out,
//     lock down, sift through, spin up, roll out, pull off)
//   - B2+ grammar structures: what-cleft, "This is the part that…",
//     perfect modal of deduction (must have + PP), inversion after
//     "Not only…", and the hedged "If I had to guess, I'd say…"
//
// 8-step arc, ~45 minute slot:
//   1. Lead-in     · 4 min — threat-modelling schema post-AI-agents
//   2. Vocab       · 7 min — 8 phrasal verbs, all from the script
//   3. Prediction  · 3 min — vector, detection, impact
//   4. Gist        · 6 min — the moment it stopped looking human
//   5. Detail      · 10 min — the attack chain, line by line
//   6. Awareness   · 6 min — 5 B2+ grammar chunks, all in the script
//   7. Controlled  · 5 min — reuse the grammar + phrasal verbs
//   8. Production  · 5 min — 60-90 sec speaking: brief your own CTO

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB2PlusAiAgentBreachDebrief: FLLesson = {
  id:           'b2plus-ai-agent-breach-debrief',
  title:        'The 02:17 alert',
  subtitle:     'A morning debrief after an AI-orchestrated intrusion',
  level:        'B2+',
  topic:        'Incident response · AI-agent threat · cleft & inversion grammar',
  scenario:     'Elise, the SOC lead, debriefs with Grant, the Head of Security, the morning after they contained a nation-state AI-agent intrusion attempt against their infrastructure.',
  estimatedMin: 45,
  tags:         ['security', 'ai-agents', 'phrasal-verbs', 'cleft-sentences', 'inversion', 'perfect-modals'],
  createdAt:    '2026-12-02',

  cover: {
    accent: '#B23A48',
    emoji:  '🚨',
  },

  audio: {
    durationSec: 132,
    speakers: [
      {
        id: 'grant', displayName: 'Grant', accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'cjVigY5qzO86Huf0OWal', name: 'Eric', note: 'ElevenLabs · mature US male — Head of Security tone, steady, asks the questions that cut to the point (same voice as Marcus in b2-law-firm-mediation-briefing, per teacher request)' },
      },
      {
        id: 'elise', displayName: 'Elise', accent: 'US', gender: 'f',
        suggestedVoice: { voiceId: '21m00Tcm4TlvDq8ikWAM', name: 'Rachel', note: 'ElevenLabs · calm reflective US female — SOC lead running on three hours of sleep but fully composed (same voice as Harper in b2-law-firm-mediation-briefing)' },
      },
    ],
    script: [
      { speakerId: 'grant', approxStartSec:   0, text: 'Elise. Shut the door. Walk me through last night from the top — what exactly did we see?' },
      { speakerId: 'elise', approxStartSec:   6, text: '02:17, our SIEM lights up with a cluster of auth attempts across the dev VPCs. Not brute force — it was running too clean for that. What tipped us off was the pace: three hundred and twelve endpoints probed inside eleven minutes, each one fingerprinted first. You don\'t do that by hand at two in the morning.' },
      { speakerId: 'grant', approxStartSec:  30, text: 'No human moves that fast.' },
      { speakerId: 'elise', approxStartSec:  33, text: 'No human does. Whoever was on the other side, it was being driven by an agent — the timing, the branching, the way it backed off and pivoted the second it hit MFA. It wasn\'t guessing. It was reasoning.' },
      { speakerId: 'grant', approxStartSec:  50, text: 'And how did they get in in the first place?' },
      { speakerId: 'elise', approxStartSec:  54, text: 'A dev committed a .env with a stale AWS key to a personal repo back in September. The agent must have scraped GitHub, correlated the username with our LinkedIn footprint, and worked out which tenant the key belonged to. The key itself had been rotated — but the IAM role it was attached to still had read on an S3 bucket we forgot to lock down.' },
      { speakerId: 'grant', approxStartSec:  82, text: 'So, one stale key. Three months old.' },
      { speakerId: 'elise', approxStartSec:  86, text: 'One stale key. And this is the part that bothers me — the agent didn\'t just dump what it found. It sifted through the bucket, pulled only the files with customer PII, and staged them for exfiltration behind a Cloudflare tunnel it spun up on the fly.' },
      { speakerId: 'grant', approxStartSec: 106, text: 'Did anything leave the perimeter?' },
      { speakerId: 'elise', approxStartSec: 110, text: 'Not that we can see. The exfil call tripped a volumetric rule we\'d rolled out two weeks ago — otherwise, we might never have caught it.' },
      { speakerId: 'grant', approxStartSec: 120, text: 'Pulling that off, at that speed, against infrastructure like ours — that\'s unnerving. Not only did they find the weak key, they chained four services together without a single noisy request.' },
      { speakerId: 'elise', approxStartSec: 136, text: 'Which is why I\'m not calling this a one-off. If I had to guess, I\'d say we were one of twenty or thirty targets this quarter.' },
      { speakerId: 'grant', approxStartSec: 148, text: 'Right. Draft the board brief by three. Lead with the containment timeline, not the attack theory. And loop legal in before you send anything.' },
      { speakerId: 'elise', approxStartSec: 160, text: 'On it.' },
    ],
  },

  steps: [
    // ─── Step 1 · Lead-in ─────────────────────────────────────
    {
      kind:      'lead-in',
      title:     'Before we start',
      intro:     'In November 2025 Anthropic published what it called the first disclosure of a large-scale, AI-agent-orchestrated cyberattack campaign — an agent doing the reconnaissance, pivoting, and exfiltration a red team would normally do by hand, only at machine speed. Today you\'ll hear a SOC lead walk her boss through exactly that kind of incident the morning after.',
      hookEmoji: '🚨',
      openQuestions: [
        { id: 'li1', prompt: 'When was the last post-mortem or incident review you were part of? What surprised you most in the timeline — the attacker\'s move, or your own team\'s?' },
        { id: 'li2', prompt: 'Have you ever discovered a credential in a place it absolutely should not have been — a Slack DM, a personal repo, git history? What did you do in the next hour?' },
        { id: 'li3', prompt: 'Since reports of AI-agent-driven attacks started landing in 2025, what\'s changed in how your team threat-models — if anything? If nothing yet, what probably should?', hint: 'This is the exact pattern Elise is going to describe.' },
      ],
    },

    // ─── Step 2 · Vocab ───────────────────────────────────────
    {
      kind:  'vocab',
      title: 'Key phrasal verbs',
      intro: 'Eight phrasal verbs, every single one of them lifted from the debrief itself. The tech vocabulary (SIEM, IAM, S3, exfiltration, volumetric rule) you already handle — so this list targets the connective English a native security engineer uses to TELL the story out loud.',
      items: [
        { id: 'v1', word: 'to tip (sb) off',         pos: 'phrasal-verb', translation: 'Alertar, poner sobre aviso — a menudo por una señal pequeña.',              example: 'What tipped us off was the pace.',                                      definition: 'to give someone a warning or hint about something, often subtle' },
        { id: 'v2', word: 'to back off',             pos: 'phrasal-verb', translation: 'Retroceder, aflojar — en una negociación o en un ataque.',                   example: 'It backed off and pivoted the second it hit MFA.',                       definition: 'to retreat or ease pressure on something' },
        { id: 'v3', word: 'to work (sth) out',        pos: 'phrasal-verb', translation: 'Averiguar, deducir — a partir de pistas.',                                 example: 'The agent worked out which tenant the key belonged to.',                 definition: 'to figure out by reasoning, usually from indirect evidence' },
        { id: 'v4', word: 'to lock (sth) down',       pos: 'phrasal-verb', translation: 'Asegurar, restringir — bloquear el acceso.',                                example: 'An S3 bucket we forgot to lock down.',                                    definition: 'to secure something so it can\'t be accessed or changed' },
        { id: 'v5', word: 'to sift through',          pos: 'phrasal-verb', translation: 'Revisar con cuidado, filtrar — como quien separa harina.',                  example: 'It sifted through the bucket.',                                           definition: 'to examine a large amount of material carefully to find what matters' },
        { id: 'v6', word: 'to spin (sth) up',         pos: 'phrasal-verb', translation: 'Levantar, lanzar — un servicio, una instancia, un túnel.',                  example: 'A Cloudflare tunnel it spun up on the fly.',                              definition: 'to create and start running an instance, service, or resource quickly' },
        { id: 'v7', word: 'to roll (sth) out',        pos: 'phrasal-verb', translation: 'Desplegar, poner en producción.',                                           example: 'A volumetric rule we\'d rolled out two weeks ago.',                        definition: 'to deploy or release something, often gradually or widely' },
        { id: 'v8', word: 'to pull (sth) off',        pos: 'phrasal-verb', translation: 'Lograr algo difícil — con un matiz de admiración (a regañadientes a veces).', example: 'Pulling that off at that speed is unnerving.',                           definition: 'to achieve something difficult or impressive — often said with grudging respect' },
      ],
      quiz: [
        {
          kind: 'mcq',
          id: 'vq1',
          prompt: 'In "What tipped us off was the pace", tipped (sb) off means…',
          options: [
            { id: 'a', text: 'physically knocked something over' },
            { id: 'b', text: 'alerted us / gave us the first clue' },
            { id: 'c', text: 'paid someone a bonus' },
          ],
          correct: 'b',
          explain: 'Classic incident-narrative verb. The small signal that moves you from "something is off" to "we\'re under attack".',
        },
        {
          kind: 'mcq',
          id: 'vq2',
          prompt: 'Grant says "Pulling that off at that speed is unnerving." The phrasal verb is used to convey…',
          options: [
            { id: 'a', text: 'simple approval of an easy job' },
            { id: 'b', text: 'disappointment that a plan failed' },
            { id: 'c', text: 'respect for a difficult success' },
          ],
          correct: 'c',
          explain: 'To pull (something) off = to achieve something hard. Grant is NOT congratulating the attacker — he\'s acknowledging the technical difficulty of what the agent did in a tone that\'s half admiration, half alarm.',
        },
        {
          kind: 'mcq',
          id: 'vq3',
          prompt: 'Which phrasal verb means "to examine a large amount of material carefully to find what matters"?',
          options: [
            { id: 'a', text: 'to spin up' },
            { id: 'b', text: 'to sift through' },
            { id: 'c', text: 'to back off' },
          ],
          correct: 'b',
          explain: 'The image is a flour sifter — slow, careful filtering. Perfect for "the agent sifted through the bucket" vs. "the agent dumped the bucket" (which would be noisy and crude).',
        },
        {
          kind: 'mcq',
          id: 'vq4',
          prompt: '"A rule we\'d rolled out two weeks ago." The phrasal verb to roll (sth) out here means…',
          options: [
            { id: 'a', text: 'to put it into use' },
            { id: 'b', text: 'to delete or disable it' },
            { id: 'c', text: 'to document it internally' },
          ],
          correct: 'a',
          explain: 'Standard engineering-English: you roll out a feature, a policy, a rule, a detection. Deleting would be "rolling back".',
        },
      ],
    },

    // ─── Step 3 · Prediction ─────────────────────────────────
    {
      kind:  'prediction',
      title: 'What will you hear?',
      intro: 'Before you listen: Elise is about to walk Grant through an overnight intrusion. Based on the framing so far, predict the shape of the story.',
      questions: [
        {
          kind: 'mcq',
          id: 'p1',
          prompt: 'The signal that will tip the SOC team off is most likely to be…',
          options: [
            { id: 'a', text: 'an obvious failed login from a known malicious IP' },
            { id: 'b', text: 'a ransom note left on an internal share' },
            { id: 'c', text: 'the sheer speed and pattern of probing, not the volume' },
          ],
          correct: 'c',
        },
        {
          kind: 'mcq',
          id: 'p2',
          prompt: 'The initial access vector will probably be…',
          options: [
            { id: 'a', text: 'a zero-day exploit against an unpatched service' },
            { id: 'b', text: 'a phishing email with a malicious attachment' },
            { id: 'c', text: 'a leaked credential that should have been rotated / scoped' },
          ],
          correct: 'c',
        },
        {
          kind: 'mcq',
          id: 'p3',
          prompt: 'The reason the attack was caught in time will most likely be…',
          options: [
            { id: 'a', text: 'a defensive control that fired on egress, not entry' },
            { id: 'b', text: 'a vigilant engineer noticing a weird commit' },
            { id: 'c', text: 'the attacker making a very loud, obvious mistake' },
          ],
          correct: 'a',
        },
      ],
    },

    // ─── Step 4 · Gist ───────────────────────────────────────
    {
      kind:      'gist',
      title:     'Listen for the gist',
      intro:     'Listen all the way through ONCE. Catch the SHAPE of the story — the moment Elise realised this wasn\'t a human, the vector, and Grant\'s final instructions. Specifics come next.',
      listenFor: [
        'What exactly tipped the SOC team off that this wasn\'t human',
        'Where the initial access came from',
        'How Grant wants Elise to frame the brief to the board',
      ],
      allowTranscript: false,
      questions: [
        {
          kind: 'mcq',
          id: 'g1',
          prompt: 'What makes Elise sure the attacker was an AI agent, not a human?',
          options: [
            { id: 'a', text: 'A chat log where the attacker describes the tool' },
            { id: 'b', text: 'The speed and the way it adapted to obstacles' },
            { id: 'c', text: 'An IP address traced to a known AI company' },
          ],
          correct: 'b', explain: 'She points to "the timing, the branching, the way it backed off and pivoted the second it hit MFA".',
        },
        {
          kind: 'mcq',
          id: 'g2',
          prompt: 'What does Grant tell Elise to lead with when she writes the board brief?',
          options: [
            { id: 'a', text: 'The attack theory and attribution' },
            { id: 'b', text: 'The full technical kill chain' },
            { id: 'c', text: 'The containment timeline' },
          ],
          correct: 'c', explain: 'Grant says "Lead with the containment timeline, not the attack theory."',
        },
        {
          kind:    'true-false',
          id:      'g3',
          prompt:  'Data was successfully exfiltrated from the company.',
          correct: 'F',
          explain: 'The exfil call tripped a volumetric rule rolled out two weeks earlier. Elise says: "Not that we can see" — nothing left the perimeter.',
        },
      ],
    },

    // ─── Step 5 · Detail ─────────────────────────────────────
    {
      kind:             'detail',
      title:            'Listen for detail',
      intro:            'Now listen again, pausing as needed. Transcript available — you\'ll want it for the numbers.',
      allowTranscript:  true,
      questions: [
        {
          kind:     'gap-fill',
          id:       'd1',
          sentence: 'The SIEM lit up at ___ : ___ across the dev VPCs.',
          answers:  ['02', '17'],
          alts:     [['2'], ['17']],
          hint:     'The time Elise names in the first line of her story.',
        },
        {
          kind: 'mcq',
          id: 'd2',
          prompt: 'How did Elise describe the scale and pace of the probing?',
          options: [
            { id: 'a', text: 'Over three hundred endpoints in eleven minutes' },
            { id: 'b', text: 'Several thousand endpoints in about an hour' },
            { id: 'c', text: 'A dozen endpoints over most of the night' },
          ],
          correct: 'a', explain: 'Elise says "three hundred and twelve endpoints probed inside eleven minutes".',
        },
        {
          kind: 'mcq',
          id: 'd3',
          prompt: 'The stale AWS key that got the attacker in came from…',
          options: [
            { id: 'a', text: 'a developer\'s personal GitHub repo, from September' },
            { id: 'b', text: 'a public S3 bucket' },
            { id: 'c', text: 'a leaked Slack message from a former employee' },
          ],
          correct: 'a', explain: 'A dev "committed a .env with a stale AWS key to a personal repo back in September".',
        },
        {
          kind: 'mcq',
          id: 'd4',
          prompt: 'Even though the key itself had been rotated, the attacker still got in because…',
          options: [
            { id: 'a', text: 'the key hadn\'t actually been rotated at all by the team' },
            { id: 'b', text: 'the dev reused the same key in several other services' },
            { id: 'c', text: 'its IAM role could still read an open S3 bucket' },
          ],
          correct: 'c',
          explain: '"The key itself had been rotated — but the IAM role it was attached to still had read on an S3 bucket we forgot to lock down." The misconfiguration survived the rotation.',
        },
        {
          kind: 'mcq',
          id: 'd5',
          prompt: 'Once inside, what\'s the behaviour that bothers Elise most?',
          options: [
            { id: 'a', text: 'That the agent copied the whole bucket blindly' },
            { id: 'b', text: 'That the agent selected only customer data' },
            { id: 'c', text: 'That the agent deleted everything on the way out' },
          ],
          correct: 'b', explain: 'Elise says it "sifted through the bucket, pulled only the files with customer PII".',
        },
        {
          kind: 'mcq',
          id: 'd6',
          prompt: 'How did the agent stage the planned exfiltration?',
          options: [
            { id: 'a', text: 'Behind a Cloudflare tunnel it spun up on the fly' },
            { id: 'b', text: 'By emailing the files to a Protonmail account' },
            { id: 'c', text: 'By copying them to a USB device' },
          ],
          correct: 'a', explain: 'Elise says it staged the files "behind a Cloudflare tunnel it spun up on the fly".',
        },
        {
          kind:     'gap-fill',
          id:       'd7',
          sentence: 'The exfil call tripped a ___ rule they\'d rolled out two weeks ago.',
          answers:  ['volumetric'],
          hint:     'Elise names the detection type directly.',
        },
        {
          kind:    'true-false',
          id:      'd8',
          prompt:  'Elise believes this was a one-off incident targeting only their company.',
          correct: 'F',
          explain: '"I\'m not calling this a one-off. If I had to guess, I\'d say we were one of twenty or thirty targets this quarter."',
        },
      ],
    },

    // ─── Step 6 · Language Awareness ─────────────────────────
    {
      kind:  'language-awareness',
      title: 'Notice this grammar',
      intro: 'Five B2+ structures that are doing the real work in this debrief. Each of them appears verbatim in the audio — the point isn\'t to learn new words, it\'s to see HOW a competent speaker builds dramatic emphasis in a technical story.',
      chunks: [
        {
          id:       'c1',
          chunk:    'What + subject + verb + was/were X   (what-cleft)',
          category: 'grammar-pattern',
          gloss:    'Lo que nos alertó fue… — cleft con "what" para enfatizar el elemento clave',
          example:  '"What tipped us off was the pace."',
          notice:   'Cleft sentences package a normal sentence ("The pace tipped us off") so that the most interesting part lands at the end. Absolutely standard in professional storytelling: "What saved us was the egress rule." "What worries me is the pattern." Put the surprise at the end of the sentence.',
        },
        {
          id:       'c2',
          chunk:    'The agent must have + past participle   (perfect modal of deduction)',
          category: 'grammar-pattern',
          gloss:    'Debe haber + participio — deducción sobre el pasado',
          example:  '"The agent must have scraped GitHub, correlated the username with our LinkedIn footprint, and worked out which tenant the key belonged to."',
          notice:   'When you\'re reconstructing an attack chain after the fact, you\'re not stating facts — you\'re inferring. "Must have" = I\'m very sure this is how it happened. Compare "might have / could have" (less sure) and "couldn\'t have" (impossible). This is the backbone of every post-mortem.',
        },
        {
          id:       'c3',
          chunk:    'Not only + did + subject + verb, (subject) + verb   (inversion for emphasis)',
          category: 'grammar-pattern',
          gloss:    'No sólo… sino que también… — inversión después del "Not only" inicial',
          example:  '"Not only did they find the weak key, they chained four services together without a single noisy request."',
          notice:   'When "Not only" starts the sentence, English flips the subject and the auxiliary: Not only DID they find… — never "Not only they found". High-register, emphatic, very common when a speaker wants to show that something was impressive OR alarming.',
        },
        {
          id:       'c4',
          chunk:    'This is the (part / bit / thing) that + verb',
          category: 'discourse-marker',
          gloss:    'Esto es lo que me preocupa… — focalización suave antes de la bomba',
          example:  '"This is the part that bothers me — the agent didn\'t just dump what it found."',
          notice:   'Another cleft family. Pre-announces the sentence as the important one so the listener leans in. Works with almost any emotional verb: "This is the bit that surprised us." "This is the thing that doesn\'t add up."',
        },
        {
          id:       'c5',
          chunk:    'If I had to guess, I\'d say…   (hedged speculative conditional)',
          category: 'register',
          gloss:    'Si tuviera que adivinar, diría… — opinión informada pero no confirmada',
          example:  '"If I had to guess, I\'d say we were one of twenty or thirty targets this quarter."',
          notice:   'Second-conditional softener. Signals "I\'m going out on a limb here, not stating a fact" — perfect for incident reports, estimates, early attribution. Lets a senior engineer give an opinion without promising it.',
        },
      ],
    },

    // ─── Step 7 · Controlled Practice ────────────────────────
    {
      kind:  'controlled-practice',
      title: 'Guided practice',
      intro: 'Reuse the exact grammar chunks and phrasal verbs from the lesson. Every sentence below is anchored in the ideas you just heard — stale keys, AI agents, misconfigured buckets, detection rules — so the language carries the context, not the other way round.',
      activities: [
        {
          kind: 'mcq',
          id: 'cp1',
          prompt: 'Rewrite with a what-cleft to put the surprise at the end: "The egress rule saved us."',
          options: [
            { id: 'a', text: 'That the egress rule saved us.' },
            { id: 'b', text: 'What saved us was the egress rule.' },
            { id: 'c', text: 'The egress rule, that\'s what saved us was.' },
          ],
          correct: 'b',
          explain: 'What + subject + verb + was X. Same structure as "What tipped us off was the pace."',
        },
        {
          kind:     'gap-fill',
          id:       'cp2',
          sentence: 'They rotated the key, but forgot the IAM role. The attacker ___ ___ scraped the leaked key, then ___ ___ which role was still misconfigured.',
          answers:  ['must', 'have', 'worked', 'out'],
          hint: 'First two blanks: you are almost sure about a past action. Last two: a phrasal verb for finding an answer by thinking.',
        },
        {
          kind:     'gap-fill',
          id:       'cp3',
          sentence: 'Not ___ ___ they find the stale key, they also ___ a Cloudflare tunnel to stage the exfil.',
          answers:  ['only', 'did', 'spun up'],
          alts:     [['only'], ['did'], ['spun up', 'spin up']],
          hint: 'After a negative opening, the auxiliary goes before the subject. Last blank: a two-word phrasal verb, in the past, for launching a service quickly.',
        },
        {
          kind: 'mcq',
          id: 'cp4',
          prompt: 'Which sentence uses the phrasal verb to sift through correctly, matching the way Elise used it?',
          options: [
            { id: 'a', text: 'The agent sifted through the files and kept a few.' },
            { id: 'b', text: 'The agent sifted through the attack by accident.' },
            { id: 'c', text: 'Our team sifted through the perimeter in minutes.' },
          ],
          correct: 'a',
          explain: 'Sift through takes a corpus of material you examine carefully — logs, a bucket, emails. Not actions and not perimeters.',
        },
        {
          kind:     'gap-fill',
          id:       'cp5',
          sentence: 'The S3 bucket was misconfigured for months — this is the ___ that ___ me most.',
          answers:  ['part', 'bothers'],
          alts:     [['bit', 'thing']],
          hint: 'The structure Elise uses to focus on one worrying detail: a noun for "piece", then a verb for "worries".',
        },
        {
          kind:     'gap-fill',
          id:       'cp6',
          sentence: 'We don\'t have attribution yet. If I ___ ___ guess, I\'d ___ it\'s the same crew Anthropic described in November.',
          answers:  ['had', 'to', 'say'],
          hint:     'Hedged speculative conditional — three slots, one chunk.',
        },
      ],
    },

    // ─── Step 8 · Production ─────────────────────────────────
    {
      kind:         'production',
      title:        'Now you',
      intro:        'Think of a recent incident, near-miss, or weird signal you\'ve seen in your own infrastructure — or an industry incident you followed closely. Brief an imaginary CTO on it, out loud.',
      mode:         'speaking',
      prompt:       'Record 60-90 seconds briefing an imaginary CTO on a security incident (real or composite). Cover: (1) what first tipped you off, (2) your working theory of the attack chain using "must have…", (3) one thing that bothers you using "This is the part that…", (4) your hedged attribution using "If I had to guess, I\'d say…". Use at least 3 of the vocab phrasal verbs (tip off, back off, work out, lock down, sift through, spin up, roll out, pull off) and at least 2 of the grammar chunks from Step 6.',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minSeconds:   60,
    },
  ],
};
