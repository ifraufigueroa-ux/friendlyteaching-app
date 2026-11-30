// FriendlyTeaching.cl — Daily Practice: pronunciation extras
//
// A second pronunciation unit per CEFR level (plus a brand-new C1 one)
// to round out the catalogue. Each unit targets a different phonetic
// angle from the wave 3 pronunciation units so students get coverage,
// not repetition.
//
// Shape: same PronunciationExercise type used in wave 3 — recorder +
// Whisper + ElevenLabs reference. No new runner changes required.

import type { PracticeUnit } from '@/types/practice';

export const EXTRA_UNITS_PRONUNCIATION_EXTRAS: PracticeUnit[] = [

  // ╔══════════════════════ A0 ══════════════════════╗

  {
    id: 'a0-pronunciation-numbers-alphabet',
    level: 'A0',
    skill: 'listening',
    title: 'Pronunciation · numbers & letters',
    description: 'Say numbers and letters clearly — the foundation of every phone call.',
    icon: '🔢',
    quickLesson: {
      summary: 'Numbers and letters are the first thing anyone spells out loud. Get them right and you will survive any customer-service call.',
      summaryEs: 'Los números y las letras son lo primero que alguien deletrea en voz alta. Dominarlos te permite sobrevivir cualquier llamada de servicio al cliente.',
      sections: [
        {
          heading: 'Teen vs ty',
          headingEs: 'Teen vs ty',
          body: 'Thir-TEEN has the stress on the SECOND syllable. THIR-ty has it on the FIRST. Students who stress both the same way get misheard constantly.',
          bodyEs: 'Thir-TEEN lleva el acento en la SEGUNDA sílaba. THIR-ty lo lleva en la PRIMERA. Si pones el acento igual en las dos, te van a malinterpretar todo el tiempo.',
          examples: [
            'THIR-teen vs THIR-ty',
            'FIF-teen vs FIF-ty',
            'EIGH-teen vs EIGH-ty',
          ],
          examplesEs: [
            'THIR-teen (13) vs THIR-ty (30)',
            'FIF-teen (15) vs FIF-ty (50)',
            'EIGH-teen (18) vs EIGH-ty (80)',
          ],
          tip: 'If the native asks "fifty or fifteen?", they did not mishear — you moved the stress.',
          tipEs: 'Si un nativo te pregunta "¿fifty o fifteen?", no te escuchó mal — tú moviste el acento.',
        },
        {
          heading: 'Tricky letters',
          headingEs: 'Letras con trampa',
          body: 'The letters E, I, A, J, G, R trip Spanish speakers because their names do not match Spanish letter names.',
          bodyEs: 'Las letras E, I, A, J, G, R confunden a los hispanohablantes porque sus nombres no coinciden con los nombres españoles.',
          examples: [
            'E = /iː/ (not "e")',
            'I = /aɪ/ (not "i")',
            'A = /eɪ/ (not "a")',
            'J = /dʒeɪ/ (not "jota")',
          ],
          examplesEs: [
            'E = /iː/ (no suena como "e" en español)',
            'I = /aɪ/ (no suena como "i" en español)',
            'A = /eɪ/ (no suena como "a" en español)',
            'J = /dʒeɪ/ (no se dice "jota")',
          ],
        },
      ],
    },
    exercises: [
      { id: 'a0-pna-01', type: 'pronunciation', prompt: 'Say the sentence.',  targetPhrase: 'My phone number is five five five.',   focus: 'Clear /v/ sound in "five"' },
      { id: 'a0-pna-02', type: 'pronunciation', prompt: 'Mind the stress.',   targetPhrase: 'I am thirteen years old.',             focus: 'thir-TEEN, stress on second syllable' },
      { id: 'a0-pna-03', type: 'pronunciation', prompt: 'Mind the stress.',   targetPhrase: 'My grandmother is thirty.',            focus: 'THIR-ty, stress on first syllable' },
      { id: 'a0-pna-04', type: 'pronunciation', prompt: 'Spell it out.',      targetPhrase: 'My name is Anna. A N N A.',            focus: 'Letter A = /eɪ/' },
      { id: 'a0-pna-05', type: 'pronunciation', prompt: 'Spell it out.',      targetPhrase: 'My email is info at friendly dot cl.', focus: 'Natural pace on "at" and "dot"' },
      { id: 'a0-pna-06', type: 'pronunciation', prompt: 'Say each letter.',   targetPhrase: 'I live on J Street.',                  focus: 'J = /dʒeɪ/, not "jota"' },
      { id: 'a0-pna-07', type: 'pronunciation', prompt: 'Say the number.',    targetPhrase: 'The price is twenty-five dollars.',    focus: 'Flap /t/ in "twenty"' },
      { id: 'a0-pna-08', type: 'pronunciation', prompt: 'Say the sentence.',  targetPhrase: 'I have one sister and two brothers.',  focus: 'Clear /w/ in "one"' },
      { id: 'a0-pna-09', type: 'pronunciation', prompt: 'Say the sentence.',  targetPhrase: 'My address is one hundred Main Street.', focus: 'Weak "a" in "address"' },
      { id: 'a0-pna-10', type: 'pronunciation', prompt: 'Say each letter.',   targetPhrase: 'I live in the U S A.',                 focus: 'Y-U-S-EH, three separate letters' },
    ],
  },

  // ╔══════════════════════ A1 ══════════════════════╗

  {
    id: 'a1-pronunciation-questions',
    level: 'A1',
    skill: 'listening',
    title: 'Pronunciation · question intonation',
    description: 'Yes/no questions go up. Wh- questions go down. Sound like a native.',
    icon: '❓',
    quickLesson: {
      summary: 'In English, the ending melody of a question changes its meaning. Flat intonation sounds rude or robotic.',
      summaryEs: 'En inglés, la melodía final de una pregunta cambia su significado. Una entonación plana suena ruda o robótica.',
      sections: [
        {
          heading: 'The two patterns',
          headingEs: 'Los dos patrones',
          body: 'Yes/No questions (do, is, can, have) → rise at the end ↗. Wh- questions (what, where, why, when, who, how) → fall at the end ↘.',
          bodyEs: 'Preguntas de Sí/No (do, is, can, have) → suben al final ↗. Preguntas con Wh- (what, where, why, when, who, how) → bajan al final ↘.',
          examples: [
            '"Are you ready?" ↗',
            '"Where are you?" ↘',
            '"Do you speak English?" ↗',
            '"Why are you late?" ↘',
          ],
          examplesEs: [
            '"Are you ready?" ↗ (¿Estás listo?)',
            '"Where are you?" ↘ (¿Dónde estás?)',
            '"Do you speak English?" ↗ (¿Hablas inglés?)',
            '"Why are you late?" ↘ (¿Por qué llegas tarde?)',
          ],
          tip: 'A yes/no question with FALLING intonation sounds like a command. Avoid that.',
          tipEs: 'Una pregunta de sí/no con entonación DESCENDENTE suena como una orden. Evita eso.',
        },
      ],
    },
    exercises: [
      { id: 'a1-pq-01', type: 'pronunciation', prompt: 'Rising intonation ↗.', targetPhrase: 'Are you from Chile?',            focus: 'Melody goes UP on "Chile"' },
      { id: 'a1-pq-02', type: 'pronunciation', prompt: 'Falling intonation ↘.', targetPhrase: 'Where do you live?',            focus: 'Melody goes DOWN on "live"' },
      { id: 'a1-pq-03', type: 'pronunciation', prompt: 'Rising intonation ↗.', targetPhrase: 'Can you help me?',               focus: 'UP on "me"' },
      { id: 'a1-pq-04', type: 'pronunciation', prompt: 'Falling intonation ↘.', targetPhrase: 'What is your name?',            focus: 'DOWN on "name"' },
      { id: 'a1-pq-05', type: 'pronunciation', prompt: 'Rising intonation ↗.', targetPhrase: 'Do you like coffee?',            focus: 'UP on "coffee"' },
      { id: 'a1-pq-06', type: 'pronunciation', prompt: 'Falling intonation ↘.', targetPhrase: 'How old are you?',              focus: 'DOWN on "you"' },
      { id: 'a1-pq-07', type: 'pronunciation', prompt: 'Rising intonation ↗.', targetPhrase: 'Is this your car?',              focus: 'UP on "car"' },
      { id: 'a1-pq-08', type: 'pronunciation', prompt: 'Falling intonation ↘.', targetPhrase: 'Who is your teacher?',          focus: 'DOWN on "teacher"' },
      { id: 'a1-pq-09', type: 'pronunciation', prompt: 'Rising intonation ↗.', targetPhrase: 'Have you eaten lunch?',          focus: 'UP on "lunch"' },
      { id: 'a1-pq-10', type: 'pronunciation', prompt: 'Falling intonation ↘.', targetPhrase: 'When does the class start?',    focus: 'DOWN on "start"' },
    ],
  },

  // ╔══════════════════════ A2 ══════════════════════╗

  {
    id: 'a2-pronunciation-ed-endings',
    level: 'A2',
    skill: 'listening',
    title: 'Pronunciation · past -ed endings',
    description: '/t/, /d/, /ɪd/ — three ways to say "-ed" and when to use each.',
    icon: '⏮️',
    quickLesson: {
      summary: 'Regular past verbs end in "-ed" but the "-ed" is pronounced three different ways depending on the sound before it.',
      summaryEs: 'Los verbos regulares en pasado terminan en "-ed" pero esa "-ed" se pronuncia de tres maneras distintas según el sonido anterior.',
      sections: [
        {
          heading: 'The three rules',
          headingEs: 'Las tres reglas',
          body: '/t/ after unvoiced sounds (p, k, f, s, sh, ch): "walked" = /wɔːkt/. /d/ after voiced sounds and vowels: "played" = /pleɪd/. /ɪd/ ONLY after /t/ or /d/: "wanted" = /ˈwɒn-tɪd/.',
          bodyEs: '/t/ después de sonidos sordos (p, k, f, s, sh, ch): "walked" = /wɔːkt/. /d/ después de sonidos sonoros y vocales: "played" = /pleɪd/. /ɪd/ SOLO después de /t/ o /d/: "wanted" = /ˈwɒn-tɪd/.',
          examples: [
            '/t/: stopped, washed, kissed, worked',
            '/d/: lived, played, called, moved',
            '/ɪd/: wanted, needed, started, ended',
          ],
          examplesEs: [
            '/t/: stopped (detuvo), washed (lavó), kissed (besó), worked (trabajó)',
            '/d/: lived (vivió), played (jugó), called (llamó), moved (movió)',
            '/ɪd/: wanted (quiso), needed (necesitó), started (empezó), ended (terminó)',
          ],
          tip: 'Say "wan-ted" (two syllables) but "walked" (one syllable). Only /t/ or /d/ before the "-ed" gets an extra syllable.',
          tipEs: 'Di "wan-ted" (dos sílabas) pero "walked" (una sílaba). Solo /t/ o /d/ antes de "-ed" añade una sílaba extra.',
        },
      ],
    },
    exercises: [
      { id: 'a2-ped-01', type: 'pronunciation', prompt: 'Short /t/ ending.',  targetPhrase: 'I walked to the park.',          focus: '"walked" = one syllable, /wɔːkt/' },
      { id: 'a2-ped-02', type: 'pronunciation', prompt: 'Short /d/ ending.',  targetPhrase: 'She lived in Madrid.',           focus: '"lived" = one syllable, /lɪvd/' },
      { id: 'a2-ped-03', type: 'pronunciation', prompt: 'Full /ɪd/ ending.',  targetPhrase: 'He wanted a sandwich.',          focus: '"wan-ted" = TWO syllables' },
      { id: 'a2-ped-04', type: 'pronunciation', prompt: 'Short /t/ ending.',  targetPhrase: 'They stopped the car.',          focus: '"stopped" = one syllable, /stɒpt/' },
      { id: 'a2-ped-05', type: 'pronunciation', prompt: 'Short /d/ ending.',  targetPhrase: 'We played football.',            focus: '"played" = one syllable, /pleɪd/' },
      { id: 'a2-ped-06', type: 'pronunciation', prompt: 'Full /ɪd/ ending.',  targetPhrase: 'The class ended late.',          focus: '"en-ded" = TWO syllables' },
      { id: 'a2-ped-07', type: 'pronunciation', prompt: 'Short /t/ ending.',  targetPhrase: 'She washed the dishes.',         focus: '"washed" = /wɒʃt/' },
      { id: 'a2-ped-08', type: 'pronunciation', prompt: 'Full /ɪd/ ending.',  targetPhrase: 'I needed some help.',            focus: '"nee-ded" = TWO syllables' },
      { id: 'a2-ped-09', type: 'pronunciation', prompt: 'Short /d/ ending.',  targetPhrase: 'He called me yesterday.',        focus: '"called" = /kɔːld/' },
      { id: 'a2-ped-10', type: 'pronunciation', prompt: 'Short /t/ ending.',  targetPhrase: 'I missed the bus this morning.', focus: '"missed" = /mɪst/' },
    ],
  },

  // ╔══════════════════════ B1 ══════════════════════╗

  {
    id: 'b1-pronunciation-word-stress',
    level: 'B1',
    skill: 'listening',
    title: 'Pronunciation · word stress',
    description: 'Which syllable gets the hit? Get it wrong and native speakers lose you.',
    icon: '🥁',
    quickLesson: {
      summary: 'Every multi-syllable English word has ONE primary stress. Stress on the wrong syllable is the #1 reason natives say "sorry, what?".',
      sections: [
        {
          heading: 'Noun/verb pairs',
          body: 'Many two-syllable words shift stress when they move between noun and verb. Same spelling, different word.',
          examples: [
            'RE-cord (noun) vs re-CORD (verb)',
            'PRE-sent (noun) vs pre-SENT (verb)',
            'PRO-gress (noun) vs pro-GRESS (verb)',
            'OB-ject (noun) vs ob-JECT (verb)',
          ],
        },
        {
          heading: 'Longer words',
          body: 'For -tion / -sion / -ic / -ical / -ity endings, stress typically goes on the syllable BEFORE the suffix.',
          examples: [
            'in-for-MA-tion, de-CI-sion',
            'e-co-NO-mic, po-LI-ti-cal',
            'u-ni-VER-si-ty',
          ],
          tip: 'Say the word out loud and tap the desk on the stress. If you cannot tap, you cannot say it.',
        },
      ],
    },
    exercises: [
      { id: 'b1-pws-01', type: 'pronunciation', prompt: 'Stress on second syllable.', targetPhrase: 'Please record your answer.',             focus: 're-CORD, verb' },
      { id: 'b1-pws-02', type: 'pronunciation', prompt: 'Stress on first syllable.',  targetPhrase: 'I have a new record.',                   focus: 'RE-cord, noun' },
      { id: 'b1-pws-03', type: 'pronunciation', prompt: 'Record yourself.',           targetPhrase: 'We need more information.',              focus: 'in-for-MA-tion' },
      { id: 'b1-pws-04', type: 'pronunciation', prompt: 'Record yourself.',           targetPhrase: 'She made a difficult decision.',         focus: 'de-CI-sion' },
      { id: 'b1-pws-05', type: 'pronunciation', prompt: 'Record yourself.',           targetPhrase: 'The economy is growing.',                focus: 'e-CO-no-my' },
      { id: 'b1-pws-06', type: 'pronunciation', prompt: 'Stress on third syllable.',  targetPhrase: 'He studies at the university.',          focus: 'u-ni-VER-si-ty' },
      { id: 'b1-pws-07', type: 'pronunciation', prompt: 'Record yourself.',           targetPhrase: 'This is a political question.',          focus: 'po-LI-ti-cal' },
      { id: 'b1-pws-08', type: 'pronunciation', prompt: 'Stress on first syllable.',  targetPhrase: 'I bought her a birthday present.',       focus: 'PRE-sent, noun' },
      { id: 'b1-pws-09', type: 'pronunciation', prompt: 'Stress on second syllable.', targetPhrase: 'Let me present the project.',            focus: 'pre-SENT, verb' },
      { id: 'b1-pws-10', type: 'pronunciation', prompt: 'Record yourself.',           targetPhrase: 'The photograph is on the photographer\'s desk.', focus: 'PHO-to-graph vs pho-TO-gra-pher' },
    ],
  },

  // ╔══════════════════════ B2 ══════════════════════╗

  {
    id: 'b2-pronunciation-weak-forms',
    level: 'B2',
    skill: 'listening',
    title: 'Pronunciation · weak forms & schwa',
    description: 'Natives squash small words to a /ə/. If you say them fully, you sound robotic.',
    icon: '🫥',
    quickLesson: {
      summary: 'Function words (of, to, from, for, can, and, but, as, at, than) are almost never pronounced with their dictionary vowel in natural speech. They collapse to schwa /ə/.',
      sections: [
        {
          heading: 'The schwa army',
          body: 'Weak forms live on the unstressed beats of the sentence. Stressing them makes English sound like a textbook reading.',
          examples: [
            '"a cup of tea" → "a cup-əv tea"',
            '"I want to go" → "I wannə go"',
            '"fish and chips" → "fish-ən chips"',
            '"faster than me" → "faster thən me"',
          ],
          tip: 'When YOU hear a native and cannot catch a word — it is almost always a weak form. Train your ear to expect /ə/ in function slots.',
        },
        {
          heading: 'Strong form exceptions',
          body: 'Weak forms switch to strong when the word is stressed for emphasis or sits at the end of a clause.',
          examples: [
            '"Who is this for?" → "FOR" is strong (end of clause).',
            '"I said TO the shop, not FROM it." → both are strong (contrast).',
          ],
        },
      ],
    },
    exercises: [
      { id: 'b2-pwf-01', type: 'pronunciation', prompt: 'Weak "of" /əv/.',       targetPhrase: 'A cup of coffee, please.',             focus: '"cup-əv coffee"' },
      { id: 'b2-pwf-02', type: 'pronunciation', prompt: 'Weak "to" /tə/.',       targetPhrase: 'I need to leave now.',                 focus: '"need-tə leave"' },
      { id: 'b2-pwf-03', type: 'pronunciation', prompt: 'Weak "and" /ən/.',      targetPhrase: 'Bread and butter.',                    focus: '"bread-ən butter"' },
      { id: 'b2-pwf-04', type: 'pronunciation', prompt: 'Weak "for" /fə/.',      targetPhrase: 'I bought it for my sister.',           focus: '"bought it fə my sister"' },
      { id: 'b2-pwf-05', type: 'pronunciation', prompt: 'Weak "can" /kən/.',     targetPhrase: 'I can speak three languages.',          focus: '"I kən speak", not "I /kæn/ speak"' },
      { id: 'b2-pwf-06', type: 'pronunciation', prompt: 'Weak "than" /ðən/.',    targetPhrase: 'She runs faster than me.',              focus: '"faster-thən me"' },
      { id: 'b2-pwf-07', type: 'pronunciation', prompt: 'Weak "from" /frəm/.',   targetPhrase: 'I am from Santiago.',                   focus: '"I\'m frəm Santiago"' },
      { id: 'b2-pwf-08', type: 'pronunciation', prompt: 'Weak "at" /ət/.',       targetPhrase: 'I will see you at the office.',         focus: '"see you ət the office"' },
      { id: 'b2-pwf-09', type: 'pronunciation', prompt: 'Weak "would" /wəd/.',   targetPhrase: 'I would like a coffee.',                focus: '"I\'d like" or "I-wəd like"' },
      { id: 'b2-pwf-10', type: 'pronunciation', prompt: 'Weak "have" /həv/.',    targetPhrase: 'They have been waiting for hours.',     focus: '"they-həv been" or "they\'ve been"' },
    ],
  },

  // ╔══════════════════════ C1 ══════════════════════╗

  {
    id: 'c1-pronunciation-contrastive-stress',
    level: 'C1',
    skill: 'listening',
    title: 'Pronunciation · contrastive stress',
    description: 'Shift the stress inside a sentence to change what you actually mean.',
    icon: '🎯',
    quickLesson: {
      summary: 'At C1 level, WHERE you place the sentence stress is as important as the words you choose. The same sentence can carry four different meanings depending on which word you hit.',
      sections: [
        {
          heading: 'Nuclear stress and meaning',
          body: 'The nucleus (main stress of the sentence) usually falls on the last content word. Move it, and you flag contrast or correction.',
          examples: [
            '"I didn\'t say he STOLE the money." (someone else did)',
            '"I didn\'t SAY he stole the money." (I implied it)',
            '"I didn\'t say HE stole the money." (someone else stole it)',
            '"I didn\'t say he stole the MONEY." (he stole something else)',
          ],
          tip: 'Spanish typically uses word order ("No dije que robara EL DINERO") where English just shifts stress. Move the beat, not the words.',
        },
        {
          heading: 'Corrective and emphatic stress',
          body: 'Contrastive stress corrects a previous assumption; emphatic stress just intensifies. Both break the default end-of-clause nucleus.',
          examples: [
            '"It\'s not RED, it\'s MAROON." (correction)',
            '"I have NEVER said that." (intensification)',
            '"She IS coming." (contradicting a doubt)',
          ],
        },
      ],
    },
    exercises: [
      { id: 'c1-pcs-01', type: 'pronunciation', prompt: 'Stress "I" — contrast with someone else.',   targetPhrase: 'I didn\'t do it.',                       focus: 'Heavy stress on "I"' },
      { id: 'c1-pcs-02', type: 'pronunciation', prompt: 'Stress "do" — contradict a denial.',         targetPhrase: 'I did do my homework.',                  focus: 'Auxiliary "did" carries the nucleus' },
      { id: 'c1-pcs-03', type: 'pronunciation', prompt: 'Stress "yesterday" — contrast with "today".', targetPhrase: 'I spoke to her yesterday, not today.',  focus: 'Double contrast: yesterday vs today' },
      { id: 'c1-pcs-04', type: 'pronunciation', prompt: 'Stress "blue" — correct a wrong color.',     targetPhrase: 'The car is blue, not green.',            focus: 'Correction: blue / green' },
      { id: 'c1-pcs-05', type: 'pronunciation', prompt: 'Record yourself — emphatic.',                 targetPhrase: 'I have never agreed to that.',          focus: 'Heavy stress on "never"' },
      { id: 'c1-pcs-06', type: 'pronunciation', prompt: 'Stress "is" — contradict doubt.',             targetPhrase: 'She is coming to the meeting.',         focus: 'Auxiliary "is" carries the nucleus' },
      { id: 'c1-pcs-07', type: 'pronunciation', prompt: 'Stress "him" — contrast with another person.', targetPhrase: 'I gave the book to him, not her.',     focus: 'Contrast: him / her' },
      { id: 'c1-pcs-08', type: 'pronunciation', prompt: 'Stress "borrowed" — contrast with "stole".',  targetPhrase: 'I borrowed it — I didn\'t steal it.',   focus: 'Lexical contrast on main verb' },
      { id: 'c1-pcs-09', type: 'pronunciation', prompt: 'Stress "think" — hedge the claim.',           targetPhrase: 'I think she\'s right, actually.',       focus: 'Nuance: hedging via "think"' },
      { id: 'c1-pcs-10', type: 'pronunciation', prompt: 'Stress "could" — polite possibility.',        targetPhrase: 'You could have told me earlier.',       focus: 'Modal "could" carries the nucleus — reproach' },
    ],
  },

];
