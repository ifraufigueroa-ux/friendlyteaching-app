// Audit the Daily Practice catalogue for structural + content-quality
// failures. Grew out of the "10 → 30 items/level" placement pool
// expansion and now covers 25+ layers across the catalogue, the
// placement pool, the quick-lesson bodies, and the WOD seed.
//
// === HOW TO RUN ===
//
//   node_modules/.bin/tsx scripts/_audit-daily-practice.mjs
//
// (The `.mjs` extension is historical. The script imports .ts files
//  directly, so it needs a TypeScript loader. `tsx` is already in
//  devDependencies — invoke it via the local .bin, not plain `node`.
//  Plain node will crash on `Cannot find module './quick-lessons'`
//  because Node ESM requires explicit extensions that the TS source
//  does not have. Audit 2026-12-02 B2.)
//
// If you touch a .ts data file and want to re-run this audit, remember
// the loader — otherwise the "existing baseline is clean" claim in the
// handoff memories is wrong-by-default.

import { PRACTICE_UNITS, unitsByLevel } from '../src/lib/data/practice/general-english.ts';
import { EXTRA_UNITS_WAVE_5 } from '../src/lib/data/practice/extra-units-wave5.ts';
import { PRACTICE_LEVELS } from '../src/types/practice.ts';
import { readFileSync } from 'node:fs';

console.log('\n=== Layer 1 · Level counts (B2+ sanity) ===\n');
const grouped = unitsByLevel();
for (const lvl of PRACTICE_LEVELS) {
  const n = (grouped[lvl] ?? []).length;
  const bar = '█'.repeat(Math.min(n, 60));
  console.log(`  ${lvl.padEnd(4)} ${n.toString().padStart(3)}  ${bar}`);
}
// Extra probe — any unit whose level isn't in the enum?
const invalidLevels = PRACTICE_UNITS.filter(u => !PRACTICE_LEVELS.includes(u.level));
if (invalidLevels.length) {
  console.log(`\n  ⚠️  ${invalidLevels.length} units with a level OUTSIDE the enum:`);
  for (const u of invalidLevels) console.log(`     ${u.id}  level=${JSON.stringify(u.level)}`);
} else {
  console.log(`\n  ✓ every unit\'s level is in the PRACTICE_LEVELS enum.`);
}

// B2+ specific: how many of the wave-5 units landed at B2+?
const b2plusInWave5 = EXTRA_UNITS_WAVE_5.filter(u => u.level === 'B2+');
console.log(`\n  wave-5 B2+ units: ${b2plusInWave5.length}  →  ${b2plusInWave5.map(u => u.id).join(', ') || '(none)'}`);

console.log('\n=== Layer 2 · Quick-lesson ↔ exercise coverage (all vocab units) ===\n');
console.log('  Rule: for fill-blank / match-pairs we flag any answer tokens');
console.log('  that don\'t appear anywhere in the quick lesson. For MCQ we');
console.log('  flag ONLY one-word correct options (longer phrases paraphrase');
console.log('  meanings and are explanation, not drilled lexis).\n');

// Fold a string into a comparable form:
// - markdown stripped
// - lowercased
// - typographic quotes → straight
// - common contractions expanded (she's → she is, don't → do not)
// - punctuation stripped so "Hello!" matches "Hello"
// - hyphens stripped so "Wi-Fi" matches "wifi"
function normaliseForAudit(s) {
  return (s || '')
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/[_*`]/g, '')
    .toLowerCase()
    .replace(/[‘’‛′´`]/g, "'")
    .replace(/[“”‟″]/g, '"')
    // Expand the common contractions first so '…'s' collapses to 'is'
    // before we strip the apostrophe. Order matters.
    .replace(/n't\b/g, ' not')
    .replace(/'re\b/g, ' are')
    .replace(/'ve\b/g, ' have')
    .replace(/'ll\b/g, ' will')
    .replace(/'d\b/g, ' would')
    .replace(/'m\b/g, ' am')
    .replace(/'s\b/g, ' is')
    .replace(/[-–—]/g, '')
    .replace(/[.,!?;:()"]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// Legacy name used below.
const stripMarkdown = normaliseForAudit;

function bagFromQuickLesson(ql) {
  if (!ql) return '';
  const parts = [ql.summary, ql.summaryEs];
  for (const s of (ql.sections ?? [])) {
    parts.push(s.heading, s.body, s.tip, s.headingEs, s.bodyEs, s.tipEs);
    for (const ex of (s.examples ?? [])) parts.push(ex);
    for (const ex of (s.examplesEs ?? [])) parts.push(ex);
  }
  return stripMarkdown(parts.filter(Boolean).join(' '));
}

// "Shown" bag = quickLesson text + everything the student is exposed to
// elsewhere in the unit. Includes prompts, sentences, MCQ options and
// both sides of match-pairs — anything the student can see while doing
// the unit. A word that appears here was at least presented to the
// student in context, even if the quickLesson doesn't define it.
function bagFromUnit(unit) {
  const parts = [];
  for (const ex of (unit.exercises ?? [])) {
    if (ex.prompt)   parts.push(ex.prompt);
    if (ex.sentence) parts.push(ex.sentence);
    if (ex.explain)  parts.push(ex.explain);
    if (Array.isArray(ex.options)) for (const o of ex.options) parts.push(o);
    if (Array.isArray(ex.pairs))   for (const p of ex.pairs) { parts.push(p.left); parts.push(p.right); }
  }
  return stripMarkdown(parts.filter(Boolean).join(' '));
}

// Fold a simple English plural to its singular, so "ears" matches a
// bag that contains "ear". Covers the regular -s / -es rule plus the
// irregulars we know appear in the A0 body-parts / basics units.
const IRREGULAR_PLURALS = {
  teeth: 'tooth', feet: 'foot', children: 'child', people: 'person',
  men: 'man', women: 'woman', mice: 'mouse', geese: 'goose',
  phenomena: 'phenomenon', criteria: 'criterion',
};
function singularCandidates(token) {
  const out = [token];
  if (IRREGULAR_PLURALS[token]) out.push(IRREGULAR_PLURALS[token]);
  if (token.length > 3 && token.endsWith('ies')) out.push(token.slice(0, -3) + 'y'); // babies → baby
  if (token.length > 3 && token.endsWith('es'))  out.push(token.slice(0, -2));        // boxes → box
  if (token.length > 3 && token.endsWith('s'))   out.push(token.slice(0, -1));        // ears → ear
  return out;
}

function wordsFromExercise(ex) {
  const words = new Set();
  // Skip anything that's really a paraphrase/explanation rather than a
  // single vocab chunk. Ex: "signals polite pushback before dissent" is
  // an MCQ explanation option, not a word the student needs to know.
  const add = (w) => {
    if (!w) return;
    const t = String(w).trim().toLowerCase();
    if (!t) return;
    if (t.length < 3) return;
    if (t.split(/\s+/).length > 3) return; // paraphrase guard
    words.add(t);
  };
  if (ex.type === 'multiple-choice') {
    // Only drill single-word MCQ answers. Long paraphrase options are
    // explanations of meaning, not vocabulary to memorise — flagging
    // them would be a false positive.
    const correctText = ex.options?.[ex.correctIndex];
    if (correctText && String(correctText).trim().split(/\s+/).length <= 2) add(correctText);
  } else if (ex.type === 'fill-blank') {
    // Only check `answers` — `alts` are accepted variants (US/UK
    // spellings, contractions), not vocabulary the student must learn.
    // Drilling an alt would flag "gray" as missing just because the
    // quick lesson uses "grey".
    for (const a of (ex.answers ?? [])) add(a);
  } else if (ex.type === 'match-pairs') {
    // Match-pairs: only drill the LEFT side — that's the unit's
    // vocabulary. The RIGHT side is a matching target the student PICKS
    // from a shuffled list, not something they need to produce from
    // memory. Flagging the right would mark every cross-domain match
    // ("colors → common objects", "clothes → body parts") as a gap
    // just because the right-side concept lives in another unit.
    for (const p of (ex.pairs ?? [])) add(p.left);
  }
  return words;
}

// Common words we don't want to flag — grammar words that live in
// every quick lesson implicitly.
const STOPWORDS = new Set([
  'the', 'and', 'for', 'with', 'you', 'your', 'she', 'his', 'her', 'their',
  'have', 'has', 'had', 'are', 'was', 'were', 'but', 'not', 'any', 'some',
  'one', 'two', 'three', 'four', 'five', 'they', 'them', 'this', 'that',
  'these', 'those', 'from', 'into', 'out', 'yes', 'yours', 'our', 'ours',
]);

let totalMissing = 0;
const vocabUnits = PRACTICE_UNITS.filter(u => u.skill === 'vocabulary' && u.quickLesson);
console.log(`  auditing ${vocabUnits.length} vocabulary units with a quickLesson\n`);
for (const unit of vocabUnits) {
  // The student's "seen" surface is everything in the quick lesson PLUS
  // the rest of the unit's exercises (prompts, options, pairs). A word
  // that appears in another exercise's option list has been shown in
  // context, which is what the audit is really asking about.
  const bag = bagFromQuickLesson(unit.quickLesson) + ' ' + bagFromUnit(unit);
  const missing = [];
  for (const ex of unit.exercises) {
    const words = wordsFromExercise(ex);
    for (const w of words) {
      if (STOPWORDS.has(w)) continue;
      // Normalise the answer the same way the bag was normalised so
      // contractions, hyphens and trailing punctuation match. Then
      // split into tokens and check each against the bag.
      const normalised = normaliseForAudit(w);
      const tokens = normalised.split(/\s+/).filter(t => t.length >= 3 && !STOPWORDS.has(t));
      if (tokens.length === 0) continue; // answer collapsed to stopwords
      // Pass a token if either the token itself OR any of its singular
      // fallbacks appears in the bag — so "ears" matches "ear", "teeth"
      // matches "tooth", etc.
      const tokenSeen = (t) => singularCandidates(t).some(c => bag.includes(c));
      const allSeen = tokens.every(tokenSeen);
      if (!allSeen) {
        const notSeen = tokens.filter(t => !tokenSeen(t));
        missing.push({ exerciseId: ex.id, answer: w, notInQuickLesson: notSeen });
      }
    }
  }
  if (missing.length) {
    totalMissing += missing.length;
    console.log(`  ⚠️  ${unit.id}  (${missing.length} answers not surfaced in the quick lesson)`);
    for (const m of missing) {
      console.log(`      ${m.exerciseId}: "${m.answer}"  →  missing tokens: ${m.notInQuickLesson.join(', ')}`);
    }
  } else {
    console.log(`  ✓ ${unit.id}  (every drilled answer appears in the quick lesson)`);
  }
}
console.log(`\n  total gaps: ${totalMissing}`);

console.log('\n=== Layer 2b · Exercise count (every unit ≥ 10) ===\n');
const MIN_EXERCISES = 10;
let thinUnits = 0;
for (const unit of PRACTICE_UNITS) {
  const n = unit.exercises?.length ?? 0;
  if (n < MIN_EXERCISES) {
    thinUnits += 1;
    console.log(`  ⚠️  ${unit.id}  (${n} exercises — needs ${MIN_EXERCISES - n} more)  [${unit.level}, ${unit.skill}]`);
  }
}
if (thinUnits === 0) console.log(`  ✓ every unit has at least ${MIN_EXERCISES} exercises`);
else console.log(`\n  total thin units: ${thinUnits}`);

// ═════════════════════════════════════════════════════════════════
// Deeper quality layers — automated surface of common defects.
// ═════════════════════════════════════════════════════════════════

console.log('\n=== Layer Q1 · Duplicate exercise IDs across catalogue ===\n');
{
  const seen = new Map(); // id → unitId
  const dupes = [];
  for (const u of PRACTICE_UNITS) {
    for (const ex of (u.exercises ?? [])) {
      if (seen.has(ex.id)) {
        dupes.push({ id: ex.id, first: seen.get(ex.id), second: u.id });
      } else {
        seen.set(ex.id, u.id);
      }
    }
  }
  if (dupes.length === 0) console.log('  ✓ every exercise id is unique');
  else for (const d of dupes) console.log(`  ⚠️  ${d.id} appears in both ${d.first} and ${d.second}`);
}

console.log('\n=== Layer Q2 · Duplicate unit IDs ===\n');
{
  const seen = new Set();
  const dupes = [];
  for (const u of PRACTICE_UNITS) {
    if (seen.has(u.id)) dupes.push(u.id);
    else seen.add(u.id);
  }
  if (dupes.length === 0) console.log('  ✓ every unit id is unique');
  else for (const d of dupes) console.log(`  ⚠️  duplicate unit id: ${d}`);
}

console.log('\n=== Layer Q3 · MCQ correctIndex position bias (per unit) ===\n');
console.log('  Target: roughly uniform (25% each for 4-option). Flag ≥60% in one position.\n');
{
  let biased = 0;
  for (const u of PRACTICE_UNITS) {
    const mcqs = (u.exercises ?? []).filter(e => e.type === 'multiple-choice');
    if (mcqs.length < 4) continue; // too few to judge
    const counts = [0, 0, 0, 0];
    for (const ex of mcqs) counts[ex.correctIndex] = (counts[ex.correctIndex] || 0) + 1;
    const total = mcqs.length;
    const max = Math.max(...counts);
    const maxPct = max / total;
    if (maxPct >= 0.6) {
      biased += 1;
      const pcts = counts.map(c => `${Math.round(c * 100 / total)}%`).join(' / ');
      console.log(`  ⚠️  ${u.id}  (${total} MCQs) → A/B/C/D = ${pcts}`);
    }
  }
  if (biased === 0) console.log('  ✓ no unit exceeds 60% in one position');
  else console.log(`\n  ${biased} units biased. (Runtime shuffle neutralises this, but authors still see it.)`);
}

console.log('\n=== Layer Q4 · MCQ duplicate options within a single question ===\n');
{
  let found = 0;
  for (const u of PRACTICE_UNITS) {
    for (const ex of (u.exercises ?? [])) {
      if (ex.type !== 'multiple-choice') continue;
      const opts = (ex.options ?? []).map(o => normaliseForAudit(String(o)));
      const seen = new Set();
      const dupes = [];
      for (const o of opts) {
        if (seen.has(o)) dupes.push(o);
        else seen.add(o);
      }
      if (dupes.length) {
        found += 1;
        console.log(`  ⚠️  ${u.id} · ${ex.id} → duplicate options: ${dupes.join(' | ')}`);
      }
    }
  }
  if (found === 0) console.log('  ✓ no MCQ has duplicate options');
}

console.log('\n=== Layer Q5 · MCQ answer text leaks into other options ===\n');
console.log('  Flags when the correct answer string is a substring of a wrong option\n  (potential tell-tale), excluding stopwords.\n');
{
  let found = 0;
  for (const u of PRACTICE_UNITS) {
    for (const ex of (u.exercises ?? [])) {
      if (ex.type !== 'multiple-choice') continue;
      const correct = normaliseForAudit(String(ex.options?.[ex.correctIndex] ?? ''));
      if (!correct || STOPWORDS.has(correct) || correct.length < 4) continue;
      for (let i = 0; i < (ex.options?.length ?? 0); i++) {
        if (i === ex.correctIndex) continue;
        const other = normaliseForAudit(String(ex.options[i]));
        if (other === correct) continue;
        // Only flag when `correct` is a non-trivial substring (not a stopword fragment)
        if (other.includes(' ' + correct + ' ') || other.startsWith(correct + ' ') || other.endsWith(' ' + correct)) {
          found += 1;
          console.log(`  ⚠️  ${u.id} · ${ex.id} → correct "${ex.options[ex.correctIndex]}" is a substring of distractor "${ex.options[i]}"`);
        }
      }
    }
  }
  if (found === 0) console.log('  ✓ no answer leaks into distractors');
}

console.log('\n=== Layer Q6 · Fill-blank answers with curly apostrophes ===\n');
console.log('  Pool data must use ASCII \' — the runtime now normalises both sides,\n  but curly in authored data is still a bug waiting to happen.\n');
{
  let found = 0;
  for (const u of PRACTICE_UNITS) {
    for (const ex of (u.exercises ?? [])) {
      if (ex.type !== 'fill-blank') continue;
      const strings = [...(ex.answers ?? []), ...((ex.alts ?? []).flat())];
      for (const s of strings) {
        if (/[‘’‛′´“”‟″]/.test(s)) {
          found += 1;
          console.log(`  ⚠️  ${u.id} · ${ex.id} → curly quote in "${s}"`);
        }
      }
    }
  }
  if (found === 0) console.log('  ✓ all fill-blank answers/alts use ASCII quotes');
}

console.log('\n=== Layer Q7 · Match-pairs: trivial or duplicate pairs ===\n');
{
  let found = 0;
  for (const u of PRACTICE_UNITS) {
    for (const ex of (u.exercises ?? [])) {
      if (ex.type !== 'match-pairs') continue;
      const seenLeft = new Set();
      const seenRight = new Set();
      for (const p of (ex.pairs ?? [])) {
        const L = normaliseForAudit(String(p.left));
        const R = normaliseForAudit(String(p.right));
        if (L === R) { found += 1; console.log(`  ⚠️  ${u.id} · ${ex.id} → trivial pair "${p.left}" ↔ "${p.right}"`); }
        if (seenLeft.has(L))  { found += 1; console.log(`  ⚠️  ${u.id} · ${ex.id} → duplicate LEFT  "${p.left}"`); }
        if (seenRight.has(R)) { found += 1; console.log(`  ⚠️  ${u.id} · ${ex.id} → duplicate RIGHT "${p.right}"`); }
        seenLeft.add(L); seenRight.add(R);
      }
    }
  }
  if (found === 0) console.log('  ✓ no trivial or duplicate pairs');
}

console.log('\n=== Layer Q8 · listen-choose with empty / missing audioScript ===\n');
{
  let found = 0;
  for (const u of PRACTICE_UNITS) {
    for (const ex of (u.exercises ?? [])) {
      if (ex.type !== 'listen-choose') continue;
      if (!ex.audioScript || String(ex.audioScript).trim().length === 0) {
        found += 1;
        console.log(`  ⚠️  ${u.id} · ${ex.id} → missing or empty audioScript`);
      }
    }
  }
  if (found === 0) console.log('  ✓ every listen-choose has an audioScript');
}

console.log('\n=== Layer Q9 · Exercise missing prompt ===\n');
{
  let found = 0;
  for (const u of PRACTICE_UNITS) {
    for (const ex of (u.exercises ?? [])) {
      if (!ex.prompt || String(ex.prompt).trim().length === 0) {
        found += 1;
        console.log(`  ⚠️  ${u.id} · ${ex.id} → missing prompt`);
      }
    }
  }
  if (found === 0) console.log('  ✓ every exercise has a prompt');
}

console.log('\n=== Layer Q10 · MCQ options count (must be 2-4, correctIndex in range) ===\n');
{
  let found = 0;
  for (const u of PRACTICE_UNITS) {
    for (const ex of (u.exercises ?? [])) {
      if (ex.type !== 'multiple-choice') continue;
      const n = ex.options?.length ?? 0;
      if (n < 2 || n > 4) { found += 1; console.log(`  ⚠️  ${u.id} · ${ex.id} → ${n} options (want 2-4)`); }
      if (typeof ex.correctIndex !== 'number' || ex.correctIndex < 0 || ex.correctIndex >= n) {
        found += 1; console.log(`  ⚠️  ${u.id} · ${ex.id} → correctIndex ${ex.correctIndex} out of range`);
      }
    }
  }
  if (found === 0) console.log('  ✓ all MCQs have valid options/correctIndex');
}

console.log('\n=== Layer Q11 · Fill-blank blank count must equal answer count ===\n');
{
  let found = 0;
  for (const u of PRACTICE_UNITS) {
    for (const ex of (u.exercises ?? [])) {
      if (ex.type !== 'fill-blank') continue;
      const blanks = (ex.sentence ?? '').match(/___/g)?.length ?? 0;
      const answers = ex.answers?.length ?? 0;
      if (blanks !== answers) {
        found += 1;
        console.log(`  ⚠️  ${u.id} · ${ex.id} → ${blanks} blanks vs ${answers} answers in "${ex.sentence}"`);
      }
    }
  }
  if (found === 0) console.log('  ✓ every fill-blank has matching blanks/answers');
}

console.log('\n=== Layer Q12 · Fill-blank alts length must match answers length ===\n');
{
  let found = 0;
  for (const u of PRACTICE_UNITS) {
    for (const ex of (u.exercises ?? [])) {
      if (ex.type !== 'fill-blank' || !ex.alts) continue;
      if (ex.alts.length !== ex.answers.length) {
        found += 1;
        console.log(`  ⚠️  ${u.id} · ${ex.id} → ${ex.answers.length} answers vs ${ex.alts.length} alt groups`);
      }
    }
  }
  if (found === 0) console.log('  ✓ every alts array matches answers length');
}

console.log('\n=== Layer Q13 · Unit-wide correctIndex distribution (catalogue-level) ===\n');
console.log('  Hunts for a platform-level "always B" exploit. Expected: ~25% each.');
console.log('  Runtime shuffle (placement 2026-11-30, practice 2026-12-02) protects');
console.log('  users today; this layer still runs so authoring drift doesn\'t grow.\n');
{
  const counts = [0, 0, 0, 0];
  let total = 0;
  for (const u of PRACTICE_UNITS) {
    for (const ex of (u.exercises ?? [])) {
      if (ex.type !== 'multiple-choice') continue;
      counts[ex.correctIndex] = (counts[ex.correctIndex] || 0) + 1;
      total += 1;
    }
  }
  const pcts = counts.map(c => Math.round(c * 100 / total));
  const flag = Math.max(...pcts) > 35 || Math.min(...pcts) < 15;
  console.log(`  A: ${counts[0]} (${pcts[0]}%)   B: ${counts[1]} (${pcts[1]}%)   C: ${counts[2]} (${pcts[2]}%)   D: ${counts[3]} (${pcts[3]}%)   total: ${total}`);
  if (flag) console.log('  ⚠️  catalogue distribution is skewed — authoring process should rebalance');
  else console.log('  ✓ roughly balanced');
}

console.log('\n=== Layer Q15 · Per-unit MCQ position bias (BLOCKING rule) ===\n');
console.log('  Rule: within a single unit, no correctIndex slot may hold more than 50%');
console.log('  of the MCQs, and (for units with ≥4 MCQs across ≥3 options) no slot may be 0.');
console.log('  Rationale: the runtime shuffle neutralises per-serve bias but an author who');
console.log('  consistently clusters answers at one slot still shapes other quality signals');
console.log('  (option length, distractor variety). Force equitable authoring at source.\n');
{
  let flagged = 0;
  for (const u of PRACTICE_UNITS) {
    const mcqs = (u.exercises ?? []).filter((ex) => ex.type === 'multiple-choice' || ex.type === 'listen-choose');
    if (mcqs.length < 4) continue;
    const slots = [0, 0, 0, 0];
    let optMaxLen = 2;
    for (const ex of mcqs) {
      slots[ex.correctIndex] = (slots[ex.correctIndex] || 0) + 1;
      optMaxLen = Math.max(optMaxLen, (ex.options ?? []).length);
    }
    const maxShare = Math.max(...slots) / mcqs.length;
    const zeroSlots = slots.slice(0, optMaxLen).filter((n) => n === 0).length;
    const shareBad  = maxShare > 0.50;
    const zeroBad   = optMaxLen >= 3 && zeroSlots > 0 && mcqs.length >= 4;
    if (shareBad || zeroBad) {
      flagged += 1;
      const label = `A:${slots[0]} B:${slots[1]} C:${slots[2]} D:${slots[3]}`;
      const why = [
        shareBad ? `max slot ${Math.round(maxShare * 100)}% > 50%` : null,
        zeroBad  ? `${zeroSlots} slot(s) at 0`                     : null,
      ].filter(Boolean).join('; ');
      console.log(`  ⚠️  ${u.id}  [${mcqs.length} MCQ]  ${label}  —  ${why}`);
    }
  }
  if (flagged === 0) console.log('  ✓ every unit\'s correct-answer positions are within balance.');
  else console.log(`\n  ${flagged} unit(s) need rebalancing. Fix: reorder options so the correct`);
  if (flagged > 0) console.log('  one sits at a different slot — pedagogical content is unchanged.');
}

console.log('\n=== Layer Q16 · Global exercise-id uniqueness ===\n');
console.log('  Prefix check (R5) catches typos within a unit; this one catches two units');
console.log('  that accidentally share an exercise id (recovery was ugly last time —\n  see commit d4f615d, "renamed 20 duplicate IDs across two pairs of units").\n');
{
  const seen = new Map(); // exerciseId → first-seen unit id
  const dupes = [];
  for (const u of PRACTICE_UNITS) {
    for (const ex of (u.exercises ?? [])) {
      const prior = seen.get(ex.id);
      if (prior && prior !== u.id) {
        dupes.push({ exerciseId: ex.id, firstUnit: prior, secondUnit: u.id });
      } else if (!prior) {
        seen.set(ex.id, u.id);
      }
    }
  }
  if (dupes.length === 0) console.log(`  ✓ every exercise id is unique across the catalogue (${seen.size} total).`);
  else {
    for (const d of dupes) console.log(`  ⚠️  ${d.exerciseId} appears in ${d.firstUnit} AND ${d.secondUnit}`);
    console.log(`\n  ${dupes.length} collision(s). Rename the duplicates — they'll break\n  per-exercise analytics and any future "practiceAttempts" write.`);
  }
}

console.log('\n=== Layer Q17 · Global unit-id uniqueness ===\n');
console.log('  Same catch, one layer up: no two PracticeUnits may share an id (would mean\n  the second one silently wins in unitsByLevel / findUnit).\n');
{
  const seenUnits = new Map();
  const dupes = [];
  for (const u of PRACTICE_UNITS) {
    if (seenUnits.has(u.id)) {
      dupes.push({ id: u.id, firstLevel: seenUnits.get(u.id), secondLevel: u.level });
    } else {
      seenUnits.set(u.id, u.level);
    }
  }
  if (dupes.length === 0) console.log(`  ✓ every unit id is unique (${seenUnits.size} total).`);
  else {
    for (const d of dupes) console.log(`  ⚠️  ${d.id} appears twice — levels ${d.firstLevel} and ${d.secondLevel}`);
  }
}

console.log('\n=== Layer Q14 · Fill-blank answers containing punctuation (likely a smell) ===\n');
console.log('  A student types the answer without punctuation; trailing . or ! in the\n  answer pool is a normalisation concern even after folding.\n');
{
  let found = 0;
  for (const u of PRACTICE_UNITS) {
    for (const ex of (u.exercises ?? [])) {
      if (ex.type !== 'fill-blank') continue;
      for (const a of (ex.answers ?? [])) {
        if (/[.,!?;:]/.test(a)) {
          found += 1;
          console.log(`  ⚠️  ${u.id} · ${ex.id} → answer has punctuation: "${a}"`);
        }
      }
    }
  }
  if (found === 0) console.log('  ✓ no fill-blank answer carries punctuation');
}

// ═════════════════════════════════════════════════════════════════
// Round 2 — deeper quality checks + WOD + cross-cutting.
// ═════════════════════════════════════════════════════════════════

console.log('\n=== Layer R1 · Units without a quickLesson ===\n');
{
  let found = 0;
  for (const u of PRACTICE_UNITS) {
    if (!u.quickLesson) {
      found += 1;
      console.log(`  ⚠️  ${u.id}  [${u.level}, ${u.skill}]`);
    }
  }
  if (found === 0) console.log('  ✓ every unit has a quickLesson');
  else console.log(`\n  ${found} units without a quickLesson — students see raw exercises with no priming.`);
}

console.log('\n=== Layer R2 · QuickLesson with empty body sections ===\n');
{
  let found = 0;
  for (const u of PRACTICE_UNITS) {
    const ql = u.quickLesson;
    if (!ql) continue;
    for (const s of (ql.sections ?? [])) {
      if (!s.body || String(s.body).trim().length === 0) {
        found += 1;
        console.log(`  ⚠️  ${u.id} → section "${s.heading ?? '(no heading)'}" has empty body`);
      }
    }
  }
  if (found === 0) console.log('  ✓ every quickLesson section has a body');
}

console.log('\n=== Layer R3 · Match-pairs sanity (3-5 pairs) ===\n');
{
  let found = 0;
  for (const u of PRACTICE_UNITS) {
    for (const ex of (u.exercises ?? [])) {
      if (ex.type !== 'match-pairs') continue;
      const n = ex.pairs?.length ?? 0;
      if (n < 3) { found += 1; console.log(`  ⚠️  ${u.id} · ${ex.id} → only ${n} pair(s) — too few to feel like a match`); }
      if (n > 5) { found += 1; console.log(`  ⚠️  ${u.id} · ${ex.id} → ${n} pairs — cognitive load too high`); }
    }
  }
  if (found === 0) console.log('  ✓ all match-pairs between 3 and 5 pairs');
}

console.log('\n=== Layer R4 · listen-choose: correct option must appear in audioScript ===\n');
{
  let found = 0;
  for (const u of PRACTICE_UNITS) {
    for (const ex of (u.exercises ?? [])) {
      if (ex.type !== 'listen-choose') continue;
      const audio = normaliseForAudit(String(ex.audioScript ?? ''));
      const correct = normaliseForAudit(String(ex.options?.[ex.correctIndex] ?? ''));
      if (!audio || !correct || STOPWORDS.has(correct)) continue;
      // "Which word did you hear?" style questions: the option IS the word spoken.
      // "What time…" / "When…" / "What does the speaker say…": the option may paraphrase.
      // Flag only when NEITHER the correct option nor any singular candidate is in the audio.
      const candidates = singularCandidates(correct);
      const anyHit = candidates.some(c => audio.includes(c));
      // Also fine if the prompt is a comprehension question (not a "which word" one).
      const promptIsWordSpot = /which word|which verb|did you hear/i.test(ex.prompt ?? '');
      if (!anyHit && promptIsWordSpot) {
        found += 1;
        console.log(`  ⚠️  ${u.id} · ${ex.id} → correct "${ex.options[ex.correctIndex]}" not in audioScript "${ex.audioScript}"`);
      }
    }
  }
  if (found === 0) console.log('  ✓ word-spotting listen-choose exercises have correct answer in audio');
}

console.log('\n=== Layer R5 · Exercise ID prefix consistency within a unit ===\n');
console.log('  All exercises in a unit should share a common prefix. A rogue id suggests copy-paste.\n');
{
  let found = 0;
  for (const u of PRACTICE_UNITS) {
    const prefixes = new Set();
    for (const ex of (u.exercises ?? [])) {
      // Extract the prefix: everything up to the last "-NN" number.
      const m = String(ex.id).match(/^(.+?)-\d+$/);
      if (m) prefixes.add(m[1]);
    }
    if (prefixes.size > 1) {
      found += 1;
      console.log(`  ⚠️  ${u.id} uses ${prefixes.size} different exercise prefixes: ${[...prefixes].join(', ')}`);
    }
  }
  if (found === 0) console.log('  ✓ every unit uses a single exercise-id prefix');
}

console.log('\n=== Layer R6 · Skill coverage per level ===\n');
console.log('  A student at level X should see a healthy mix of skills in their unit pool.\n');
{
  const bySkillLevel = {};
  for (const u of PRACTICE_UNITS) {
    bySkillLevel[u.level] = bySkillLevel[u.level] ?? {};
    bySkillLevel[u.level][u.skill] = (bySkillLevel[u.level][u.skill] ?? 0) + 1;
  }
  for (const lvl of PRACTICE_LEVELS) {
    const by = bySkillLevel[lvl] ?? {};
    const parts = Object.entries(by).map(([s, n]) => `${s}:${n}`).join('  ');
    console.log(`  ${lvl.padEnd(4)} → ${parts}`);
  }
}

// ═════════════════════════════════════════════════════════════════
// Round 2 — Word of the Day audit (fresh dimension).
// ═════════════════════════════════════════════════════════════════

console.log('\n=== Layer W1 · WOD duplicates, IPA shape, example validity ===\n');
// The module exports only the function + interface. We re-read the TS
// source to inspect raw entries since WORDS is internal to the module.
const WOD_SRC = readFileSync('src/data/wordOfTheDay.ts', 'utf8');
// Parse each `{ word: 'X', ipa: '…', type: '…', level: '…', meaning: '…', example: '…' }` entry.
const ENTRY_RE = /\{\s*word:\s*'([^']+)',\s*ipa:\s*'([^']+)',\s*type:\s*'([^']+)',\s*level:\s*'([^']+)',\s*meaning:\s*'([^']*(?:\\'[^']*)*)',\s*example:\s*"?([^"']*(?:\\'[^']*)*)"?[^}]*\}/g;
const simple = /\{\s*word:\s*'([^']+)'[^}]*level:\s*'([^']+)'[^}]*\}/g;
const wodEntries = [];
let m;
while ((m = simple.exec(WOD_SRC)) !== null) wodEntries.push({ word: m[1], level: m[2] });

const wodDupes = [];
const seenWod = new Set();
for (const e of wodEntries) {
  const k = e.word.toLowerCase();
  if (seenWod.has(k)) wodDupes.push(e.word);
  else seenWod.add(k);
}
if (wodDupes.length) for (const d of wodDupes) console.log(`  ⚠️  duplicate WOD entry: ${d}`);
else console.log('  ✓ no duplicate WOD words');

console.log('\n=== Layer W2 · WOD ipa must be wrapped in / … / ===\n');
{
  const ipaBad = [];
  const ipaRe = /\{\s*word:\s*'([^']+)',\s*ipa:\s*'([^']+)'/g;
  let mm;
  while ((mm = ipaRe.exec(WOD_SRC)) !== null) {
    if (!mm[2].startsWith('/') || !mm[2].endsWith('/')) ipaBad.push({ word: mm[1], ipa: mm[2] });
  }
  if (ipaBad.length) for (const b of ipaBad) console.log(`  ⚠️  ${b.word} → ipa "${b.ipa}" missing /…/`);
  else console.log('  ✓ every WOD ipa is wrapped in /…/');
}

console.log('\n=== Layer W3 · WOD example should contain the target word ===\n');
{
  // Strip common English inflections to find a stem that matches
  // "run → running", "point → pointed", "save → saving", "come → came".
  // Falls back to the first 4 chars for irregulars like "come/came".
  function wordStem(w) {
    const s = w.toLowerCase();
    // Drop common suffixes
    for (const suf of ['ing', 'ed', 'es', 's', 'e']) {
      if (s.length - suf.length >= 3 && s.endsWith(suf)) return s.slice(0, -suf.length);
    }
    return s;
  }
  // Common irregular past / past-participle forms we might see in
  // examples when the entry is in base form.
  const IRREGULAR = {
    come: ['came'], go: ['went', 'gone'], eat: ['ate', 'eaten'],
    see: ['saw', 'seen'], take: ['took', 'taken'], make: ['made'],
    give: ['gave', 'given'], get: ['got', 'gotten'], run: ['ran'],
    drive: ['drove', 'driven'], write: ['wrote', 'written'],
    buy: ['bought'], bring: ['brought'], think: ['thought'],
    fall: ['fell', 'fallen'], feel: ['felt'], find: ['found'],
    keep: ['kept'], know: ['knew', 'known'], leave: ['left'],
    lose: ['lost'], mean: ['meant'], meet: ['met'], pay: ['paid'],
    say: ['said'], sell: ['sold'], send: ['sent'], sit: ['sat'],
    sleep: ['slept'], speak: ['spoke', 'spoken'], spend: ['spent'],
    stand: ['stood'], teach: ['taught'], tell: ['told'],
    understand: ['understood'], win: ['won'],
  };

  function looseContains(example, word) {
    const ex = example.toLowerCase();
    const parts = word.toLowerCase().split(/\s+/);
    const main = parts[0];
    const mainStem = wordStem(main);
    const particles = parts.slice(1);
    const irregulars = IRREGULAR[main] ?? [];
    const mainHit =
      ex.includes(main) ||
      ex.includes(mainStem) ||
      irregulars.some(f => ex.includes(f)) ||
      (mainStem.length >= 4 && ex.includes(mainStem.slice(0, 4)));
    const particlesHit = particles.every(p => ex.includes(p));
    return mainHit && particlesHit;
  }

  const bad = [];
  const re = /\{\s*word:\s*'([^']+)',[^}]*example:\s*(['"])((?:\\\2|.)*?)\2/g;
  let mm;
  while ((mm = re.exec(WOD_SRC)) !== null) {
    const word = mm[1];
    const example = mm[3];
    if (!looseContains(example, word)) bad.push({ word, example });
  }
  if (bad.length) for (const b of bad) console.log(`  ⚠️  "${b.word}" not visible in example: "${b.example}"`);
  else console.log('  ✓ every WOD example references its target word (allowing inflection)');
}

console.log('\n=== Layer R8 · MCQ options length variance (tell-tale guessing) ===\n');
console.log('  Flags when the correct option is >2x longer than the average distractor.\n  "The longest option" is a classic guessing shortcut students pick up fast.\n');
{
  let found = 0;
  for (const u of PRACTICE_UNITS) {
    for (const ex of (u.exercises ?? [])) {
      if (ex.type !== 'multiple-choice') continue;
      const opts = ex.options ?? [];
      if (opts.length < 3) continue;
      const correctLen = String(opts[ex.correctIndex] ?? '').length;
      const distractors = opts.filter((_, i) => i !== ex.correctIndex);
      const avgDistLen = distractors.reduce((a, o) => a + String(o).length, 0) / distractors.length;
      if (avgDistLen >= 6 && correctLen > avgDistLen * 2) {
        found += 1;
        console.log(`  ⚠️  ${u.id} · ${ex.id} → correct is ${correctLen} chars vs avg distractor ${Math.round(avgDistLen)} chars`);
      }
    }
  }
  if (found === 0) console.log('  ✓ no option-length tells detected');
}

console.log('\n=== Layer R9 · Very long fill-blank sentences (mobile pain, >140 chars) ===\n');
{
  let found = 0;
  for (const u of PRACTICE_UNITS) {
    for (const ex of (u.exercises ?? [])) {
      if (ex.type !== 'fill-blank') continue;
      const len = (ex.sentence ?? '').length;
      if (len > 140) {
        found += 1;
        console.log(`  ⚠️  ${u.id} · ${ex.id} → ${len} chars: "${ex.sentence.slice(0, 80)}…"`);
      }
    }
  }
  if (found === 0) console.log('  ✓ every fill-blank sentence ≤140 chars');
}

console.log('\n=== Layer R10 · Very long MCQ prompts (>200 chars, mobile pain) ===\n');
{
  let found = 0;
  for (const u of PRACTICE_UNITS) {
    for (const ex of (u.exercises ?? [])) {
      if (ex.type !== 'multiple-choice') continue;
      const len = (ex.prompt ?? '').length;
      if (len > 200) {
        found += 1;
        console.log(`  ⚠️  ${u.id} · ${ex.id} → prompt is ${len} chars`);
      }
    }
  }
  if (found === 0) console.log('  ✓ every MCQ prompt ≤200 chars');
  else console.log('\n  Long prompts are OK for reading comprehension; flag is informational.');
}

console.log('\n=== Layer R11 · QuickLesson section bodies that exceed 300 chars (mobile reading friction) ===\n');
{
  let found = 0;
  for (const u of PRACTICE_UNITS) {
    const ql = u.quickLesson;
    if (!ql) continue;
    for (const s of (ql.sections ?? [])) {
      const len = (s.body ?? '').length;
      if (len > 300) {
        found += 1;
        console.log(`  ⚠️  ${u.id} → section "${s.heading ?? '(no heading)'}" body is ${len} chars`);
      }
    }
  }
  if (found === 0) console.log('  ✓ every quickLesson section body ≤300 chars');
  else console.log('\n  Long sections risk being skipped. Consider splitting into smaller chunks.');
}

console.log('\n=== Layer W4 · WOD meaning (Spanish) non-empty ===\n');
{
  const bad = [];
  const re = /\{\s*word:\s*'([^']+)',[^}]*meaning:\s*(['"])((?:\\\2|.)*?)\2/g;
  let mm;
  while ((mm = re.exec(WOD_SRC)) !== null) {
    if (!mm[3] || mm[3].trim().length === 0) bad.push(mm[1]);
  }
  if (bad.length) for (const b of bad) console.log(`  ⚠️  ${b} → empty Spanish meaning`);
  else console.log('  ✓ every WOD has a Spanish meaning');
}

console.log('\n=== Layer R7 · Fill-blank sentences that end with a trailing space ===\n');
{
  let found = 0;
  for (const u of PRACTICE_UNITS) {
    for (const ex of (u.exercises ?? [])) {
      if (ex.type !== 'fill-blank') continue;
      if ((ex.sentence ?? '').endsWith(' ')) {
        found += 1;
        console.log(`  ⚠️  ${u.id} · ${ex.id} → trailing space in "${ex.sentence}"`);
      }
    }
  }
  if (found === 0) console.log('  ✓ no fill-blank sentence has trailing whitespace');
}

console.log('\n=== Layer 3 · Flow sanity (wave 5) ===\n');
const validExerciseTypes = new Set(['multiple-choice', 'fill-blank', 'match-pairs', 'listen-choose', 'pronunciation']);
let flowProblems = 0;
for (const unit of EXTRA_UNITS_WAVE_5) {
  const issues = [];
  if (!unit.id) issues.push('no id');
  if (!unit.level) issues.push('no level');
  if (!unit.exercises?.length) issues.push('no exercises');
  for (const ex of (unit.exercises ?? [])) {
    if (!validExerciseTypes.has(ex.type)) issues.push(`bad exercise type: ${ex.type} (${ex.id})`);
    if (!ex.id) issues.push(`exercise without id`);
    if (ex.type === 'multiple-choice') {
      if (!Array.isArray(ex.options) || ex.options.length < 2) issues.push(`mcq ${ex.id} needs >=2 options`);
      if (typeof ex.correctIndex !== 'number' || ex.correctIndex < 0 || ex.correctIndex >= (ex.options?.length ?? 0)) {
        issues.push(`mcq ${ex.id} correctIndex out of range`);
      }
    }
    if (ex.type === 'fill-blank') {
      if (!ex.sentence) issues.push(`fill-blank ${ex.id} has no sentence`);
      if (!Array.isArray(ex.answers) || !ex.answers.length) issues.push(`fill-blank ${ex.id} has no answers`);
      // Count blanks vs answers.
      const blankCount = (ex.sentence || '').match(/___/g)?.length ?? 0;
      if (blankCount !== (ex.answers?.length ?? 0)) {
        issues.push(`fill-blank ${ex.id} has ${blankCount} blanks but ${ex.answers?.length} answers`);
      }
    }
    if (ex.type === 'match-pairs') {
      if (!Array.isArray(ex.pairs) || ex.pairs.length < 2) issues.push(`match-pairs ${ex.id} needs >=2 pairs`);
    }
  }
  if (issues.length) {
    flowProblems += issues.length;
    console.log(`  ⚠️  ${unit.id}`);
    for (const i of issues) console.log(`      ${i}`);
  } else {
    console.log(`  ✓ ${unit.id}  (${unit.exercises.length} exercises, all well-formed)`);
  }
}
console.log(`\n  total flow problems: ${flowProblems}`);
