// FriendlyTeaching.cl — fetch() for our own API routes
//
// Adds the signed-in user's token. On the public placement and TOEFL links,
// where there may be no account, call setGuestTeacher() first and a guest pass
// is sent instead. See src/lib/server/apiGuard.ts for the other side.
import { auth } from '@/lib/firebase/config';

let guestTeacher = '';
let current: { teacherId: string; pass: string; expiresAt: number } | null = null;
let pending: Promise<string | null> | null = null;

export function setGuestTeacher(teacherId: string | null | undefined) {
  guestTeacher = teacherId ?? '';
}

async function guestPass(): Promise<string | null> {
  const teacherId = guestTeacher;
  if (current?.teacherId === teacherId && current.expiresAt - Date.now() > 300_000) return current.pass;
  pending ??= fetch('/api/guest-pass', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ teacherId }),
  })
    .then(async (res) => {
      if (!res.ok) return null;
      current = { teacherId, ...await res.json() };
      return current!.pass;
    })
    .catch(() => null)
    .finally(() => { pending = null; });
  return pending;
}

export async function apiFetch(url: string, init: RequestInit = {}): Promise<Response> {
  await auth.authStateReady();
  const token = await auth.currentUser?.getIdToken().catch(() => null);
  const send = (name: string, value: string | null | undefined) => {
    const headers = new Headers(init.headers);
    if (value) headers.set(name, value);
    return fetch(url, { ...init, headers });
  };
  if (token) {
    const res = await send('Authorization', `Bearer ${token}`);
    // Signed in, but not approved yet: the public link still works.
    if (!guestTeacher || (res.status !== 401 && res.status !== 403)) return res;
  }
  return send('X-Guest-Pass', guestTeacher ? await guestPass() : null);
}
