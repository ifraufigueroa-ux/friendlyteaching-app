// FriendlyTeaching.cl — Email Notification API Route
// Uses Resend (https://resend.com) — free tier: 3000 emails/month
// Set RESEND_API_KEY in .env.local to enable. Falls back to console.log in dev.
import { NextRequest, NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebase/admin';
import { FieldValue } from 'firebase-admin/firestore';

interface NotifyBody {
  type: 'student_approved' | 'student_registered' | 'student_activated' | 'student_invited' | 'homework_reviewed' | 'class_reminder' | 'class_access_link' | 'evaluation_request' | 'streak_reminder';
  to: string;
  // Optional envelope overrides — mostly used by class_access_link so the
  // cron can BCC a records inbox and route replies to the teacher's Gmail.
  bcc?: string | string[];
  replyTo?: string;
  fromOverride?: string;
  studentName?: string;
  teacherName?: string;
  homeworkTitle?: string;
  feedback?: string;
  score?: number;
  appUrl?: string;
  // class_reminder fields
  classDay?: string;
  classHour?: number;
  hoursUntil?: number;
  // class_access_link fields
  classDate?: string;        // formatted "October 22nd, 2026"
  classDayEn?: string;       // English day name, e.g. "Thursday"
  classTimeRange?: string;   // "10:00 – 10:45-ish"
  meetLink?: string;         // Google Meet URL
  teacherSignature?: string; // e.g. "Ignacio Frau Figueroa\nEFL Teacher - Translator"
  // evaluation_request fields
  studentEmail?: string;
  telefono?: string;
  edad?: string;
  nivel?: string;
  objetivo?: string;
  inicio?: string;
  plan?: string;
  // student_invited fields
  tempPassword?: string;
  // streak_reminder fields
  currentStreak?: number;      // the streak at risk of being lost
  daysSincePractice?: number;  // 2 for the first reminder; could be 3 for a last-chance
}

function buildEmail(body: NotifyBody): { subject: string; html: string } {
  const appUrl = body.appUrl ?? process.env.NEXT_PUBLIC_APP_URL ?? 'https://friendlyteaching.cl';

  switch (body.type) {
    case 'evaluation_request':
      return {
        subject: `📋 Nueva solicitud de evaluación gratuita — ${body.studentName ?? 'Sin nombre'}`,
        html: `
          <div style="font-family:sans-serif;max-width:520px;margin:0 auto;padding:32px 24px;">
            <h1 style="color:#5A3D7A;font-size:22px;margin-bottom:4px;">Nueva solicitud de evaluación gratuita</h1>
            <p style="color:#999;font-size:13px;margin-bottom:24px;">Recibida desde FriendlyTeaching.cl</p>
            <table style="width:100%;border-collapse:collapse;font-size:14px;">
              <tr style="background:#F9F5FF;"><td style="padding:10px 14px;font-weight:700;color:#5A3D7A;width:40%;">Nombre</td><td style="padding:10px 14px;color:#333;">${body.studentName ?? '—'}</td></tr>
              <tr><td style="padding:10px 14px;font-weight:700;color:#5A3D7A;">Email</td><td style="padding:10px 14px;color:#333;">${body.studentEmail ?? '—'}</td></tr>
              <tr style="background:#F9F5FF;"><td style="padding:10px 14px;font-weight:700;color:#5A3D7A;">Teléfono</td><td style="padding:10px 14px;color:#333;">${body.telefono ?? '—'}</td></tr>
              <tr><td style="padding:10px 14px;font-weight:700;color:#5A3D7A;">Edad</td><td style="padding:10px 14px;color:#333;">${body.edad ?? '—'}</td></tr>
              <tr style="background:#F9F5FF;"><td style="padding:10px 14px;font-weight:700;color:#5A3D7A;">Nivel</td><td style="padding:10px 14px;color:#333;">${body.nivel ?? '—'}</td></tr>
              <tr><td style="padding:10px 14px;font-weight:700;color:#5A3D7A;">Objetivo</td><td style="padding:10px 14px;color:#333;">${body.objetivo || '—'}</td></tr>
              <tr style="background:#F9F5FF;"><td style="padding:10px 14px;font-weight:700;color:#5A3D7A;">¿Cuándo comenzar?</td><td style="padding:10px 14px;color:#333;">${body.inicio ?? '—'}</td></tr>
              ${body.plan ? `<tr><td style="padding:10px 14px;font-weight:700;color:#5A3D7A;">Plan seleccionado</td><td style="padding:10px 14px;color:#333;">${body.plan}</td></tr>` : ''}
            </table>
          </div>
        `,
      };

    case 'student_activated':
      return {
        subject: '🎉 ¡Tu cuenta en FriendlyTeaching está activa!',
        html: `
          <div style="font-family:sans-serif;max-width:480px;margin:0 auto;padding:32px 24px;">
            <h1 style="color:#5A3D7A;font-size:22px;margin-bottom:8px;">¡Bienvenido/a a FriendlyTeaching! 🎉</h1>
            <p style="color:#555;font-size:15px;line-height:1.6;">
              Hola <strong>${body.studentName ?? 'estudiante'}</strong>,<br><br>
              Tu cuenta ha sido activada automáticamente al verificar tu email.
              Ya tienes acceso completo al portal, horarios y materiales de clase.
            </p>
            <div style="margin:24px 0;">
              <a href="${appUrl}/auth/login"
                style="display:inline-block;background:#C8A8DC;color:#fff;font-weight:700;font-size:15px;padding:12px 28px;border-radius:12px;text-decoration:none;">
                Iniciar sesión →
              </a>
            </div>
            <p style="color:#999;font-size:12px;">FriendlyTeaching.cl · Si no creaste esta cuenta, ignora este mensaje.</p>
          </div>
        `,
      };

    case 'student_invited':
      return {
        subject: '🎓 Tu cuenta en FriendlyTeaching está lista',
        html: `
          <div style="font-family:sans-serif;max-width:480px;margin:0 auto;padding:32px 24px;">
            <h1 style="color:#5A3D7A;font-size:22px;margin-bottom:8px;">¡Bienvenido/a a FriendlyTeaching! 🎉</h1>
            <p style="color:#555;font-size:15px;line-height:1.6;">
              Hola <strong>${body.studentName ?? 'estudiante'}</strong>,<br><br>
              <strong>${body.teacherName ?? 'Tu profesor'}</strong> creó una cuenta para ti
              en FriendlyTeaching. Usa estas credenciales para iniciar sesión:
            </p>
            <div style="background:#F9F5FF;border-radius:12px;padding:16px;margin:20px 0;">
              <p style="color:#5A3D7A;font-size:13px;font-weight:700;margin:0 0 8px;">📧 Email</p>
              <p style="color:#333;font-size:15px;margin:0 0 12px;font-family:monospace;">${body.to}</p>
              <p style="color:#5A3D7A;font-size:13px;font-weight:700;margin:0 0 8px;">🔑 Contraseña temporal</p>
              <p style="color:#333;font-size:15px;margin:0;font-family:monospace;">${body.tempPassword ?? '—'}</p>
            </div>
            <p style="color:#888;font-size:13px;line-height:1.6;">
              Te recomendamos cambiar tu contraseña al iniciar sesión por primera vez.
            </p>
            <div style="margin:24px 0;">
              <a href="${appUrl}/auth/login"
                style="display:inline-block;background:#C8A8DC;color:#fff;font-weight:700;font-size:15px;padding:12px 28px;border-radius:12px;text-decoration:none;">
                Iniciar sesión →
              </a>
            </div>
            <p style="color:#999;font-size:12px;">FriendlyTeaching.cl · Si no esperabas este correo, ignóralo.</p>
          </div>
        `,
      };

    case 'student_approved':
      return {
        subject: '✅ Tu cuenta en FriendlyTeaching ha sido aprobada',
        html: `
          <div style="font-family:sans-serif;max-width:480px;margin:0 auto;padding:32px 24px;">
            <h1 style="color:#5A3D7A;font-size:22px;margin-bottom:8px;">¡Bienvenido/a a FriendlyTeaching! 🎉</h1>
            <p style="color:#555;font-size:15px;line-height:1.6;">
              Hola <strong>${body.studentName ?? 'estudiante'}</strong>,<br><br>
              Tu cuenta ha sido aprobada por <strong>${body.teacherName ?? 'tu profesor'}</strong>.
              Ya tienes acceso completo a todas las lecciones, horarios y materiales.
            </p>
            <div style="margin:24px 0;">
              <a href="${appUrl}/auth/login"
                style="display:inline-block;background:#C8A8DC;color:#fff;font-weight:700;font-size:15px;padding:12px 28px;border-radius:12px;text-decoration:none;">
                Iniciar sesión →
              </a>
            </div>
            <p style="color:#999;font-size:12px;">FriendlyTeaching.cl · Si no esperabas este correo, ignóralo.</p>
          </div>
        `,
      };

    case 'student_registered':
      return {
        subject: '👋 Nuevo estudiante registrado en FriendlyTeaching',
        html: `
          <div style="font-family:sans-serif;max-width:480px;margin:0 auto;padding:32px 24px;">
            <h1 style="color:#5A3D7A;font-size:22px;margin-bottom:8px;">Nuevo estudiante pendiente</h1>
            <p style="color:#555;font-size:15px;line-height:1.6;">
              <strong>${body.studentName ?? 'Un estudiante'}</strong> acaba de registrarse
              y está esperando tu aprobación.
            </p>
            <div style="margin:24px 0;">
              <a href="${appUrl}/dashboard/teacher/students"
                style="display:inline-block;background:#C8A8DC;color:#fff;font-weight:700;font-size:15px;padding:12px 28px;border-radius:12px;text-decoration:none;">
                Revisar solicitud →
              </a>
            </div>
            <p style="color:#999;font-size:12px;">FriendlyTeaching.cl</p>
          </div>
        `,
      };

    case 'class_access_link': {
      // Matches Ignacio's existing manual Gmail format — plain-text feel,
      // no branded styling. Students have been getting this exact shape by
      // hand for months, so keep it unchanged on purpose.
      const firstName = (body.studentName ?? 'student').split(/\s+/)[0];
      const dateStr = body.classDate ?? '';
      const dayEn = body.classDayEn ?? '';
      const timeRange = body.classTimeRange ?? '';
      const link = body.meetLink ?? '';
      const sigLines = (body.teacherSignature ?? 'Ignacio Frau Figueroa\nEFL Teacher - Translator').split('\n');
      const sigHtml = sigLines.map((l) => `<div>${l}</div>`).join('');
      return {
        subject: `Access link. ${dateStr}.`,
        html: `
          <div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;color:#222;line-height:1.5;max-width:560px;">
            <p>Dear ${firstName},</p>
            <p>I have attached the corresponding link to access today's lesson in this email.</p>
            <p>Time: ${timeRange}${dayEn ? ` (${dayEn})` : ''}</p>
            <p><a href="${link}" style="color:#1a73e8;text-decoration:underline;">${link}</a></p>
            <p>See you in a while!</p>
            <div style="color:#777;margin-top:16px;">${sigHtml}</div>
          </div>
        `,
      };
    }

    case 'class_reminder': {
      const hours = body.hoursUntil ?? 24;
      const when = hours === 1 ? 'en 1 hora' : `mañana ${body.classDay ?? ''}`;
      return {
        subject: `🔔 Recordatorio: tu clase de inglés ${hours === 1 ? 'en 1 hora' : 'mañana'}`,
        html: `
          <div style="font-family:sans-serif;max-width:480px;margin:0 auto;padding:32px 24px;">
            <h1 style="color:#5A3D7A;font-size:22px;margin-bottom:8px;">Recordatorio de clase 🎓</h1>
            <p style="color:#555;font-size:15px;line-height:1.6;">
              Hola <strong>${body.studentName ?? 'estudiante'}</strong>,<br><br>
              Te recordamos que tienes clase de inglés con
              <strong>${body.teacherName ?? 'tu profesor'}</strong>
              <strong>${when}</strong>
              ${body.classHour !== undefined ? `a las <strong>${body.classHour}:00</strong>` : ''}.
            </p>
            <div style="background:#F9F5FF;border-radius:12px;padding:16px;margin:20px 0;">
              <p style="color:#5A3D7A;font-size:14px;font-weight:700;margin:0 0 4px;">📅 Detalles de la clase:</p>
              <p style="color:#555;font-size:14px;margin:0;">
                ${body.classDay ? `${body.classDay}` : ''} ${body.classHour !== undefined ? `· ${body.classHour}:00 – ${body.classHour! + 1}:00` : ''}
              </p>
            </div>
            <p style="color:#999;font-size:12px;">FriendlyTeaching.cl · Recuerda conectarte a tiempo.</p>
          </div>
        `,
      };
    }

    case 'streak_reminder': {
      const firstName = (body.studentName ?? 'estudiante').split(/\s+/)[0];
      const streak = body.currentStreak ?? 0;
      const practiceUrl = `${appUrl}/dashboard/student/practice`;
      return {
        subject: `🔥 Tu racha de ${streak} día${streak === 1 ? '' : 's'} está en peligro`,
        html: `
          <div style="font-family:sans-serif;max-width:480px;margin:0 auto;padding:32px 24px;">
            <h1 style="color:#5A3D7A;font-size:22px;margin-bottom:8px;">¡No pierdas tu racha, ${firstName}! 🔥</h1>
            <p style="color:#555;font-size:15px;line-height:1.6;">
              Llevas <strong>${streak} día${streak === 1 ? '' : 's'} seguido${streak === 1 ? '' : 's'}</strong>
              practicando inglés en FriendlyTeaching, pero hace 2 días que no te vemos por aquí.
            </p>
            <p style="color:#555;font-size:15px;line-height:1.6;">
              Una sesión corta de Daily Practice <strong>hoy</strong> mantiene tu racha viva.
              Son solo unos minutos y vale la pena — el inglés se queda cuando lo tocas seguido.
            </p>
            <div style="margin:28px 0;text-align:center;">
              <a href="${practiceUrl}"
                style="display:inline-block;background:#C8A8DC;color:#fff;font-weight:700;font-size:15px;padding:14px 32px;border-radius:12px;text-decoration:none;">
                Continuar mi racha →
              </a>
            </div>
            <p style="color:#999;font-size:12px;text-align:center;">
              FriendlyTeaching.cl · Si prefieres no recibir estos recordatorios,
              desactiva las notificaciones por correo desde tu perfil.
            </p>
          </div>
        `,
      };
    }

    case 'homework_reviewed':
      return {
        subject: `📝 Tu tarea "${body.homeworkTitle}" ha sido revisada`,
        html: `
          <div style="font-family:sans-serif;max-width:480px;margin:0 auto;padding:32px 24px;">
            <h1 style="color:#5A3D7A;font-size:22px;margin-bottom:8px;">Tu tarea fue revisada ✅</h1>
            <p style="color:#555;font-size:15px;line-height:1.6;">
              Hola <strong>${body.studentName ?? 'estudiante'}</strong>,<br><br>
              <strong>${body.teacherName ?? 'Tu profesor'}</strong> revisó tu tarea
              <em>"${body.homeworkTitle}"</em>.
            </p>
            ${body.score !== undefined ? `<p style="color:#5A3D7A;font-size:18px;font-weight:700;margin:16px 0;">Nota: ${body.score}/7</p>` : ''}
            ${body.feedback ? `
              <div style="background:#F9F5FF;border-radius:12px;padding:16px;margin:16px 0;">
                <p style="color:#5A3D7A;font-size:13px;font-weight:700;margin:0 0 8px;">Feedback:</p>
                <p style="color:#555;font-size:14px;margin:0;line-height:1.6;">${body.feedback}</p>
              </div>
            ` : ''}
            <div style="margin:24px 0;">
              <a href="${appUrl}/dashboard/student/homework"
                style="display:inline-block;background:#C8A8DC;color:#fff;font-weight:700;font-size:15px;padding:12px 28px;border-radius:12px;text-decoration:none;">
                Ver mis tareas →
              </a>
            </div>
            <p style="color:#999;font-size:12px;">FriendlyTeaching.cl</p>
          </div>
        `,
      };
  }
}

async function persistLead(body: NotifyBody, emailResult: { sent: boolean; error?: string }) {
  // Only persist landing-page evaluation requests; other notification types
  // (transactional emails to known students) don't need a lead record.
  if (body.type !== 'evaluation_request') return;
  try {
    await adminDb().collection('evaluationRequests').add({
      nombre: body.studentName ?? '',
      email: body.studentEmail ?? '',
      telefono: body.telefono ?? '',
      edad: body.edad ?? '',
      nivel: body.nivel ?? '',
      objetivo: body.objetivo ?? '',
      inicio: body.inicio ?? '',
      plan: body.plan ?? '',
      status: 'new',
      emailSent: emailResult.sent,
      emailError: emailResult.error ?? null,
      createdAt: FieldValue.serverTimestamp(),
    });
  } catch (err) {
    console.error('[notify] Failed to persist lead:', err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const body: NotifyBody = await req.json();

    if (!body.type || !body.to) {
      return NextResponse.json({ error: 'Missing type or to' }, { status: 400 });
    }

    const { subject, html } = buildEmail(body);

    const apiKey = process.env.RESEND_API_KEY;

    // ── Dev mode: log to console if no API key ─────────────────────────────────
    if (!apiKey) {
      console.log('[notify] No RESEND_API_KEY set. Email would have been sent:');
      console.log('  to:', body.to);
      console.log('  subject:', subject);
      await persistLead(body, { sent: false, error: 'RESEND_API_KEY not set' });
      return NextResponse.json({ ok: true, dev: true });
    }

    // ── Production: send via Resend ────────────────────────────────────────────
    // NOTE: using onboarding@resend.dev because friendlyteaching.cl is not yet
    // verified as a sending domain in Resend. Switch to noreply@friendlyteaching.cl
    // once the domain DNS is verified at resend.com/domains.
    const fromAddress = body.fromOverride ?? process.env.RESEND_FROM ?? 'FriendlyTeaching <onboarding@resend.dev>';
    const resendPayload: Record<string, unknown> = {
      from: fromAddress,
      to: [body.to],
      subject,
      html,
    };
    if (body.bcc) {
      resendPayload.bcc = Array.isArray(body.bcc) ? body.bcc : [body.bcc];
    }
    if (body.replyTo) {
      resendPayload.reply_to = body.replyTo;
    } else if (body.type === 'evaluation_request' && body.studentEmail) {
      resendPayload.reply_to = body.studentEmail;
    }
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(resendPayload),
    });

    if (!res.ok) {
      const err = await res.text();
      console.error('[notify] Resend error:', err);
      await persistLead(body, { sent: false, error: err.slice(0, 500) });
      return NextResponse.json({ error: err }, { status: 500 });
    }

    const data: unknown = await res.json();
    await persistLead(body, { sent: true });
    return NextResponse.json({ ok: true, data });

  } catch (err) {
    console.error('[notify] Unexpected error:', err);
    return NextResponse.json({ error: 'Internal error' }, { status: 500 });
  }
}
