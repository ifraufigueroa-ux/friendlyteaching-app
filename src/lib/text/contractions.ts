// FriendlyTeaching.cl — contractions
//
// House rule: wherever both are correct English, the contracted and the
// full form are the same answer ("I'll" = "I will"). Every grader that
// compares typed or spoken text goes through here so they can't disagree.

export function normalizeAnswer(s: string): string {
  return s
    // iOS/Android autocorrect ' into typographic quotes.
    .replace(/[‘’ʼ‛′´`]/g, "'")
    .replace(/[“”‟″]/g, '"')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    // "I 'll" / "do n't" typed with a stray space.
    .replace(/\s+(?='(?:m|re|ve|ll|d|s)\b)/g, '')
    .trim()
    .replace(/[.,!?;:]+$/, '')
    .trim();
}

export const PRONOUN = /^(i|you|he|she|it|we|they)$/;

/** Rewrites every contraction as its full form. `'s` and `'d` are
 *  ambiguous, so they resolve on the word that follows. */
export function expandContractions(input: string): string {
  return input
    .replace(/\bwon't\b/g, 'will not')
    .replace(/\bcan't\b/g, 'can not')
    .replace(/\bcannot\b/g, 'can not')
    .replace(/\bshan't\b/g, 'shall not')
    .replace(/n't\b/g, ' not')
    .replace(/'m\b/g, ' am')
    .replace(/'re\b/g, ' are')
    .replace(/'ve\b/g, ' have')
    .replace(/'ll\b/g, ' will')
    .replace(/\s+/g, ' ')
    .trim();
}

/** All full forms a string can stand for. */
export function readings(s: string): Set<string> {
  let out = [expandContractions(s)];
  // Only a clitic `'s` counts: at the start of the blank, or after a word
  // that can host one. "sister's" (possessive) must stay untouched.
  const S = /(^|\b(?:he|she|it|there|that|what|who|where|how))'s\b/;
  const D = /(^|\b(?:i|you|he|she|it|we|they|there|who))'d\b/;
  for (const [re, forms] of [[S, ['is', 'has']], [D, ['would', 'had']]] as const) {
    out = out.flatMap(v => (re.test(v) ? forms.map(f => v.replace(re, `$1 ${f}`)) : [v]));
  }
  return new Set(out.map(v => v.replace(/\s+/g, ' ').trim()));
}

/** The one correct reading of an AUTHORED form — unlike a student's
 *  typing, "'s got" here can only mean "has got", never "is got". */
export function authoredReading(s: string): string {
  const [, ...rest] = s.split(' ');
  const next = rest[0] ?? '';
  const all = [...readings(s)];
  if (/'s\b/.test(s)) {
    const want = /^(got|been)$/.test(next) ? 'has' : 'is';
    return all.find(v => v.split(' ').includes(want)) ?? all[0];
  }
  if (/'d\b/.test(s)) {
    const want = /^(better|been|got)$/.test(next) ? 'had' : 'would';
    return all.find(v => v.split(' ').includes(want)) ?? all[0];
  }
  return all[0];
}

// Words that never carry a contraction in standard English ("Hardly'd I",
// "to've", "I'll've").
const NOT_A_HOST = /(^|\s)(to|not|never|always|hardly|rarely|seldom|scarcely|sooner|little)$|'(ll|ve|re|d|m)$/;
// What follows main-verb "have" ("had enough money", "have two children"),
// which doesn't contract, unlike the auxiliary ("had seen").
const OBJECT_START = /^(a|an|the|my|your|his|her|its|our|their|some|any|no|enough|two|three|many|to)\b/;

/** A shortened auxiliary needs a host before it and something after it:
 *  "I'm fine" works, "Yes, she's." and "'re you tired?" don't. */
export function contractionFits(before: string, after: string, typed: string): boolean {
  if (!/^'(m|re|ve|ll|d|s)\b/.test(typed)) return true;
  if (!/[\p{L}\p{N}]\s*$/u.test(before) || NOT_A_HOST.test(normalizeAnswer(before))) return false;
  if (typed.includes(' ')) return true;
  if (!/^\s*[\p{L}\p{N}]/u.test(after)) return false;
  return !(/^'(ve|d)$/.test(typed) && OBJECT_START.test(normalizeAnswer(after)));
}

/** Does `typed` match one of `accepted`, treating contracted and full
 *  forms as the same answer? `before`/`after` is the text around the
 *  blank; it decides whether a contraction is possible there at all. */
export function matchesEitherForm(
  typed: string, accepted: string[],
  { before = '', after = '', exact = false }: { before?: string; after?: string; exact?: boolean } = {},
): boolean {
  let got = normalizeAnswer(typed);
  if (!got) return false;
  const forms = accepted.map(normalizeAnswer);
  if (forms.includes(got)) return true;

  // "I ___ (think)" answered as "I'll think": drop the repeated pronoun.
  const host = normalizeAnswer(before).split(' ').pop() ?? '';
  if (PRONOUN.test(host) && got.startsWith(host) && /^[ ']/.test(got.slice(host.length))) {
    got = got.slice(host.length).trim();
    if (forms.includes(got)) return true;
  }

  if (exact || !contractionFits(before, after, got)) return false;
  const mine = readings(got);
  return forms.some(f => {
    // Author already spelled out what this 'd / 's means: don't guess.
    const all = [...readings(f)];
    if (all.length > 1 && all.some(v => forms.includes(v))) return false;
    return mine.has(authoredReading(f));
  });
}

/** Whole sentences: "I'd like a coffee" = "I would like a coffee". A noun
 *  may also host 's ("Ana's going"), but only on the typed side: expanding
 *  the model answer would turn a possessive ("Ana's car") into "Ana is car". */
export function sameSentence(typed: string, expected: string): boolean {
  const flat = (v: string) => normalizeAnswer(v).replace(/[.,;:!?"()[\]]/g, '').replace(/\s+/g, ' ').trim();
  const got = flat(typed);
  const mine = new Set([got, got.replace(/'s\b/g, ' is'), got.replace(/'s\b/g, ' has')].flatMap(v => [...readings(v)]));
  return [...readings(flat(expected))].some(v => mine.has(v));
}

/** Contracted or full versions of one answer, for places that can only
 *  store a list of accepted strings (the offline HTML export). */
export function otherForms(answer: string): string[] {
  const a = normalizeAnswer(answer);
  const swaps: [RegExp, string][] = [
    [/^am\b/, "'m"], [/^are\b/, "'re"], [/^(is|has)\b/, "'s"], [/^have\b/, "'ve"],
    [/^will\b/, "'ll"], [/^(would|had)\b/, "'d"],
    [/\b(would|should|could|might|must) have\b/, "$1've"],
    [/\b(is|are|was|were|has|have|had|do|does|did|would|should|could|must|might) not\b/, "$1n't"],
    [/\bwill not\b/, "won't"], [/\bcan ?not\b/, "can't"],
    [/\b(i) am\b/, "$1'm"], [/\b(you|we|they) are\b/, "$1're"], [/\b(he|she|it|that|there|what) (is|has)\b/, "$1's"],
    [/\b(i|you|we|they) have\b/, "$1've"], [/\b(i|you|he|she|it|we|they) will\b/, "$1'll"],
    [/\b(i|you|he|she|it|we|they) (would|had)\b/, "$1'd"],
  ];
  const out = new Set([authoredReading(a)]);
  for (const [re, to] of swaps) if (re.test(a)) out.add(a.replace(re, to));
  out.delete(a);
  return [...out];
}

// ── Speech ───────────────────────────────────────────────────

/** Splits speech into comparable pieces: "I'll" → i, will. Ambiguous
 *  endings stay as 's / 'd and match either reading. */
export function speechPieces(s: string): string[] {
  const flat = normalizeAnswer(s).replace(/[.,!?;:"()[\]]/g, ' ');
  return expandContractions(flat)
    .replace(/\b(i|you|he|she|it|we|they|there|that|what|who|where|how|let)'(s|d)\b/g, "$1 '$2")
    .replace(/'(?![sd]\b)/g, '')
    .split(/\s+/)
    .filter(Boolean);
}

export function samePiece(a: string, b: string): boolean {
  if (a === b) return true;
  const S = ["'s", 'is', 'has', 'us'], D = ["'d", 'would', 'had'];
  return [S, D].some(g => g.includes(a) && g.includes(b) && (a === g[0] || b === g[0]));
}
