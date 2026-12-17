// FriendlyTeaching.cl — Maze Arcade content adapter.
//
// Single entry point that turns an ArcadeSource into a list of
// 4-option MCQs the game engine can consume. Three sources are
// supported today; adding a new one (Friendlistenings quiz, TOEFL
// pool) is a single branch addition — the engine never changes.

import type { ArcadeQuestion, ArcadeSource } from '@/types/arcade';
import { PRACTICE_UNITS } from '@/lib/data/practice/general-english';
import { VOCAB_POOLS, type VocabPoolId } from '@/lib/data/vocab';
import { buildFillBlank } from '@/lib/vocab/fillBlank';

// Arcade QuestionBar can read ~140 chars of prompt comfortably on
// mobile; reading-comprehension items that run to several sentences
// saturate the UI and turn the game into a wall of text. Anything
// above this ceiling (including the longest single option) is
// filtered OUT of the arcade — the regular Daily Practice runner
// stays the right place for long reading tasks.
const MAX_PROMPT_CHARS = 140;
const MAX_OPTION_CHARS = 60;

function isArcadeFriendly(prompt: string, options: readonly string[]): boolean {
  if (prompt.length > MAX_PROMPT_CHARS) return false;
  if (options.some((o) => o.length > MAX_OPTION_CHARS)) return false;
  return true;
}

const SHUFFLED = <T,>(a: T[]): T[] => {
  const out = [...a];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
};

/** Accept 2-4 options and pad/truncate to exactly 4 (filling missing
 *  slots with plausible distractors from a provided pool). */
function toFour(
  opts: string[],
  correctIdx: number,
  distractorPool: string[],
): { options: [string, string, string, string]; correctIdx: 0 | 1 | 2 | 3 } {
  if (opts.length === 4) {
    return { options: opts as [string, string, string, string], correctIdx: correctIdx as 0 | 1 | 2 | 3 };
  }
  const base = [...opts];
  const correctText = base[correctIdx];
  const used = new Set(base.map((s) => s.toLowerCase().trim()));
  const fillers = distractorPool.filter((d) => !used.has(d.toLowerCase().trim()));
  const shuffled = SHUFFLED(fillers);
  while (base.length < 4 && shuffled.length) base.push(shuffled.pop()!);
  while (base.length < 4) base.push('—');       // last-ditch placeholder
  base.length = 4;
  // Correct text may have moved; find it again
  const out = SHUFFLED(base);
  const newIdx = out.indexOf(correctText);
  return { options: out as [string, string, string, string], correctIdx: (newIdx >= 0 ? newIdx : 0) as 0 | 1 | 2 | 3 };
}

/** Produce `count` questions from the chosen source. Returns fewer if
 *  the pool can't supply enough — the caller is expected to handle
 *  the empty case. */
export function buildArcadeQuestions(
  source: ArcadeSource,
  count: number = 8,
): ArcadeQuestion[] {
  if (source.kind === 'daily-practice-level' || source.kind === 'daily-practice-unit') {
    const units = PRACTICE_UNITS;
    const matching = units.filter((u) => {
      if (source.kind === 'daily-practice-unit') return u.id === source.unitId;
      return u.level === source.level;
    });
    const mcqs: { ex: typeof matching[0]['exercises'][0]; unit: typeof matching[0] }[] = [];
    for (const u of matching) {
      for (const ex of u.exercises) {
        if (ex.type === 'multiple-choice' && Array.isArray(ex.options) && ex.options.length >= 2) {
          const prompt = (ex as { prompt?: string }).prompt ?? '';
          if (!isArcadeFriendly(prompt, ex.options as string[])) continue;
          mcqs.push({ ex, unit: u });
        }
      }
    }
    const picked = SHUFFLED(mcqs).slice(0, count);
    const allOptions = mcqs.flatMap(({ ex }) => (ex as { options: string[] }).options);
    return picked.map(({ ex, unit }) => {
      const e = ex as { id: string; prompt: string; options: string[]; correctIndex: number; explain?: string };
      const { options, correctIdx } = toFour(
        e.options,
        e.correctIndex,
        allOptions.filter((o) => !e.options.includes(o)),
      );
      return {
        id:          e.id,
        prompt:      e.prompt,
        options,
        correctIdx,
        sourceLabel: `${unit.level} · ${unit.title}`,
        explain:     e.explain,
      };
    });
  }

  if (source.kind === 'vocab-review') {
    const pool = VOCAB_POOLS[source.poolId as VocabPoolId];
    if (!pool) return [];
    let items = pool.items;
    if (source.cefrLevel) items = items.filter((it) => !it.cefrLevel || it.cefrLevel === source.cefrLevel);
    const candidate = SHUFFLED(items).slice(0, count * 2);  // oversample — some won't blank cleanly
    const blanks = buildFillBlank(candidate, pool.items, { count });
    return blanks
      .filter((b) => isArcadeFriendly(b.sentence, b.options))
      .map((b) => ({
        id:          b.itemId,
        prompt:      b.sentence,
        options:     b.options as [string, string, string, string],
        correctIdx:  b.correctIdx as 0 | 1 | 2 | 3,
        sourceLabel: pool.label + (source.cefrLevel ? ` · ${source.cefrLevel}` : ''),
      }));
  }

  return [];
}
