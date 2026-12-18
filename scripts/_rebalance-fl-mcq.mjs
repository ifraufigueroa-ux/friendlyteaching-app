// FriendlyTeaching.cl — one-shot Friendlistenings MCQ rebalancer.
//
// The 2026-12-18 critical-thinking wave was authored with heavy bias
// toward "correct: 'b'" and essentially zero "d" slots. The project's
// blocking rule (see memory feedback-lesson-answer-distribution) says
// no lesson may have >50% of correct answers in a single slot.
//
// This script walks every MCQ block in the listed lesson files, uses a
// DETERMINISTIC (seeded) shuffle on the options array, and rewrites the
// `correct` field to point at the new position of the originally-correct
// option. Option texts are preserved verbatim; only their id letters and
// their order in the array change. Explanations usually quote option
// text rather than letter, so they do not need rewriting — the script
// flags any explain that happens to reference "option a/b/c/d" so the
// author can review.

import { readFileSync, writeFileSync } from 'fs';
import { join, basename } from 'path';

const LESSONS = [
  'a2-promise-to-myself.ts',
  'b1-parents-your-age.ts',
  'b1-neighbour-never-talk-to.ts',
  'b1plus-unfollow-without-telling.ts',
  'b2-who-keeps-family-together.ts',
  'b2plus-heritage-becomes-content.ts',
  'c1-developers-adapting-to-ai.ts',
  'a1-river-came-back.ts',
  'a1-first-time-voting.ts',
  'a1-stopped-watching-news.ts',
  'a2-couldnt-sleep-from-news.ts',
  'a2-great-grandmother-teacher.ts',
  'b1-protest-outside-office.ts',
  'b1plus-voted-differently.ts',
  'b1plus-thirty-years-wall.ts',
  'b2-city-said-no-airbnb.ts',
  'b2-climate-strike-worked.ts',
  'b2plus-generation-fewer-kids.ts',
  'b2plus-pandemic-schools.ts',
  'c1-nations-apologised-late.ts',
  'c1-who-gets-to-call-refugee.ts',
  'c1-thirty-years-after-rwanda.ts',
];
const DIR = 'src/lib/data/friendlistenings';
const APPLY = process.argv.includes('--write');
const LETTERS = ['a', 'b', 'c', 'd'];

// ─── Seeded shuffle ───────────────────────────────────────────
// Mulberry32 — deterministic PRNG. Seed derived from (lessonFile + mcqId).
function mulberry32(seed) {
  return function () {
    seed = (seed + 0x6D2B79F5) | 0;
    let t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function hashStr(s) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function seededShuffle(arr, seed) {
  const rand = mulberry32(seed);
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ─── MCQ block scanner + rewriter ─────────────────────────────
// We scan for `kind: 'mcq'` openings, then walk a brace counter forward
// until the matching `}` that ends the MCQ object literal. Inside that
// slice we regex-extract options and correct, shuffle, rewrite.
function processFile(filepath) {
  const original = readFileSync(filepath, 'utf8');
  const file = basename(filepath);
  let out = '';
  let cursor = 0;
  let mcqCount = 0;
  let movedCount = 0;
  let explainFlagCount = 0;

  while (cursor < original.length) {
    const openIdx = original.indexOf("kind: 'mcq'", cursor);
    if (openIdx < 0) { out += original.slice(cursor); break; }

    // Walk BACKWARD from openIdx to find the opening '{' of this object.
    let objStart = openIdx;
    while (objStart > 0 && original[objStart] !== '{') objStart--;

    // Walk FORWARD from objStart, counting braces, to find the matching '}'.
    let depth = 0;
    let i = objStart;
    while (i < original.length) {
      const ch = original[i];
      if (ch === '{') depth++;
      else if (ch === '}') { depth--; if (depth === 0) { i++; break; } }
      // Skip string contents so braces inside strings don't throw the counter.
      else if (ch === "'" || ch === '"') {
        const q = ch;
        i++;
        while (i < original.length && original[i] !== q) {
          if (original[i] === '\\') i++;
          i++;
        }
      }
      i++;
    }
    const objEnd = i;
    const block = original.slice(objStart, objEnd);

    // Emit everything up to this block verbatim.
    out += original.slice(cursor, objStart);

    // ── Parse the MCQ ────────────────────────────────────────
    // Extract id (for seeding), correct, and the options array.
    const idM = block.match(/\bid:\s*'([^']+)'/);
    const correctM = block.match(/\bcorrect:\s*'([abcd])'/);
    // Options come as `options: [ ... ]`. We find the opening '[' and
    // walk brackets to find the matching ']'.
    const optKeyIdx = block.indexOf('options:');
    let optStart = optKeyIdx >= 0 ? block.indexOf('[', optKeyIdx) : -1;
    let optEnd = -1;
    if (optStart >= 0) {
      let d = 0;
      for (let k = optStart; k < block.length; k++) {
        const ch = block[k];
        if (ch === '[') d++;
        else if (ch === ']') { d--; if (d === 0) { optEnd = k + 1; break; } }
        else if (ch === "'" || ch === '"') {
          const q = ch; k++;
          while (k < block.length && block[k] !== q) { if (block[k] === '\\') k++; k++; }
        }
      }
    }

    if (!idM || !correctM || optStart < 0 || optEnd < 0) {
      // Something didn't parse — leave the block untouched.
      out += block;
      cursor = objEnd;
      continue;
    }

    const mcqId = idM[1];
    const correctLetter = correctM[1];
    const optionsText = block.slice(optStart + 1, optEnd - 1); // contents inside [ ]

    // Each option is like `{ id: 'a', text: '…' }`. Scan each `{ … }`.
    const optObjs = [];
    {
      let k = 0;
      while (k < optionsText.length) {
        // Skip to '{'
        while (k < optionsText.length && optionsText[k] !== '{') k++;
        if (k >= optionsText.length) break;
        const start = k;
        let d = 0;
        for (; k < optionsText.length; k++) {
          const ch = optionsText[k];
          if (ch === '{') d++;
          else if (ch === '}') { d--; if (d === 0) { k++; break; } }
          else if (ch === "'" || ch === '"') {
            const q = ch; k++;
            while (k < optionsText.length && optionsText[k] !== q) { if (optionsText[k] === '\\') k++; k++; }
          }
        }
        const raw = optionsText.slice(start, k);
        const idm = raw.match(/\bid:\s*'([abcd])'/);
        if (idm) optObjs.push({ letter: idm[1], raw });
      }
    }
    const n = optObjs.length;
    if (n < 2) { out += block; cursor = objEnd; continue; }

    // ── Shuffle ──────────────────────────────────────────────
    // Seed = file + id (+ optional salt from the balance-retry loop).
    // Still deterministic for a given (file, id, salt) triple.
    const salt = globalThis.__mcqSalt || '';
    const seed = hashStr(file + ':' + mcqId + salt);
    const shuffled = seededShuffle(optObjs, seed);
    // Rewrite each option's `id: 'X'` to its new slot letter.
    const newOptRaws = shuffled.map((o, idx) => {
      const newLetter = LETTERS[idx];
      return o.raw.replace(/\bid:\s*'[abcd]'/, `id: '${newLetter}'`);
    });

    // Find new correct letter: locate the originally-correct option's
    // new position by matching on its original text (first text:'…').
    const origCorrect = optObjs.find(o => o.letter === correctLetter);
    const newCorrectIdx = shuffled.indexOf(origCorrect);
    const newCorrectLetter = LETTERS[newCorrectIdx];

    // ── Rewrite the block ────────────────────────────────────
    // Rebuild the options array text. Preserve the leading newline/
    // indent pattern we observed before the first option.
    const indentMatch = optionsText.match(/^(\s*)/);
    const indent = indentMatch ? indentMatch[1] : '\n            ';
    const joined = newOptRaws.join(',\n' + indent.replace(/^\n?/, ''));
    const newOptionsText = indent + joined + '\n          ';

    let rebuilt = block.slice(0, optStart + 1) + newOptionsText + block.slice(optEnd - 1);
    // Update `correct`.
    rebuilt = rebuilt.replace(/\bcorrect:\s*'[abcd]'/, `correct: '${newCorrectLetter}'`);

    mcqCount++;
    if (newCorrectLetter !== correctLetter) movedCount++;

    // Flag if explain references "option a/b/c/d" by letter — needs
    // manual review (very uncommon in this codebase).
    const expl = rebuilt.match(/\bexplain:\s*'([^'\\]*(?:\\.[^'\\]*)*)'/);
    if (expl && /\boption\s+[abcd]\b|\banswer\s+[abcd]\b/i.test(expl[1])) {
      explainFlagCount++;
      console.log(`  ⚠ ${file}  mcq=${mcqId}  explain references a letter — manual review`);
    }

    out += rebuilt;
    cursor = objEnd;
  }

  const changed = out !== original;
  return { file, mcqCount, movedCount, explainFlagCount, changed, out };
}

// ─── Balance checker ──────────────────────────────────────────
// Count correct-answer slots in a file's rewritten source. Returns
// the maximum share (0-1) at a single slot.
function balanceMaxPct(src) {
  const re = /kind:\s*'mcq'[\s\S]*?correct:\s*'([abcd])'/g;
  const count = { a: 0, b: 0, c: 0, d: 0 };
  let m;
  while ((m = re.exec(src)) !== null) count[m[1]]++;
  const total = count.a + count.b + count.c + count.d;
  if (total === 0) return 0;
  const max = Math.max(count.a, count.b, count.c, count.d);
  return max / total;
}

// ─── Main ──────────────────────────────────────────────────────
// Per lesson, retry with incremental salts until the max slot is ≤50%.
// Hard cap at 32 attempts to avoid pathological loops on tiny MCQ sets.

const ORIG_HASH = hashStr;
let totalMcq = 0, totalMoved = 0, totalFlags = 0, totalRetries = 0;
for (const f of LESSONS) {
  const filepath = join(DIR, f);
  let best = null;
  let bestMax = Infinity;
  for (let salt = 0; salt < 32; salt++) {
    // Monkey-patch hashStr to add the salt — purely functional, no state.
    const saltSuffix = salt === 0 ? '' : `#salt-${salt}`;
    globalThis.__mcqSalt = saltSuffix;
    const r = processFile(filepath);
    const maxPct = balanceMaxPct(r.out);
    if (maxPct <= 0.5) { best = r; bestMax = maxPct; totalRetries += salt; break; }
    if (maxPct < bestMax) { best = r; bestMax = maxPct; }
  }
  const { mcqCount, movedCount, explainFlagCount, changed, out } = best;
  totalMcq += mcqCount;
  totalMoved += movedCount;
  totalFlags += explainFlagCount;
  const tag = changed ? (APPLY ? '✓' : '·') : '=';
  const flag = bestMax > 0.5 ? '⚠' : ' ';
  console.log(`${tag} ${flag} ${f.padEnd(42)} mcqs=${mcqCount}  moved=${movedCount}  top=${(bestMax * 100).toFixed(0)}%`);
  if (APPLY && changed) writeFileSync(filepath, out);
}
console.log(`\ntotal MCQs scanned: ${totalMcq}  · moved: ${totalMoved}  · retries: ${totalRetries}  · explain-flags: ${totalFlags}`);
if (!APPLY) console.log('(dry-run — pass --write to apply)');
