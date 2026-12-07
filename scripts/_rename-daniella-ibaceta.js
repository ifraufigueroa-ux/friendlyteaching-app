// Rename "Daniela Ibaceta" (misspelled, one L) → "Daniella Ibaceta"
// (correct, two L's) everywhere that stores her name.
//
// Strategy:
//   1. Find her user doc by searching users/*.fullName for "ibaceta"
//      (substring, case-insensitive) — the first name's spelling is
//      exactly what we're correcting, so searching by surname catches
//      whatever current state the doc has.
//   2. Confirm there is exactly one match. If more than one, list them
//      and stop — the caller passes --uid=<uid> to pick.
//   3. Update users/{uid}.fullName → CANONICAL_NAME.
//   4. For every student-scoped Firestore collection that denormalises
//      the display name, query `where('studentId','==',uid)` and update
//      `studentName` → CANONICAL_NAME on each matching doc. Using the
//      UID as the join key is immune to the typo — rows that currently
//      say "Daniela", "Daniella", or anything else all get swept.
//   5. History (practiceSessions, practiceProgress, dailyPracticePlacement,
//      bookings, classHistory, …) stays linked because every doc already
//      points at her UID; only the display label is rewritten.
//
// Usage:
//   node scripts/_rename-daniella-ibaceta.js              # dry-run
//   node scripts/_rename-daniella-ibaceta.js --apply      # write
//   node scripts/_rename-daniella-ibaceta.js --uid=xxx    # if multiple
//     matches exist, pick the right one (works with --apply too).

const { initAdmin } = require('./_lessonBackup');
const { getFirestore, FieldValue } = require('firebase-admin/firestore');
initAdmin();
const db = getFirestore();

const SEARCH_SURNAME = 'ibaceta';
const CANONICAL_NAME = 'Daniella Ibaceta';

// Collections that store a denormalised `studentName` alongside a
// `studentId` (UID) pointer. Confirmed from the codebase grep for
// studentName writes. Collections NOT listed either don't carry a
// student name field or key by email/other id — adding one here that
// doesn't exist is a no-op, so err on the side of inclusion.
const COLLECTIONS = [
  'bookings',
  'bookingRequests',
  'classHistory',
  'homework',
  'htmlLessonResponses',
  'lessonPlans',
  'studentLessonPlans',
  'studentAssignments',
  'placementAssignments',
  'placementSessions',
  'placementSuiteSessions',
  'skillAssessments',
  'friendlisteningAssignments',
  'friendlywritingAssignments',
  'friendlywritingSubmissions',
  'weeklyIeltsAssignments',
  'toeflSessions',
  'toeflSpeakingAssignments',
  'toeflWritingAssignments',
  'wordOfDaySubmissions',
  'payments',
  'levelHistory',
];

const args = process.argv.slice(2);
const APPLY = args.includes('--apply');
const uidArg = args.find((a) => a.startsWith('--uid='))?.split('=')[1];

(async () => {
  // ── Resolve her UID ─────────────────────────────────────────────
  let uid;
  let currentFullName = null;
  let email = null;

  if (uidArg) {
    uid = uidArg;
    const snap = await db.collection('users').doc(uid).get();
    if (!snap.exists) {
      console.error(`No user doc at users/${uid}. Aborting.`);
      process.exit(1);
    }
    const u = snap.data() || {};
    currentFullName = u.fullName ?? null;
    email = u.email ?? null;
    console.log(`Using explicit --uid=${uid}`);
    console.log(`Current fullName: ${currentFullName ?? '(missing)'}`);
    console.log(`Email: ${email ?? '—'}\n`);
  } else {
    const snap = await db.collection('users').get();
    const matches = snap.docs
      .map((d) => ({ uid: d.id, ...(d.data() || {}) }))
      .filter((u) => (u.fullName || '').toLowerCase().includes(SEARCH_SURNAME));

    if (matches.length === 0) {
      console.error(`No user found with surname containing "${SEARCH_SURNAME}".`);
      process.exit(1);
    }
    if (matches.length > 1) {
      console.log(`Multiple matches for "${SEARCH_SURNAME}" — rerun with --uid=<uid>:\n`);
      for (const m of matches) {
        console.log(`  ${m.uid}  "${m.fullName}"  <${m.email || 'no-email'}>  role=${m.role || '—'}`);
      }
      process.exit(1);
    }
    uid = matches[0].uid;
    currentFullName = matches[0].fullName ?? null;
    email = matches[0].email ?? null;
    console.log(`Matched: "${currentFullName}" <${email || 'no-email'}>`);
    console.log(`UID:     ${uid}\n`);
  }

  if (currentFullName === CANONICAL_NAME) {
    console.log(`users/${uid}.fullName is already "${CANONICAL_NAME}".`);
    console.log('Will still sweep denormalised copies in case any row lags behind.\n');
  } else {
    console.log(`Will rename users/${uid}.fullName`);
    console.log(`  from: "${currentFullName ?? '(null)'}"`);
    console.log(`  to:   "${CANONICAL_NAME}"\n`);
  }

  // ── Inspect every denormalised copy ─────────────────────────────
  console.log('── Denormalised studentName copies (studentId === uid) ──');
  const plan = []; // { collection, docId, before }
  for (const col of COLLECTIONS) {
    let docs;
    try {
      const snap = await db.collection(col).where('studentId', '==', uid).get();
      docs = snap.docs;
    } catch (e) {
      console.log(`  ${col.padEnd(32)} query failed: ${e.message || e}`);
      continue;
    }
    if (docs.length === 0) {
      console.log(`  ${col.padEnd(32)} 0 docs`);
      continue;
    }
    // Count how many actually have a studentName field (vs none).
    const withName = docs.filter((d) => typeof (d.data() || {}).studentName === 'string');
    const stale = withName.filter((d) => d.data().studentName !== CANONICAL_NAME);
    console.log(`  ${col.padEnd(32)} ${docs.length} docs total · ${withName.length} with studentName · ${stale.length} need update`);

    // Show a sample of the current values so we see what the sweep will flatten.
    if (stale.length > 0) {
      const sample = Array.from(new Set(stale.slice(0, 20).map((d) => d.data().studentName))).slice(0, 5);
      console.log(`      sample current values: ${sample.map((v) => `"${v}"`).join(', ')}`);
    }

    for (const d of stale) {
      plan.push({ collection: col, docId: d.id, before: d.data().studentName });
    }
  }

  console.log(`\nTotal denormalised rows to rewrite: ${plan.length}`);
  if (!APPLY) {
    console.log('\nDry-run. Rerun with --apply to write.');
    process.exit(0);
  }

  // ── Apply ───────────────────────────────────────────────────────
  console.log('\n── Writing ──');

  // 1. The user doc.
  if (currentFullName !== CANONICAL_NAME) {
    await db.collection('users').doc(uid).set(
      { fullName: CANONICAL_NAME, updatedAt: FieldValue.serverTimestamp() },
      { merge: true },
    );
    console.log(`✓ users/${uid}.fullName = "${CANONICAL_NAME}"`);
  }

  // 2. Batched sweeps per collection (Firestore cap is 500 ops/batch).
  const BATCH_CAP = 450;
  let total = 0;
  const byCollection = plan.reduce((acc, row) => {
    (acc[row.collection] = acc[row.collection] || []).push(row);
    return acc;
  }, {});

  for (const [col, rows] of Object.entries(byCollection)) {
    for (let i = 0; i < rows.length; i += BATCH_CAP) {
      const chunk = rows.slice(i, i + BATCH_CAP);
      const batch = db.batch();
      for (const r of chunk) {
        batch.update(db.collection(col).doc(r.docId), {
          studentName: CANONICAL_NAME,
          updatedAt:   FieldValue.serverTimestamp(),
        });
      }
      await batch.commit();
      total += chunk.length;
      console.log(`✓ ${col}: ${chunk.length} rows updated`);
    }
  }

  console.log(`\nDone. Denormalised rows rewritten: ${total}`);
  console.log('History remains linked via studentId (UID) — only the display label changed.');
  process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
