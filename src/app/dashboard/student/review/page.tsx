// FriendlyTeaching.cl — student vocab-review route (SRS)
//
// Flashcard runner over the IELTS Academic pool, graded through FSRS
// via useVocabReview. Front → term + category chip + band pill;
// flip → definition, translation, example, usage note. Four buttons
// (Again/Hard/Good/Easy) persist the next schedule. Keyboard: Space
// flips, 1-4 rate.

'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Filter, RotateCcw, Sparkles } from 'lucide-react';
import { auth } from '@/lib/firebase/config';
import { onAuthStateChanged } from 'firebase/auth';
import { useVocabReview } from '@/hooks/useVocabReview';
import type { VocabCardState, VocabCategory, VocabItem, VocabRating } from '@/types/vocab';

const CATEGORY_LABEL: Record<VocabCategory, string> = {
  'lexical-repertoire':    'Lexical repertoire',
  'linking-adverbs':       'Linking adverbs',
  'subordinators':         'Subordinators',
  'coordinators':          'Coordinators',
  'sentence-openers':      'Sentence openers',
  'academic-collocations': 'Academic collocations',
};
const CATEGORY_ACCENT: Record<VocabCategory, string> = {
  'lexical-repertoire':    '#9B72B8',
  'linking-adverbs':       '#E87BAD',
  'subordinators':         '#7ED6E0',
  'coordinators':          '#F4A261',
  'sentence-openers':      '#7BC67E',
  'academic-collocations': '#B48EAD',
};

const RATING_META: Array<{ rating: VocabRating; label: string; sub: string; bg: string; border: string; key: string }> = [
  { rating: 1, label: 'Again', sub: 'forgot',       bg: '#FDE2E2', border: '#E25A5A', key: '1' },
  { rating: 2, label: 'Hard',  sub: 'got it, slow', bg: '#FDE8D0', border: '#E89B4A', key: '2' },
  { rating: 3, label: 'Good',  sub: 'got it',       bg: '#E6F6F9', border: '#50B0BF', key: '3' },
  { rating: 4, label: 'Easy',  sub: 'trivial',      bg: '#EAF7EB', border: '#5CA85E', key: '4' },
];

export default function VocabReviewPage() {
  // Auth-safe uid (same pattern as useDailyPractice).
  const [uid, setUid] = useState<string>(() => auth.currentUser?.uid ?? '');
  useEffect(() => onAuthStateChanged(auth, (u) => setUid(u?.uid ?? '')), []);

  const [filter, setFilter] = useState<VocabCategory | null>(null);
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const { loading, queue, dueCount, newCount, masteredCount, pool, cards, rate } =
    useVocabReview(uid || null, { category: filter });

  // Reset on filter change.
  useEffect(() => { setIdx(0); setFlipped(false); }, [filter]);

  const current: VocabItem | undefined = queue[idx];

  async function handleRate(r: VocabRating) {
    if (!current) return;
    await rate(current.id, r);
    setFlipped(false);
    // Advance. If we've hit the end of the session's queue, stay —
    // the loading spinner is quick and we redisplay the summary.
    setIdx(i => i + 1);
  }

  // Keyboard shortcuts.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.repeat) return;
      if (!current) return;
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        setFlipped(f => !f);
        return;
      }
      if (!flipped) return;
      if (e.key === '1') { e.preventDefault(); handleRate(1); }
      else if (e.key === '2') { e.preventDefault(); handleRate(2); }
      else if (e.key === '3') { e.preventDefault(); handleRate(3); }
      else if (e.key === '4') { e.preventDefault(); handleRate(4); }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current, flipped]);

  const totalInSession = queue.length;
  const sessionDone = !loading && !current;

  // ─── Sign-out / loading guards ───────────────────────────────
  if (!uid && !loading) {
    return (
      <Shell>
        <EmptyState
          title="Sign in to review"
          body="Sign in as a student to start building long-term retention of your IELTS Academic vocab."
          cta={{ label: 'Back', href: '/dashboard/student' }}
        />
      </Shell>
    );
  }
  if (loading) {
    return (
      <Shell>
        <div className="flex items-center justify-center min-h-[60vh]">
          <p className="text-sm text-[#5A3D7A]/60">Loading your deck…</p>
        </div>
      </Shell>
    );
  }

  return (
    <Shell>
      <Header
        filter={filter}
        setFilter={setFilter}
        totalPool={pool.length}
        dueCount={dueCount}
        newCount={newCount}
        masteredCount={masteredCount}
      />

      {sessionDone ? (
        <SessionDone
          masteredCount={masteredCount}
          totalPool={pool.length}
          onReset={() => { setIdx(0); setFlipped(false); }}
        />
      ) : (
        <>
          <Progress idx={idx} total={totalInSession} />

          <Card
            key={current!.id}
            item={current!}
            flipped={flipped}
            onFlip={() => setFlipped(f => !f)}
            state={cards[current!.id]}
          />

          <RatingBar
            disabled={!flipped}
            onRate={handleRate}
          />

          <p className="text-[12px] text-[#7A7387] text-center mt-6">
            Space / Enter → flip · 1·2·3·4 → rate once flipped
          </p>
        </>
      )}
    </Shell>
  );
}

// ─── Layout ──────────────────────────────────────────────────────

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#FFFCF7]">
      <div className="max-w-2xl mx-auto px-4 py-6 md:py-10">
        <div className="mb-6">
          <Link
            href="/dashboard/student"
            className="inline-flex items-center gap-1.5 text-sm text-[#5A3D7A]/70 hover:text-[#4A2060] font-semibold"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Dashboard
          </Link>
        </div>
        {children}
      </div>
    </div>
  );
}

function EmptyState({ title, body, cta }: { title: string; body: string; cta: { label: string; href: string } }) {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-full max-w-sm bg-white rounded-3xl shadow-md border border-[#E8D5F0] p-8 text-center">
        <h1 className="font-serif text-2xl font-bold text-[#2D1B4E] mb-2">{title}</h1>
        <p className="text-sm text-gray-500 mb-6">{body}</p>
        <Link
          href={cta.href}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-white bg-gradient-to-r from-[#5A3D7A] to-[#9B7CB8] shadow-md hover:shadow-lg active:scale-95 transition-all"
        >
          {cta.label}
        </Link>
      </div>
    </div>
  );
}

// ─── Header + filters ────────────────────────────────────────────

function Header({ filter, setFilter, totalPool, dueCount, newCount, masteredCount }: {
  filter: VocabCategory | null;
  setFilter: (c: VocabCategory | null) => void;
  totalPool: number;
  dueCount: number;
  newCount: number;
  masteredCount: number;
}) {
  return (
    <div className="mb-6">
      <div className="flex items-center gap-2 mb-2">
        <Sparkles className="w-5 h-5 text-[#9B72B8]" strokeWidth={2.4} />
        <h1 className="font-serif text-2xl md:text-3xl font-bold text-[#2D1B4E]">
          Review · IELTS Academic
        </h1>
      </div>
      <p className="text-sm text-[#7A7387] mb-4">
        Spaced repetition over {totalPool} items. We only resurface a card right before you&apos;re likely to forget it.
      </p>

      <div className="grid grid-cols-3 gap-2 mb-4">
        <Stat label="Due now"   value={dueCount}      accent="#E87BAD" />
        <Stat label="New"       value={newCount}      accent="#F4A261" />
        <Stat label="Mastered"  value={masteredCount} accent="#7BC67E" />
      </div>

      <div className="flex items-center gap-2 mb-1">
        <Filter className="w-3.5 h-3.5 text-[#5A3D7A]/70" />
        <span className="text-[11px] font-bold text-[#5A3D7A]/70 uppercase tracking-wider">Category</span>
      </div>
      <div className="flex flex-wrap gap-2">
        <FilterChip label="All" active={filter === null} onClick={() => setFilter(null)} />
        {(Object.keys(CATEGORY_LABEL) as VocabCategory[]).map(cat => (
          <FilterChip
            key={cat}
            label={CATEGORY_LABEL[cat]}
            active={filter === cat}
            accent={CATEGORY_ACCENT[cat]}
            onClick={() => setFilter(cat)}
          />
        ))}
      </div>
    </div>
  );
}

function Stat({ label, value, accent }: { label: string; value: number; accent: string }) {
  return (
    <div className="bg-white rounded-xl border border-[#E8D5F0] px-3 py-2 text-center">
      <div className="text-[10px] font-bold uppercase tracking-wider" style={{ color: accent }}>{label}</div>
      <div className="text-xl font-extrabold text-[#2D1B4E] leading-tight">{value}</div>
    </div>
  );
}

function FilterChip({ label, active, accent = '#9B72B8', onClick }: { label: string; active: boolean; accent?: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="text-xs font-bold px-3 py-1.5 rounded-full transition-all"
      style={{
        background: active ? accent : '#FFFDF5',
        color:      active ? 'white' : '#4A2060',
        border:     `2px solid ${active ? accent : '#E8D5F0'}`,
      }}
    >
      {label}
    </button>
  );
}

// ─── Progress bar ────────────────────────────────────────────────

function Progress({ idx, total }: { idx: number; total: number }) {
  const pct = total ? Math.round(((idx + 1) * 100) / total) : 0;
  return (
    <div className="mb-4">
      <div className="flex justify-between text-[11px] font-bold text-[#5A3D7A]/70 uppercase tracking-wider mb-1">
        <span>Card {idx + 1} of {total}</span>
        <span>{pct}%</span>
      </div>
      <div className="h-2 bg-[#E8D5F0] rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-r from-[#E87BAD] to-[#9B72B8]" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

// ─── Card ────────────────────────────────────────────────────────

function Card({ item, flipped, onFlip, state }: {
  item: VocabItem;
  flipped: boolean;
  onFlip: () => void;
  state: VocabCardState | undefined;
}) {
  const accent = CATEGORY_ACCENT[item.category];
  const isNew = !state;
  return (
    <button
      type="button"
      onClick={onFlip}
      className="w-full bg-white rounded-3xl shadow-md border p-6 md:p-8 text-left transition-all active:scale-[0.99] hover:shadow-lg min-h-[280px] md:min-h-[320px] flex flex-col"
      style={{ borderColor: accent }}
    >
      <div className="flex items-center justify-between gap-2 mb-4">
        <span
          className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full text-white"
          style={{ background: accent }}
        >
          {CATEGORY_LABEL[item.category]}
        </span>
        <div className="flex items-center gap-1.5">
          {isNew && (
            <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#FDE8D0] text-[#A75B21]">
              New
            </span>
          )}
          <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#F3E9FC] text-[#4A2060]">
            Band {item.band}
          </span>
        </div>
      </div>

      {!flipped ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <p className="font-serif text-3xl md:text-4xl font-bold text-[#2D1B4E] leading-tight">
            {item.term}
          </p>
          <p className="mt-2 text-[12px] text-[#7A7387] italic">{item.pos}</p>
          <p className="mt-6 text-[11px] text-[#5A3D7A]/60 uppercase tracking-wider font-bold">
            Tap or press Space to flip
          </p>
        </div>
      ) : (
        <div className="flex-1 flex flex-col gap-3">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#9B72B8]">Definition</div>
            <p className="text-base text-[#2E2A33] leading-relaxed">{item.defEn}</p>
          </div>
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#9B72B8]">Spanish</div>
            <p className="text-sm text-[#5A3D7A] italic">{item.translationEs}</p>
          </div>
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#9B72B8]">Example</div>
            <p className="text-sm text-[#2E2A33] italic leading-relaxed">&ldquo;{item.example}&rdquo;</p>
          </div>
          {item.usageNote && (
            <div className="mt-auto pt-2 border-t border-[#E8D5F0]">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#E87BAD]">Note</div>
              <p className="text-[13px] text-[#4A2060] leading-relaxed">{item.usageNote}</p>
            </div>
          )}
        </div>
      )}
    </button>
  );
}

// ─── Rating bar ──────────────────────────────────────────────────

function RatingBar({ disabled, onRate }: { disabled: boolean; onRate: (r: VocabRating) => void }) {
  return (
    <div className="grid grid-cols-4 gap-2 mt-4">
      {RATING_META.map(r => (
        <button
          key={r.rating}
          type="button"
          disabled={disabled}
          onClick={() => onRate(r.rating)}
          className="rounded-2xl px-2 py-3 text-center font-extrabold transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
          style={{
            background: r.bg,
            border: `2px solid ${r.border}`,
            color: r.border,
          }}
        >
          <div className="text-sm md:text-base">{r.label}</div>
          <div className="text-[10px] font-semibold opacity-80 mt-0.5">{r.sub}</div>
          <div className="text-[10px] font-bold opacity-60 mt-1">[{r.key}]</div>
        </button>
      ))}
    </div>
  );
}

// ─── Session done ────────────────────────────────────────────────

function SessionDone({ masteredCount, totalPool, onReset }: {
  masteredCount: number;
  totalPool: number;
  onReset: () => void;
}) {
  return (
    <div className="bg-white rounded-3xl shadow-md border border-[#E8D5F0] p-8 text-center">
      <div className="text-5xl mb-3">🎯</div>
      <h2 className="font-serif text-2xl font-bold text-[#2D1B4E] mb-2">Nothing due right now</h2>
      <p className="text-sm text-[#7A7387] mb-6 leading-relaxed">
        You&apos;re caught up on this deck. {masteredCount} of {totalPool} items are at mastery level (stability &gt; 7 days).
        Come back tomorrow — spaced repetition only works if you give the forgetting curve time to bend.
      </p>
      <div className="flex gap-2 justify-center">
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold text-[#4A2060] border-2 border-[#E8D5F0] hover:bg-[#F3E9FC] transition-all"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Recheck
        </button>
        <Link
          href="/dashboard/student"
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-bold text-white bg-gradient-to-r from-[#5A3D7A] to-[#9B7CB8] shadow-md hover:shadow-lg active:scale-95 transition-all"
        >
          Back to dashboard
        </Link>
      </div>
    </div>
  );
}
