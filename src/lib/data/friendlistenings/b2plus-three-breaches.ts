// Friendlistenings® — B2+ · Three breaches, three open doors
//
// Fourth security entry for the same student (after the npm supply-chain
// attack, the invoice fraud and the AI-agent breach). Those were fictional
// incidents told from inside one team; this one compares three REAL breaches
// from outside: Equifax (2017), Maersk / NotPetya (2017), Marks & Spencer (2025).
// Tessa and Joel are fictional; the facts come from the references below.
//
// Language focus: talking about what could have gone differently — inverted
// third conditional (Had it been…), "it wasn't until… that", "all it took was",
// "come down to", "however + adjective". None is a target in the earlier three.

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB2PlusThreeBreaches: FLLesson = {
  id:           'b2plus-three-breaches',
  title:        'Three breaches, three open doors',
  subtitle:     'What Equifax, Maersk and Marks & Spencer have in common',
  level:        'B2+',
  topic:        'Cybersecurity breaches · real cases · lessons learned',
  scenario:     'Tessa interviews Joel, who helps companies recover from cyberattacks, about three famous breaches: a missed update at Equifax, a stray attack that hit Maersk, and a convincing lie that got attackers into Marks & Spencer.',
  estimatedMin: 55,
  tags:         ['tech', 'security', 'data-breach', 'case-study', 'inverted-conditionals', 'phrasal-verbs'],
  createdAt:    '2026-12-28',

  cover: {
    accent: '#334E7B',
    emoji:  '🔓',
  },

  references: [
    {
      citation: 'TechCrunch (10 December 2018). Equifax breach was "entirely preventable", says House report.',
      url:      'https://techcrunch.com/2018/12/10/equifax-breach-preventable-house-oversight-report/',
      note:     'The unpatched system, the expired certificate, more than two months of access and 148 million consumers.',
    },
    {
      citation: 'BankInfoSecurity (11 September 2018). Postmortem: multiple failures behind the Equifax breach.',
      url:      'https://www.bankinfosecurity.com/postmortem-multiple-failures-behind-equifax-breach-a-11480',
      note:     'Summary of the US GAO audit, including the out-of-date mailing list for security alerts.',
    },
    {
      citation: 'Greenberg, A. (22 August 2018). The untold story of NotPetya, the most devastating cyberattack in history. WIRED.',
      url:      'https://www.wired.com/story/notpetya-cyberattack-ukraine-russia-code-crashed-the-world/',
      note:     'The source of the Ghana story: the one surviving copy, offline because of a power cut.',
    },
    {
      citation: 'BleepingComputer (July 2025). M&S confirms social engineering led to massive ransomware attack.',
      url:      'https://www.bleepingcomputer.com/news/security/mands-confirms-social-engineering-led-to-massive-ransomware-attack/',
      note:     'How the attackers got in by pretending to be someone else.',
    },
    {
      citation: 'Computer Weekly (May 2025). M&S cyber attack disruption likely to last until July.',
      url:      'https://www.computerweekly.com/news/366624272/MS-cyber-attack-disruption-likely-to-last-until-July',
      note:     'The estimate of about £300 million in lost operating profit.',
    },
  ],

  audio: {
    durationSec: 147,
    speakers: [
      {
        id: 'tessa', displayName: 'Tessa', accent: 'UK', gender: 'f',
        suggestedVoice: { voiceId: 'ThT5KcBeYPX3keUQqHPh', name: 'Dorothy', note: 'ElevenLabs · British female, deliberate and mature — a well-prepared interviewer. Same voice as Camila in the two-price park lesson.' },
      },
      {
        id: 'joel', displayName: 'Joel', accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'iP95p4xoKVk53GoZ742B', name: 'Chris', note: 'ElevenLabs · casual conversational US male — relaxed expert telling war stories. Same voice as Ben in the two-price park lesson.' },
      },
    ],
    script: [
      { speakerId: 'tessa', approxStartSec:   0, text: 'Joel, you help companies recover from cyberattacks. When a big company gets hacked, is it usually something brilliant?' },
      { speakerId: 'joel',  approxStartSec:   7, text: 'Well, hardly ever. People picture a genius in a dark room. Most of the time, somebody left a door open and nobody noticed. Let me give you three examples.' },
      { speakerId: 'tessa', approxStartSec:  16, text: 'Go on. Start with the one everybody\'s heard of.' },
      { speakerId: 'joel',  approxStartSec:  20, text: 'Equifax, twenty seventeen. In March, the US government warned companies about a hole in a popular piece of web software. There was already a fix. But inside Equifax, the warning went out to an old mailing list, and one system slipped through the net. Had that system been updated, we wouldn\'t be talking about it today.' },
      { speakerId: 'tessa', approxStartSec:  38, text: 'But surely they had tools watching the network?' },
      { speakerId: 'joel',  approxStartSec:  41, text: 'They did, but the tool had gone blind. A security certificate had expired months earlier, so it couldn\'t inspect the traffic. It wasn\'t until somebody renewed that certificate that they spotted the attackers, who\'d been inside for more than two months. About a hundred and forty-eight million people were affected.' },
      { speakerId: 'tessa', approxStartSec:  59, text: 'Ouch. And the second one?' },
      { speakerId: 'joel',  approxStartSec:  61, text: 'Maersk, the shipping giant, that same summer. The attack was aimed at Ukraine. It was hidden in an update for a Ukrainian tax program, and Maersk got caught up in it. They had to rebuild their whole network in about ten days, and it cost them around three hundred million dollars.' },
      { speakerId: 'tessa', approxStartSec:  78, text: 'How do you rebuild a network from nothing?' },
      { speakerId: 'joel',  approxStartSec:  80, text: 'With a lot of luck. Every copy of one crucial system had been wiped out, except for one, in an office in Ghana. There\'d been a power cut, so that machine was offline when the attack hit. Had the lights stayed on, they\'d have lost that one too.' },
      { speakerId: 'tessa', approxStartSec:  96, text: 'So a power cut saved them! And number three?' },
      { speakerId: 'joel',  approxStartSec:  99, text: 'Marks and Spencer, the British retailer, in twenty twenty-five. The attackers didn\'t break in. They pretended to be somebody else and talked their way in through an outside supplier. All it took was a convincing story. Customers couldn\'t order online for more than six weeks, and the company expected to lose around three hundred million pounds.' },
      { speakerId: 'tessa', approxStartSec: 119, text: 'So what do the three have in common?' },
      { speakerId: 'joel',  approxStartSec: 121, text: 'They all come down to something boring. However good your technology is, somebody has to look after the dull jobs: the updates, the certificates, the phone call to check who\'s really asking.' },
      { speakerId: 'tessa', approxStartSec: 131, text: 'Some of our listeners will be thinking, "We\'re too small. Nobody would attack us."' },
      { speakerId: 'joel',  approxStartSec: 136, text: 'Well, you don\'t have to be the target to get hurt. Just look at Maersk. So don\'t only ask how to keep people out. Ask how soon you\'d notice, and how fast you could get back on your feet.' },
    ],
  },

  steps: [
    {
      kind:      'lead-in',
      title:     'Before we start',
      intro:     'You have already heard three security stories told from inside a team. This time, someone looks back at three real breaches that made the news and asks a simple question: how did the attackers get in?',
      hookEmoji: '🔓',
      openQuestions: [
        { id: 'li1', prompt: 'Which real data breach do you remember best? What do you think went wrong?' },
        { id: 'li2', prompt: 'In your experience, what is the weakest point in most companies: the software, the suppliers, or the people?' },
        { id: 'li3', prompt: 'If your company lost every computer tonight, what would you need first tomorrow morning?', hint: 'Think about what has to work before anything else can.' },
      ],
    },

    {
      kind:  'vocab',
      title: 'Key vocabulary',
      intro: 'Eight expressions from the interview. You already know the technical words, so this list is about telling the story.',
      items: [
        { id: 'v1', word: 'to slip through the net',  pos: 'idiom',        translation: 'Pasar inadvertido, escaparse de un control.', example: 'One system slipped through the net.', definition: 'to be missed by a system that should have caught it' },
        { id: 'v2', word: 'to go blind',              pos: 'phrase',       translation: 'Quedarse ciego; aquí, dejar de detectar.', example: 'The tool had gone blind.', definition: 'to lose the ability to see; here, to stop detecting anything' },
        { id: 'v3', word: 'to spot',                  pos: 'verb',         translation: 'Detectar, darse cuenta de algo.', example: 'They spotted the attackers.', definition: 'to notice someone or something, especially when it is not easy' },
        { id: 'v4', word: 'to get caught up in (sth)', pos: 'phrasal-verb', translation: 'Verse envuelto en algo sin quererlo.', example: 'Maersk got caught up in it.', definition: 'to become involved in something you did not choose' },
        { id: 'v5', word: 'to wipe (sth) out',        pos: 'phrasal-verb', translation: 'Destruir o borrar por completo.', example: 'Every copy had been wiped out.', definition: 'to destroy something completely' },
        { id: 'v6', word: 'to talk your way in',      pos: 'idiom',        translation: 'Lograr entrar a punta de labia.', example: 'They talked their way in through an outside supplier.', definition: 'to get access by persuading or deceiving someone' },
        { id: 'v7', word: 'to look after (sth)',      pos: 'phrasal-verb', translation: 'Encargarse de algo, cuidarlo.', example: 'Somebody has to look after the dull jobs.', definition: 'to be responsible for something and keep it in good condition' },
        { id: 'v8', word: 'to get back on your feet', pos: 'idiom',        translation: 'Recuperarse, volver a ponerse en pie.', example: 'How fast could you get back on your feet?', definition: 'to return to normal after a difficult time' },
      ],
      quiz: [
        {
          kind: 'mcq', id: 'vq1',
          prompt: 'A mistake that slipped through the net was…',
          options: [
            { id: 'a', text: 'not caught by the usual checks' },
            { id: 'b', text: 'made on purpose by an employee' },
            { id: 'c', text: 'found on the internet by a user' },
          ],
          correct: 'a',
          explain: 'Imagine a fishing net: most fish are caught, but one gets out. It has nothing to do with the internet.',
        },
        {
          kind: 'mcq', id: 'vq2',
          prompt: 'If someone talks their way into a building, they…',
          options: [
            { id: 'a', text: 'speak loudly until security arrives' },
            { id: 'b', text: 'phone ahead to book an appointment' },
            { id: 'c', text: 'persuade someone to let them through' },
          ],
          correct: 'c',
          explain: 'The weapon is words. You can also talk your way out of trouble, or out of a fine.',
        },
        {
          kind: 'mcq', id: 'vq3',
          prompt: 'Which company got caught up in a problem?',
          options: [
            { id: 'a', text: 'One that planned an attack on its rival' },
            { id: 'b', text: 'One that was hit by a fight between others' },
            { id: 'c', text: 'One that solved the problem before lunch' },
          ],
          correct: 'b',
          explain: 'You get caught up in something you did not start or choose, like traffic, a scandal or somebody else\'s war.',
        },
        {
          kind: 'mcq', id: 'vq4',
          prompt: 'After the fire, the shop took a year to get back on its feet. In other words, it…',
          options: [
            { id: 'a', text: 'moved to another street' },
            { id: 'b', text: 'returned to normal slowly' },
            { id: 'c', text: 'closed down for good' },
          ],
          correct: 'b',
          explain: 'The idiom compares recovery to standing up again after a fall. It works for people, companies and countries.',
        },
      ],
    },

    {
      kind:  'prediction',
      title: 'What will you hear?',
      intro: 'Joel is going to describe Equifax, Maersk and Marks & Spencer. Guess before you listen.',
      questions: [
        {
          kind: 'mcq', id: 'p1',
          prompt: 'According to Joel, most big breaches are probably caused by…',
          options: [
            { id: 'a', text: 'extremely clever hackers' },
            { id: 'b', text: 'angry former employees' },
            { id: 'c', text: 'simple things nobody checked' },
          ],
          correct: 'c',
        },
        {
          kind: 'mcq', id: 'p2',
          prompt: 'What do you think helped Maersk to recover?',
          options: [
            { id: 'a', text: 'A stroke of good luck' },
            { id: 'b', text: 'A payment to the attackers' },
            { id: 'c', text: 'A rival shipping company' },
          ],
          correct: 'a',
        },
        {
          kind: 'mcq', id: 'p3',
          prompt: 'How do you think the attackers got into Marks & Spencer?',
          options: [
            { id: 'a', text: 'By stealing a laptop' },
            { id: 'b', text: 'By lying to someone' },
            { id: 'c', text: 'By guessing a password' },
          ],
          correct: 'b',
        },
      ],
    },

    {
      kind:      'gist',
      title:     'Listen for the gist',
      intro:     'Listen once without stopping. Match each company to its open door.',
      listenFor: [
        'The weak point in each of the three stories',
        'What the three stories have in common',
        'Joel\'s advice at the end',
      ],
      allowTranscript: false,
      questions: [
        {
          kind: 'mcq', id: 'g1',
          prompt: 'What is Joel\'s main point about the three breaches?',
          options: [
            { id: 'a', text: 'Routine jobs matter more than people think' },
            { id: 'b', text: 'Large companies should spend more on tools' },
            { id: 'c', text: 'Hackers are becoming impossible to stop' },
          ],
          correct: 'a',
          explain: 'He says they "all come down to something boring": updates, certificates and checking who is really asking.',
        },
        {
          kind: 'mcq', id: 'g2',
          prompt: 'How is Maersk different from the other two companies?',
          options: [
            { id: 'a', text: 'It discovered the attack before any damage was done' },
            { id: 'b', text: 'It had ignored several warnings from the government' },
            { id: 'c', text: 'It was hit by an attack that was aimed at someone else' },
          ],
          correct: 'c',
          explain: 'The attack was aimed at Ukraine, and Maersk "got caught up in it".',
        },
        {
          kind: 'true-false', id: 'g3',
          prompt: 'Joel thinks small companies are safe because nobody would attack them.',
          correct: 'F',
          explain: 'He answers that "you don\'t have to be the target to get hurt".',
        },
      ],
    },

    {
      kind:            'detail',
      title:           'Listen for detail',
      intro:           'Listen again and stop when you need to. The transcript is available, but try the questions first.',
      allowTranscript: true,
      questions: [
        {
          kind: 'mcq', id: 'd1',
          prompt: 'Why was one Equifax system never fixed?',
          options: [
            { id: 'a', text: 'The solution had not been released yet' },
            { id: 'b', text: 'The alert went to an outdated list of people' },
            { id: 'c', text: 'The managers thought it would cost too much' },
          ],
          correct: 'b',
          explain: 'There was already a fix, but inside Equifax "the warning went out to an old mailing list".',
        },
        {
          kind: 'gap-fill', id: 'd2',
          sentence: 'The monitoring tool couldn\'t inspect the traffic because a security ___ had ___ months earlier.',
          answers:  ['certificate', 'expired'],
          alts:     [[], ['run out']],
          hint:     'First, a digital document. Then a verb we also use for passports and milk.',
        },
        {
          kind: 'mcq', id: 'd3',
          prompt: 'How long were the attackers inside Equifax before anyone noticed?',
          options: [
            { id: 'a', text: 'Just under ten days' },
            { id: 'b', text: 'About six weeks' },
            { id: 'c', text: 'Over two months' },
          ],
          correct: 'c',
          explain: 'Joel says they had "been inside for more than two months". Ten days and six weeks belong to the other stories.',
        },
        {
          kind: 'mcq', id: 'd4',
          prompt: 'Where was the attack that hit Maersk hidden?',
          options: [
            { id: 'a', text: 'In an update for tax software' },
            { id: 'b', text: 'In an email about a delivery' },
            { id: 'c', text: 'In a file from a ship\'s captain' },
          ],
          correct: 'a',
          explain: 'It was "hidden in an update for a Ukrainian tax program".',
        },
        {
          kind: 'mcq', id: 'd5',
          prompt: 'Why did the copy in Ghana survive?',
          options: [
            { id: 'a', text: 'It was protected by newer software' },
            { id: 'b', text: 'It was offline when the attack came' },
            { id: 'c', text: 'It was kept in a locked safe' },
          ],
          correct: 'b',
          explain: 'There had been a power cut, "so that machine was offline when the attack hit".',
        },
        {
          kind: 'gap-fill', id: 'd6',
          sentence: 'The attackers got into Marks & Spencer through an outside ___, and customers couldn\'t order online for more than ___ weeks.',
          answers:  ['supplier', 'six'],
          alts:     [[], ['6']],
          hint:     'A company that sells you goods or services, then a number.',
        },
        {
          kind: 'true-false', id: 'd7',
          prompt: 'The attackers used very advanced software to break into Marks & Spencer.',
          correct: 'F',
          explain: 'Joel says they "didn\'t break in". They pretended to be somebody else: "All it took was a convincing story."',
        },
        {
          kind: 'mcq', id: 'd8',
          prompt: 'What does Joel tell listeners to ask themselves?',
          options: [
            { id: 'a', text: 'How quickly they would notice and recover' },
            { id: 'b', text: 'How much an attacker would want from them' },
            { id: 'c', text: 'How many tools they need to feel protected' },
          ],
          correct: 'a',
          explain: 'His last line: "Ask how soon you\'d notice, and how fast you could get back on your feet."',
        },
      ],
    },

    {
      kind:  'language-awareness',
      title: 'Notice this language',
      intro: 'Joel keeps returning to one idea: a small change would have produced a different ending. These five patterns help you say that with precision.',
      chunks: [
        {
          id: 'c1', category: 'grammar-pattern',
          chunk:   'Had + subject + past participle, … would(n\'t)…',
          gloss:   'Si se hubiera… / De haberse…',
          example: '"Had that system been updated, we wouldn\'t be talking about it today."',
          notice:  'This is "If that system had been updated…" without "if". "Had" moves to the front. It sounds more formal and more dramatic. Here the result is about now, so Joel uses "wouldn\'t be". In the Ghana sentence the result is in the past: "they\'d have lost that one too".',
        },
        {
          id: 'c2', category: 'grammar-pattern',
          chunk:   'It wasn\'t until X that Y',
          gloss:   'No fue hasta X que Y',
          example: '"It wasn\'t until somebody renewed that certificate that they spotted the attackers."',
          notice:  'It stresses how late something happened. The verb after "that" is affirmative: "that they spotted", not "that they didn\'t spot".',
        },
        {
          id: 'c3', category: 'discourse-marker',
          chunk:   'All it took was + noun',
          gloss:   'Bastó con… / Solo hizo falta…',
          example: '"All it took was a convincing story."',
          notice:  'A small cause with a big result. The verb stays singular even though the sentence begins with "all".',
        },
        {
          id: 'c4', category: 'phrasal-verb',
          chunk:   'come down to (sth)',
          gloss:   'Reducirse a, depender en el fondo de…',
          example: '"They all come down to something boring."',
          notice:  'Use it to name the one thing that really matters after a long discussion. "To" is a preposition here, so a verb after it takes -ing: "It comes down to checking."',
        },
        {
          id: 'c5', category: 'grammar-pattern',
          chunk:   'However + adjective + subject + verb, …',
          gloss:   'Por muy… que sea, …',
          example: '"However good your technology is, somebody has to look after the dull jobs."',
          notice:  'This is not the "however" that means "but". It means "it doesn\'t matter how good". The adjective comes straight after it: "however good your technology is", not "however your technology is good".',
        },
      ],
    },

    {
      kind:  'controlled-practice',
      title: 'Guided practice',
      intro: 'Use the patterns from the interview to talk about what went wrong and what could have been different.',
      activities: [
        {
          kind: 'mcq', id: 'cp1',
          prompt: 'Which sentence means the same as "If they had tested the backup, they would have found the problem"?',
          options: [
            { id: 'a', text: 'Had they tested the backup, they would have found the problem.' },
            { id: 'b', text: 'They had tested the backup, so they would have found the problem.' },
            { id: 'c', text: 'Have they tested the backup, they would have found the problem.' },
          ],
          correct: 'a',
          explain: 'Remove "if" and move "had" to the front. The rest of the sentence stays the same.',
        },
        {
          kind: 'gap-fill', id: 'cp2',
          sentence: 'It wasn\'t ___ a customer complained ___ the bank noticed the mistake.',
          answers:  ['until', 'that'],
          alts:     [['till'], []],
          hint:     'You are stressing how late the bank noticed. One word of time, then a linking word.',
        },
        {
          kind: 'gap-fill', id: 'cp3',
          sentence: 'The thieves didn\'t need any tools. ___ it ___ was a uniform and a smile.',
          answers:  ['All', 'took'],
          alts:     [[], ['needed', 'required']],
          hint:     'A small cause with a big result. The second word is a past verb we also use with time.',
        },
        {
          kind: 'mcq', id: 'cp4',
          prompt: 'Complete the sentence: "…, you still need a backup."',
          options: [
            { id: 'a', text: 'However your system is reliable' },
            { id: 'b', text: 'However is reliable your system' },
            { id: 'c', text: 'However reliable your system is' },
          ],
          correct: 'c',
          explain: 'The adjective goes straight after "however", and then the subject and the verb in their normal order.',
        },
        {
          kind: 'gap-fill', id: 'cp5',
          sentence: 'We talked for hours, but in the end it all ___ ___ to trust.',
          answers:  ['came', 'down'],
          alts:     [['comes', 'boiled', 'boils'], []],
          hint:     'A phrasal verb for naming the one thing that really matters.',
        },
        {
          kind: 'mcq', id: 'cp6',
          prompt: 'The checks were good, but one fake account was never noticed. Which sentence describes this?',
          options: [
            { id: 'a', text: 'One fake account got back on its feet.' },
            { id: 'b', text: 'One fake account slipped through the net.' },
            { id: 'c', text: 'One fake account looked after the checks.' },
          ],
          correct: 'b',
          explain: 'Something slips through the net when a control that should have caught it misses it.',
        },
      ],
    },

    {
      kind:         'production',
      title:        'Now you',
      intro:        'Tessa has invited you to describe a fourth case. Choose a real breach, or a problem from your own work with the names removed.',
      mode:         'speaking',
      prompt:       'Record 60-90 seconds. Explain: (1) what the open door was, (2) how long it took to notice, using "It wasn\'t until…", (3) what would have changed the ending, using "Had…", and (4) what it all comes down to. Use at least three of the patterns from Step 6 and three expressions from the vocabulary list. Leave out anything confidential.',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minSeconds:   60,
    },
  ],
};
