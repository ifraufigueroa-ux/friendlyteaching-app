// FriendlyTeaching.cl — fill-blank builder
//
// Pure, synchronous. Given a set of items the student just reviewed in
// the current flashcard session, build an ordered list of fill-in-the-
// blank MCQs whose correct answer is one of those items and whose
// distractors come from the SAME pool (preferring the same category).
//
// Strict rule asked by the teacher: every blank in a session may only
// use words the student practised in THAT session. Distractors can
// draw from outside the session (they're the "wrong" option), but the
// correct answer must always be in `sessionItems`.
//
// Items whose `term` doesn't appear in their `example` are skipped
// (not every entry — e.g. "not only … but also …" — blanks cleanly).

import type { VocabItem } from '@/types/vocab';

export interface FillBlankQuestion {
  itemId:      string;
  sentence:    string;              // with ___ in place of the target span
  correctTerm: string;              // the phrase that was blanked
  options:     string[];            // 4 options (correct + 3 distractors), shuffled
  correctIdx:  number;
}

// Strip author annotations from the term so we can search in the example.
// "to put up with (sb/sth)" → "put up with"
// "to roll (sth) out"       → "roll out"
// "both ... and"            → "both and"
// "not only ... but also"   → "not only but also"
function coreOfTerm(term: string): string {
  return term
    .replace(/\s*\([^)]*\)\s*/g, ' ')  // drop parenthetical slots
    .replace(/\.\.\.|…/g, ' ')         // drop ellipsis placeholders
    .replace(/^to\s+/i, '')            // drop infinitive marker
    .replace(/\s+/g, ' ')
    .trim();
}

// For a given core, generate a few surface variants we're willing to
// accept in the example (present / 3sg / past / -ing of a single-word
// head, plus the literal form). We only inflect if it's a single
// alphabetic token — multi-word chunks are matched literally.
function surfaceVariants(core: string): string[] {
  const out = new Set<string>([core]);
  if (/^[a-zA-Z-]+$/.test(core)) {
    const stem = core.toLowerCase();
    out.add(stem + 's');
    out.add(stem + 'es');
    out.add(stem + 'ed');
    out.add(stem + 'ing');
    // Simple -e drop before -ing: "come" → "coming", "take" → "taking"
    if (stem.endsWith('e')) out.add(stem.slice(0, -1) + 'ing');
    // -y → -ies: "study" → "studies"
    if (stem.endsWith('y')) out.add(stem.slice(0, -1) + 'ies');
  } else {
    // Multi-word chunk — also accept with first word inflected if the
    // first word is a single verb (common for phrasal verbs).
    const parts = core.split(/\s+/);
    if (parts.length >= 2 && /^[a-zA-Z-]+$/.test(parts[0])) {
      const [head, ...rest] = parts;
      const tail = rest.join(' ');
      out.add(`${head}s ${tail}`);
      out.add(`${head}ed ${tail}`);
      out.add(`${head}ing ${tail}`);
      if (head.endsWith('e')) out.add(`${head.slice(0, -1)}ing ${tail}`);
    }
  }
  return [...out];
}

// Find the first surface variant that appears in the example (case-
// insensitive, word-boundary-ish). Returns the matched span exactly as
// it appeared so we can blank it with its original casing.
function findBlankSpan(example: string, variants: string[]): { start: number; end: number; match: string } | null {
  for (const v of variants) {
    if (!v) continue;
    const re = new RegExp(`\\b${v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
    const m = re.exec(example);
    if (m) return { start: m.index, end: m.index + m[0].length, match: m[0] };
  }
  return null;
}

function shuffle<T>(arr: T[], seed: number): T[] {
  const a = [...arr];
  let s = seed || 1;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export interface BuildOptions {
  /** How many questions to generate (capped by what's blankable). */
  count?:    number;
  /** Deterministic shuffle seed for reproducible UI tests. */
  seed?:     number;
}

/** Build fill-blank MCQs from `sessionItems`. Distractors are drawn
 *  from `distractorPool` (should be the full pool the session came
 *  from), preferring items from the same category as the correct one
 *  and falling back to the rest of the pool. */
export function buildFillBlank(
  sessionItems: VocabItem[],
  distractorPool: VocabItem[],
  opts: BuildOptions = {},
): FillBlankQuestion[] {
  const { count = 10, seed = Date.now() } = opts;
  const out: FillBlankQuestion[] = [];

  // Pre-shuffle session items so repeated plays don't always probe the
  // same ones first.
  const ordered = shuffle(sessionItems, seed);

  for (const item of ordered) {
    if (out.length >= count) break;
    const core = coreOfTerm(item.term);
    if (!core) continue;
    const variants = surfaceVariants(core);
    const span = findBlankSpan(item.example, variants);
    if (!span) continue; // not blankable — skip

    const sentence = item.example.slice(0, span.start) + '___' + item.example.slice(span.end);

    // Distractors: 3 items that are NOT the correct one, preferring
    // same category first, then anywhere in the pool. De-duplicate on
    // the (cleaned) term so we don't offer two options that are the
    // same chunk.
    const taken = new Set<string>([coreOfTerm(item.term).toLowerCase()]);
    const sameCat  = distractorPool.filter(d => d.id !== item.id && d.category === item.category);
    const otherCat = distractorPool.filter(d => d.id !== item.id && d.category !== item.category);
    const pickOrdered = shuffle(sameCat, seed + out.length).concat(shuffle(otherCat, seed + out.length + 7));

    const distractors: string[] = [];
    for (const d of pickOrdered) {
      if (distractors.length >= 3) break;
      const k = coreOfTerm(d.term).toLowerCase();
      if (taken.has(k)) continue;
      taken.add(k);
      distractors.push(d.term);
    }
    if (distractors.length < 3) continue; // pool too small — skip rather than show a weak item

    const correct = item.term;
    const options = shuffle([correct, ...distractors], seed + out.length + 13);
    const correctIdx = options.indexOf(correct);

    out.push({
      itemId:      item.id,
      sentence,
      correctTerm: span.match,
      options,
      correctIdx,
    });
  }

  return out;
}
