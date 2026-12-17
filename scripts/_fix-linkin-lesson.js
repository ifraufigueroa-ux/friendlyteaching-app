// One-shot: repair the Linkin Park "From The Inside" Friendlyrics lesson
// (musicLessons/xReG1plZ2X1KtPZf6aQs). Rebuilds every broken slide using
// CLEAN lyrics (no `0:42 ` prefixes, no `{{blank}}`, no stage directions),
// the 10 teacher-approved vocab words with English definitions, band-aware
// before-listening bullets, interpretation-focused comprehension, 6-item
// controlled practice and a truly bilingual translation game.
//
// Backs up via backupLessonDoc (collection: 'musicLessons') before any write.
// Leaves slides 1/4/6/9/10 alone — cover, teacher-authored lyrics_game
// (we only strip timestamps from its content), language focus and wrapup
// were marked "fine" by the teacher.
//
// Usage:
//   node scripts/_fix-linkin-lesson.js         # dry-run (prints diff)
//   node scripts/_fix-linkin-lesson.js --write # back up + write

const { getFirestore } = require('firebase-admin/firestore');
const { initAdmin, backupLessonDoc } = require('./_lessonBackup');

const LESSON_ID = 'xReG1plZ2X1KtPZf6aQs';
const COLLECTION = 'musicLessons';

// Clean plainLyrics from lrclib.net — the original sung text, no markers.
const CLEAN_LYRICS = `I don't know who to trust, no surprise
Everyone feels so far away from me
Heavy thoughts sift through dust and the lies
Trying not to break, but I'm so tired of this deceit
Every time I try to make myself get back up on my feet
All I ever think about is this
All the tiring time between
And how trying to put my trust in you
Just takes so much out of me

Take everything from the inside
And throw it all away
'Cause I swear for the last time
I won't trust myself with you

Tension is building inside, steadily
Everyone feels so far away from me
Heavy thoughts forcing their way out of me
Trying not to break, but I'm so tired of this deceit
Every time I try to make myself get back up on my feet
All I ever think about is this
All the tiring time between
And how trying to put my trust in you
Just takes so much out of me

Take everything from the inside
And throw it all away
'Cause I swear for the last time
I won't trust myself with you

I won't waste myself on you
Waste myself on you

I'll take everything from the inside
And throw it all away
'Cause I swear for the last time
I won't trust myself with you
Everything from the inside
And just throw it all away
'Cause I swear for the last time
I won't trust myself with you`;

// ─── Strippers shared with the live generator (kept in sync) ──────────

function stripLyricNoise(text) {
  return text
    .replace(/\[\d{1,2}:\d{2}(?:[.:]\d{1,3})?\]/g, '')
    .replace(/(^|\n)\s*\d{1,2}:\d{2}\s+/g, '$1')
    .replace(/\{\{blank\}\}/g, '___')
    .replace(/\[[^\]]*\]/g, '')
    .replace(/\(\s*(x\s*\d+|instrumental|chorus|verse|intro|outro|bridge)\s*\)/gi, '')
    .split('\n').map(l => l.replace(/\s+$/, '')).join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

// For lyrics_game we need to preserve `{{blank}}` markers because they
// encode the teacher's chosen blanks — only kill timestamps + stage noise.
function stripTimestampsOnly(text) {
  return text
    .replace(/\[\d{1,2}:\d{2}(?:[.:]\d{1,3})?\]/g, '')
    .replace(/(^|\n)\s*\d{1,2}:\d{2}\s+/g, '$1')
    .replace(/\[(?!\{)[^\]]*\]/g, '') // kill `[Music]` but keep `[{{blank}}]`? No: no bracket should survive
    .replace(/\(\s*(x\s*\d+|instrumental|chorus|verse|intro|outro|bridge)\s*\)/gi, '')
    .split('\n').map(l => l.replace(/\s+$/, '')).join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

// ─── Teacher-approved content ─────────────────────────────────────────

// Slide 2 — 10 B1 vocab gatekeepers with English defs for matching.
const VOCAB_WORDS = [
  { word: 'trust',    translation: 'A feeling of confidence in someone\'s honesty or reliability',    example: "I don't know who to trust, no surprise" },
  { word: 'sift',     translation: 'To carefully go through or filter something',                     example: 'Heavy thoughts sift through dust and the lies' },
  { word: 'deceit',   translation: 'Dishonest behaviour to make someone believe something false',     example: "Trying not to break, but I'm so tired of this deceit" },
  { word: 'inside',   translation: 'The inner part of something; emotionally within a person',        example: 'Take everything from the inside' },
  { word: 'tiring',   translation: 'Making you feel exhausted or weary',                              example: 'All the tiring time between' },
  { word: 'waste',    translation: 'To use something carelessly or let it go to loss',                example: "I won't waste myself on you" },
  { word: 'swear',    translation: 'To make a solemn, serious promise',                               example: "'Cause I swear for the last time" },
  { word: 'thought',  translation: 'An idea or image that forms in your mind',                        example: 'Heavy thoughts forcing their way out of me' },
  { word: 'between',  translation: 'In the space or time that separates two things',                  example: 'All the tiring time between' },
  { word: 'tension',  translation: 'A feeling of pressure, stress or unease building up',             example: 'Tension is building inside, steadily' },
];

// Slide 3 — band-aware BEFORE-LISTENING.
const PREDICTIONS_PROMPT = `Today we'll listen to "From The Inside" by Linkin Park. Before we press play, let's warm up — share a bit of your history with the band.`;
const PREDICTIONS_BULLETS = [
  'When did you first hear Linkin Park? Tell us the moment — the song, the place, who put it on.',
  'Have you seen Linkin Park live, or would you have wanted to while Chester Bennington was still with us? Which of their other songs do you keep going back to, and why?',
  'Just from the title "From The Inside", what do you think the song will be about? Picture someone talking about what they hide beneath the surface, and describe the scene to us.',
];

// Slide 5 — six interpretation questions. Clean prose, NO timestamps.
const QUIZ_QUESTIONS = [
  {
    question: `The phrase "Take everything from the inside and throw it all away" most likely means:`,
    options: [
      { id: 'a', text: 'The singer is cleaning out his belongings and starting fresh.',                       isCorrect: false },
      { id: 'b', text: 'The singer wants to let go of difficult emotions he has been holding within.',        isCorrect: true  },
      { id: 'c', text: 'The singer is destroying the house where the relationship happened.',                 isCorrect: false },
      { id: 'd', text: 'The singer wants to forget every happy memory he has.',                               isCorrect: false },
    ],
    correctAnswer: 'The singer wants to let go of difficult emotions he has been holding within.',
  },
  {
    question: `How does the narrator seem to feel about the people around him in the song?`,
    options: [
      { id: 'a', text: 'Angry and wanting direct revenge for what they did.',                                 isCorrect: false },
      { id: 'b', text: 'Lonely and emotionally distant, as if they are all out of reach.',                    isCorrect: true  },
      { id: 'c', text: 'Grateful for the support they are giving him during a hard time.',                    isCorrect: false },
      { id: 'd', text: 'Indifferent — he doesn\'t really care what they think.',                              isCorrect: false },
    ],
    correctAnswer: 'Lonely and emotionally distant, as if they are all out of reach.',
  },
  {
    question: `What does "I won't trust myself with you" suggest about the narrator?`,
    options: [
      { id: 'a', text: 'He is completely in control of his emotions around this person.',                     isCorrect: false },
      { id: 'b', text: 'He has decided that this relationship brings out the worst in him.',                  isCorrect: true  },
      { id: 'c', text: 'He is planning to try again once he has thought it through.',                         isCorrect: false },
      { id: 'd', text: 'He blames the other person for absolutely everything that has happened.',             isCorrect: false },
    ],
    correctAnswer: 'He has decided that this relationship brings out the worst in him.',
  },
  {
    question: `Why do you think the singer keeps repeating "Heavy thoughts" throughout the song?`,
    options: [
      { id: 'a', text: 'Because he enjoys writing about dark themes for the sound of it.',                    isCorrect: false },
      { id: 'b', text: 'To emphasise the emotional weight he has been carrying inside.',                      isCorrect: true  },
      { id: 'c', text: 'Because it rhymes well with other lines in the song.',                                isCorrect: false },
      { id: 'd', text: 'To describe nightmares he has been having lately.',                                   isCorrect: false },
    ],
    correctAnswer: 'To emphasise the emotional weight he has been carrying inside.',
  },
  {
    question: `The line "Trying not to break, but I'm so tired of this deceit" hints that the narrator is:`,
    options: [
      { id: 'a', text: 'Fine physically and just needs a good night\'s sleep.',                               isCorrect: false },
      { id: 'b', text: 'Close to giving up after dealing with prolonged dishonesty from someone.',            isCorrect: true  },
      { id: 'c', text: 'Simply exhausted from his job and daily routine.',                                    isCorrect: false },
      { id: 'd', text: 'Angry about one specific lie that just happened today.',                              isCorrect: false },
    ],
    correctAnswer: 'Close to giving up after dealing with prolonged dishonesty from someone.',
  },
  {
    question: `Overall, "From The Inside" by Linkin Park is mainly about:`,
    options: [
      { id: 'a', text: 'Loving someone unconditionally no matter what they do.',                              isCorrect: false },
      { id: 'b', text: 'Pulling away from someone who has hurt you and protecting yourself from more pain.',  isCorrect: true  },
      { id: 'c', text: 'Celebrating the freedom of starting over after a breakup.',                           isCorrect: false },
      { id: 'd', text: 'Growing up and leaving the family home for the first time.',                          isCorrect: false },
    ],
    correctAnswer: 'Pulling away from someone who has hurt you and protecting yourself from more pain.',
  },
];

// Slide 7 — 6 items alternating unscramble ↔ match_halves.
const PRACTICE_ITEMS = [
  {
    type: 'unscramble',
    prompt: "I / don't / know / who / to / trust",
    answer: "I don't know who to trust",
  },
  {
    type: 'match_halves',
    prompt: 'Everyone feels',
    answer: 'so far away from me',
    options: ['so far away from me', 'so close to me again', 'so quiet in my head', 'so loud inside my chest'],
  },
  {
    type: 'unscramble',
    prompt: 'Heavy / thoughts / sift / through / dust / and / the / lies',
    answer: 'Heavy thoughts sift through dust and the lies',
  },
  {
    type: 'match_halves',
    prompt: 'Take everything',
    answer: 'from the inside',
    options: ['from the inside', 'out of your way', 'that you own', 'before you leave'],
  },
  {
    type: 'unscramble',
    prompt: "I / won't / trust / myself / with / you",
    answer: "I won't trust myself with you",
  },
  {
    type: 'match_halves',
    prompt: 'Tension is building',
    answer: 'inside, steadily',
    options: ['inside, steadily', 'outside the room', 'slowly in the wind', 'between us again'],
  },
];

// Slide 8 — true bilingual chorus, English ↔ idiomatic Latin-American Spanish.
const TRANSLATION_ENGLISH = `Take everything from the inside
And throw it all away
'Cause I swear for the last time
I won't trust myself with you`;

// Spanish side with `{{blank}}` markers in positions that match blanksData.
const TRANSLATION_SPANISH = `Saca {{blank}} lo que llevo adentro
y {{blank}} todo lejos
porque te lo {{blank}} por última vez
no voy a {{blank}} en ti otra vez`;

const TRANSLATION_BLANKS = [
  { word: 'todo',    options: ['todo',   'nada',   'algo',   'poco']  },
  { word: 'tira',    options: ['tira',   'guarda', 'olvida', 'canta'] },
  { word: 'juro',    options: ['juro',   'digo',   'pienso', 'siento']},
  { word: 'confiar', options: ['confiar','creer',  'pelear', 'dejar'] },
];

// ─── Main ──────────────────────────────────────────────────────────────

async function main() {
  const WRITE = process.argv.includes('--write');

  initAdmin();
  const db = getFirestore();

  const ref  = db.collection(COLLECTION).doc(LESSON_ID);
  const snap = await ref.get();
  if (!snap.exists) { console.error(`Lesson ${COLLECTION}/${LESSON_ID} not found`); process.exit(1); }
  const data = snap.data();

  const existingSlides = Array.isArray(data.slides) ? data.slides : [];

  // Clean song.lyrics — this is the field the Translation game + LRC
  // matcher consume. The old value had `{{blank}}` markers mid-text.
  const songPatched = { ...data.song, lyrics: CLEAN_LYRICS };

  // Walk each slide and patch the ones the teacher flagged as broken.
  const patchedSlides = existingSlides.map((s) => {
    switch (s.type) {
      case 'vocab_match':
        return { ...s, title: s.title || 'Key Vocabulary', words: VOCAB_WORDS };

      case 'predictions':
        return {
          ...s,
          title: s.title || 'Before we start',
          prompt: PREDICTIONS_PROMPT,
          content: PREDICTIONS_BULLETS.map(b => `• ${b}`).join('\n'),
        };

      case 'lyrics_game': {
        // Keep teacher's blanksData — strip ONLY timestamps + stage directions
        // from the visible content. Also refresh songData.lyrics.
        const cleaned = stripTimestampsOnly(s.content || '');
        return {
          ...s,
          content: cleaned,
          songData: s.songData ? { ...s.songData, lyrics: CLEAN_LYRICS } : s.songData,
          clipData: s.clipData ? { ...s.clipData, dialogue: stripTimestampsOnly(s.clipData.dialogue || cleaned) } : s.clipData,
        };
      }

      case 'listening_quiz':
        return { ...s, title: s.title || 'Comprehension Check', questions: QUIZ_QUESTIONS };

      case 'language_practice':
        return {
          ...s,
          title: s.title || "Let's Practice!",
          content: 'Complete the activities below using lines from the song.',
          practiceItems: PRACTICE_ITEMS,
        };

      case 'translation_game':
        return {
          ...s,
          title: '¡Traduce el coro!',
          translationText: TRANSLATION_ENGLISH,
          content: TRANSLATION_SPANISH,
          blanksData: TRANSLATION_BLANKS,
          songData: s.songData ? { ...s.songData, lyrics: CLEAN_LYRICS } : s.songData,
        };

      case 'song_cover':
      case 'friendlyrics_end':
        return s.songData
          ? { ...s, songData: { ...s.songData, lyrics: CLEAN_LYRICS } }
          : s;

      // language_focus and wrapup — the teacher said these are fine. Leave alone.
      default:
        return s;
    }
  });

  console.log('Current slide types :', existingSlides.map(s => s.type).join(' → '));
  console.log('Patched slide types :', patchedSlides.map(s => s.type).join(' → '));
  console.log('song.lyrics length  : was', (data.song?.lyrics || '').length, '→ now', CLEAN_LYRICS.length);
  console.log('vocab words         :', VOCAB_WORDS.length);
  console.log('quiz questions      :', QUIZ_QUESTIONS.length);
  console.log('practice items      :', PRACTICE_ITEMS.length);

  if (!WRITE) {
    console.log('\n(dry-run — pass --write to apply + snapshot the current doc first)');
    return;
  }

  console.log('\nBacking up current doc…');
  await backupLessonDoc(db, LESSON_ID, 'linkin-park-fix-2026-12-17', COLLECTION);

  console.log('Writing patched doc…');
  await ref.update({ song: songPatched, slides: patchedSlides });
  console.log('✓ wrote', `${COLLECTION}/${LESSON_ID}`);
}

main().catch(err => { console.error(err); process.exit(1); });
