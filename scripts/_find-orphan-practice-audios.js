// Find practiceAudios docs whose exerciseId no longer exists in the
// data files. Prints only — doesn't delete. Pass --delete to remove.

const { initializeApp, cert, getApps } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');
const fs = require('fs'); const path = require('path');

if (!getApps().length) {
  const raw = fs.readFileSync(path.join(__dirname, '..', '.env.local'), 'utf8');
  const line = raw.split(/\r?\n/).find(l => l.startsWith('FIREBASE_SERVICE_ACCOUNT_JSON='));
  const json = line.slice('FIREBASE_SERVICE_ACCOUNT_JSON='.length).replace(/^['"]|['"]$/g, '');
  const parsed = JSON.parse(json);
  if (parsed.private_key) parsed.private_key = parsed.private_key.replace(/\\n/g, '\n');
  initializeApp({ credential: cert(parsed) });
}
const db = getFirestore();
const DELETE = process.argv.includes('--delete');

function loadAll() {
  const dir = path.join(__dirname, '..', 'src', 'lib', 'data', 'practice');
  return fs.readdirSync(dir).filter(f => f.endsWith('.ts'))
    .map(f => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n\n');
}

(async () => {
  const src = loadAll();
  const existingIds = new Set();
  for (const m of src.matchAll(/\{\s*id:\s*'([^']+)'[^}]*type:\s*'(listen-choose|pronunciation)'/g)) {
    existingIds.add(m[1]);
  }
  console.log(`Data files declare ${existingIds.size} audio-bearing exercises.`);
  const snap = await db.collection('practiceAudios').get();
  const orphans = snap.docs.filter(d => !existingIds.has(d.id));
  console.log(`Firestore has ${snap.size} docs → ${orphans.length} orphans.\n`);
  for (const d of orphans) {
    console.log(`  · ${d.id}  voice=${d.data().voiceId}  text="${(d.data().text || '').slice(0, 60)}"`);
    if (DELETE) await d.ref.delete();
  }
  if (DELETE && orphans.length) console.log(`\nDeleted ${orphans.length} orphan doc(s).`);
  else if (orphans.length) console.log('\n(run with --delete to remove)');
  process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
