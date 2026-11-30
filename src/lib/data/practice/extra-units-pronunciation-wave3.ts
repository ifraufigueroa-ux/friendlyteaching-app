// FriendlyTeaching.cl — Daily Practice: pronunciation wave 3
//
// Third pronunciation unit per CEFR level. Rounds the catalogue to
// 3 pronunciation units per level (A0-B2) and a second + third for C1
// so advanced students have enough drilling material.
//
// All A0–A2 units ship with Spanish translations in the quick lesson
// (summaryEs, bodyEs, headingEs, tipEs, examplesEs) so the quick-lesson
// page can render them via the EN/ES toggle. B1+ units stay English-only.

import type { PracticeUnit } from '@/types/practice';

export const EXTRA_UNITS_PRONUNCIATION_WAVE_3: PracticeUnit[] = [

  // ╔══════════════════════ A0 ══════════════════════╗

  {
    id: 'a0-pronunciation-vowel-sounds',
    level: 'A0',
    skill: 'listening',
    title: 'Pronunciation · short vowel sounds',
    description: 'Say short English vowels clearly — the five sounds that change meaning.',
    icon: '🅰️',
    quickLesson: {
      summary: 'English has short vowel sounds that do not exist in Spanish. Master /æ/, /ɪ/, /ʊ/ and you stop being misunderstood.',
      summaryEs: 'El inglés tiene sonidos vocálicos cortos que no existen en español. Si dominas /æ/, /ɪ/ y /ʊ/, dejarán de malinterpretarte.',
      sections: [
        {
          heading: 'The three Spanish-trap vowels',
          headingEs: 'Las tres vocales trampa para hispanohablantes',
          body: '/æ/ is the sound in "cat" — wider mouth than Spanish "a". /ɪ/ is the short sound in "ship" — shorter than Spanish "i". /ʊ/ is the sound in "book" — relaxed lips, not round like Spanish "u".',
          bodyEs: '/æ/ es el sonido en "cat" — con la boca más abierta que la "a" en español. /ɪ/ es el sonido breve en "ship" — más corto que la "i" en español. /ʊ/ es el sonido en "book" — labios relajados, no redondos como la "u" española.',
          examples: [
            '/æ/ cat, bag, map, hand',
            '/ɪ/ ship, fish, this, sit',
            '/ʊ/ book, good, foot, put',
          ],
          examplesEs: [
            '/æ/ cat (gato), bag (bolso), map (mapa), hand (mano)',
            '/ɪ/ ship (barco), fish (pez), this (esto), sit (sentarse)',
            '/ʊ/ book (libro), good (bueno), foot (pie), put (poner)',
          ],
          tip: 'If you say "sheet" instead of "ship" by using Spanish "i", people hear something very different. Short and relaxed.',
          tipEs: 'Si dices "sheet" en vez de "ship" usando la "i" española, se escucha algo muy distinto. Vocal corta y relajada.',
        },
      ],
    },
    exercises: [
      { id: 'a0-pvs-01', type: 'pronunciation', prompt: 'Say the sentence out loud.', targetPhrase: 'The cat is on the map.',       focus: 'Open /æ/ in "cat" and "map"' },
      { id: 'a0-pvs-02', type: 'pronunciation', prompt: 'Say the sentence out loud.', targetPhrase: 'This ship is big.',             focus: 'Short /ɪ/ in "this" and "ship"' },
      { id: 'a0-pvs-03', type: 'pronunciation', prompt: 'Say the sentence out loud.', targetPhrase: 'I have a good book.',           focus: 'Relaxed /ʊ/ in "good" and "book"' },
      { id: 'a0-pvs-04', type: 'pronunciation', prompt: 'Say the sentence out loud.', targetPhrase: 'My hand is in my bag.',         focus: '/æ/ twice — wide mouth' },
      { id: 'a0-pvs-05', type: 'pronunciation', prompt: 'Say the sentence out loud.', targetPhrase: 'The fish is in the dish.',     focus: '/ɪ/ in both words' },
      { id: 'a0-pvs-06', type: 'pronunciation', prompt: 'Say the sentence out loud.', targetPhrase: 'Put your foot here.',          focus: '/ʊ/ in "put" and "foot"' },
      { id: 'a0-pvs-07', type: 'pronunciation', prompt: 'Say the sentence out loud.', targetPhrase: 'I sit on the big chair.',       focus: '/ɪ/ in "sit" and "big"' },
      { id: 'a0-pvs-08', type: 'pronunciation', prompt: 'Say the sentence out loud.', targetPhrase: 'The man has a black hat.',     focus: '/æ/ in "man", "has", "black", "hat"' },
      { id: 'a0-pvs-09', type: 'pronunciation', prompt: 'Say the sentence out loud.', targetPhrase: 'Look at the cookie.',          focus: '/ʊ/ in "look" and "cookie"' },
      { id: 'a0-pvs-10', type: 'pronunciation', prompt: 'Say the sentence out loud.', targetPhrase: 'It is a thin pin.',             focus: '/ɪ/ in "it", "thin", "pin"' },
    ],
  },

  // ╔══════════════════════ A1 ══════════════════════╗

  {
    id: 'a1-pronunciation-s-endings',
    level: 'A1',
    skill: 'listening',
    title: 'Pronunciation · -s endings',
    description: 'Plural and third-person -s: /s/, /z/ or /ɪz/?',
    icon: '🔤',
    quickLesson: {
      summary: 'The final -s in English is pronounced three different ways depending on the sound before it. Same rule for plurals and for he/she/it verbs.',
      summaryEs: 'La -s final en inglés se pronuncia de tres maneras distintas según el sonido anterior. La misma regla aplica para los plurales y para los verbos con he/she/it.',
      sections: [
        {
          heading: 'The three rules',
          headingEs: 'Las tres reglas',
          body: '/s/ after unvoiced sounds (p, k, t, f): "cats", "books", "stops". /z/ after voiced sounds and vowels: "dogs", "runs", "goes". /ɪz/ ONLY after sibilant sounds (s, z, ch, sh, ge): "buses", "watches", "washes".',
          bodyEs: '/s/ después de sonidos sordos (p, k, t, f): "cats", "books", "stops". /z/ después de sonidos sonoros y vocales: "dogs", "runs", "goes". /ɪz/ SOLO después de sonidos sibilantes (s, z, ch, sh, ge): "buses", "watches", "washes".',
          examples: [
            '/s/ cats, books, stops, laughs',
            '/z/ dogs, runs, goes, plays',
            '/ɪz/ buses, watches, washes, pages',
          ],
          examplesEs: [
            '/s/ cats (gatos), books (libros), stops (detiene), laughs (ríe)',
            '/z/ dogs (perros), runs (corre), goes (va), plays (juega)',
            '/ɪz/ buses (buses), watches (relojes), washes (lava), pages (páginas)',
          ],
          tip: '/ɪz/ adds a new syllable; the other two do not. "cats" = 1 syllable, "buses" = 2.',
          tipEs: '/ɪz/ agrega una sílaba nueva; las otras dos no. "cats" = 1 sílaba, "buses" = 2.',
        },
      ],
    },
    exercises: [
      { id: 'a1-pse-01', type: 'pronunciation', prompt: 'Short /s/ ending.',   targetPhrase: 'I like cats.',                    focus: '"cats" ends in /s/' },
      { id: 'a1-pse-02', type: 'pronunciation', prompt: 'Short /z/ ending.',   targetPhrase: 'She loves dogs.',                 focus: '"loves" and "dogs" both end in /z/' },
      { id: 'a1-pse-03', type: 'pronunciation', prompt: 'Full /ɪz/ ending.',   targetPhrase: 'He watches TV at night.',         focus: '"wat-ches" = TWO syllables' },
      { id: 'a1-pse-04', type: 'pronunciation', prompt: 'Record yourself.',     targetPhrase: 'My sister works in a bank.',      focus: '"works" ends in /s/' },
      { id: 'a1-pse-05', type: 'pronunciation', prompt: 'Record yourself.',     targetPhrase: 'He goes to the gym on Mondays.',  focus: '"goes" /z/, "Mondays" /z/' },
      { id: 'a1-pse-06', type: 'pronunciation', prompt: 'Record yourself.',     targetPhrase: 'She washes her hair every day.',  focus: '"wash-es" = TWO syllables' },
      { id: 'a1-pse-07', type: 'pronunciation', prompt: 'Record yourself.',     targetPhrase: 'The boys play football.',         focus: '"boys" ends in /z/' },
      { id: 'a1-pse-08', type: 'pronunciation', prompt: 'Record yourself.',     targetPhrase: 'He stops at every red light.',    focus: '"stops" /s/' },
      { id: 'a1-pse-09', type: 'pronunciation', prompt: 'Record yourself.',     targetPhrase: 'She teaches English and Spanish.', focus: '"teach-es" = TWO syllables' },
      { id: 'a1-pse-10', type: 'pronunciation', prompt: 'Record yourself.',     targetPhrase: 'My parents live in Chile.',        focus: '"parents" /s/, "lives" would be /z/' },
    ],
  },

  // ╔══════════════════════ A2 ══════════════════════╗

  {
    id: 'a2-pronunciation-minimal-pairs',
    level: 'A2',
    skill: 'listening',
    title: 'Pronunciation · minimal pairs',
    description: 'Two words, one sound different — train your ear and mouth.',
    icon: '👬',
    quickLesson: {
      summary: 'A "minimal pair" is two words that differ in only one sound: ship/sheep, bit/beat. Drilling them fixes the sounds that Spanish does not distinguish.',
      summaryEs: 'Un "par mínimo" son dos palabras que se diferencian en un solo sonido: ship/sheep, bit/beat. Practicarlos arregla los sonidos que el español no distingue.',
      sections: [
        {
          heading: 'Short vs long vowels',
          headingEs: 'Vocales cortas vs largas',
          body: 'English distinguishes short /ɪ/ from long /iː/, short /ʊ/ from long /uː/, short /e/ from long /eɪ/. Spanish uses the same vowel for both, so natives often cannot tell what you mean.',
          bodyEs: 'El inglés distingue /ɪ/ corta de /iː/ larga, /ʊ/ corta de /uː/ larga, /e/ corta de /eɪ/ larga. En español se usa la misma vocal para ambas, por eso los angloparlantes a menudo no entienden lo que quieres decir.',
          examples: [
            'ship /ɪ/ vs sheep /iː/',
            'full /ʊ/ vs fool /uː/',
            'pen /e/ vs pain /eɪ/',
            'live /ɪ/ (verb) vs leave /iː/',
          ],
          examplesEs: [
            'ship (barco) /ɪ/ vs sheep (oveja) /iː/',
            'full (lleno) /ʊ/ vs fool (tonto) /uː/',
            'pen (lápiz) /e/ vs pain (dolor) /eɪ/',
            'live (vivir) /ɪ/ vs leave (salir) /iː/',
          ],
          tip: 'For long vowels, your mouth smiles more and the sound holds longer. For short ones, mouth relaxes and the sound is quick.',
          tipEs: 'Para las vocales largas, la boca sonríe más y el sonido se sostiene más tiempo. Para las cortas, la boca se relaja y el sonido es rápido.',
        },
      ],
    },
    exercises: [
      { id: 'a2-pmp-01', type: 'pronunciation', prompt: 'Short /ɪ/.',  targetPhrase: 'This is a big ship.',             focus: '"ship" /ɪ/ — not "sheep"' },
      { id: 'a2-pmp-02', type: 'pronunciation', prompt: 'Long /iː/.',   targetPhrase: 'The sheep eats grass.',           focus: '"sheep" /iː/ — smile and hold' },
      { id: 'a2-pmp-03', type: 'pronunciation', prompt: 'Short /ʊ/.',  targetPhrase: 'The glass is full.',              focus: '"full" /ʊ/ — relaxed lips' },
      { id: 'a2-pmp-04', type: 'pronunciation', prompt: 'Long /uː/.',  targetPhrase: 'Don\'t be a fool.',               focus: '"fool" /uː/ — round and long' },
      { id: 'a2-pmp-05', type: 'pronunciation', prompt: 'Short /e/.',  targetPhrase: 'I need a new pen.',               focus: '"pen" /e/' },
      { id: 'a2-pmp-06', type: 'pronunciation', prompt: 'Long /eɪ/.',  targetPhrase: 'My back is in pain.',             focus: '"pain" /eɪ/ — glides up' },
      { id: 'a2-pmp-07', type: 'pronunciation', prompt: 'Short /ɪ/.',  targetPhrase: 'I live in the city.',             focus: '"live" /lɪv/ — short' },
      { id: 'a2-pmp-08', type: 'pronunciation', prompt: 'Long /iː/.',  targetPhrase: 'Please leave the room.',          focus: '"leave" /liːv/ — long' },
      { id: 'a2-pmp-09', type: 'pronunciation', prompt: 'Record yourself.', targetPhrase: 'The beach is beautiful.',    focus: '"beach" /iː/ — distinguish from "bitch"' },
      { id: 'a2-pmp-10', type: 'pronunciation', prompt: 'Record yourself.', targetPhrase: 'I was sitting on the seat.', focus: '"sit" /ɪ/ vs "seat" /iː/ in one line' },
    ],
  },

  // ╔══════════════════════ B1 ══════════════════════╗

  {
    id: 'b1-pronunciation-silent-letters',
    level: 'B1',
    skill: 'listening',
    title: 'Pronunciation · silent letters',
    description: 'Letters English writes but does not say. Learn the big ones.',
    icon: '🤫',
    quickLesson: {
      summary: 'English spelling is full of silent letters because it froze while pronunciation evolved. Knowing the common patterns saves you from over-pronouncing.',
      sections: [
        {
          heading: 'Common silent letters',
          body: 'kn- (knee, know, knife): k is silent. wr- (write, wrong): w is silent. -mb (comb, climb, thumb): b is silent. -gh (night, thought, high): gh is silent (or /f/ in "laugh"). -lk (talk, walk): l is silent. Initial h- (hour, honest): h is silent.',
          examples: [
            'knee, know, knight — /niː/ /noʊ/ /naɪt/',
            'write, wrong — /raɪt/ /rɒŋ/',
            'thumb, climb, lamb — final b is silent',
            'walk, talk — /wɔːk/ /tɔːk/',
            'hour, honest, honour — silent h',
          ],
          tip: 'If a native says a word faster than you can read it, a silent letter is often why. Listen more than you spell.',
        },
      ],
    },
    exercises: [
      { id: 'b1-psl-01', type: 'pronunciation', prompt: 'Silent k.',  targetPhrase: 'I know the knight.',             focus: '"know" = /noʊ/, "knight" = /naɪt/' },
      { id: 'b1-psl-02', type: 'pronunciation', prompt: 'Silent w.',  targetPhrase: 'Please write your answer.',      focus: '"write" = /raɪt/' },
      { id: 'b1-psl-03', type: 'pronunciation', prompt: 'Silent b.',  targetPhrase: 'I climb mountains in summer.',   focus: '"climb" = /klaɪm/' },
      { id: 'b1-psl-04', type: 'pronunciation', prompt: 'Silent gh.', targetPhrase: 'I thought about it last night.', focus: '"thought" /θɔːt/, "night" /naɪt/' },
      { id: 'b1-psl-05', type: 'pronunciation', prompt: 'Silent l.',  targetPhrase: 'Let\'s walk and talk.',          focus: '"walk" /wɔːk/, "talk" /tɔːk/' },
      { id: 'b1-psl-06', type: 'pronunciation', prompt: 'Silent h.',  targetPhrase: 'I have an honest friend.',       focus: '"honest" = /ˈɒnɪst/, use "an"' },
      { id: 'b1-psl-07', type: 'pronunciation', prompt: 'Silent k.',  targetPhrase: 'She hurt her knee.',             focus: '"knee" = /niː/' },
      { id: 'b1-psl-08', type: 'pronunciation', prompt: 'Silent b.',  targetPhrase: 'I hurt my thumb.',               focus: '"thumb" = /θʌm/' },
      { id: 'b1-psl-09', type: 'pronunciation', prompt: 'Silent t.',  targetPhrase: 'I often listen to music.',       focus: '"often" /ˈɒfən/, "listen" /ˈlɪsən/' },
      { id: 'b1-psl-10', type: 'pronunciation', prompt: 'Silent p.',  targetPhrase: 'She is a psychology student.',   focus: '"psychology" = /saɪˈkɒlədʒi/' },
    ],
  },

  // ╔══════════════════════ B2 ══════════════════════╗

  {
    id: 'b2-pronunciation-linking-intrusion',
    level: 'B2',
    skill: 'listening',
    title: 'Pronunciation · linking & intrusive sounds',
    description: 'Natives add /r/, /w/, /j/ between words you never see written.',
    icon: '🔀',
    quickLesson: {
      summary: 'When one word ends in a vowel and the next starts with a vowel, natives insert a tiny linking consonant to keep the flow. These sounds never appear in the spelling.',
      sections: [
        {
          heading: 'Intrusive /r/, /w/, /j/',
          body: '/r/ bridges words ending in /ə/, /ɑː/, /ɔː/: "law_r_and order", "idea_r_of". /w/ bridges /uː/ or /oʊ/: "go_w_on", "do_w_it". /j/ bridges /iː/ or /eɪ/: "see_j_it", "play_j_it".',
          examples: [
            'law and order → "law-r-and order"',
            'go on → "go-w-on"',
            'see it → "see-y-it"',
            'the idea of → "the idea-r-of"',
          ],
          tip: 'These linking sounds are invisible to a writer but obvious to an ear. Using them is the difference between B2 and C1 fluency.',
        },
      ],
    },
    exercises: [
      { id: 'b2-pli-01', type: 'pronunciation', prompt: 'Intrusive /r/.', targetPhrase: 'Law and order are essential.',   focus: '"law-r-and"' },
      { id: 'b2-pli-02', type: 'pronunciation', prompt: 'Intrusive /w/.', targetPhrase: 'I want to go on holiday.',        focus: '"go-w-on"' },
      { id: 'b2-pli-03', type: 'pronunciation', prompt: 'Intrusive /j/.', targetPhrase: 'I can see it clearly.',           focus: '"see-y-it"' },
      { id: 'b2-pli-04', type: 'pronunciation', prompt: 'Intrusive /r/.', targetPhrase: 'The idea of leaving scared him.',  focus: '"idea-r-of"' },
      { id: 'b2-pli-05', type: 'pronunciation', prompt: 'Intrusive /w/.', targetPhrase: 'Do it now, please.',              focus: '"do-w-it"' },
      { id: 'b2-pli-06', type: 'pronunciation', prompt: 'Intrusive /j/.', targetPhrase: 'She may answer tomorrow.',        focus: '"may-y-answer"' },
      { id: 'b2-pli-07', type: 'pronunciation', prompt: 'Record yourself.', targetPhrase: 'He saw a star in the sky.',     focus: '"saw-r-a"' },
      { id: 'b2-pli-08', type: 'pronunciation', prompt: 'Record yourself.', targetPhrase: 'I know everything about it.',   focus: '"know-w-everything"' },
      { id: 'b2-pli-09', type: 'pronunciation', prompt: 'Record yourself.', targetPhrase: 'The area is very quiet.',       focus: '"area-r-is"' },
      { id: 'b2-pli-10', type: 'pronunciation', prompt: 'Record yourself.', targetPhrase: 'Try it out and tell me.',       focus: '"try-y-it"' },
    ],
  },

  // ╔══════════════════════ C1 · unit 2 ══════════════════════╗

  {
    id: 'c1-pronunciation-tone-attitude',
    level: 'C1',
    skill: 'listening',
    title: 'Pronunciation · tone & attitude',
    description: 'Flat, sarcastic, reluctant, enthusiastic — the same words, different melodies.',
    icon: '🎭',
    quickLesson: {
      summary: 'At C1, what you MEAN comes as much from the melody as from the words. A fall-rise signals reservation; a steep fall signals certainty; a rise alone signals openness or doubt.',
      sections: [
        {
          heading: 'The four basic tones',
          body: 'Falling tone ↘ = final, certain, closed. Rising tone ↗ = open, questioning, inviting. Fall-rise ↘↗ = reservation ("yes, but…"), polite doubt. Rise-fall ↗↘ = impressed, surprised, sometimes sarcastic.',
          examples: [
            '"That was a great meeting." ↘ (sincere)',
            '"That was a great meeting." ↗↘ (sarcastic)',
            '"She is very clever." ↘↗ ("…but" — reservation)',
            '"Really?" ↗ (interested) vs ↘ (dismissive)',
          ],
          tip: 'Same sentence, four meanings. Record yourself in all four tones and feel the difference in your throat and face.',
        },
      ],
    },
    exercises: [
      { id: 'c1-pta-01', type: 'pronunciation', prompt: 'Falling tone — sincere.',    targetPhrase: 'That was a great meeting.',       focus: 'Confident ↘ on "meet-ing"' },
      { id: 'c1-pta-02', type: 'pronunciation', prompt: 'Rise-fall — sarcastic.',      targetPhrase: 'Oh, that is just brilliant.',     focus: '↗↘ on "brill-iant"' },
      { id: 'c1-pta-03', type: 'pronunciation', prompt: 'Fall-rise — reservation.',    targetPhrase: 'She is very clever.',             focus: '↘↗ on "cle-ver" — implies "but…"' },
      { id: 'c1-pta-04', type: 'pronunciation', prompt: 'Rise — open interest.',       targetPhrase: 'Really?',                         focus: '↗ — invites more info' },
      { id: 'c1-pta-05', type: 'pronunciation', prompt: 'Fall — dismissive.',          targetPhrase: 'Really.',                         focus: '↘ — not interested' },
      { id: 'c1-pta-06', type: 'pronunciation', prompt: 'Fall-rise — polite doubt.',   targetPhrase: 'I suppose that could work.',      focus: '↘↗ on "work" — hedging' },
      { id: 'c1-pta-07', type: 'pronunciation', prompt: 'Rise-fall — impressed.',       targetPhrase: 'Wow, that is incredible.',        focus: '↗↘ on "in-cre-dible"' },
      { id: 'c1-pta-08', type: 'pronunciation', prompt: 'Falling tone — final.',       targetPhrase: 'I have made my decision.',        focus: 'Flat, heavy ↘' },
      { id: 'c1-pta-09', type: 'pronunciation', prompt: 'Rising tone — checking.',     targetPhrase: 'You are coming tomorrow?',        focus: '↗ — confirming' },
      { id: 'c1-pta-10', type: 'pronunciation', prompt: 'Fall-rise — polite refusal.', targetPhrase: 'I would love to, but I can\'t.',  focus: '↘↗ on "love to"' },
    ],
  },

  // ╔══════════════════════ C1 · unit 3 ══════════════════════╗

  {
    id: 'c1-pronunciation-connected-speech-advanced',
    level: 'C1',
    skill: 'listening',
    title: 'Pronunciation · elision & assimilation',
    description: 'Sounds disappear and change when natives speak at normal speed.',
    icon: '💨',
    quickLesson: {
      summary: 'At natural speed, English drops sounds (elision) and shifts them (assimilation). These processes explain why listening to native speech feels so different from the written word.',
      sections: [
        {
          heading: 'Elision — the sound that vanishes',
          body: 'Final /t/ and /d/ often drop when the next word starts with a consonant: "next week" → "nex week", "old man" → "ol man". The /h/ in he/his/him/her drops after a consonant: "tell her" → "tell\'er".',
          examples: [
            'next week → "nex week"',
            'last Monday → "las Monday"',
            'tell him → "tell\'im"',
            'what do you → "whaddya"',
          ],
        },
        {
          heading: 'Assimilation — the sound that shifts',
          body: 'A sound changes to match its neighbour. Final /n/ before /p/ or /b/ becomes /m/: "ten pounds" → "tem pounds". Final /d/ before /y/ becomes /dʒ/: "would you" → "would-ja".',
          examples: [
            'green park → "greem park"',
            'good year → "good-jear"',
            'that you → "that-chu"',
            'Did you eat? → "Jew eat?"',
          ],
          tip: 'Train your EAR to hear these first, then slowly let them into your own speech. Trying to force assimilation sounds fake; letting it happen sounds native.',
        },
      ],
    },
    exercises: [
      { id: 'c1-pcsa-01', type: 'pronunciation', prompt: 'Drop final /t/.',          targetPhrase: 'I saw her last Monday.',            focus: '"las(t) Monday"' },
      { id: 'c1-pcsa-02', type: 'pronunciation', prompt: 'Drop final /d/.',          targetPhrase: 'He is an old man.',                 focus: '"ol(d) man"' },
      { id: 'c1-pcsa-03', type: 'pronunciation', prompt: 'Drop /h/ in "him".',       targetPhrase: 'Tell him the truth.',               focus: '"tell\'im"' },
      { id: 'c1-pcsa-04', type: 'pronunciation', prompt: 'Assimilate /n/ to /m/.',   targetPhrase: 'The green park is quiet.',          focus: '"greem park"' },
      { id: 'c1-pcsa-05', type: 'pronunciation', prompt: 'Assimilate /d/+/y/.',       targetPhrase: 'Would you like a coffee?',          focus: '"wouldja"' },
      { id: 'c1-pcsa-06', type: 'pronunciation', prompt: 'Assimilate /t/+/y/.',       targetPhrase: 'I bet you are tired.',              focus: '"bet-chu"' },
      { id: 'c1-pcsa-07', type: 'pronunciation', prompt: 'Drop final /t/.',           targetPhrase: 'I just finished it.',               focus: '"jus(t) finished"' },
      { id: 'c1-pcsa-08', type: 'pronunciation', prompt: 'Drop /h/ in "her".',        targetPhrase: 'Give her the book.',                focus: '"giv\'er"' },
      { id: 'c1-pcsa-09', type: 'pronunciation', prompt: 'Assimilate /n/+/b/.',        targetPhrase: 'I have ten brothers.',              focus: '"tem brothers"' },
      { id: 'c1-pcsa-10', type: 'pronunciation', prompt: 'Record yourself.',           targetPhrase: 'What did you do yesterday?',        focus: '"wha-ja do"' },
    ],
  },

];
