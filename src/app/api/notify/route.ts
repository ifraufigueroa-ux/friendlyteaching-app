// FriendlyTeaching.cl — emails a browser may ask for
// POST /api/notify   { type, ...fields }
//
//   evaluation_request  public form; always goes to our own inbox
//   student_registered  the person who just signed up; always goes to the teacher
//   student_activated   the student; always goes to their own address
//   the rest            teachers only
// Emails sent by the server itself (class link, new account) call sendEmail().
import { NextRequest, NextResponse } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { adminDb } from '@/lib/firebase/admin';
import { clientIp, requireCaller, withinDailyLimit } from '@/lib/server/apiGuard';
import { sendEmail } from '@/lib/server/email';

const INBOX = 'friendlyteaching.cl@gmail.com';
const TEACHER_TYPES = ['student_approved', 'homework_reviewed', 'class_reminder'] as const;
const isEmail = (s: string) => s.length <= 200 && /^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/.test(s);

type Text = (key: string, max?: number) => string | undefined;

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null) as Record<string, unknown> | null;
  if (!body) return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  const text: Text = (key, max = 300) => {
    const v = body[key];
    return v === undefined || v === null || v === '' ? undefined : String(v).slice(0, max);
  };
  const number = (key: string) => (typeof body[key] === 'number' ? body[key] as number : undefined);

  try {
    if (body.type === 'evaluation_request') return await evaluationRequest(req, text);

    if (body.type === 'student_registered' || body.type === 'student_activated') {
      const caller = await requireCaller(req, 'account');
      if (caller instanceof NextResponse) return caller;
      const to = body.type === 'student_activated' ? caller.token?.email : process.env.NEXT_PUBLIC_TEACHER_EMAIL;
      if (!to) return NextResponse.json({ error: 'No recipient' }, { status: 400 });
      if (!await withinDailyLimit(`${body.type}:${caller.id}`, 2)) return tooMany();
      return reply(await sendEmail({ type: body.type, to, studentName: text('studentName', 120) }));
    }

    const type = TEACHER_TYPES.find((t) => t === body.type);
    if (!type) return NextResponse.json({ error: 'Unknown type' }, { status: 400 });
    const caller = await requireCaller(req, 'teacher');
    if (caller instanceof NextResponse) return caller;
    const to = text('to') ?? '';
    if (!isEmail(to)) return NextResponse.json({ error: 'Invalid recipient' }, { status: 400 });
    return reply(await sendEmail({
      type, to,
      studentName: text('studentName', 120),
      teacherName: text('teacherName', 120),
      homeworkTitle: text('homeworkTitle'),
      feedback: text('feedback', 10_000),
      score: number('score'),
      classDay: text('classDay', 40),
      classHour: number('classHour'),
      hoursUntil: number('hoursUntil'),
    }));
  } catch (err) {
    console.error('[notify] Unexpected error:', err);
    return NextResponse.json({ error: 'Internal error' }, { status: 500 });
  }
}

const tooMany = () => NextResponse.json({ error: 'Too many requests. Try again tomorrow.' }, { status: 429 });
const reply = (r: { sent: boolean }) =>
  r.sent ? NextResponse.json({ ok: true }) : NextResponse.json({ error: 'The email could not be sent' }, { status: 502 });

/** Landing-page form. The lead is saved even when the email fails. */
async function evaluationRequest(req: NextRequest, text: Text) {
  const studentEmail = text('studentEmail');
  if (!text('studentName') || !studentEmail || !isEmail(studentEmail)) {
    return NextResponse.json({ error: 'Name and a valid email are required' }, { status: 400 });
  }
  if (!await withinDailyLimit(`lead-ip:${clientIp(req)}`, 10) || !await withinDailyLimit('lead-all', 200)) return tooMany();

  const lead = {
    studentName: text('studentName', 120), studentEmail,
    telefono: text('telefono', 60), edad: text('edad', 60), nivel: text('nivel', 120),
    objetivo: text('objetivo', 2000), inicio: text('inicio', 120), plan: text('plan', 120),
  };
  const result = await sendEmail({ type: 'evaluation_request', to: INBOX, replyTo: studentEmail, ...lead })
    .catch((err) => ({ sent: false, error: String(err) }));
  await adminDb().collection('evaluationRequests').add({
    nombre: lead.studentName, email: studentEmail,
    telefono: lead.telefono ?? '', edad: lead.edad ?? '', nivel: lead.nivel ?? '',
    objetivo: lead.objetivo ?? '', inicio: lead.inicio ?? '', plan: lead.plan ?? '',
    status: 'new',
    emailSent: result.sent,
    emailError: result.error ?? null,
    createdAt: FieldValue.serverTimestamp(),
  });
  return NextResponse.json({ ok: true });
}
