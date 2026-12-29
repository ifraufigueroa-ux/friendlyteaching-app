// Checks who gets through src/lib/server/apiGuard.ts, with a fake database.
// Usage: npx tsx scripts/check-api-guard.mts
process.env.FIREBASE_SERVICE_ACCOUNT_JSON = '{"project_id":"test","client_email":"t@t.t","private_key":"x"}';
import fs from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);

const users: Record<string, object> = {
  teacher1: { role: 'teacher', status: 'active' }, master1: { role: 'master' },
  student1: { role: 'student', status: 'approved' }, pending1: { role: 'student', status: 'pending' },
  gone1: { role: 'student', status: 'inactive' },
};
const usage = new Map<string, number>();
const snap = (d?: Record<string, unknown>) => ({ data: () => d, get: (k: string) => d?.[k] });
const db = {
  collection: (c: string) => ({ doc: (id: string) => ({ id, get: async () => snap(c === 'users' ? users[id] as never : undefined) }) }),
  runTransaction: async (fn: (tx: unknown) => unknown) => fn({
    get: async (r: { id: string }) => snap({ count: usage.get(r.id) ?? 0 }),
    set: (r: { id: string }, v: { count: number }) => { usage.set(r.id, v.count); },
  }),
};
const admin = require('../src/lib/firebase/admin.ts');
const mod = require.cache[require.resolve('../src/lib/firebase/admin.ts')]!;
mod.exports = { ...admin, adminDb: () => db, adminAuth: () => ({ verifyIdToken: async (t: string) => { if (!t.startsWith('ok:')) throw new Error('bad'); return { uid: t.slice(3) }; } }) };
const { requireCaller, createGuestPass } = require('../src/lib/server/apiGuard.ts');

let bad = 0;
const check = (name: string, got: unknown, want: unknown) => { if (got !== want) { bad++; console.log(`WRONG ${name}: ${got}, expected ${want}`); } };
const ask = async (level: string, h: Record<string, string>) => {
  const r = await requireCaller(new Request('http://x', { headers: h }), level);
  return r instanceof Response ? r.status : r.kind;
};
const as = (uid: string) => ({ authorization: `Bearer ok:${uid}` });
const pass = createGuestPass('teacher1').pass as string;
const table: [string, Record<string, string>, unknown[]][] = [
  //                                     teacher   student   guest     account
  ['nobody', {},                        [401, 401, 401, 401]],
  ['fake token', { authorization: 'Bearer nope' }, [401, 401, 401, 401]],
  ['teacher', as('teacher1'),           ['teacher', 'teacher', 'teacher', 'teacher']],
  ['master', as('master1'),             ['teacher', 'teacher', 'teacher', 'teacher']],
  ['student', as('student1'),           [403, 'student', 'student', 'student']],
  ['pending', as('pending1'),           [403, 403, 403, 'account']],
  ['inactive', as('gone1'),             [403, 403, 403, 'account']],
  ['no profile', as('ghost'),           [403, 403, 403, 'account']],
  ['guest', { 'x-guest-pass': pass },   [401, 401, 'guest', 401]],
  ['pending + pass', { ...as('pending1'), 'x-guest-pass': pass }, [403, 403, 'guest', 'account']],
];
const levels = ['teacher', 'student', 'guest', 'account'];
for (const [who, h, want] of table) for (const [i, l] of levels.entries()) check(`${who} on ${l}`, await ask(l, h), want[i]);

// Edited, resigned and expired passes
const [p, sig] = pass.split('.');
const forged = Buffer.from(JSON.stringify({ t: 'teacher1', i: 'x', e: Date.now() + 1e12 })).toString('base64url');
for (const x of [`${forged}.${sig}`, `${p}.`, `${p}.${sig}.x`, p, `${p}.AAAA`, '..', 'a.b']) check(`bad pass ${x.slice(-12)}`, await ask('guest', { 'x-guest-pass': x }), 401);
const now = Date.now; Date.now = () => now() + 7 * 3_600_000;
check('expired pass', await ask('guest', { 'x-guest-pass': pass }), 401); Date.now = now;

// Daily limits
const p2 = createGuestPass('teacher1').pass as string; let n = 0;
while (n < 1000 && await ask('guest', { 'x-guest-pass': p2 }) === 'guest') n++;
check('calls per guest pass', n, 150);
users.student2 = users.student1; n = 0;
while (n < 1000 && await ask('student', as('student2')) === 'student') n++;
check('calls per student', n, 200);

// Every route that uses a paid key or sends mail must be guarded
for (const f of fs.readdirSync('src/app/api', { recursive: true }) as string[]) {
  if (!f.endsWith('route.ts')) continue;
  const s = fs.readFileSync(`src/app/api/${f}`, 'utf8');
  if (/ANTHROPIC_API_KEY|ELEVEN|GROQ_API_KEY|sendEmail|RESEND/.test(s) && !/requireCaller|verifyIdToken|CRON_SECRET/.test(s)) { bad++; console.log('OPEN ROUTE', f); }
}
console.log(bad ? `${bad} problems` : 'All checks passed');
process.exit(bad ? 1 : 0);
