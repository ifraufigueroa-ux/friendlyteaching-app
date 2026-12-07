// FriendlyTeaching.cl — Streak-at-risk Web Push cron
//
// Scheduled daily by .github/workflows/streak-reminders.yml. On each tick:
//   1. Compute today's YYYY-MM-DD in America/Santiago.
//   2. Compute the YYYY-MM-DD of 2 days ago — any student whose
//      `practiceProgress.lastPracticedAt` equals that date has exactly
//      2 days of inactivity and is one day short of losing their streak
//      (the streak dies when the gap exceeds 3 days — see
//      types/practice.ts:193).
//   3. Query `practiceProgress where lastPracticedAt == target`, then
//      in-memory filter for `currentStreak >= 1` and the dedup flag.
//   4. For each hit, load the student's FCM tokens from the
//      `users/{uid}/fcmTokens/*` subcollection (written by
//      /lib/push/registerPush.ts on opt-in) and broadcast via
//      firebase-admin/messaging. Invalid/expired tokens are deleted so
//      the next run doesn't waste a slot on them.
//   5. Stamp `streakReminderSentFor = target` on a successful send so
//      the same gap never triggers two pushes — even on a manual
//      workflow_dispatch retry or a second cron tick.
//
// Protected by CRON_SECRET: callers must send
// `Authorization: Bearer $CRON_SECRET`. Any other caller gets 401.
//
// NO EMAIL is sent by this route. The /api/notify/route.ts file does not
// (and must not) carry a streak_reminder template.

import { NextRequest, NextResponse } from 'next/server';
import { adminDb, adminMessaging } from '@/lib/firebase/admin';
import type { Message } from 'firebase-admin/messaging';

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

interface TokenDoc {
  token?: string;
}

/** Today's YYYY-MM-DD in a given IANA timezone. */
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

/** Subtract `days` from a YYYY-MM-DD string via UTC noon-anchored math,
 *  so DST boundary days around the anchor never shift the result. */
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
  const target = subtractDays(today, 2);

  const db = adminDb();
  const messaging = adminMessaging();

  // Equality-only on lastPracticedAt avoids a composite index; the
  // currentStreak + dedup filters happen in-memory below. The candidate
  // set is tiny (one day's worth of students) so a post-filter is
  // cheaper than maintaining another Firestore index.
  const snap = await db.collection('practiceProgress')
    .where('lastPracticedAt', '==', target)
    .get();

  type RowResult = { uid: string; status: 'sent' | 'skipped' | 'error'; reason?: string; delivered?: number; pruned?: number };
  const results: RowResult[] = [];

  for (const docSnap of snap.docs) {
    const uid = docSnap.id;
    const progress = docSnap.data() as PracticeProgressDoc;

    // A 0-streak user has nothing worth saving.
    if ((progress.currentStreak ?? 0) < 1) {
      results.push({ uid, status: 'skipped', reason: 'no_streak' });
      continue;
    }

    // Dedup on the exact gap.
    if (progress.streakReminderSentFor === target) {
      results.push({ uid, status: 'skipped', reason: 'already_sent' });
      continue;
    }

    // Collect the student's FCM tokens.
    const tokensSnap = await db.collection('users').doc(uid).collection('fcmTokens').get();
    if (tokensSnap.empty) {
      results.push({ uid, status: 'skipped', reason: 'no_tokens' });
      continue;
    }

    const tokenEntries = tokensSnap.docs
      .map((t) => ({ id: t.id, token: (t.data() as TokenDoc).token ?? '' }))
      .filter((t) => !!t.token);
    if (tokenEntries.length === 0) {
      results.push({ uid, status: 'skipped', reason: 'no_tokens' });
      continue;
    }

    // ── Build the push payload ───────────────────────────────────
    // `data` carries the click-through URL; the FCM SW renders the
    // notification from `notification` and uses `data.url` on click
    // (see src/app/firebase-messaging-sw.js/route.ts).
    const streak = progress.currentStreak ?? 1;
    const title = `🔥 Tu racha de ${streak} día${streak === 1 ? '' : 's'} está en peligro`;
    const body  = `Hace 2 días que no practicas. Una sesión corta hoy la mantiene viva.`;
    const clickUrl = '/dashboard/student/practice';

    // One Message per token so a dead token on device A doesn't blame
    // device B in the response index. sendEach returns a per-message
    // result we can map 1-to-1 back to our tokenEntries.
    const messages: Message[] = tokenEntries.map((t) => ({
      token: t.token,
      notification: { title, body },
      data: { url: clickUrl, tag: 'streak-reminder', streak: String(streak) },
      webpush: {
        notification: {
          icon:  '/logo-friendlyteaching.jpg',
          badge: '/logo-friendlyteaching.jpg',
          tag:   'streak-reminder',
        },
        fcmOptions: { link: clickUrl },
      },
    }));

    let delivered = 0;
    let pruned = 0;
    try {
      const resp = await messaging.sendEach(messages);
      const stalePaths: string[] = [];
      resp.responses.forEach((r, i) => {
        if (r.success) {
          delivered += 1;
          return;
        }
        const code = r.error?.code ?? '';
        // Prune tokens the Firebase SDK marks as permanently invalid —
        // keeping them would waste a message each day.
        if (code === 'messaging/registration-token-not-registered'
         || code === 'messaging/invalid-registration-token'
         || code === 'messaging/invalid-argument') {
          stalePaths.push(tokenEntries[i].id);
        }
      });
      for (const id of stalePaths) {
        await db.collection('users').doc(uid).collection('fcmTokens').doc(id).delete().catch(() => {});
        pruned += 1;
      }
    } catch (err) {
      console.error('[streak-reminders] sendEach threw', uid, err);
      results.push({ uid, status: 'error', reason: 'send_threw' });
      continue;
    }

    if (delivered === 0) {
      // Every token failed. Leave streakReminderSentFor untouched so
      // tomorrow (diff=3, still within the 3-day grace window) still
      // has a chance to catch a freshly-registered device.
      results.push({ uid, status: 'error', reason: 'all_tokens_failed', pruned });
      continue;
    }

    // Stamp AFTER at least one successful delivery.
    await docSnap.ref.update({ streakReminderSentFor: target });
    results.push({ uid, status: 'sent', delivered, pruned });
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
