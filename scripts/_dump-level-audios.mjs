// Dump the audioScript / targetPhrase of every audio-bearing exercise
// at a given CEFR level, so a teacher audit can quickly spot
// typos / punctuation / phrases that read badly through TTS.
// Usage:  node_modules/.bin/tsx scripts/_dump-level-audios.mjs A2

import { PRACTICE_UNITS } from '../src/lib/data/practice/general-english.ts';

const target = (process.argv[2] ?? 'A2').toUpperCase();

let n = 0;
for (const u of PRACTICE_UNITS) {
  if ((u.level ?? '').toUpperCase() !== target) continue;
  for (const ex of (u.exercises ?? [])) {
    if (ex.type === 'listen-choose') {
      n++;
      console.log(`[lc] ${u.id} · ${ex.id}`);
      console.log(`     prompt    : ${ex.prompt}`);
      console.log(`     audioScr  : ${ex.audioScript}`);
      console.log(`     options   : ${JSON.stringify(ex.options)}`);
      console.log(`     correctIdx: ${ex.correctIndex}`);
      console.log('');
    } else if (ex.type === 'pronunciation') {
      n++;
      console.log(`[pr] ${u.id} · ${ex.id}`);
      console.log(`     target    : ${ex.targetPhrase}`);
      console.log('');
    }
  }
}
console.log(`total ${target}: ${n} items`);
