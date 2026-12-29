// FriendlyTeaching.cl — guest pass for the public placement and TOEFL links
// POST /api/guest-pass   { teacherId }  →  { pass, expiresAt }
import { NextRequest, NextResponse } from 'next/server';
import { clientIp, createGuestPass, isTeacherId, withinDailyLimit } from '@/lib/server/apiGuard';

/** Enough for a whole classroom behind one connection. */
const PASSES_PER_IP = 60;

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const teacherId = String(body?.teacherId ?? '');
  try {
    if (!await withinDailyLimit(`pass-ip:${clientIp(req)}`, PASSES_PER_IP)) {
      return NextResponse.json({ error: 'Too many attempts. Try again tomorrow.' }, { status: 429 });
    }
    if (!await isTeacherId(teacherId)) {
      return NextResponse.json({ error: 'This link is not valid.' }, { status: 403 });
    }
    return NextResponse.json(createGuestPass(teacherId), { headers: { 'Cache-Control': 'no-store' } });
  } catch (err) {
    console.error('[guest-pass]', err);
    return NextResponse.json({ error: 'Could not open this link. Try again.' }, { status: 503 });
  }
}
