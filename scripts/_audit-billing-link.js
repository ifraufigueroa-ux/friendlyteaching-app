// Audit the billing matching gap after account linking for three
// specific students: Daniella Ibaceta, Daniela Correa, Juan Fontecilla.
//
// Hypothesis: the billing page matches history entries to lesson plans
// by (1) exact studentId, (2) booking→studentId, (3) a naive prefix
// startsWith on normalized names. After linking, the studentId can drift
// (plan keeps the old uid, history writes the new uid) and names like
// "D. Correa" ↔ "Daniela Correa" don't match because of the period.

const path = require('path');
const { initAdmin } = require('./_lessonBackup');
const { getFirestore } = require('firebase-admin/firestore');

initAdmin();
const db = getFirestore();

const TARGETS = ['ibaceta', 'correa', 'fontecilla'];

function norm(s) {
  return (s || '').trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}
// Mirrors areSimilarNames (nameUtils.ts) — dot-insensitive for initials.
function similar(a, b) {
  const na = norm(a), nb = norm(b);
  if (!na || !nb) return false;
  if (na === nb) return true;
  const ta = na.split(/\s+/).filter(Boolean);
  const tb = nb.split(/\s+/).filter(Boolean);
  if (ta[0] === tb[0]) {
    const short = na.length < nb.length ? na : nb;
    const long  = na.length < nb.length ? nb : na;
    if (long === short || long.startsWith(short + ' ')) return true;
  }
  if (ta.length >= 2 && tb.length >= 2 && ta[ta.length-1] === tb[tb.length-1]) {
    const stripDot = s => s.replace(/\.+$/, '');
    const fa = stripDot(ta[0]), fb = stripDot(tb[0]);
    const s = fa.length <= fb.length ? fa : fb;
    const l = fa.length <= fb.length ? fb : fa;
    if (s.length > 0 && s !== l && l.startsWith(s)) return true;
  }
  return false;
}

(async () => {
  // 1. Find candidate users
  const usersSnap = await db.collection('users').get();
  const hits = [];
  for (const d of usersSnap.docs) {
    const u = d.data() || {};
    const blob = `${u.displayName || ''} ${u.name || ''} ${u.firstName || ''} ${u.lastName || ''} ${u.email || ''}`.toLowerCase();
    if (TARGETS.some(t => blob.includes(t))) {
      hits.push({ uid: d.id, ...u });
    }
  }
  console.log('Users found:', hits.length);
  for (const h of hits) {
    console.log(`  · ${h.uid}  "${h.displayName || h.name || `${h.firstName || ''} ${h.lastName || ''}`.trim()}"  email=${h.email || '(none)'}  role=${h.role || '?'}`);
  }

  // 2. For each user, find matching lesson plans and their current matching logic
  console.log('\n=== lessonPlans + classHistory for each candidate ===\n');

  const plansSnap = await db.collection('lessonPlans').get();
  const plans = plansSnap.docs.map(d => ({ id: d.id, ...d.data() }));
  console.log('Total lesson plans in DB:', plans.length);

  const historySnap = await db.collection('classHistory').get();
  const history = historySnap.docs.map(d => ({ id: d.id, ...d.data() }));
  console.log('Total class history entries in DB:', history.length);

  // Booking map (planted lazily per teacherId since useBookingStudentIdMap works that way)
  const bookingsSnap = await db.collection('bookings').get();
  const bookingStudentMap = new Map();
  for (const b of bookingsSnap.docs) {
    const d = b.data() || {};
    if (d.studentId) bookingStudentMap.set(b.id, d.studentId);
  }
  console.log('Bookings with studentId:', bookingStudentMap.size);

  for (const user of hits) {
    console.log('\n' + '='.repeat(72));
    console.log(`USER: ${user.displayName || user.email}  (uid=${user.uid})`);
    console.log('='.repeat(72));

    // Find plans that could belong to this user (by uid OR last-name token)
    const candidatePlans = plans.filter(p => {
      if (p.studentId === user.uid) return true;
      const pn = norm(p.studentName);
      const un = norm(user.displayName || user.email).split('@')[0];
      if (!pn || !un) return false;
      const unTokens = un.split(/[\s.]+/).filter(Boolean);
      const pnTokens = pn.split(/[\s.]+/).filter(Boolean);
      // Overlap on any 3+ letter token (loose but catches real names).
      return unTokens.some(t => t.length >= 3 && pnTokens.some(q => q.includes(t) || t.includes(q)));
    });
    console.log(`\nCandidate plans (${candidatePlans.length}):`);
    for (const p of candidatePlans) {
      console.log(`  · planId=${p.id}  studentName="${p.studentName}"  studentId=${p.studentId || '(none)'}  teacherId=${p.teacherId}  totalClasses=${p.totalClasses}  startDate=${p.startDate?.toDate?.().toISOString() || '?'}`);
    }

    // Find history entries that could belong (by uid OR name tokens)
    const candidateHistory = history.filter(h => {
      if (h.studentId === user.uid) return true;
      const hn = norm(h.studentName);
      const un = norm(user.displayName || user.email);
      return hn && un && (hn.includes(un.split(' ')[0]) || un.includes(hn.split(' ')[0]));
    });
    console.log(`\nCandidate class history entries (${candidateHistory.length}):`);
    for (const h of candidateHistory.slice(0, 30)) {
      const d = h.date?.toDate?.().toISOString().slice(0,10) || '?';
      console.log(`  · ${d}  attended=${h.attended}  studentName="${h.studentName}"  studentId=${h.studentId || '(none)'}  bookingId=${h.bookingId || '(none)'}`);
    }
    if (candidateHistory.length > 30) console.log(`  ... (+${candidateHistory.length - 30} more)`);

    // For each plan, SIMULATE the exact billing matching logic
    console.log('\n--- Simulating billing match logic ---');
    for (const plan of candidatePlans) {
      const startMs = plan.startDate?.toDate?.().getTime() ?? plan.startDate?.seconds * 1000 ?? 0;
      let matched = 0;
      let failedByDate = 0;
      let failedByAll = 0;
      const unmatchedSample = [];
      for (const h of candidateHistory) {
        if (!h.attended) continue;
        const directId = plan.studentId && h.studentId && h.studentId === plan.studentId;
        const viaBooking = !directId && plan.studentId && h.bookingId
          && bookingStudentMap.get(h.bookingId) === plan.studentId;
        const nameMatch = !directId && !viaBooking && similar(plan.studentName, h.studentName);
        if (!directId && !viaBooking && !nameMatch) { failedByAll++; if (unmatchedSample.length < 5) unmatchedSample.push(h); continue; }
        const ms = h.date?.toDate?.().getTime() ?? h.date?.seconds * 1000 ?? 0;
        if (ms < startMs) { failedByDate++; continue; }
        matched++;
      }
      console.log(`\n  plan "${plan.studentName}" (id=${plan.id}):`);
      console.log(`    matched=${matched}, failed-by-date=${failedByDate}, failed-by-all-criteria=${failedByAll}`);
      if (unmatchedSample.length > 0) {
        console.log(`    sample of entries that FAILED all criteria:`);
        for (const u of unmatchedSample) {
          const d = u.date?.toDate?.().toISOString().slice(0,10) || '?';
          console.log(`      · ${d}  "${u.studentName}"  sid=${u.studentId || '-'}  bk=${u.bookingId || '-'}`);
        }
      }
    }
  }

  process.exit(0);
})().catch(e => { console.error('FAIL:', e); process.exit(1); });
