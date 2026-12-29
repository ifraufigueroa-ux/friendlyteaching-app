// Lists the lines of every script that still need a spoken version.
//   npx tsx scripts/quick-narration/check.mts [--print unitId]
import { PRACTICE_UNITS } from '../../src/lib/data/practice/general-english';
import { buildScript } from './build';

const only = process.argv[process.argv.indexOf('--print') + 1];
let chars = 0, cues = 0;
for (const u of PRACTICE_UNITS) {
  if (!u.quickLesson) continue;
  const s = buildScript(u);
  cues += s.cues.length;
  chars += s.cues.reduce((n, c) => n + c.parts.reduce((m, p) => m + p.say.length + 1, 0), 0);
  if (process.argv.includes('--print') && (only === 'all' || only === u.id)) {
    console.log(`=${u.id}`);
    for (const c of s.cues) console.log(`${c.id.padEnd(8)}${c.hide ? '*' : ' '}${c.parts.map((p) => p.say).join(' | ')}  >${c.then}`);
  }
  if (s.notes.length) console.log(`=${u.id}\n${s.notes.join('\n')}`);
}
console.log(`${cues} cues, ${chars} characters`);
