// Audit Loreto's Daily Practice placement session to confirm the
// report-vs-stored-answer inconsistency. The hypothesis is:
//
//   · Answers store `pickedIndex` in the SHUFFLED order the student saw.
//   · The teacher-monitoring report indexes into the RAW pool's options
//     with that pickedIndex, so the text shown as "Student picked" is
//     whatever happens to sit at that index in the raw pool.
//   · For any question whose shuffle permutation isn't the identity,
//     the displayed "Student picked" text is WRONG (even though the
//     engine graded her correctly at test time via the shuffled
//     question.correct).
//
// This script finds Loreto, prints each answer with BOTH the stored
// pickedIndex text AND the reconstructed "what she actually saw" text,
// and quantifies the discrepancy.

const path = require('path');
const { initAdmin } = require('./_lessonBackup');
const { getFirestore } = require('firebase-admin/firestore');

// Reproduce the shuffle logic from src/lib/placement/shuffleOptions.ts
function hashSeed(seed) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function makeRng(seed32) {
  let s = seed32 | 0;
  if (s === 0) s = 0x9e3779b9;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return (s >>> 0) / 0x100000000;
  };
}
function seededPermutation(n, rng) {
  const arr = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
function shufflePerm(questionId, sessionSeed, n = 4) {
  const rng = makeRng(hashSeed(sessionSeed + '::' + questionId));
  return seededPermutation(n, rng);
}

initAdmin();
const db = getFirestore();

(async () => {
  // 1. Find Loreto
  const usersSnap = await db.collection('users').get();
  const loretos = [];
  for (const d of usersSnap.docs) {
    const u = d.data() || {};
    const blob = `${u.displayName || ''} ${u.name || ''} ${u.firstName || ''} ${u.lastName || ''} ${u.email || ''}`.toLowerCase();
    if (blob.includes('loreto')) loretos.push({ uid: d.id, ...u });
  }
  console.log(`\nFound ${loretos.length} user(s) matching "loreto":`);
  for (const c of loretos) {
    console.log(`  · ${c.uid}  name="${c.displayName || c.name || `${c.firstName || ''} ${c.lastName || ''}`.trim()}"  email=${c.email || '(none)'}  role=${c.role || '?'}`);
  }
  if (loretos.length === 0) process.exit(0);

  // 2. Load current pool (TS source parse)
  const poolFile = path.join(__dirname, '..', 'src', 'lib', 'data', 'practice', 'placement-questions.ts');
  const poolSrc = require('fs').readFileSync(poolFile, 'utf8');
  const pool = new Map();
  const BLOCK_RE = /\{[^{}]*?\},/g;
  const STR_RE = /'((?:[^'\\]|\\.)*)'/g;
  let m;
  while ((m = BLOCK_RE.exec(poolSrc)) !== null) {
    if (!/id:\s*'dpp-/.test(m[0])) continue;
    const idM = m[0].match(/id:\s*'([^']+)'/);
    const corrM = m[0].match(/correct:\s*(\d+)/);
    const optsM = m[0].match(/options:\s*\[([^\]]+)\]/);
    STR_RE.lastIndex = 0;
    const opts = [];
    let sm;
    while ((sm = STR_RE.exec(optsM[1])) !== null) opts.push(sm[1]);
    pool.set(idM[1], { id: idM[1], correct: parseInt(corrM[1]), options: opts });
  }
  console.log(`\nLoaded pool: ${pool.size} questions`);

  // 3. Inspect each Loreto's placement doc
  for (const c of loretos) {
    const snap = await db.collection('dailyPracticePlacement').doc(c.uid).get();
    if (!snap.exists) { console.log(`\n· ${c.uid} → NO placement doc`); continue; }
    const d = snap.data() || {};
    const startedAt = d.startedAt?.toDate?.() ?? null;
    const sessionSeed = `${c.uid}:${startedAt ? startedAt.getTime() : '0'}`;
    const answers = d.answers || [];
    console.log(`\n=== ${c.uid}  ${c.displayName || c.email} ===`);
    console.log(`status: ${d.status}, answers: ${answers.length}, startedAt: ${startedAt?.toISOString()}`);
    console.log(`derived sessionSeed: "${sessionSeed}"`);
    console.log(`final placement: ${d.placedLevel || d.currentLevelEstimate}`);

    let identityCount = 0;
    let mismatchCount = 0;
    console.log('\n#   qId                 lvl  pickedIdx  correct?  "stored report"            "what she actually saw"          perm');
    for (let i = 0; i < answers.length; i++) {
      const a = answers[i];
      const q = pool.get(a.questionId);
      if (!q) { console.log(`${(i+1).toString().padStart(2)}  ${a.questionId}  (not in current pool)`); continue; }
      const perm = shufflePerm(a.questionId, sessionSeed, q.options.length);
      // The report currently shows q.options[a.pickedIndex] (raw pool).
      const reportText = q.options[a.pickedIndex] ?? '(bad idx)';
      // What she actually saw was perm applied → position pickedIndex in
      // the shuffled array = raw[perm[pickedIndex]].
      const actualPickedRawIdx = perm[a.pickedIndex];
      const actualText = q.options[actualPickedRawIdx] ?? '(bad idx)';
      const isIdentity = perm.every((v, j) => v === j);
      if (isIdentity) identityCount++;
      if (reportText !== actualText) mismatchCount++;
      console.log(
        `${(i+1).toString().padStart(2)}  ${a.questionId.padEnd(18)}  ${a.level.padEnd(3)}  ${a.pickedIndex.toString().padStart(2)}         ${a.correct ? '✓' : '✗'}       ` +
        `"${reportText}"`.padEnd(28) +
        ` "${actualText}"`.padEnd(32) +
        `[${perm.join(',')}]`
      );
    }
    console.log(`\nSummary: ${answers.length} answers, ${identityCount} identity shuffles, ${mismatchCount} with REPORT≠ACTUAL mismatch`);
    console.log(`→ ${((mismatchCount/answers.length)*100).toFixed(0)}% of her answers show the wrong text in the teacher report.`);
  }

  process.exit(0);
})().catch(e => { console.error('FAIL:', e); process.exit(1); });
