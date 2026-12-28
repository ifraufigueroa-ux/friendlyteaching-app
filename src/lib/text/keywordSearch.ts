// FriendlyTeaching.cl — accent- and case-insensitive keyword search

/** Same length as the (NFC) input, so match positions map back onto it. */
function fold(text: string): string {
  return Array.from({ length: text.length }, (_, i) => {
    const base = text[i].normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    return base.length === 1 ? base : text[i];
  }).join('').replace(/[\u2018\u2019]/g, "'");
}

export function toKeywords(query: string): string[] {
  return [...new Set(fold(query.normalize('NFC')).split(/\s+/).filter(Boolean))];
}

/** True when every keyword appears somewhere in the given texts. */
export function matchesKeywords(texts: (string | undefined)[], keywords: string[]): boolean {
  const hay = fold(texts.filter(Boolean).join('\n').normalize('NFC'));
  return keywords.every(k => hay.includes(k));
}

/** Splits text into plain and matching pieces, for highlighting. */
export function highlightPieces(text: string, keywords: string[]): { text: string; hit: boolean }[] {
  const source = text.normalize('NFC');
  const hay = fold(source);
  const hits = new Array<boolean>(source.length).fill(false);
  for (const k of keywords) {
    if (!k) continue;
    for (let at = hay.indexOf(k); at !== -1; at = hay.indexOf(k, at + k.length)) hits.fill(true, at, at + k.length);
  }
  const pieces: { text: string; hit: boolean }[] = [];
  for (let i = 0; i < source.length; i++) {
    const last = pieces[pieces.length - 1];
    if (last && last.hit === hits[i]) last.text += source[i];
    else pieces.push({ text: source[i], hit: hits[i] });
  }
  return pieces;
}
