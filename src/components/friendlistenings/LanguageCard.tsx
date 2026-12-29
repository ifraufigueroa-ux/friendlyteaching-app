'use client';

// Step 6 of a Friendlistening. The sentence from the audio leads and the
// rule follows. One card per slide.

import type { ReactNode } from 'react';
import { languageFocus } from '@/lib/friendlistenings/languageFocus';
import type { FLChunk } from '@/types/friendlistenings';

const SIGN = /^\((\+|–|-|\?)\)\s*/;
const SIGN_NAME: Record<string, string> = { '+': 'Affirmative', '–': 'Negative', '-': 'Negative', '?': 'Question' };

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Words to mark in the example: the grammar map, or the chunk's own words. */
function focusOf(lessonId: string, index: number, chunk: FLChunk): string[] {
  if (chunk.category === 'grammar-pattern') return languageFocus(lessonId, index);
  const example = chunk.example.toLowerCase();
  return chunk.chunk
    .split(/\/|…|\.\.\.|\+|\(|\)|—|·|\b(?:sth|sb|something|someone|X|Y)\b/)
    .map(p => p.trim().replace(/^to /, '').replace(/[?.!,]+$/, ''))
    .filter(p => p.length > 2 && example.includes(p.toLowerCase()));
}

function Marked({ text, focus }: { text: string; focus: string[] }) {
  if (focus.length === 0) return <>{text}</>;
  const sorted = [...focus].sort((a, b) => b.length - a.length);
  const re = new RegExp(`(?<![\\w'])(${sorted.map(escapeRe).join('|')})(?![\\w])`, 'gi');
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(re)) {
    out.push(text.slice(last, m.index));
    out.push(
      <mark key={m.index} className="text-[#4A2060]"
        style={{ background: 'linear-gradient(transparent 58%, #F9E27A 58%, #F9E27A 94%, transparent 94%)', padding: '0 .08em' }}>
        {m[0]}
      </mark>,
    );
    last = m.index + m[0].length;
  }
  out.push(text.slice(last));
  return <>{out}</>;
}

export default function LanguageCard({ lessonId, chunk, index, part, big = false }: {
  lessonId: string; chunk: FLChunk; index: number;
  /** Long cards show the example first and the explanation on the next slide. */
  part: 'all' | 'form' | 'notice';
  /** The card has the whole presentation frame. */
  big?: boolean;
}) {
  const grammar = chunk.category === 'grammar-pattern';
  const sign = chunk.chunk.match(SIGN)?.[1];
  const pattern = chunk.chunk.replace(SIGN, '');
  const slots = grammar ? pattern.split(/\s\+\s/) : [pattern];
  const lines = chunk.example.split(/ · | \/ (?=["“])/).map(s => s.trim().replace(/^["“]|["”]$/g, ''));
  const focus = focusOf(lessonId, index, chunk);

  return (
    <div className="rounded-2xl overflow-hidden border-2 border-[#C8A8DC] bg-white">
      <div className="bg-[#E8D8F5] text-[#4A2060] px-5 py-4">
        {sign && <p className="text-[14px] font-bold text-[#6B4585] mb-1.5">{SIGN_NAME[sign]}</p>}
        {grammar && slots.length > 1 ? (
          <div className="flex flex-wrap items-center gap-2">
            {slots.map((s, n) => (
              <span key={n} className="inline-flex items-center gap-2">
                {n > 0 && <span aria-hidden className="text-[#9B72B8] font-bold">+</span>}
                <span className="rounded-lg bg-white px-2.5 py-1 font-bold text-[16px]">{s}</span>
              </span>
            ))}
          </div>
        ) : (
          <p className="fl-display text-[21px] leading-snug">{pattern}</p>
        )}
        <p className="text-[15px] italic text-[#6B4585] mt-2 leading-snug" lang="es">{chunk.gloss}</p>
      </div>

      {part !== 'notice' && <div className="px-5 py-4 space-y-2.5">
        {lines.map((l, n) => (
          <p key={n} className={`font-semibold text-[#2E2A33] ${big ? 'text-[26px]' : 'text-[19px]'}`} style={{ lineHeight: 1.35, textWrap: 'pretty' }}>
            <Marked text={l} focus={focus} />
          </p>
        ))}
      </div>}

      {part === 'all' && (
        <p className="mx-5 pt-3 pb-4 border-t border-[#E8D8F5] text-[15.5px] text-[#4B4554] leading-relaxed">{chunk.notice}</p>
      )}
      {part === 'notice' && (
        <p className="px-5 py-5 text-[18px] leading-relaxed">{chunk.notice}</p>
      )}
    </div>
  );
}
