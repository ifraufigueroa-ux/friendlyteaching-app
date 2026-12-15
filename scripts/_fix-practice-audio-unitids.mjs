// Realign practiceAudios/{exerciseId}.unitId to match the exercise's
// actual unit in src/lib/data/practice/*.ts. The first bake of
// 2026-12-12 was run BEFORE the CRLF fix to generate-practice-audios,
// so 79 docs ended up with `unitId: 'c1-pronunciation-connected-
// speech-advanced'` (the last unit the broken parser could see). The
// student runner queries practiceAudios with `where unitId == <this
// unit>`, so those docs are invisible to the hook and the runtime
// falls back to window.SpeechSynthesis — the "demonic voice" Carla
// reported.
//
// Reparse the catalogue, compute the correct unitId per exerciseId,
// and write it back where it differs. Dry-run by default; pass
// --apply to actually write.

import { initializeApp, cert, getApps } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';

if (!getApps().length) {
  const raw = readFileSync(path.join(process.cwd(), '.env.local'), 'utf8');
  const line = raw.split(/\r?\n/).find(l => l.startsWith('FIREBASE_SERVICE_ACCOUNT_JSON='));
  const json = line.slice('FIREBASE_SERVICE_ACCOUNT_JSON='.length).replace(/^['"]|['"]$/g, '');
  const parsed = JSON.parse(json);
  if (parsed.private_key) parsed.private_key = parsed.private_key.replace(/\\n/g, '\n');
  initializeApp({ credential: cert(parsed) });
}
const db = getFirestore();
const APPLY = process.argv.includes('--apply');

function parseCatalogue() {
  const dir = path.join(process.cwd(), 'src', 'lib', 'data', 'practice');
  const items = [];
  for (const f of readdirSync(dir).filter(x => x.endsWith('.ts'))) {
    const src = readFileSync(path.join(dir, f), 'utf8');
    const unitBlocks = src.split(/\r?\n {2}\{\r?\n {4}id:\s*'/).slice(1);
    for (const block of unitBlocks) {
      const unitId = block.slice(0, block.indexOf("'"));
      for (const re of [
        /\{\s*id:\s*'([^']+)'[^}]*type:\s*'listen-choose'/g,
        /\{\s*id:\s*'([^']+)'[^}]*type:\s*'pronunciation'/g,
      ]) {
        for (const m of block.matchAll(re)) items.push({ unitId, exerciseId: m[1] });
      }
    }
  }
  return items;
}

const items = parseCatalogue();
const byExercise = new Map(items.map(i => [i.exerciseId, i.unitId]));
console.log(`Catalogue: ${items.length} audio-bearing exercises.`);

const snap = await db.collection('practiceAudios').get();
console.log(`Firestore: ${snap.size} practiceAudios docs.\n`);

const toFix = [];
for (const d of snap.docs) {
  const expected = byExercise.get(d.id);
  if (!expected) continue; // orphan handled elsewhere
  const actual = d.data().unitId;
  if (actual !== expected) toFix.push({ id: d.id, from: actual, to: expected });
}

console.log(`${toFix.length} docs need a unitId realignment.\n`);
if (toFix.length === 0) process.exit(0);

// Group for a scannable summary.
const byTarget = new Map();
for (const f of toFix) {
  if (!byTarget.has(f.to)) byTarget.set(f.to, []);
  byTarget.get(f.to).push(f.id);
}
for (const [unit, ids] of byTarget) {
  console.log(`→ ${unit}  (${ids.length})`);
  for (const id of ids) console.log(`    · ${id}`);
}

if (!APPLY) {
  console.log(`\nDry run. Re-invoke with --apply to write the fixes.`);
  process.exit(0);
}

// Batched updates (Firestore writeBatch caps at 500).
console.log(`\nApplying ${toFix.length} unitId updates…`);
let n = 0;
while (n < toFix.length) {
  const batch = db.batch();
  const slice = toFix.slice(n, n + 400);
  for (const f of slice) {
    batch.update(db.collection('practiceAudios').doc(f.id), { unitId: f.to });
  }
  await batch.commit();
  n += slice.length;
  console.log(`  committed ${n}/${toFix.length}`);
}
console.log(`\nDone.`);
process.exit(0);
