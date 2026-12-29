// Bakes the voice of a Quick Lesson with ElevenLabs (Bella).
//   ELEVEN_KEY=... npx tsx scripts/bake-quick-narration.mts a1-verb-to-be [--force]
// Writes public/practice-narration/<unit>/<cue>.mp3 and <unit>.audio.json.
// Only cues whose text or pace changed are generated again.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import type { Cue, CueAudio } from '../src/lib/practice/narration';

const VOICE = 'hpp4J3VqNfWAUOO0d1Us';
const KEY = process.env.ELEVEN_KEY;
const unit = process.argv[2];
if (!KEY || !unit) throw new Error('Usage: ELEVEN_KEY=... npx tsx scripts/bake-quick-narration.mts <unitId>');
const root = path.join(import.meta.dirname, '..');
const mod = await import(`../src/lib/data/practice/narration/${unit}.ts`);
const cues = Object.values(mod.default ?? mod).find(Array.isArray) as Cue[];
const outDir = path.join(root, 'public/practice-narration', unit);
const jsonPath = path.join(root, 'src/lib/data/practice/narration', `${unit}.audio.json`);
fs.mkdirSync(outDir, { recursive: true });
const old: Record<string, CueAudio> = fs.existsSync(jsonPath) ? JSON.parse(fs.readFileSync(jsonPath, 'utf8')) : {};

const text = (c: Cue) => c.parts.map((p) => p.say).join(' ');
// Beginners: explanations a little slow, the sentences they repeat slower still.
const beginner = /^a/.test(unit);
const speed = (c: Cue) => (c.at.part === 'example' ? 0.85 : 0.92) + (beginner ? 0 : 0.06);

async function bake(c: Cue, i: number): Promise<CueAudio> {
  const say = text(c);
  const hash = createHash('sha1').update(`${VOICE}|${say}|${speed(c)}`).digest('hex').slice(0, 8);
  const file = `${c.id}.${hash}.mp3`;
  const src = `/practice-narration/${unit}/${file}`;
  if (old[c.id]?.src === src && fs.existsSync(path.join(outDir, file)) && !process.argv.includes('--force')) return old[c.id];
  for (let attempt = 0; ; attempt++) {
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE}/with-timestamps?output_format=mp3_44100_128`, {
      method: 'POST',
      headers: { 'xi-api-key': KEY!, 'content-type': 'application/json' },
      body: JSON.stringify({
        text: say, model_id: 'eleven_multilingual_v2', seed: 7,
        // Neighbours keep the tone of one continuous lesson.
        previous_text: cues[i - 1] ? text(cues[i - 1]) : undefined,
        next_text: cues[i + 1] ? text(cues[i + 1]) : undefined,
        voice_settings: { stability: 0.55, similarity_boost: 0.75, speed: speed(c) },
      }),
    });
    if (res.status === 429 && attempt < 5) { await new Promise((r) => setTimeout(r, 2500)); continue; }
    if (!res.ok) throw new Error(`${c.id}: ${res.status} ${(await res.text()).slice(0, 200)}`);
    const data = await res.json() as { audio_base64: string; alignment: { character_start_times_seconds: number[]; character_end_times_seconds: number[] } };
    const buf = Buffer.from(data.audio_base64, 'base64');
    fs.writeFileSync(path.join(outDir, file), buf);
    let at = 0;
    const starts = c.parts.map((p) => { const t = data.alignment.character_start_times_seconds[at]; at += p.say.length + 1; return Math.round(t * 1000); });
    return { src, dur: Math.round(buf.length / 16), speechEnd: Math.round(data.alignment.character_end_times_seconds.at(-1)! * 1000), starts };
  }
}

const out: Record<string, CueAudio> = {};
let next = 0;
await Promise.all(Array.from({ length: 4 }, async () => {
  while (next < cues.length) { const i = next++; out[cues[i].id] = await bake(cues[i], i); }
}));
fs.writeFileSync(jsonPath, `${JSON.stringify(Object.fromEntries(cues.map((c) => [c.id, out[c.id]])), null, 1)}\n`);
console.log(`${unit}: ${cues.length} cues, ${cues.reduce((n, c) => n + text(c).length, 0)} characters, ${(Object.values(out).reduce((n, a) => n + a.dur, 0) / 1000).toFixed(0)} s of voice`);
