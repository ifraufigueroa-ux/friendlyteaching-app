// Bakes the voice of Quick Lessons with ElevenLabs (Bella).
//   ELEVEN_KEY=... npx tsx scripts/bake-quick-narration.mts <unitId…> [--force] [--seed=100]
//
// Bella reads a whole lesson in two continuous takes (explanations, and the
// slower sentences the student repeats). Asking for each sentence on its own
// gave clipped words, stray syllables of the next sentence and jumps in
// volume. The takes are then cut in their real silences, on MP3 frame
// borders, so nothing is encoded twice. A take is recorded again when a cut
// is not clean or a transcript of it does not match the script.
//
// Scripts come from scripts/quick-narration. Writes the clips and voice.json
// to public/practice-narration/<unit>/. "all" bakes every unit.
// With --check it records nothing: it listens to each finished clip on its own
// and prints the ones that do not say their sentence from first to last word.
// Needs Google Chrome, used only to decode and measure the audio.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import type { Cue, CueAudio } from '../src/lib/practice/narration';
import { PRACTICE_UNITS } from '../src/lib/data/practice/general-english';
import { buildScript } from './quick-narration/build';

const VOICE = 'hpp4J3VqNfWAUOO0d1Us';
const KEY = process.env.ELEVEN_KEY;
const VERSION = 2;
const MAX_TAKES = 6;
const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const units = args[0] === 'all' ? PRACTICE_UNITS.filter((u) => u.quickLesson).map((u) => u.id) : args;
const force = process.argv.includes('--force');
/** --seed=100 tries other takes when the usual ones do not come out clean. */
const seed0 = Number(process.argv.find((a) => a.startsWith('--seed='))?.slice(7) ?? 7);
if (!KEY || units.length === 0) throw new Error('Usage: ELEVEN_KEY=... npx tsx scripts/bake-quick-narration.mts <unitId…>');
const root = path.join(import.meta.dirname, '..');
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const text = (c: Cue) => c.parts.map((p) => p.say).join(' ');

// ── Chrome, as an MP3 decoder ───────────────────────────────

async function openDecoder() {
  const port = 9500 + (process.pid % 400);
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'ql-chrome-'));
  const chrome = spawn(process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, '--no-first-run', 'about:blank'], { stdio: 'ignore' });
  let target: { webSocketDebuggerUrl: string } | undefined;
  for (let i = 0; i < 60 && !target; i++) {
    try { target = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json(); } catch { await sleep(250); }
  }
  if (!target) throw new Error('Chrome did not start');
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r) => { ws.onopen = r; });
  let id = 0;
  const waiting = new Map<number, (v: any) => void>();
  ws.onmessage = (e) => { const m = JSON.parse(String(e.data)); waiting.get(m.id)?.(m); };
  /** Loudness in dB, one value every 10 ms. */
  const levels = async (mp3: Buffer): Promise<number[]> => {
    const expression = `(async()=>{const b=Uint8Array.from(atob(${JSON.stringify(mp3.toString('base64'))}),c=>c.charCodeAt(0));
      const d=(await new OfflineAudioContext(1,44100,44100).decodeAudioData(b.buffer)).getChannelData(0);const o=[];
      for(let i=0;i+441<=d.length;i+=441){let s=0;for(let j=0;j<441;j++)s+=d[i+j]**2;o.push(Math.round(200*Math.log10(Math.sqrt(s/441)+1e-6))/10)}return o})()`;
    const m = await new Promise<any>((r) => { waiting.set(++id, r); ws.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression, returnByValue: true, awaitPromise: true } })); });
    if (!m.result?.result?.value) throw new Error('Could not decode the audio');
    return m.result.result.value;
  };
  return { levels, close: () => { ws.close(); chrome.kill(); } };
}

// ── MP3 frames ──────────────────────────────────────────────

const FRAME_MS = 1152 / 44.1;
const KBPS = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320];
function frames(mp3: Buffer): Buffer[] {
  let at = 0;
  if (mp3.toString('latin1', 0, 3) === 'ID3') at = 10 + ((mp3[6] << 21) | (mp3[7] << 14) | (mp3[8] << 7) | mp3[9]);
  const out: Buffer[] = [];
  while (at + 4 <= mp3.length) {
    if (mp3[at] !== 0xff || (mp3[at + 1] & 0xfe) !== 0xfa) { at++; continue; }
    const size = Math.floor((144000 * KBPS[mp3[at + 2] >> 4]) / 44100) + ((mp3[at + 2] >> 1) & 1);
    const f = mp3.subarray(at, at + size);
    if (!(out.length === 0 && /Xing|Info/.test(f.toString('latin1', 0, 60)))) out.push(f);
    at += size;
  }
  return out;
}

// ── Finishing ───────────────────────────────────────────────

/** Loudness every clip is brought to (loudest 10% of its speech). */
const TARGET_DB = -15;
/** Under this the voice was not just soft: it sounds far away. */
const FAINT_DB = -27;

/** Voiced stretches in 10 ms steps; holes under 90 ms belong to a word. */
function voiced(db: number[]): [number, number][] {
  const peak = [...db].sort((a, b) => b - a)[Math.floor(db.length * 0.02)];
  const runs: [number, number][] = [];
  db.forEach((v, i) => {
    if (v <= peak - 34) return;
    const prev = runs.at(-1);
    if (prev && i - prev[1] <= 9) prev[1] = i + 1; else runs.push([i, i + 1]);
  });
  return runs;
}

/** Speech edges without the clicks and breaths the voice leaves around it:
 *  short or very soft sounds set apart from the sentence. */
function speechEdges(runs: [number, number][], db: number[]): [number, number] {
  const r = [...runs];
  const top = Math.max(...db);
  const noise = ([a, z]: [number, number]) => z - a < 12 || Math.max(...db.slice(a, z)) < top - 18;
  while (r.length > 1 && noise(r[0]) && r[1][0] - r[0][1] > 14) r.shift();
  while (r.length > 1 && noise(r.at(-1)!) && r.at(-1)![0] - r.at(-2)![1] > 14) r.pop();
  return [r[0][0], r.at(-1)![1]];
}

const loudness = (db: number[]) => [...db].sort((a, b) => b - a)[Math.floor(db.length * 0.1)];

/** Changes the volume through the gain field of each MP3 frame (1.5 dB a
 *  step), so the sound is never encoded twice. Mono files only. */
function amplify(list: Buffer[], db: number): Buffer[] {
  const steps = Math.round(db / 1.505);
  if (steps === 0) return list;
  return list.map((f) => {
    if ((f[3] >> 6) !== 3 || !(f[1] & 1)) throw new Error('expected mono MP3 without CRC');
    const out = Buffer.from(f);
    for (const bit of [32 + 18 + 21, 32 + 18 + 59 + 21]) {
      const at = bit >> 3, off = bit & 7;
      const word = (out[at] << 8) | out[at + 1];
      const shift = 8 - off;
      const gain = (word >> shift) & 0xff;
      if (gain === 0) continue;
      const next = Math.min(255, Math.max(1, gain + steps));
      const w = (word & ~(0xff << shift)) | (next << shift);
      out[at] = (w >> 8) & 0xff; out[at + 1] = w & 0xff;
    }
    return out;
  });
}

interface Clip { mp3: Buffer; starts: number[]; dur: number }

/** Trims a clip to its speech plus a short pad and evens out its volume. */
async function finish(clip: Clip, levels: (b: Buffer) => Promise<number[]>): Promise<Clip> {
  const db = await levels(clip.mp3);
  const [s, e] = speechEdges(voiced(db), db);
  const all = frames(clip.mp3);
  const from = Math.max(0, Math.floor((s - 8) * 10 / FRAME_MS));
  const to = Math.min(all.length, Math.ceil((e + 16) * 10 / FRAME_MS));
  const cut = Math.round(from * FRAME_MS);
  return {
    mp3: Buffer.concat(amplify(all.slice(from, to), TARGET_DB - loudness(db.slice(s, e)))),
    starts: clip.starts.map((t, i) => (i ? Math.max(1, t - cut) : 0)),
    dur: Math.round((to - from) * FRAME_MS),
  };
}

// ── One take ────────────────────────────────────────────────

interface Take { mp3: Buffer; starts: number[]; ends: number[]; /** What was timed, letter by letter. */ full: string }

async function api(url: string, init: RequestInit): Promise<Response> {
  for (let i = 0; ; i++) {
    const res = await fetch(url, { ...init, headers: { 'xi-api-key': KEY!, ...init.headers } });
    if (res.ok) return res;
    if ((res.status !== 429 && res.status < 500) || i > 8) throw new Error(`ElevenLabs ${res.status}: ${(await res.text()).slice(0, 200)}`);
    await sleep(2000 + i * 1500);
  }
}

async function record(full: string, speed: number, seed: number): Promise<Take> {
  const res = await api(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE}/with-timestamps?output_format=mp3_44100_128`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ text: full, model_id: 'eleven_multilingual_v2', seed, voice_settings: { stability: 0.6, similarity_boost: 0.75, speed } }),
  });
  const d = await res.json() as { audio_base64: string; alignment: { characters: string[]; character_start_times_seconds: number[]; character_end_times_seconds: number[] } };
  return {
    mp3: Buffer.from(d.audio_base64, 'base64'), full: d.alignment.characters.join(''),
    starts: d.alignment.character_start_times_seconds.map((s) => s * 1000),
    ends: d.alignment.character_end_times_seconds.map((s) => s * 1000),
  };
}

// Numbers are left out: a transcriber writes them in its own way ("7", "seven").
const NUMBER = /^(\d.*|zero|oh|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|(thir|four|fif|six|seven|eigh|nine)teen(th)?|(twen|thir|for|fif|six|seven|eigh|nine)ty|hundred|percent|degrees|dollars|million|first|second|third|fifth)$/;
const normal = (s: string) => s.toLowerCase().replace(/[’‘]/g, "'")
  .replace(/\b[a-z](?:[-. ][a-z]\b)+\.?/g, (m) => m.replace(/[^a-z]/g, ''))
  .replace(/[^a-z0-9']+/g, ' ').split(' ').map((w) => w.replace(/^'+|'+$/g, '')).filter((w) => w && !NUMBER.test(w));

/** Words that differ between the script and what a transcriber hears. */
function difference(a: string[], b: string[]): number {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length];
}

async function heard(mp3: Buffer): Promise<string> {
  const form = new FormData();
  form.append('model_id', 'scribe_v1');
  form.append('language_code', 'en');
  form.append('tag_audio_events', 'false');
  form.append('file', new Blob([new Uint8Array(mp3)]), 'take.mp3');
  return ((await (await api('https://api.elevenlabs.io/v1/speech-to-text', { method: 'POST', body: form })).json()) as { text: string }).text;
}

/** Cuts the take into cues, or says why it cannot be cut cleanly. */
function cut(take: Take, cues: Cue[], db: number[]): { cuts: Clip[]; problems: string[] } {
  const runs = voiced(db);
  const all = frames(take.mp3);
  const problems: string[] = [];
  const cuts: Clip[] = [];
  let char = 0;
  const spans = cues.map((c) => {
    const from = take.full.indexOf(text(c), char);
    if (from < 0) throw new Error(`${c.id}: not found in the timings`);
    char = from + text(c).length;
    return { from, to: char };
  });
  // Quiet stretches, then the one that separates each pair of cues: the
  // longest near the place where the text says one ends and the next starts.
  const times = spans.map(({ from, to }) => {
    let last = to - 1;
    while (last > from && !/[a-z0-9]/i.test(take.full[last])) last--;
    return { a: take.starts[from] / 10, z: take.ends[last] / 10 };
  });
  const quiet = runs.slice(1).map((r, k) => [runs[k][1], r[0]] as [number, number]);
  const gaps = times.slice(0, -1).map(({ z }, i) => {
    const near = quiet.filter((g) => g[1] > z - 25 && g[0] < times[i + 1].a + 15);
    return near.sort((g, h) => (h[1] - h[0]) - (g[1] - g[0]))[0] ?? [z, z];
  });
  const edges = times.map((_, i) => [i ? gaps[i - 1][1] : runs[0][0], i < gaps.length ? gaps[i][0] : runs.at(-1)![1]]);
  cues.forEach((c, i) => {
    const [s, e] = edges[i];
    const before = i ? edges[i - 1][1] : -100, after = i + 1 < cues.length ? edges[i + 1][0] : db.length + 100;
    if (s - before < 14 || after - e < 14) problems.push(`${c.id}: no silence around it`);
    if (e - s < 12) problems.push(`${c.id}: too short`);
    else if (loudness(db.slice(Math.floor(s), Math.ceil(e))) < FAINT_DB) problems.push(`${c.id}: faint`);
    // Pads stay inside the silence, half way to the neighbour at most.
    const from = Math.max(0, Math.floor((s - Math.min(8, (s - before) / 2)) * 10 / FRAME_MS));
    const to = Math.min(all.length, Math.ceil((e + Math.min(16, (after - e) / 2)) * 10 / FRAME_MS));
    const base = from * FRAME_MS;
    let at = spans[i].from;
    const starts = c.parts.map((p) => { const t = take.starts[at]; at += p.say.length + 1; return Math.max(0, Math.round(t - base)); });
    // A pause inside one sentence longer than this sounds like a mistake.
    const inside = runs.filter((r) => r[0] >= s && r[1] <= e);
    const hole = Math.max(0, ...inside.slice(1).map((r, k) => r[0] - inside[k][1]));
    if (hole > 85) problems.push(`${c.id}: ${hole * 10} ms pause inside`);
    cuts.push({ mp3: Buffer.concat(all.slice(from, to)), starts, dur: Math.round((to - from) * FRAME_MS) });
  });
  return { cuts, problems };
}

const SEP = '\n\n';
/** Used when very short lines ("Box, boxes.") were read as one. */
const LONG_SEP = ' <break time="0.6s" />\n\n';

async function bakeUnit(unit: string, levels: (b: Buffer) => Promise<number[]>): Promise<string> {
  const { cues, notes: open } = buildScript(PRACTICE_UNITS.find((u) => u.id === unit)!);
  if (open.length) throw new Error(`script not ready: ${open.join('; ')}`);
  const outDir = path.join(root, 'public/practice-narration', unit);
  const jsonPath = path.join(outDir, 'voice.json');
  const beginner = /^a/.test(unit);
  const hash = createHash('sha1').update(JSON.stringify([VERSION, VOICE, cues.map((c) => [c.id, c.at.part, c.parts.map((p) => p.say)])])).digest('hex').slice(0, 8);
  if (!force && fs.existsSync(jsonPath) && fs.readFileSync(jsonPath, 'utf8').includes(`.${hash}.mp3`)) {
    // Same words: refresh highlights and silences, and finish the clips again.
    const { audio } = JSON.parse(fs.readFileSync(jsonPath, 'utf8')) as { audio: Record<string, CueAudio> };
    for (const a of Object.values(audio)) {
      const file = path.join(root, 'public', a.src);
      const done = await finish({ mp3: fs.readFileSync(file), starts: a.starts, dur: a.dur }, levels);
      fs.writeFileSync(file, done.mp3);
      Object.assign(a, { dur: done.dur, speechEnd: done.dur, starts: done.starts });
    }
    fs.writeFileSync(jsonPath, JSON.stringify({ cues, audio }));
    return `${unit}: up to date`;
  }
  const audio: Record<string, CueAudio> = {};
  const files: [string, Buffer][] = [];
  const notes: string[] = [];
  let chars = 0;
  const isEx = (c: Cue) => c.at.part === 'example' || c.at.part === 'words';
  await Promise.all([cues.filter((c) => !isEx(c)), cues.filter(isEx)].map(async (list, k) => {
    if (list.length === 0) return;
    const full = list.map(text).join(SEP);
    let sep = SEP;
    const speed = (k ? 0.87 : 0.94) + (beginner ? 0 : 0.05);
    let best: { cuts: Clip[]; problems: string[] } | null = null;
    let lastHeard = '';
    for (let n = 0; n < MAX_TAKES; n++) {
      const take = await record(list.map(text).join(sep), speed, seed0 + n * 13);
      chars += full.length;
      const result = cut(take, list, await levels(take.mp3));
      const want = normal(full), got = normal(await heard(take.mp3));
      const off = difference(want, got);
      if (off > Math.max(2, want.length * 0.04)) {
        const text = got.join(' ');
        const strange = want.filter((w) => !got.includes(w)).slice(0, 8).join(' ');
        result.problems.push(`heard ${off} of ${want.length} words differently (${strange})`);
        // Twice the same: it is how the transcriber spells it, not the voice.
        if (text === lastHeard) n = MAX_TAKES;
        lastHeard = text;
      }
      if (!best || result.problems.length < best.problems.length) best = result;
      if (best.problems.length === 0) break;
      if (result.problems.some((x) => x.includes('no silence'))) sep = LONG_SEP;
    }
    notes.push(...best!.problems);
    const clips: Clip[] = [];
    for (const c of best!.cuts) clips.push(await finish(c, levels));
    list.forEach((c, i) => {
      const { mp3, starts, dur } = clips[i];
      const file = `${c.id}.${hash}.mp3`;
      files.push([file, mp3]);
      audio[c.id] = { src: `/practice-narration/${unit}/${file}`, dur, speechEnd: dur, starts };
    });
  }));
  fs.mkdirSync(outDir, { recursive: true });
  for (const f of fs.readdirSync(outDir)) if (f.endsWith('.mp3')) fs.unlinkSync(path.join(outDir, f));
  for (const [f, b] of files) fs.writeFileSync(path.join(outDir, f), b);
  fs.writeFileSync(jsonPath, JSON.stringify({ cues, audio: Object.fromEntries(cues.map((c) => [c.id, audio[c.id]])) }));
  const secs = Object.values(audio).reduce((n, a) => n + a.dur, 0) / 1000;
  return `${unit}: ${cues.length} cues, ${chars} characters, ${secs.toFixed(0)} s${notes.length ? `  CHECK ${notes.join('; ')}` : ''}`;
}

async function checkUnit(unit: string): Promise<string[]> {
  const { cues, audio } = JSON.parse(fs.readFileSync(path.join(root, 'public/practice-narration', unit, 'voice.json'), 'utf8')) as { cues: Cue[]; audio: Record<string, CueAudio> };
  const out: string[] = [];
  let next = 0;
  await Promise.all([0, 1].map(async () => {
    while (next < cues.length) {
      const c = cues[next++];
      const got = await heard(fs.readFileSync(path.join(root, 'public', audio[c.id].src)));
      if (normal(got).join(' ') !== normal(text(c)).join(' ')) out.push(`${unit} ${c.id} | ${text(c)} | ${got}`);
    }
  }));
  return out;
}

if (process.argv.includes('--check')) {
  let next = 0;
  await Promise.all(Array.from({ length: 5 }, async () => {
    while (next < units.length) {
      const u = units[next++];
      try { const bad = await checkUnit(u); console.log([`${u}: ${bad.length} to review`, ...bad].join('\n')); } catch (e) { console.log(`${u}: FAILED ${(e as Error).message}`); }
    }
  }));
  process.exit(0);
}

const decoder = await openDecoder();
try {
  let next = 0;
  await Promise.all(Array.from({ length: 4 }, async () => {
    while (next < units.length) {
      const u = units[next++];
      try { console.log(await bakeUnit(u, decoder.levels)); } catch (e) { console.log(`${u}: FAILED ${(e as Error).message}`); }
    }
  }));
} finally { decoder.close(); }
process.exit(0);
