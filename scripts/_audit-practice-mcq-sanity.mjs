// FriendlyTeaching.cl — Daily Practice MCQ content audit.
//
// Targets the defects students actually report:
//
//  A · Meta-options that reference positions by letter. The runtime
//      shuffle (2026-12-02 anti-"always B" fix) scrambles option order
//      per session, so "option B or C", "both A and D", "all of the
//      above", "none of the above" all break — the letters no longer
//      point at the options they claim to.
//
//  B · Positional distractors treated as real options: a lone "a"/"b"/
//      "c"/"d" or "A"/"B"/"C"/"D" as the entire option text.
//
//  C · Article agreement drift inside option text: "a apple",
//      "an university", "an one-way", "a hour", etc. Also flags a
//      correct option that LOOKS wrong by this rule (authoring
//      mistake, not a distractor).
//
//  D · Blank / whitespace-only option.
//
//  E · Options that collapse to the same normalised text (strict
//      dupes).
//
//  F · Fill-blank: answer that disagrees with the next word's article
//      rule ("___ apple" with answer "a", "___ hour" with "a").
//
//  G · MCQ prompt / sentence references an option by letter or number
//      ("pick option 2", "the first answer"). Shuffle breaks this
//      the same way it breaks meta-options.
//
//  H · Fill-blank alts that conflict with the main answer in a way the
//      grader can't resolve — e.g. ['an'] as alts for ['a'] in a slot
//      where the surrounding word fixes the choice.
//
// For each finding prints unit, exercise id, option text, and a short
// hint. A --json flag dumps as JSON so an autofixer can consume it.
//
// Usage:
//   node scripts/_audit-practice-mcq-sanity.mjs
//   node scripts/_audit-practice-mcq-sanity.mjs --json > tmp/audit.json

import { PRACTICE_UNITS } from '../src/lib/data/practice/general-english.ts';

const args = process.argv.slice(2);
const JSON_OUT = args.includes('--json');

const META_PATTERNS = [
  /\boption[s]?\s+[a-d](?:\s*(?:,|\/|\s+(?:or|and|y|o))\s*[a-d])+\b/i,
  /\b(?:both|either|neither)\s+[a-d]\s+(?:and|or|y|o)\s+[a-d]\b/i,
  /\ball\s+of\s+(?:the\s+)?above\b/i,
  /\bnone\s+of\s+(?:the\s+)?above\b/i,
  /\b(?:a\s+(?:and|y)\s+b|b\s+(?:and|y)\s+c|c\s+(?:and|y)\s+d|a\s+(?:and|y)\s+d)\b/i,
];
const META_HINT = 'meta-option — the runtime shuffles options per session, letter refs break';

const POS_DISTRACTOR_RE = /^[abcd]$/i;

// Article agreement. Words we treat as consonant-sounding even though
// they start with a vowel LETTER: "university", "unit", "user",
// "European", "one", "once", "once-only", "one-way", "ouija", "ewe".
// Words we treat as vowel-sounding even though they start with a
// consonant letter: "hour", "honour"/"honor", "honest", "heir".
const SILENT_H_RE = /^(hour|honor|honour|honest|heir)/i;
const CONSONANT_U_RE = /^(uni|use|usa|ubi|uro|euro|european|utens|ukranian|ukra|eurostar)/i;
const CONSONANT_ONE_RE = /^(one|once)/i;

function startsWithVowelSound(word) {
  const w = word.toLowerCase();
  if (SILENT_H_RE.test(w)) return true;
  if (CONSONANT_U_RE.test(w)) return false;
  if (CONSONANT_ONE_RE.test(w)) return false;
  if (/^[u]/.test(w)) return false; // default: "user-like" u → consonant sound (rough)
  return /^[aeio]/i.test(w);
}

const A_BEFORE_VOWEL_RE = /\ba\s+([A-Za-z][\w-]*)/g;   // "a apple"
const AN_BEFORE_CONS_RE = /\ban\s+([A-Za-z][\w-]*)/g;  // "an university"

function articleFindings(text) {
  const issues = [];
  for (const m of text.matchAll(A_BEFORE_VOWEL_RE)) {
    const next = m[1];
    if (startsWithVowelSound(next)) {
      issues.push(`"a ${next}" should be "an ${next}" (vowel sound)`);
    }
  }
  for (const m of text.matchAll(AN_BEFORE_CONS_RE)) {
    const next = m[1];
    if (!startsWithVowelSound(next)) {
      issues.push(`"an ${next}" should be "a ${next}" (consonant sound)`);
    }
  }
  return issues;
}

function normalise(s) {
  return String(s ?? '')
    .trim()
    .toLowerCase()
    .replace(/[‘’'`]/g, "'")
    .replace(/[“”"]/g, '"')
    .replace(/\s+/g, ' ');
}

const findings = [];
function flag(kind, unit, ex, optionIdx, optionText, hint) {
  findings.push({
    kind,
    unitId:     unit.id,
    exerciseId: ex.id,
    prompt:     ex.prompt ?? '',
    optionIdx,
    optionText: optionText ?? null,
    correct:    typeof ex.correctIndex === 'number' ? ex.options?.[ex.correctIndex] : null,
    correctIdx: ex.correctIndex ?? null,
    hint,
  });
}

// G · MCQ prompt referencing an option by letter/number
const PROMPT_POSREF_RE = /\b(option|answer|choice)\s+(?:[a-d]|[1-4])\b|\b(first|second|third|fourth|last)\s+(option|answer|choice)\b/i;

// F · Article agreement in fill-blank answer vs surrounding word.
function fillBlankArticleFindings(ex) {
  const issues = [];
  const sentence = String(ex.sentence ?? '');
  const answers = ex.answers ?? [];
  // Split sentence on each ___ and check the word that follows the blank.
  const chunks = sentence.split(/___/g);
  // The word AFTER blank i is the first word of chunks[i+1].
  for (let i = 0; i < answers.length; i++) {
    const ans = String(answers[i] ?? '').trim().toLowerCase();
    if (ans !== 'a' && ans !== 'an') continue;
    const after = (chunks[i + 1] ?? '').trim().split(/\s+/)[0] ?? '';
    const next = after.replace(/[^\w-]/g, '');
    if (!next) continue;
    const vowel = startsWithVowelSound(next);
    if (ans === 'a' && vowel)  issues.push(`answer "a" before vowel sound "${next}" — should be "an"`);
    if (ans === 'an' && !vowel) issues.push(`answer "an" before consonant sound "${next}" — should be "a"`);
  }
  return issues;
}

for (const unit of PRACTICE_UNITS) {
  for (const ex of (unit.exercises ?? [])) {
    // F · fill-blank article checks
    if (ex.type === 'fill-blank') {
      for (const hint of fillBlankArticleFindings(ex)) {
        flag('fill-blank-article', unit, ex, null, null, hint);
      }
      continue;
    }

    if (ex.type !== 'multiple-choice') continue;

    // G · prompt references position (shuffle would break the reference)
    const prompt = String(ex.prompt ?? '');
    if (PROMPT_POSREF_RE.test(prompt) && !ex.fixedOrder) {
      flag('prompt-posref', unit, ex, null, null,
           'prompt refers to an option by letter/number — shuffle breaks it; add fixedOrder:true or rewrite');
    }

    const opts = ex.options ?? [];
    const normalised = opts.map(normalise);

    // E · duplicate options
    const seen = new Map();
    normalised.forEach((n, i) => {
      if (seen.has(n) && n) {
        flag('duplicate', unit, ex, i, opts[i],
             `identical (normalised) to option index ${seen.get(n)}`);
      } else {
        seen.set(n, i);
      }
    });

    for (let i = 0; i < opts.length; i++) {
      const o = String(opts[i] ?? '');
      const trimmed = o.trim();

      // D · blank
      if (!trimmed) { flag('blank', unit, ex, i, opts[i], 'empty option'); continue; }

      // A · meta-options. If a meta pattern matches, the inner letters
      // ("both a and c") are positional labels, not grammar — skip the
      // article check for this option so we don't spurious-flag "a and".
      // Exercises with fixedOrder:true are a known-OK exception: they
      // opt out of the per-session shuffle, so the letter refs stay
      // valid. We don't report them as findings.
      let isMeta = false;
      for (const re of META_PATTERNS) {
        if (re.test(trimmed)) { isMeta = true; break; }
      }
      if (isMeta) {
        if (!ex.fixedOrder) flag('meta-option', unit, ex, i, opts[i], META_HINT);
        continue;
      }

      // B · lone a/b/c/d as whole option
      if (POS_DISTRACTOR_RE.test(trimmed)) {
        flag('positional-distractor', unit, ex, i, opts[i],
             'option text is a bare position letter — shuffle makes it nonsense');
      }

      // C · article agreement. In units whose own topic IS article
      // choice ("a / an / the"), distractors with the wrong article
      // are intentional — the whole point is for the student to spot
      // them. We only flag the CORRECT option drifting (authoring
      // bug), and leave distractors alone for these units.
      const art = articleFindings(trimmed);
      const isCorrect = i === ex.correctIndex;
      const unitIsArticleTopic = /article|a-an-the/i.test(unit.id);
      for (const hint of art) {
        if (isCorrect) {
          flag('article-correct-bad', unit, ex, i, opts[i], hint);
        } else if (!unitIsArticleTopic) {
          flag('article-distractor', unit, ex, i, opts[i], hint);
        }
      }
    }
  }
}

if (JSON_OUT) {
  process.stdout.write(JSON.stringify(findings, null, 2));
  process.exit(0);
}

const byKind = findings.reduce((acc, f) => { (acc[f.kind] ||= []).push(f); return acc; }, {});
const kinds = Object.keys(byKind).sort();
console.log(`\nMCQ sanity audit — ${findings.length} findings across ${kinds.length} kinds\n`);
for (const k of kinds) {
  console.log(`\n═══ ${k.toUpperCase()}  (${byKind[k].length}) ═══`);
  for (const f of byKind[k]) {
    const opt = f.optionText === null ? '' : `  option[${f.optionIdx}]="${f.optionText}"`;
    const correct = f.correct === null ? '' : `  correct[${f.correctIdx}]="${f.correct}"`;
    console.log(`  · ${f.unitId} · ${f.exerciseId}${opt}${correct}`);
    console.log(`      prompt="${f.prompt}"`);
    console.log(`      hint: ${f.hint}`);
  }
}
