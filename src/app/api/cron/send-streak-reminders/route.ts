// FriendlyTeaching.cl — Streak-at-risk reminder cron
//
// Scheduled by .github/workflows/streak-reminders.yml to run once per day
// in the Santiago morning. On each tick:
//   1. Compute today's YYYY-MM-DD in America/Santiago.
//   2. Compute the YYYY-MM-DD of the day 2 days before today — any student
//      whose `practiceProgress.lastPracticedAt` equals that date has
//      exactly 2 days of inactivity on their record and is one day short
//      of losing their streak (the streak dies when the gap exceeds 3
//      days — see types/practice.ts:193).
//   3. Query `practiceProgress where lastPracticedAt == target AND
//      currentStreak >= 1`. Students who never started a streak are not
//      emailed (nothing to save) and students who already got a reminder
//      for THIS same lastPracticedAt value are skipped via the
//      `streakReminderSentFor` flag (see types/practice.ts).
//   4. For each hit, look up the user doc, honor
//      `preferences.emailNotifications` (defaults to true when missing),
//      POST to /api/notify with type `streak_reminder`, then stamp
//      `streakReminderSentFor = target` so the same gap can't trigger
//      a second send tomorrow or on a workflow_dispatch retry.
//
// Protected by CRON_SECRET: callers must send
// `Authorization: Bearer $CRON_SECRET`. Any other caller gets 401.

import { NextRequest, NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebase/admin';

export const runtime = 'nodejs';
// Must always run fresh; never serve a cached 200 to the scheduler.
export const dynamic = 'force-dynamic';

// Matches the teacher's wall clock. Most students practice from Chile and
// `useDailyPractice` writes `lastPracticedAt` using the browser's local
// date (types/practice.ts:todayStr), so the cron's Santiago date aligns
// with their stored value. A student practicing from far-off timezones
// (e.g. Europe late at night) could have a stored date one day ahead of
// Santiago's; their reminder may fire a day early or late. Acceptable
// for the current audience — revisit if an international cohort grows.
const TEACHER_TZ = 'America/Santiago';

interface PracticeProgressDoc {
  studentId?:              string;
  currentStreak?:          number;
  longestStreak?:          number;
  lastPracticedAt?:        string | null;
  streakReminderSentFor?:  string | null;
}

interface UserDoc {
  email?:    string;
  fullName?: string;
  role?:    string;
  status?:  string;
  preferences?: { emailNotifications?: boolean };
}

/** Today's YYYY-MM-DD in a given IANA timezone — mirrors the convention
 *  the practice runner uses when it writes `lastPracticedAt`. */
function todayInTz(tz: string, now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: tz,
    year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(now);
  const y = parts.find((p) => p.type === 'year')?.value  ?? '0000';
  const m = parts.find((p) => p.type === 'month')?.value ?? '01';
  const d = parts.find((p) => p.type === 'day')?.value   ?? '01';
  return `${y}-${m}-${d}`;
}

/** Subtract `days` from a YYYY-MM-DD string. Done via UTC math on the
 *  anchor date (noon) so DST shifts around the boundary never shift the
 *  resulting calendar day. */
function subtractDays(ymd: string, days: number): string {
  const [y, m, d] = ymd.split('-').map(Number);
  const anchor = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  anchor.setUTCDate(anchor.getUTCDate() - days);
  const yy = anchor.getUTCFullYear();
  const mm = String(anchor.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(anchor.getUTCDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

export async function GET(req: NextRequest) {
  // ── Auth ────────────────────────────────────────────────────────
  const secret = process.env.CRON_SECRET;
  if (!secret) {
    console.error('[streak-reminders] CRON_SECRET not configured');
    return NextResponse.json({ error: 'Not configured' }, { status: 500 });
  }
  const header = req.headers.get('authorization') ?? '';
  if (header !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const today = todayInTz(TEACHER_TZ);
  const target = subtractDays(today, 2); // "2 days of inactivity" ago

  const db = adminDb();
  // Equality-only on lastPracticedAt avoids a composite index; the
  // currentStreak filter happens in-memory below. The candidate set is
  // tiny (students whose last session was exactly two days ago), so a
  // post-filter is cheaper than maintaining another Firestore index.
  const snap = await db.collection('practiceProgress')
    .where('lastPracticedAt', '==', target)
    .get();

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://friendlyteaching.cl';
  const results: Array<{ uid: string; status: 'sent' | 'skipped' | 'error'; reason?: string }> = [];

  for (const docSnap of snap.docs) {
    const uid = docSnap.id;
    const progress = docSnap.data() as PracticeProgressDoc;

    // Only email students with a streak worth saving — a 0-streak user
    // has nothing to lose from one more skipped day.
    if ((progress.currentStreak ?? 0) < 1) {
      results.push({ uid, status: 'skipped', reason: 'no_streak' });
      continue;
    }

    // Dedup: never send twice for the same inactivity gap.
    if (progress.streakReminderSentFor === target) {
      results.push({ uid, status: 'skipped', reason: 'already_sent' });
      continue;
    }

    // Resolve the student's email + preferences.
    let userDoc: UserDoc | null = null;
    try {
      const u = await db.collection('users').doc(uid).get();
      userDoc = u.exists ? (u.data() as UserDoc) : null;
    } catch (err) {
      console.error('[streak-reminders] user lookup failed', uid, err);
      results.push({ uid, status: 'error', reason: 'user_lookup_failed' });
      continue;
    }

    if (!userDoc || !userDoc.email) {
      results.push({ uid, status: 'skipped', reason: 'no_email' });
      continue;
    }
    if (userDoc.role && userDoc.role !== 'student') {
      results.push({ uid, status: 'skipped', reason: 'not_student' });
      continue;
    }
    // Default true: if the preference was never set, treat as opted-in.
    const emailOptIn = userDoc.preferences?.emailNotifications ?? true;
    if (!emailOptIn) {
      results.push({ uid, status: 'skipped', reason: 'opted_out' });
      continue;
    }

    try {
      const res = await fetch(`${appUrl}/api/notify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'streak_reminder',
          to: userDoc.email,
          studentName: userDoc.fullName ?? '',
          currentStreak: progress.currentStreak ?? 0,
          daysSincePractice: 2,
          appUrl,
        }),
      });

      if (!res.ok) {
        const text = await res.text();
        console.error('[streak-reminders] notify failed', uid, res.status, text);
        results.push({ uid, status: 'error', reason: `notify_${res.status}` });
        continue;
      }

      // Stamp AFTER a successful send. A failure above leaves the
      // flag untouched so tomorrow's run (now at diff=3) still has a
      // chance — the streak won't have expired yet.
      await docSnap.ref.update({ streakReminderSentFor: target });
      results.push({ uid, status: 'sent' });
    } catch (err) {
      console.error('[streak-reminders] notify threw', uid, err);
      results.push({ uid, status: 'error', reason: 'notify_threw' });
    }
  }

  const sent = results.filter((r) => r.status === 'sent').length;
  const skipped = results.filter((r) => r.status === 'skipped').length;
  const errors = results.filter((r) => r.status === 'error').length;

  console.log(`[streak-reminders] ${today} target=${target} candidates=${snap.size} sent=${sent} skipped=${skipped} errors=${errors}`);

  return NextResponse.json({
    ok: true,
    today,
    target,
    candidates: snap.size,
    sent,
    skipped,
    errors,
    results,
  });
}
