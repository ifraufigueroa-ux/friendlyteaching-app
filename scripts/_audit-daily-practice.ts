// Audit Daily Practice content for structural bugs:
// - MC/listen-choose: correctIndex out of range, <2 options, duplicate options
// - fill-blank: ___ count != answers.length, alts length mismatch,
//   empty answers, same accepted answer repeated in answers+alts
// - match-pairs: <2 pairs, duplicate lefts or rights
// - pronunciation: empty targetPhrase
// - unit-level: duplicate exercise ids, zero exercises, duplicate ids globally
//
// Usage: npx tsx scripts/_audit-daily-practice.ts

import { PRACTICE_UNITS } from '../src/lib/data/practice/general-english';
import type { PracticeUnit, Exercise } from '../src/types/practice';

type Finding = {
  severity: 'blocker' | 'warn';
  unitId:   string;
  exId?:    string;
  code:     string;
  detail:   string;
};
const findings: Finding[] = [];

function norm(s: string): string {
  return s.trim().toLowerCase().replace(/\s+/g, ' ');
}

const unitsSeen = new Map<string, string>(); // unitId -> first file
const exIdGlobal = new Map<string, string>(); // exId -> unitId (first seen)

for (const u of PRACTICE_UNITS as PracticeUnit[]) {
  if (unitsSeen.has(u.id)) {
    findings.push({
      severity: 'blocker', unitId: u.id, code: 'duplicate-unit-id',
      detail: `Unit id "${u.id}" appears more than once.`,
    });
  } else {
    unitsSeen.set(u.id, u.id);
  }

  if (!u.exercises || u.exercises.length === 0) {
    findings.push({
      severity: 'warn', unitId: u.id, code: 'empty-unit',
      detail: 'Unit has no exercises.',
    });
    continue;
  }

  const exIdsInUnit = new Set<string>();
  for (const ex of u.exercises as Exercise[]) {
    if (!ex.id) {
      findings.push({ severity: 'blocker', unitId: u.id, code: 'missing-id', detail: 'Exercise has no id.' });
      continue;
    }
    if (exIdsInUnit.has(ex.id)) {
      findings.push({ severity: 'blocker', unitId: u.id, exId: ex.id, code: 'duplicate-ex-id-in-unit', detail: `Duplicate exercise id in unit.` });
    }
    exIdsInUnit.add(ex.id);

    if (exIdGlobal.has(ex.id) && exIdGlobal.get(ex.id) !== u.id) {
      findings.push({
        severity: 'warn', unitId: u.id, exId: ex.id,
        code: 'duplicate-ex-id-global',
        detail: `Also in unit "${exIdGlobal.get(ex.id)}".`,
      });
    } else {
      exIdGlobal.set(ex.id, u.id);
    }

    switch (ex.type) {
      case 'multiple-choice':
      case 'listen-choose': {
        const opts = ex.options ?? [];
        if (opts.length < 2) {
          findings.push({ severity: 'blocker', unitId: u.id, exId: ex.id, code: 'mc-too-few-options', detail: `Only ${opts.length} option(s).` });
        }
        if (typeof ex.correctIndex !== 'number' || ex.correctIndex < 0 || ex.correctIndex >= opts.length) {
          findings.push({
            severity: 'blocker', unitId: u.id, exId: ex.id, code: 'mc-correctindex-out-of-range',
            detail: `correctIndex=${ex.correctIndex} but options.length=${opts.length}`,
          });
        }
        // Duplicate options (case-insensitive, whitespace-collapsed).
        const seen = new Map<string, number>();
        for (let i = 0; i < opts.length; i++) {
          const n = norm(opts[i]);
          if (!n) {
            findings.push({ severity: 'blocker', unitId: u.id, exId: ex.id, code: 'mc-empty-option', detail: `Option #${i} is empty.` });
            continue;
          }
          if (seen.has(n)) {
            findings.push({
              severity: 'blocker', unitId: u.id, exId: ex.id, code: 'mc-duplicate-option',
              detail: `Option "${opts[i]}" appears at #${seen.get(n)} and #${i}.`,
            });
          } else {
            seen.set(n, i);
          }
        }
        if (ex.type === 'listen-choose' && !ex.audioScript?.trim()) {
          findings.push({ severity: 'blocker', unitId: u.id, exId: ex.id, code: 'lc-missing-audioscript', detail: 'audioScript is empty.' });
        }
        break;
      }
      case 'fill-blank': {
        const sentence = ex.sentence ?? '';
        const blankCount = (sentence.match(/___+/g) ?? []).length;
        const answers = ex.answers ?? [];
        if (blankCount === 0) {
          findings.push({ severity: 'blocker', unitId: u.id, exId: ex.id, code: 'fb-no-blanks', detail: 'Sentence has no "___" marker.' });
        }
        if (blankCount !== answers.length) {
          findings.push({
            severity: 'blocker', unitId: u.id, exId: ex.id, code: 'fb-blank-answer-mismatch',
            detail: `${blankCount} blank(s) vs ${answers.length} answer(s). Sentence: "${sentence}"`,
          });
        }
        for (let i = 0; i < answers.length; i++) {
          if (!answers[i] || !answers[i].trim()) {
            findings.push({ severity: 'blocker', unitId: u.id, exId: ex.id, code: 'fb-empty-answer', detail: `answers[${i}] is empty.` });
          }
        }
        if (ex.alts) {
          if (ex.alts.length !== answers.length) {
            findings.push({
              severity: 'warn', unitId: u.id, exId: ex.id, code: 'fb-alts-length',
              detail: `alts.length=${ex.alts.length} vs answers.length=${answers.length}`,
            });
          }
          for (let i = 0; i < ex.alts.length; i++) {
            const arr = ex.alts[i] ?? [];
            const primary = norm(answers[i] ?? '');
            for (const a of arr) {
              if (!a || !a.trim()) {
                findings.push({ severity: 'warn', unitId: u.id, exId: ex.id, code: 'fb-empty-alt', detail: `Blank ${i} has an empty alt.` });
              } else if (norm(a) === primary && primary) {
                findings.push({
                  severity: 'warn', unitId: u.id, exId: ex.id, code: 'fb-alt-equals-answer',
                  detail: `Blank ${i} alt "${a}" equals primary answer.`,
                });
              }
            }
          }
        }
        break;
      }
      case 'match-pairs': {
        const pairs = ex.pairs ?? [];
        if (pairs.length < 2) {
          findings.push({ severity: 'blocker', unitId: u.id, exId: ex.id, code: 'mp-too-few-pairs', detail: `${pairs.length} pair(s).` });
        }
        const lefts = new Map<string, number>();
        const rights = new Map<string, number>();
        pairs.forEach((p, i) => {
          if (!p.left?.trim()) findings.push({ severity: 'blocker', unitId: u.id, exId: ex.id, code: 'mp-empty-left', detail: `pairs[${i}].left is empty.` });
          if (!p.right?.trim()) findings.push({ severity: 'blocker', unitId: u.id, exId: ex.id, code: 'mp-empty-right', detail: `pairs[${i}].right is empty.` });
          const nl = norm(p.left ?? ''), nr = norm(p.right ?? '');
          // Duplicate lefts/rights are NOT blockers: the runner matches by
          // TEXT (ExerciseRunner.tsx MatchPairsBody.handleCheck), so an
          // exercise like {I→go, They→go, She→goes, It→goes} accepts either
          // "go" button for either "go-taking" left. Still worth surfacing
          // as a warning so authors notice when a column collision could
          // be genuinely confusing visually.
          if (nl && lefts.has(nl)) {
            findings.push({
              severity: 'warn', unitId: u.id, exId: ex.id, code: 'mp-duplicate-left',
              detail: `Left "${p.left}" at #${lefts.get(nl)} and #${i}. Runner accepts by text.`,
            });
          } else if (nl) lefts.set(nl, i);
          if (nr && rights.has(nr)) {
            findings.push({
              severity: 'warn', unitId: u.id, exId: ex.id, code: 'mp-duplicate-right',
              detail: `Right "${p.right}" at #${rights.get(nr)} and #${i}. Runner accepts by text.`,
            });
          } else if (nr) rights.set(nr, i);
        });
        break;
      }
      case 'pronunciation': {
        if (!ex.targetPhrase?.trim()) {
          findings.push({ severity: 'blocker', unitId: u.id, exId: ex.id, code: 'pr-empty-target', detail: 'targetPhrase is empty.' });
        }
        break;
      }
      default: {
        const anyEx = ex as unknown as { type: string };
        findings.push({ severity: 'warn', unitId: u.id, exId: (ex as { id?: string }).id, code: 'unknown-type', detail: `Unknown exercise type: ${anyEx.type}` });
      }
    }
  }
}

// Print
const blockers = findings.filter(f => f.severity === 'blocker');
const warns = findings.filter(f => f.severity === 'warn');
console.log(`\nDaily Practice audit — ${PRACTICE_UNITS.length} units, ${PRACTICE_UNITS.reduce((a, u) => a + u.exercises.length, 0)} exercises`);
console.log(`   ${blockers.length} blocker(s)  ·  ${warns.length} warning(s)\n`);

if (blockers.length) {
  console.log('── BLOCKERS ───────────────────────────────────────────');
  for (const f of blockers) {
    console.log(`  [${f.code}] ${f.unitId}${f.exId ? ' / ' + f.exId : ''}`);
    console.log(`     ${f.detail}`);
  }
}
if (warns.length) {
  console.log('\n── WARNINGS ───────────────────────────────────────────');
  for (const f of warns) {
    console.log(`  [${f.code}] ${f.unitId}${f.exId ? ' / ' + f.exId : ''}`);
    console.log(`     ${f.detail}`);
  }
}
if (!blockers.length && !warns.length) console.log('✅ Clean.');
