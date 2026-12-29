// FriendlyTeaching.cl — saves one TOEFL Speaking answer
// POST /api/toefl-recording   multipart: audio, teacherId, sessionId, promptId
// Returns { storagePath, audioUrl }
//
// Guests on a public link have no Firebase account, so Storage rules cannot
// tell them apart from strangers. The upload goes through here instead and the
// folder stays closed to browsers.
import { randomUUID } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { getStorage } from 'firebase-admin/storage';
import { adminAuth } from '@/lib/firebase/admin';
import { isTeacherId, requireCaller } from '@/lib/server/apiGuard';

const BUCKET = 'friendly-scheduling.firebasestorage.app';
const MAX_BYTES = 4 * 1024 * 1024;   // Vercel refuses bodies over 4.5 MB
const EXT: Record<string, string> = { 'audio/webm': 'webm', 'audio/mp4': 'mp4', 'audio/wav': 'wav', 'audio/ogg': 'ogg' };

export async function POST(req: NextRequest) {
  const caller = await requireCaller(req, 'guest');
  if (caller instanceof NextResponse) return caller;

  const form = await req.formData().catch(() => null);
  const audio = form?.get('audio');
  const sessionId = String(form?.get('sessionId') ?? '');
  const promptId = String(form?.get('promptId') ?? '');
  if (!(audio instanceof File) || ![sessionId, promptId].every((s) => /^[\w-]{1,128}$/.test(s))) {
    return NextResponse.json({ error: 'Invalid recording' }, { status: 400 });
  }
  const type = audio.type.split(';')[0].trim();
  if (!EXT[type]) return NextResponse.json({ error: 'Unsupported audio format' }, { status: 415 });
  if (audio.size === 0 || audio.size > MAX_BYTES) {
    return NextResponse.json({ error: 'The recording is empty or too long' }, { status: 413 });
  }

  try {
    const given = String(form?.get('teacherId') ?? '');
    const teacherId = caller.teacherId ?? (await isTeacherId(given) ? given : caller.id);
    const storagePath = `audio/toefl-speaking/${teacherId}/${sessionId}/${promptId}-${Date.now()}.${EXT[type]}`;
    const token = randomUUID();
    await getStorage(adminAuth().app).bucket(BUCKET).file(storagePath).save(Buffer.from(await audio.arrayBuffer()), {
      contentType: type,
      resumable: false,
      metadata: { metadata: { firebaseStorageDownloadTokens: token } },
    });
    return NextResponse.json({
      storagePath,
      audioUrl: `https://firebasestorage.googleapis.com/v0/b/${BUCKET}/o/${encodeURIComponent(storagePath)}?alt=media&token=${token}`,
    });
  } catch (err) {
    console.error('[toefl-recording] save failed:', err);
    return NextResponse.json({ error: 'Could not save the recording' }, { status: 500 });
  }
}
