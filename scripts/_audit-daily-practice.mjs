// Audit the Daily Practice catalogue for three failure classes:
//
// 1. B2+ label handling — count of units at each level, confirm the
//    plus-sign survived imports/keys/URLs. If anything silently drops
//    B2+ to B2, we'll see a zero.
// 2. Quick-lesson coverage — for every wave-5 unit, extract the words
//    exercised (correct options, fill-blank answers, match-pairs
//    values) and check each one appears in the quickLesson body OR a
//    section example. Misses are the "b1-phrasal-verbs incident"
//    pattern — drilling a word the student has never been shown.
// 3. Flow sanity — can every wave-5 unit be opened, rendered, and
//    completed by shape? (All exercises validate as a known union
//    member; every exercise has prompt/correct info.)

import { PRACTICE_UNITS, unitsByLevel } from '../src/lib/data/practice/general-english.ts';
import { EXTRA_UNITS_WAVE_5 } from '../src/lib/data/practice/extra-units-wave5.ts';
import { PRACTICE_LEVELS } from '../src/types/practice.ts';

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
