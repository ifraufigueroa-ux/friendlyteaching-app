// FriendlyTeaching.cl — Daily Practice AUDIO audit
//
// Reports which practice listen-choose / pronunciation exercises:
//   · have no audio doc → runtime falls back to browser SpeechSynthesis
//     (the "very synthetic" complaint usually traces back here)
//   · were baked with a voice OUTSIDE the anti-synthetic whitelist
//     (Sarah / Antoni / Adam / Sam / River — these are the default
//     stock voices and are what teachers have flagged over the year
//     as sounding robotic)
//   · have a doc whose stored URL now returns 404 (file was deleted
//     or the bucket rule changed)
//
// Reads from the SAME filesystem paths as generate-practice-audios.js
// so the lists match 1:1.
//
// Usage:
//   node scripts/_audit-daily-practice-audios.js
//   node scripts/_audit-daily-practice-audios.js --check-urls   # HEAD every stored URL
//   node scripts/_audit-daily-practice-audios.js --unit a1-numbers-l1

const { initializeApp, cert, getApps } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');
const fs = require('fs');
const path = require('path');

const BUCKET = 'friendly-scheduling.firebasestorage.app';

// Voices with a documented "passed the anti-synthetic filter" note
// across Friendlistenings and IELTS/TOEFL bakes. Anything NOT in this
// set gets flagged for review. The default stock voice Sarah is
// NOT on the list on purpose — it's the current practice-audios
// default and the main source of the "synthetic" reports.
const NATURAL_VOICES = new Set([
  '21m00Tcm4TlvDq8ikWAM', // Rachel  — top-tier natural US female
  'TxGEqnHWrfWFTfGW9XjX', // Josh    — natural young US male
  'cgSgspJ2msm6clMCkdW9', // Jessica — bright US female, catch-up energy
  'cjVigY5qzO86Huf0OWal', // Eric    — "most natural-sounding"
  'pFZP5JQG7iQjIQuC4Bku', // Lily    — warm UK female
  'iP95p4xoKVk53GoZ742B', // Chris   — casual conversational US male
  'nPczCjzI2devNBz1zQrb', // Brian   — deep US male, clear and slow (A0-A2)
  'ThT5KcBeYPX3keUQqHPh', // Dorothy — measured British female
  'TX3LPaxmHKxFdv7VOQHJ', // Daniel  — deep British male
  'FGY2WhTYpPnrIDTdsKH5', // Laura   — sunny US female, mid-30s
  'JBFqnCBsd6RMkjVDRZzb', // George  — warm UK male
  'IKne3meq5aSn9XLyUdCD', // Charlie — natural Australian male
  'Xb7hH8MSUJpSbSDYk0k2', // Alice   — calm mature US female
  'bIHbv24MWmeRgasZH58o', // Will    — friendly US male
  'LI283TzJcIwSKqsXiH7u', // Poppy (clone) — natural mature British female
  'Z4PTrXjozXIfS7qbVx4X', // Barny   — neutral measured British male
  'jSezV46tOzGqoFXOm689', // Shannon — American professor, natural
  'vDDsFF2fWRAHODFKKuEX', // Ellis   — British modern, natural
]);

// Stock voices we KNOW teachers rejected as synthetic somewhere.
const REJECTED_VOICES = new Map([
  ['EXAVITQu4vr4xnSDxMaL', 'Sarah (default) — not vetted; main source of synthetic reports'],
  ['ErXwobaYiN019PkySvjV', 'Antoni — flagged synthetic on datacenter re-bake'],
  ['pNInz6obpgDQGcFmaJgB', 'Adam — flagged flat/mature on first-week-new-job'],
  ['yoZ06aMxZJJ28mfd3POQ', 'Sam — flagged emotionless'],
]);

const args = process.argv.slice(2);
const CHECK_URLS = args.includes('--check-urls');
const unitIdx = args.indexOf('--unit');
const ONLY_UNIT = unitIdx >= 0 ? args[unitIdx + 1] : null;

function loadServiceAccount() {
  const raw = fs.readFileSync(path.join(__dirname, '..', '.env.local'), 'utf8');
  const line = raw.split(/\r?\n/).find(l => l.startsWith('FIREBASE_SERVICE_ACCOUNT_JSON='));
  if (!line) throw new Error('FIREBASE_SERVICE_ACCOUNT_JSON not in .env.local');
  const json = line.slice('FIREBASE_SERVICE_ACCOUNT_JSON='.length).replace(/^['"]|['"]$/g, '');
  const parsed = JSON.parse(json);
  if (parsed.private_key) parsed.private_key = parsed.private_key.replace(/\\n/g, '\n');
  return parsed;
}
if (!getApps().length) {
  initializeApp({ credential: cert(loadServiceAccount()), storageBucket: BUCKET });
}
const db = getFirestore();

// ── Parse units — same regexes as generate-practice-audios.js ─────
function loadUnitSources() {
  const dir = path.join(__dirname, '..', 'src', 'lib', 'data', 'practice');
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.ts'));
  return files.map(f => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n\n');
}
function unescape(str) {
  return str.replace(/\\'/g, "'").replace(/\\"/g, '"').replace(/\\n/g, ' ').replace(/\\\\/g, '\\');
}
function parseUnits() {
  const src = loadUnitSources();
  const units = [];
  // Accepts both Unix and Windows line endings — see generate-practice-audios.js
  const unitBlocks = src.split(/\r?\n {2}\{\r?\n {4}id:\s*'/).slice(1);
  for (const block of unitBlocks) {
    const idEnd = block.indexOf("'");
    const unitId = block.slice(0, idEnd);
    const levelMatch = /level:\s*'([^']+)'/.exec(block);
    const level = levelMatch ? levelMatch[1] : '?';
    const listenRegex = /\{\s*id:\s*'([^']+)'[^}]*type:\s*'listen-choose'[^}]*audioScript:\s*'((?:[^'\\]|\\.)*)'/g;
    let m;
    while ((m = listenRegex.exec(block)) !== null) {
      units.push({ kind: 'listen-choose', unitId, level, exerciseId: m[1], text: unescape(m[2]) });
    }
    const pronRegex = /\{\s*id:\s*'([^']+)'[^}]*type:\s*'pronunciation'[^}]*targetPhrase:\s*'((?:[^'\\]|\\.)*)'/g;
    let p;
    while ((p = pronRegex.exec(block)) !== null) {
      units.push({ kind: 'pronunciation', unitId, level, exerciseId: p[1], text: unescape(p[2]) });
    }
  }
  return units;
}

async function headOk(url) {
  try {
    const res = await fetch(url, { method: 'HEAD' });
    return res.ok;
  } catch {
    return false;
  }
}

(async () => {
  let items = parseUnits();
  if (ONLY_UNIT) items = items.filter(it => it.unitId === ONLY_UNIT);
  console.log(`\nCatalogue: ${items.length} audio-bearing exercises (listen-choose + pronunciation)\n`);

  // Load every practiceAudios doc in one shot.
  const snap = await db.collection('practiceAudios').get();
  const byId = new Map();
  for (const d of snap.docs) byId.set(d.id, d.data());
  console.log(`Firestore practiceAudios: ${snap.size} docs\n`);

  const missing  = [];                  // no doc at all → SpeechSynthesis fallback
  const rejected = [];                  // doc uses a known-synthetic voice
  const unvetted = [];                  // doc uses a voice not in whitelist AND not in rejected
  const vetted   = [];                  // doc uses a vetted natural voice
  const broken   = [];                  // doc URL returns 404 (only when --check-urls)

  // Counters by level and kind for a grid.
  const perLevelKind = {};              // {level: {kind: {total, missing, rejected}}}
  function bucket(level, kind, field) {
    perLevelKind[level] = perLevelKind[level] || {};
    perLevelKind[level][kind] = perLevelKind[level][kind] || { total: 0, missing: 0, rejected: 0, unvetted: 0, vetted: 0 };
    perLevelKind[level][kind][field] += 1;
  }

  for (const it of items) {
    bucket(it.level, it.kind, 'total');
    const doc = byId.get(it.exerciseId);
    if (!doc) {
      missing.push(it);
      bucket(it.level, it.kind, 'missing');
      continue;
    }
    const v = doc.voiceId;
    if (REJECTED_VOICES.has(v)) {
      rejected.push({ ...it, voiceId: v, reason: REJECTED_VOICES.get(v), url: doc.audioUrl });
      bucket(it.level, it.kind, 'rejected');
    } else if (!NATURAL_VOICES.has(v)) {
      unvetted.push({ ...it, voiceId: v, url: doc.audioUrl });
      bucket(it.level, it.kind, 'unvetted');
    } else {
      vetted.push({ ...it, voiceId: v, url: doc.audioUrl });
      bucket(it.level, it.kind, 'vetted');
    }
    if (CHECK_URLS && doc.audioUrl) {
      const ok = await headOk(doc.audioUrl);
      if (!ok) broken.push({ ...it, voiceId: v, url: doc.audioUrl });
    }
  }

  // ── Report ──────────────────────────────────────────────
  console.log('═══ SUMMARY ═══');
  console.log(`  missing  (no doc → browser SpeechSynthesis): ${missing.length}`);
  console.log(`  rejected (known-synthetic voice):           ${rejected.length}`);
  console.log(`  unvetted (unknown voice — review):          ${unvetted.length}`);
  console.log(`  vetted   (natural whitelist voice):         ${vetted.length}`);
  if (CHECK_URLS) console.log(`  broken   (URL 404):                         ${broken.length}`);
  console.log(`  total                                       ${items.length}`);

  // Per-voice breakdown of the docs that DO exist.
  console.log('\n═══ Voice distribution across existing docs ═══');
  const byVoice = new Map();
  for (const d of snap.docs) {
    const v = d.data().voiceId || '(no voiceId)';
    byVoice.set(v, (byVoice.get(v) || 0) + 1);
  }
  const voices = [...byVoice.entries()].sort((a, b) => b[1] - a[1]);
  for (const [v, n] of voices) {
    const label = REJECTED_VOICES.has(v) ? `❌ ${REJECTED_VOICES.get(v)}` :
                  NATURAL_VOICES.has(v)  ? '✓ vetted' :
                  '? unvetted';
    console.log(`  ${v.padEnd(26)} ${String(n).padStart(4)}   ${label}`);
  }

  // Per level/kind grid.
  console.log('\n═══ Per level × kind ═══');
  const levels = Object.keys(perLevelKind).sort();
  console.log('  level  kind              total missing rejected unvetted vetted');
  for (const lvl of levels) {
    for (const kind of Object.keys(perLevelKind[lvl])) {
      const r = perLevelKind[lvl][kind];
      console.log(`  ${lvl.padEnd(5)} ${kind.padEnd(16)} ${String(r.total).padStart(5)} ${String(r.missing).padStart(7)} ${String(r.rejected).padStart(8)} ${String(r.unvetted).padStart(8)} ${String(r.vetted).padStart(6)}`);
    }
  }

  // Detail listings — skip when either list is huge.
  const MAX_LIST = 30;
  function listOut(label, arr) {
    if (!arr.length) return;
    console.log(`\n═══ ${label} (${arr.length})${arr.length > MAX_LIST ? ` — showing first ${MAX_LIST}` : ''} ═══`);
    for (const it of arr.slice(0, MAX_LIST)) {
      const parts = [
        `[${it.level}]`,
        it.kind.padEnd(14),
        it.exerciseId.padEnd(22),
        it.voiceId ? `voice=${it.voiceId}` : '',
        it.reason || '',
      ].filter(Boolean);
      console.log(`  · ${parts.join('  ')}   "${(it.text || '').slice(0, 60)}"`);
    }
  }
  listOut('Missing audio docs (browser TTS fallback)', missing);
  listOut('Rejected-voice docs (regenerate with --force)', rejected);
  listOut('Unvetted-voice docs (review)', unvetted);
  if (CHECK_URLS) listOut('Broken URLs (HEAD != 200)', broken);

  process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
