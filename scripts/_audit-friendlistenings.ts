// Friendlistenings content audit — run before publishing lessons:
//   npx tsx scripts/_audit-friendlistenings.ts [lessonId]
// Exits 1 when there is a blocker. Reads local files only.

import { FRIENDLISTENINGS_LESSONS } from '../src/lib/data/friendlistenings';
import { blankCount, gradedQuestions, isAnswerCorrect, normaliseAnswer } from '../src/lib/friendlistenings/grading';

const only = process.argv[2];
const blockers: string[] = [];
const warnings: string[] = [];

for (const lesson of FRIENDLISTENINGS_LESSONS) {
  if (only && lesson.id !== only) continue;
  const block = (m: string) => blockers.push(`${lesson.id}: ${m}`);
  const warn  = (m: string) => warnings.push(`${lesson.id}: ${m}`);
  const questions = gradedQuestions(lesson);
  const prediction = lesson.steps.flatMap(s => s.kind === 'prediction' ? s.questions : []);

  // Teacher rule (2026-12-28): Step 6 teaches ONE grammar structure or a set
  // of chunks, never both.
  for (const step of lesson.steps) {
    if (step.kind !== 'language-awareness') continue;
    const grammar = step.chunks.filter(c => c.category === 'grammar-pattern').length;
    if (grammar > 0 && grammar < step.chunks.length) block(`language awareness mixes grammar (${grammar}) and chunks (${step.chunks.length - grammar})`);
    for (const s of lesson.steps) {
      if (s.kind !== 'production') continue;
      for (const id of s.targetChunks ?? []) if (!step.chunks.some(c => c.id === id)) block(`production targets ${id}, which is not in step 6`);
    }
  }

  const ids = new Set<string>();
  const prompts = new Set<string>();
  const slots = [0, 0, 0, 0];
  let mcqs = 0, longest = 0;
  for (const q of [...questions, ...prediction]) {
    if (ids.has(q.id)) block(`duplicate question id ${q.id}`);
    ids.add(q.id);
    const text = normaliseAnswer(q.kind === 'gap-fill' ? q.sentence : q.prompt).replace(/[^a-z0-9_ ]/g, '');
    if (prompts.has(text)) warn(`${q.id} repeats an earlier question`);
    prompts.add(text);

    if (q.kind === 'gap-fill') {
      const n = blankCount(q);
      if (n === 0 || q.answers.length !== n) block(`${q.id} has ${n} blanks and ${q.answers.length} answers`);
      if ((q.alts?.length ?? 0) > n) block(`${q.id} has alts for blanks that do not exist`);
      if (!isAnswerCorrect(q, { kind: 'gap-fill', vals: q.answers, locked: true })) block(`${q.id} rejects its own answers`);
      const hint = ` ${normaliseAnswer(q.hint ?? '').replace(/[^a-z0-9' ]+/g, ' ')} `;
      for (const a of q.answers) {
        if (a.length > 2 && hint.includes(` ${normaliseAnswer(a)} `)) warn(`${q.id} hint names the answer "${a}"`);
      }
    }
    if (q.kind === 'mcq') {
      const correct = Array.isArray(q.correct) ? q.correct : [q.correct];
      if (!correct.every(c => q.options.some(o => o.id === c))) block(`${q.id} has a correct id that is not an option`);
      if (new Set(q.options.map(o => o.text)).size < q.options.length) block(`${q.id} has duplicate options`);
      if (q.explain && q.explain.trim().split(/\s+/).length <= 5) warn(`${q.id} explanation is only a label: "${q.explain}"`);
      if (correct.length === 1) slots[q.options.findIndex(o => o.id === correct[0])]++;
      if (correct.length === 1 && !prediction.includes(q)) {
        mcqs++;
        const len = (id: string) => q.options.find(o => o.id === id)!.text.length;
        if (len(correct[0]) > 1.3 * Math.max(...q.options.filter(o => o.id !== correct[0]).map(o => o.text.length))) longest++;
      }
    }
  }
  const total = slots.reduce((a, b) => a + b, 0);
  if (total >= 4 && Math.max(...slots) / total > 0.5) block(`over half the correct answers share one slot (${slots})`);
  if (mcqs >= 4 && longest / mcqs > 0.5) warn(`correct option is clearly the longest in ${longest}/${mcqs}`);
}

console.log(`${blockers.length} blocker(s) · ${warnings.length} warning(s)`);
for (const b of blockers) console.log('  BLOCK', b);
for (const w of warnings) console.log('  warn ', w);
process.exit(blockers.length ? 1 : 0);
