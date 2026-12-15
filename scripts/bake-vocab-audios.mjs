// FriendlyTeaching.cl — bake one audio per vocab-review item.
//
// Honours the teacher rule "always in context": we bake the item's
// example sentence (not the bare term), with Rachel — the vetted
// natural voice used across the rest of the SRS and Daily Practice.
// Uploads to audio/vocab/{itemId}.mp3 and writes a pointer doc at
// vocabAudios/{itemId}.
//
// Usage:
//   ELEVEN_KEY=sk_... node scripts/bake-vocab-audios.mjs
//   ELEVEN_KEY=sk_... node scripts/bake-vocab-audios.mjs --pool general-english
//   ELEVEN_KEY=sk_... node scripts/bake-vocab-audios.mjs --force
//
// Skip-if-exists by default; pass --force to regenerate.

import { initializeApp, cert, getApps } from 'firebase-admin/app';
import { getFirestore, Timestamp } from 'firebase-admin/firestore';
import { getStorage } from 'firebase-admin/storage';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';

const BUCKET = 'friendly-scheduling.firebasestorage.app';
const ELEVEN_KEY = process.env.ELEVEN_KEY || process.env.ELEVENLABS_API_KEY;
if (!ELEVEN_KEY) { console.error('Missing ELEVEN_KEY'); process.exit(1); }

const VOICE_ID = '21m00Tcm4TlvDq8ikWAM'; // Rachel — vetted natural
const MODEL_ID = 'eleven_multilingual_v2';

const args = process.argv.slice(2);
const FORCE = args.includes('--force');
const poolIdx = args.indexOf('--pool');
const ONLY_POOL = poolIdx >= 0 ? args[poolIdx + 1] : null;

if (!getApps().length) {
  const raw = readFileSync(path.join(process.cwd(), '.env.local'), 'utf8');
  const line = raw.split(/\r?\n/).find(l => l.startsWith('FIREBASE_SERVICE_ACCOUNT_JSON='));
  const json = line.slice('FIREBASE_SERVICE_ACCOUNT_JSON='.length).replace(/^['"]|['"]$/g, '');
  const parsed = JSON.parse(json);
  if (parsed.private_key) parsed.private_key = parsed.private_key.replace(/\\n/g, '\n');
  initializeApp({ credential: cert(parsed), storageBucket: BUCKET });
}
const db = getFirestore();
const bucket = getStorage().bucket(BUCKET);

// ─── Parse vocab pool TS files (ad-hoc, zero deps) ────────────
function parseVocabItems() {
  const dir = path.join(process.cwd(), 'src', 'lib', 'data', 'vocab');
  const files = readdirSync(dir).filter(f => f.endsWith('.ts') && f !== 'index.ts');
  const items = [];
  for (const f of files) {
    const poolId = f === 'general-english.ts'   ? 'general-english'
                 : f === 'academic-english.ts'  ? 'academic-english'
                 : null;
    if (!poolId) continue;
    if (ONLY_POOL && poolId !== ONLY_POOL) continue;
    const src = readFileSync(path.join(dir, f), 'utf8');
    // Each item: { id: '…', ..., example: '…', ... }  — grab id + example.
    const re = /\{\s*id:\s*'([^']+)'[^}]*example:\s*'((?:[^'\\]|\\.)*)'/g;
    for (const m of src.matchAll(re)) {
      items.push({
        id:      m[1],
        poolId,
        text:    m[2].replace(/\\'/g, "'").replace(/\\\\/g, '\\'),
      });
    }
  }
  return items;
}

async function elevenTts(text) {
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
    method:  'POST',
    headers: {
      'xi-api-key':   ELEVEN_KEY,
      'Accept':       'audio/mpeg',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      text,
      model_id: MODEL_ID,
      voice_settings: { stability: 0.5, similarity_boost: 0.75 },
    }),
  });
  if (!res.ok) throw new Error(`ElevenLabs ${res.status}: ${(await res.text().catch(() => '')).slice(0, 200)}`);
  return Buffer.from(await res.arrayBuffer());
}

async function uploadMp3(buf, storagePath) {
  const file = bucket.file(storagePath);
  await file.save(buf, {
    contentType: 'audio/mpeg',
    metadata:    { cacheControl: 'public, max-age=31536000, immutable' },
  });
  await file.makePublic();
  return `https://storage.googleapis.com/${bucket.name}/${storagePath}`;
}

// ─── Main ──────────────────────────────────────────────────────
const items = parseVocabItems();
console.log(`Catalogue: ${items.length} vocab items${ONLY_POOL ? ` (filtered to ${ONLY_POOL})` : ''}.\n`);

let generated = 0, skipped = 0, failed = 0;
for (const it of items) {
  const ref = db.collection('vocabAudios').doc(it.id);
  const snap = await ref.get();
  if (snap.exists && !FORCE) { skipped++; continue; }
  try {
    console.log(`→ ${it.id}  (${it.poolId})  "${it.text.slice(0, 60)}${it.text.length > 60 ? '…' : ''}"`);
    const mp3 = await elevenTts(it.text);
    const url = await uploadMp3(mp3, `audio/vocab/${it.id}.mp3`);
    await ref.set({
      itemId:      it.id,
      poolId:      it.poolId,
      audioUrl:    url,
      text:        it.text,
      voiceId:     VOICE_ID,
      generatedAt: Timestamp.now(),
    });
    generated++;
  } catch (err) {
    failed++;
    console.error(`  FAIL ${it.id}: ${err.message}`);
  }
}
console.log(`\nDone. generated=${generated}  skipped=${skipped}  failed=${failed}`);
process.exit(failed > 0 ? 1 : 0);
