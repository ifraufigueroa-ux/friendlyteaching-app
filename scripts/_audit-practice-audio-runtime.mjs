// Deep audit of Daily Practice audios aimed at Carla's "I hear a
// demonic synthetic voice on A2" report. Covers three failure modes
// the shallow audit can't see:
//
//   1. Catalogue → Firestore mismatch. An exercise exists in the data
//      file but there's no practiceAudios/{exerciseId} doc at all.
//      (The runner falls back to window.SpeechSynthesis in this case —
//       the actual "demonic" voice.)
//
//   2. Firestore → Catalogue mismatch. The doc's `unitId` field no
//      longer matches the exercise's unit in the data file (unit got
//      renamed; doc is orphaned for the hook's `where unitId == …`
//      query even though the file HEAD-check passes).
//
//   3. Storage URL alive but returning a wrong content-type / zero
//      bytes / 403. We HEAD-check and also peek at content-length.
//
//   4. Author-level trap: audioScript is one or two bare words (no
//      sentence context). These sound robotic even with Rachel — this
//      list goes to the teacher as the "please rewrite" candidates.

import { initializeApp, cert, getApps } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';

const BUCKET = 'friendly-scheduling.firebasestorage.app';

if (!getApps().length) {
  const raw = readFileSync(path.join(process.cwd(), '.env.local'), 'utf8');
  const line = raw.split(/\r?\n/).find(l => l.startsWith('FIREBASE_SERVICE_ACCOUNT_JSON='));
  const json = line.slice('FIREBASE_SERVICE_ACCOUNT_JSON='.length).replace(/^['"]|['"]$/g, '');
  const parsed = JSON.parse(json);
  if (parsed.private_key) parsed.private_key = parsed.private_key.replace(/\\n/g, '\n');
  initializeApp({ credential: cert(parsed), storageBucket: BUCKET });
}

const db = getFirestore();

// ─── Parse the catalogue ────────────────────────────────────────
// Mirror the parsers used by the audit + the generator. We need both
// the exercise id AND the unit id it lives inside.
function parseCatalogue() {
  const dir = path.join(process.cwd(), 'src', 'lib', 'data', 'practice');
  const files = readdirSync(dir).filter(f => f.endsWith('.ts'));
  const items = [];
  for (const f of files) {
    const src = readFileSync(path.join(dir, f), 'utf8');
    // Unit header: `id: 'unit-id',` within `{` block that opens a unit.
    const unitBlocks = src.split(/\r?\n {2}\{\r?\n {4}id:\s*'/).slice(1);
    for (const block of unitBlocks) {
      const idEnd = block.indexOf("'");
      const unitId = block.slice(0, idEnd);
      // listen-choose
      const lcRe = /\{\s*id:\s*'([^']+)'[^}]*type:\s*'listen-choose'[^}]*audioScript:\s*'((?:[^'\\]|\\.)*)'/g;
      for (const m of block.matchAll(lcRe)) {
        items.push({ unitId, exerciseId: m[1], kind: 'listen-choose', text: m[2].replace(/\\'/g, "'") });
      }
      // pronunciation
      const prRe = /\{\s*id:\s*'([^']+)'[^}]*type:\s*'pronunciation'[^}]*targetPhrase:\s*'((?:[^'\\]|\\.)*)'/g;
      for (const m of block.matchAll(prRe)) {
        items.push({ unitId, exerciseId: m[1], kind: 'pronunciation', text: m[2].replace(/\\'/g, "'") });
      }
    }
  }
  return items;
}

async function headCheck(url) {
  try {
    const res = await fetch(url, { method: 'HEAD' });
    return {
      ok:    res.ok,
      status: res.status,
      length: parseInt(res.headers.get('content-length') ?? '0'),
      ctype: res.headers.get('content-type') ?? '',
    };
  } catch (err) {
    return { ok: false, status: 0, length: 0, ctype: '', error: err.message };
  }
}

const items = parseCatalogue();
console.log(`Catalogue: ${items.length} audio-bearing exercises.`);

const snap = await db.collection('practiceAudios').get();
const byId = new Map();
for (const d of snap.docs) byId.set(d.id, d.data());
console.log(`Firestore: ${snap.size} practiceAudios docs.\n`);

// ─── Pass 1 — catalogue → Firestore coverage + unitId alignment ──
const missingDoc = [];
const unitIdMismatch = [];
for (const it of items) {
  const doc = byId.get(it.exerciseId);
  if (!doc) { missingDoc.push(it); continue; }
  if (doc.unitId !== it.unitId) unitIdMismatch.push({ ...it, docUnitId: doc.unitId });
}
console.log(`═══ Pass 1 · Firestore coverage ═══`);
console.log(`  missing docs       : ${missingDoc.length}`);
console.log(`  unitId mismatches  : ${unitIdMismatch.length}`);
if (missingDoc.length) {
  console.log(`\n  Missing docs (runner will fall back to browser SpeechSynthesis):`);
  for (const it of missingDoc.slice(0, 20)) {
    console.log(`    · ${it.unitId} / ${it.exerciseId}  "${it.text.slice(0, 50)}"`);
  }
}
if (unitIdMismatch.length) {
  console.log(`\n  unitId mismatches (hook query won't surface these docs):`);
  for (const m of unitIdMismatch.slice(0, 20)) {
    console.log(`    · ${m.exerciseId}: file says ${m.unitId}, doc says ${m.docUnitId}`);
  }
}

// ─── Pass 2 — HEAD-check URLs (content-type + size) ─────────────
console.log(`\n═══ Pass 2 · Storage HEAD check (${items.length} URLs) ═══`);
const broken = [];
const tiny   = []; // < 2 KB — suspect empty / error
const wrongCt = [];
let checked = 0;
for (const it of items) {
  const doc = byId.get(it.exerciseId);
  if (!doc?.audioUrl) continue;
  const r = await headCheck(doc.audioUrl);
  checked++;
  if (!r.ok) { broken.push({ ...it, url: doc.audioUrl, ...r }); continue; }
  if (r.length < 2048) tiny.push({ ...it, url: doc.audioUrl, length: r.length });
  if (!r.ctype.includes('audio')) wrongCt.push({ ...it, url: doc.audioUrl, ctype: r.ctype });
  if (checked % 50 === 0) process.stderr.write(`  …checked ${checked}\n`);
}
console.log(`  checked            : ${checked}`);
console.log(`  broken (not 200)   : ${broken.length}`);
console.log(`  tiny (< 2 KB)      : ${tiny.length}`);
console.log(`  wrong content-type : ${wrongCt.length}`);
for (const b of broken.slice(0, 20)) console.log(`    broken  · ${b.unitId}/${b.exerciseId}  status=${b.status}  ${b.error ?? ''}  ${b.url}`);
for (const t of tiny.slice(0, 20))   console.log(`    tiny    · ${t.unitId}/${t.exerciseId}  ${t.length} B  "${t.text.slice(0, 40)}"`);
for (const w of wrongCt.slice(0, 20)) console.log(`    wrongCT · ${w.unitId}/${w.exerciseId}  ${w.ctype}`);

// ─── Pass 3 — isolated-word audioScripts (robotic by design) ────
console.log(`\n═══ Pass 3 · author trap · audioScript is 1-2 bare words ═══`);
console.log(`  These sound synthetic even on a natural voice. Candidates to rewrite in-sentence:\n`);
const bare = items.filter(it => {
  const words = it.text.trim().split(/\s+/);
  // Ignore pronunciation items (short by design) — we care about listen-choose only.
  return it.kind === 'listen-choose' && words.length <= 2;
});
console.log(`  bare-word listen-choose items: ${bare.length}\n`);
for (const b of bare) {
  console.log(`    · [${b.unitId.split('-')[0].toUpperCase()}] ${b.exerciseId}  "${b.text}"`);
}

console.log(`\nDone.`);
process.exit(0);
