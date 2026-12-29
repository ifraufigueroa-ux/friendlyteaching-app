// FriendlyTeaching.cl — who may call an API route, and how often (server-only)
//
// Every route that spends money (Claude, Whisper, ElevenLabs), sends email or
// writes to Storage starts with requireCaller(). Levels, strictest first:
//   teacher — teachers and master accounts
//   student — any approved account
//   guest   — the above, or a guest pass (public placement / TOEFL links)
//   account — anyone signed in, even before approval (sign-up emails)
import { createHash, createHmac, randomUUID, timingSafeEqual } from 'node:crypto';
import { NextResponse } from 'next/server';
import type { DecodedIdToken } from 'firebase-admin/auth';
import { adminAuth, adminDb } from '@/lib/firebase/admin';

export type CallerLevel = 'teacher' | 'student' | 'guest' | 'account';

export interface Caller {
  kind: 'teacher' | 'student' | 'guest' | 'account';
  /** Firebase uid, or the pass id for a guest. */
  id: string;
  token?: DecodedIdToken;
  /** Only for guests: the teacher whose link they opened. */
  teacherId?: string;
}

/** Calls per day. A full TOEFL mock takes about 45. */
const DAILY = { teacher: 600, student: 200, guest: 150, account: 20 };
const DAILY_GUESTS_PER_TEACHER = 1500;

const deny = (status: number, error: string) => NextResponse.json({ error }, { status });

// ── Daily counters ───────────────────────────────────────────
// apiUsage has no Firestore rule, so browsers cannot read or reset it.

/** Counts one use of `key` today. False once `limit` is passed. */
export async function withinDailyLimit(key: string, limit: number): Promise<boolean> {
  const day = new Date().toISOString().slice(0, 10);
  const ref = adminDb().collection('apiUsage').doc(`${day}_${hash(key)}`);
  return adminDb().runTransaction(async (tx) => {
    const count = Number((await tx.get(ref)).get('count') ?? 0);
    if (count >= limit) return false;
    tx.set(ref, { count: count + 1, day }, { merge: true });
    return true;
  });
}

const hash = (s: string) => createHash('sha256').update(s).digest('hex').slice(0, 40);

export function clientIp(req: Request): string {
  return req.headers.get('x-real-ip')
    ?? req.headers.get('x-forwarded-for')?.split(',')[0].trim()
    ?? 'unknown';
}

// ── Guest passes ─────────────────────────────────────────────
// Signed, short-lived and tied to one teacher. Nothing is stored.

const PASS_HOURS = 6;

function sign(payload: string): Buffer {
  const secret = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if (!secret) throw new Error('FIREBASE_SERVICE_ACCOUNT_JSON is not set');
  const key = createHash('sha256').update(`guest-pass:${secret}`).digest();
  return createHmac('sha256', key).update(payload).digest();
}

export function createGuestPass(teacherId: string): { pass: string; expiresAt: number } {
  const expiresAt = Date.now() + PASS_HOURS * 3_600_000;
  const payload = Buffer.from(JSON.stringify({ t: teacherId, i: randomUUID(), e: expiresAt })).toString('base64url');
  return { pass: `${payload}.${sign(payload).toString('base64url')}`, expiresAt };
}

function readGuestPass(pass: string): { teacherId: string; id: string } | null {
  const [payload, signature, extra] = pass.split('.');
  if (!payload || !signature || extra !== undefined) return null;
  const given = Buffer.from(signature, 'base64url');
  const expected = sign(payload);
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null;
  const { t, i, e } = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
  return e > Date.now() ? { teacherId: t, id: i } : null;
}

// ── The check ────────────────────────────────────────────────

async function signedInCaller(req: Request): Promise<Caller | null> {
  const header = req.headers.get('authorization') ?? '';
  if (!header.startsWith('Bearer ')) return null;
  let token: DecodedIdToken;
  try { token = await adminAuth().verifyIdToken(header.slice(7)); } catch { return null; }
  const user = (await adminDb().collection('users').doc(token.uid).get()).data();
  const kind = user?.role === 'teacher' || user?.role === 'master' ? 'teacher'
    : user?.status === 'approved' || user?.status === 'active' ? 'student'
    : 'account';
  return { kind, id: token.uid, token };
}

/** The caller, or the error response to return as is. */
export async function requireCaller(req: Request, level: CallerLevel): Promise<Caller | NextResponse> {
  try {
    const user = await signedInCaller(req);
    const enough = user && (
      user.kind === 'teacher'
      || (user.kind === 'student' && level !== 'teacher')
      || level === 'account'
    );
    if (enough) {
      return await withinDailyLimit(`user:${user.id}`, DAILY[user.kind])
        ? user : deny(429, 'Daily limit reached. Try again tomorrow.');
    }

    if (level === 'guest') {
      const guest = readGuestPass(req.headers.get('x-guest-pass') ?? '');
      if (guest) {
        const ok = await withinDailyLimit(`guest:${guest.id}`, DAILY.guest)
          && await withinDailyLimit(`guests-of:${guest.teacherId}`, DAILY_GUESTS_PER_TEACHER);
        return ok ? { kind: 'guest', ...guest } : deny(429, 'Daily limit reached. Try again tomorrow.');
      }
    }

    return user ? deny(403, 'Your account cannot use this.') : deny(401, 'Please sign in.');
  } catch (err) {
    console.error('[apiGuard] check failed:', err);
    return deny(503, 'Could not check your access. Try again.');
  }
}

export async function isTeacherId(uid: string): Promise<boolean> {
  if (!/^[\w-]{6,128}$/.test(uid)) return false;
  const role = (await adminDb().collection('users').doc(uid).get()).get('role');
  return role === 'teacher' || role === 'master';
}
