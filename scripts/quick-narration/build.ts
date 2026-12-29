// Turns a Quick Lesson into what Bella says, and the silence after each line.
//
// Plain sentences follow the rules below. Lines a voice cannot read as they
// are written (symbols, sounds, wrong forms, tables) have a spoken version in
// overrides.txt:
//
//   =unit-id
//   0h  heading of section 0        0w  its word list
//   0b  its body                    0e2 its example 2 (from 0)
//   0t  its tip
//
// Several lines with one key are several cues. Inside a cue, " | " starts a
// new highlight and {text} names the words on screen when they differ from
// what is said. A last word >repeat, >think, >absorb, >breath or >sentence
// sets the silence. A first * keeps the words covered until they are spoken.
import fs from 'node:fs';
import path from 'node:path';
import type { Cue, CueAt, CuePart, Gap } from '../../src/lib/practice/narration';
import { splitWordList } from '../../src/lib/practice/quickLessonSlides';
import type { PracticeUnit } from '../../src/types/practice';
import { A1_VERB_TO_BE } from './a1-verb-to-be';

const bare = (s: string) => s.replace(/\*\*/g, '');
const ACRONYMS = new Set('UK US TV CV CEO USA WH OK I A AI IT'.split(' '));
/** Symbols nobody should hear. */
const HARD = /[→↔=·✗✓✅❌+_↗↘≠≈%«»←]|[ɪʊəæθðʃʒɔɑːɒŋˈ]|\/|(^|[\s"(])-[a-z]|\bpp\b|-$/;

function speakable(s: string): string {
  return bare(s)
    .replace(/["“”]([^"“”]*)["“”]/g, (_, q: string) => `“${q}”`)
    .replace(/\b[A-Z]{2,}(?:['’][A-Z]+)?\b/g, (w) => (ACRONYMS.has(w) ? w : w.toLowerCase()))
    // "-ing" is spelled out, "a / b / c" is "a, b or c".
    .replace(/(^|[\s(“"\/])-([a-z]{1,4})\b/g, (_, b: string, x: string) => `${b}${[...x.toUpperCase()].join('-')}`)
    .replace(/((?:\s?[\w'-]+){1,3})((?: ?\/ ?[\w'-]+(?: [\w'-]+)?)+)/g, (_, first: string, more: string) => {
      const list = [first, ...more.split('/').filter((x) => x.trim()).map((x) => x.trim())];
      return `${list.slice(0, -1).join(', ')} or ${list.at(-1)}`;
    })
    .replace(/ \+ /g, ' plus ').replace(/ = /g, ': ').replace(/%/g, ' percent')
    .replace(/\bvs\.?(?=\s)/g, 'versus')
    .replace(/\s*…/g, '')
    .replace(/\s+—\s+/g, ', ')
    .replace(/\s*\(([^)]*)\)/g, ', $1,').replace(/,([,.;:?!])/g, '$1')
    .replace(/;/g, ',').replace(/:$/, '.')
    .replace(/\s+/g, ' ').trim();
}
const cap = (s: string) => s.replace(/^([“"']?)([a-z])/, (_, q, c) => q + c.toUpperCase());
const stop = (s: string) => (/[.?!][”"]?$/.test(s) ? s : `${s.replace(/[,:]$/, '')}.`);
const sentences = (s: string) => s.replace(/([^.\s]{2,}[.!?]["”)]*)(?: \/)?\s+(?=["“(*]*[A-Z])/g, '$1\n').split(/\n+/).map((x) => x.trim()).filter(Boolean);

/** Finds the words on screen that go with what is said. */
function findShow(screen: string, say: string): string | undefined {
  const norm = (w: string) => w.toLowerCase().replace(/[’‘]/g, "'").replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, '');
  const words = [...screen.matchAll(/[^\s\/→↔·=]+/g)].map((m) => ({ w: norm(m[0]), at: m.index!, end: m.index! + m[0].length })).filter((x) => x.w);
  const want = say.split(/\s+/).map(norm).filter(Boolean);
  let best = { score: 0, from: 0, to: 0 };
  for (let i = 0; i < words.length; i++) {
    const first = want.indexOf(words[i].w);
    if (first < 0 || first > 3) continue;
    let k = first, hits = 0, lastHit = i;
    for (let j = i; j < words.length && k < want.length; j++) {
      const n = want.indexOf(words[j].w, k);
      if (n >= 0 && n - k <= 4) { hits++; k = n + 1; lastHit = j; }
      else if (j - lastHit > 3) break;
    }
    const score = hits / want.length - (lastHit - i + 1 - hits) * 0.02;
    if (score > best.score + 1e-9) best = { score, from: i, to: lastHit };
  }
  if (best.score < 0.55) return undefined;
  return screen.slice(words[best.from].at, words[best.to].end).trim();
}

const overrides: Record<string, Record<string, string[]>> = {};
{
  let unit = '';
  for (const raw of fs.readFileSync(path.join(import.meta.dirname, 'overrides.txt'), 'utf8').split(/\r?\n/)) {
    if (!raw.trim() || raw.startsWith('//')) continue;
    if (raw.startsWith('=')) { unit = raw.slice(1).trim(); overrides[unit] ??= {}; continue; }
    const m = /^(\d+(?:[hwbt]|e\d+))\s+(.+)$/.exec(raw);
    if (!m) throw new Error(`overrides.txt: ${raw}`);
    (overrides[unit][m[1]] ??= []).push(m[2]);
  }
}

export interface Script { cues: Cue[]; notes: string[] }

export function buildScript(unit: PracticeUnit): Script {
  if (unit.id === 'a1-verb-to-be') return { cues: A1_VERB_TO_BE, notes: [] };
  const q = unit.quickLesson!;
  const cues: Cue[] = [];
  const notes: string[] = [];
  const own = { ...(overrides[unit.id] ?? {}) };
  const add = (key: string, at: CueAt, screen: string, items: { parts: CuePart[]; then: Gap; hide?: boolean }[]) => {
    items.forEach((it, i) => {
      for (const p of it.parts) {
        if (HARD.test(p.say)) notes.push(`${key} HARD  ${p.say}`);
        const sides = bare(screen).split(' → ');
        if (p.show && at.part === 'example' && sides.length === 2 && !sides.some((x) => x.includes(p.show!))) notes.push(`${key} SPLIT ${p.show}`);
        if (p.show && !bare(screen).includes(p.show)) notes.push(`${key} SHOW? ${p.show}`);
      }
      if (it.parts.every((p) => !p.show)) notes.push(`${key} DARK  ${it.parts.map((p) => p.say).join(' | ')}`);
      cues.push({ id: `s${key}${items.length > 1 ? `-${i}` : ''}`, at, ...it });
    });
  };
  const written = (key: string, screen: string, fallback: Gap, last: Gap) => {
    const lines = own[key];
    if (!lines) return null;
    delete own[key];
    return lines.map((line, i) => {
      const hide = line.startsWith('*');
      const gap = / >(\w+)$/.exec(line)?.[1] as Gap | undefined;
      const parts = line.replace(/^\*/, '').replace(/ >\w+$/, '').split(' | ').map((p) => {
        const m = /^(.*?)\s*\{(.*)\}$/.exec(p.trim());
        const say = m ? m[1] : p.trim();
        const show = m ? m[2] || undefined : findShow(bare(screen), say) ?? (key.endsWith('h') ? bare(screen) : undefined);
        return show ? { say, show } : { say };
      });
      return { parts, then: gap ?? (i === lines.length - 1 ? last : fallback), ...(hide ? { hide } : {}) };
    });
  };
  const plain = (screen: string, last: Gap) => {
    const list = sentences(bare(screen).replace(/\n/g, ' '));
    return list.map((s, i) => ({ parts: [{ say: stop(speakable(s)), show: s }], then: (i === list.length - 1 ? last : 'sentence') as Gap }));
  };

  q.sections.forEach((s, n) => {
    const total = q.sections.length;
    if (s.heading) {
      const lead = total === 1 ? '' : n === 0 ? 'First, ' : n === total - 1 ? 'Finally, ' : 'Next, ';
      const say = speakable(s.heading.replace(/\s*\([^)]*\)/g, '').replace(/ \+ /g, ' and ').replace(/ & /g, ' and '));
      const low = /^(English|Spanish|I\b|I'|WH|“)/.test(say) || !lead ? say : say[0].toLowerCase() + say.slice(1);
      add(`${n}h`, { section: n, part: 'heading' }, s.heading, written(`${n}h`, s.heading, 'sentence', 'sentence') ?? [{ parts: [{ say: stop(lead + low), show: bare(s.heading) }], then: 'sentence' }]);
    }
    const { words, rest } = splitWordList(s.body);
    if (words.length) {
      const screen = words.join(', ');
      const groups: string[][] = [];
      const size = Math.ceil(words.length / Math.ceil(words.length / 4));
      for (let i = 0; i < words.length; i += size) groups.push(words.slice(i, i + size));
      add(`${n}w`, { section: n, part: 'words' }, screen, written(`${n}w`, screen, 'repeat', 'repeat')
        ?? groups.map((g) => ({
          parts: g.map((w, i) => ({ say: `${i ? word(w) : cap(word(w))}${i === g.length - 1 ? '.' : ','}`, show: bare(w) })),
          then: 'repeat' as Gap,
        })));
    }
    if (rest) add(`${n}b`, { section: n, part: 'body' }, rest, written(`${n}b`, rest, 'sentence', 'absorb') ?? plain(rest, 'absorb'));
    (s.examples ?? []).forEach((ex, i) => {
      add(`${n}e${i}`, { section: n, part: 'example', index: i }, ex, written(`${n}e${i}`, ex, 'sentence', 'repeat') ?? example(ex, i));
    });
    if (s.tip) add(`${n}t`, { section: n, part: 'tip' }, s.tip, written(`${n}t`, s.tip, 'sentence', 'absorb') ?? plain(s.tip, 'absorb'));
  });
  for (const k of Object.keys(own)) notes.push(`${k} UNUSED`);
  cues.push({ id: 'ready', at: { part: 'ready' }, parts: [{ say: "Great work! Now it's your turn." }], then: 'breath' });
  return { cues, notes };
}

const word = (w: string) => speakable(w.replace(/\s*\([^)]*\)/g, '').replace(/["“”]/g, '')).replace(/[.,]$/, '');

type Item = { parts: CuePart[]; then: Gap; hide?: boolean };

/** One side of an example: quotes and notes in brackets are not read. */
function side(raw: string): CuePart {
  const text = bare(raw).trim();
  const show = text.replace(/\s*\([^)]*\)\s*$/, '').replace(/^["“«]|["”»]$/g, '').trim() || text;
  return { say: cap(stop(speakable(show.replace(/["“”]/g, '')))), show };
}

function example(ex: string, index: number): Item[] {
  const t = bare(ex);
  // go → went ("I went to the gym yesterday.")
  const withUse = /^([^"]+?)\s*\("([^"]+)"\)$/.exec(t);
  if (withUse) return [...example(withUse[1], index).map((x) => ({ ...x, then: 'sentence' as Gap })), { parts: [{ say: withUse[2], show: withUse[2] }], then: 'repeat' }];
  // cat → cats · box → boxes
  if (/ · | → /.test(t) && t.length < 60 && !/[.?!"]/.test(t.replace(/\([^)]*\)/g, ''))) {
    const parts = t.replace(/\s*\([^)]*\)/g, '').split(/\s*(?:,| · | → |(?<=\w)\/(?=\w))\s*/).filter(Boolean);
    return [{ parts: parts.map((p, i) => ({ say: `${i ? p : cap(p)}${i === parts.length - 1 ? '.' : ','}`, show: p })), then: 'repeat' }];
  }
  const [a, b] = t.split(' → ');
  if (b) {
    const question = /\?["”»]?$/.test(a.trim());
    const quoted = /^["“«]/.test(a);
    const answers = b.split(' / ');
    const comment = quoted && !question && !/^["“]/.test(b);
    if (comment) return [{ parts: [side(a)], then: 'sentence' }, { parts: [side(b)], then: 'absorb' }];
    const wait = question && index > 0;
    return [
      { parts: [side(a)], then: wait ? 'think' : question ? 'sentence' : 'breath' },
      ...answers.map((x, i) => ({ parts: [side(x)], then: (wait && i < answers.length - 1 ? 'sentence' : 'repeat') as Gap, ...(wait ? { hide: true } : {}) })),
    ];
  }
  const eq = /^(.+?) = (.+)$/.exec(t);
  if (eq) {
    const term = side(eq[1]);
    return [
      { parts: [term], then: 'breath' },
      ...sentences(eq[2]).map((x, i): Item => (/^"/.test(x) || (i > 0 && /\.$/.test(x))
        ? { parts: [side(x)], then: 'repeat' } : { parts: [side(x)], then: 'sentence' })),
    ];
  }
  const items = t.split(/,\s*(?![^(]*\))/);
  if (items.length > 1 && !/[.?!]["”]?$/.test(t) && items.every((w) => w.replace(/\([^)]*\)/g, '').trim().split(' ').length <= 3)) {
    return [{ parts: items.map((w, i) => { const x = w.replace(/\s*\([^)]*\)/g, '').trim(); return { say: `${i ? x : cap(x)}${i === items.length - 1 ? '.' : ','}`, show: x }; }), then: 'repeat' }];
  }
  const two = t.split(/(?<=[.?!]["”]?) \/ /);
  return two.map((x) => ({ parts: [side(x)], then: 'repeat' }));
}
