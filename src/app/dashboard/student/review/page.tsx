// FriendlyTeaching.cl — student vocab-review (SRS) runner
//
// Multi-step flow:
//   1. pool-select     → General English vs IELTS Academic (+ history)
//   2. category-select → one category of the chosen pool, or all
//   3. flashcards      → FSRS runner (Again/Hard/Good/Easy)
//   4. fill-blank      → MCQ sentences using ONLY session items
//   5. summary         → recap + writes a VocabSessionDoc
//
// Visual language borrows from the student dashboard (bg-grid canvas,
// Fraunces for headings, Inter for UI, lavender/magenta palette).

'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Sparkles, Flame, Target, CheckCircle2, XCircle, ChevronRight, RotateCcw, Cloud, Volume2 } from 'lucide-react';
import { auth } from '@/lib/firebase/config';
import { onAuthStateChanged } from 'firebase/auth';
import { useVocabReview } from '@/hooks/useVocabReview';
import { useVocabSessionHistory } from '@/hooks/useVocabSessionHistory';
import { useStudentCefrLevel, VOCAB_POOL_LEVELS } from '@/hooks/useStudentCefrLevel';
import { useVocabAudios } from '@/hooks/useVocabAudios';
import { awardBonusXp } from '@/lib/gamification/awardBonusXp';
import { buildFillBlank, type FillBlankQuestion } from '@/lib/vocab/fillBlank';
import { VOCAB_POOLS, POOL_IDS, categoriesInPool, findVocabItem, type VocabPool, type VocabPoolId } from '@/lib/data/vocab';
import type { VocabCardState, VocabCategory, VocabCefrLevel, VocabItem, VocabRating } from '@/types/vocab';

const CATEGORY_LABEL: Record<VocabCategory, string> = {
  'lexical-repertoire':    'Lexical repertoire',
  'linking-adverbs':       'Linking adverbs',
  'subordinators':         'Subordinators',
  'coordinators':          'Coordinators',
  'sentence-openers':      'Sentence openers',
  'academic-collocations': 'Academic collocations',
  'describing-trends':     'Describing trends',
  'everyday-verbs':        'Everyday verbs',
  'everyday-adjectives':   'Everyday adjectives',
  'common-idioms':         'Common idioms',
};
const CATEGORY_ACCENT: Record<VocabCategory, string> = {
  'lexical-repertoire':    '#845ec2',
  'linking-adverbs':       '#E87BAD',
  'subordinators':         '#7ED6E0',
  'coordinators':          '#F4A261',
  'sentence-openers':      '#7BC67E',
  'academic-collocations': '#B48EAD',
  'describing-trends':     '#5FB4CF',
  'everyday-verbs':        '#F4A261',
  'everyday-adjectives':   '#7BC67E',
  'common-idioms':         '#E87BAD',
};

// ─── Audio button (plays an item's example audio) ──────────────
function AudioButton({ src, size = 'sm' }: { src: string | undefined; size?: 'sm' | 'md' }) {
  const [playing, setPlaying] = useState(false);
  const audio = useRef<HTMLAudioElement | null>(null);
  if (!src) return null;
  function play() {
    if (!src) return;
    if (!audio.current) audio.current = new Audio(src);
    else { audio.current.pause(); audio.current.currentTime = 0; audio.current.src = src; }
    audio.current.onended = () => setPlaying(false);
    setPlaying(true);
    audio.current.play().catch(() => setPlaying(false));
  }
  const dim = size === 'md' ? 'w-9 h-9' : 'w-7 h-7';
  return (
    <button
      type="button"
      onClick={(e) => { e.stopPropagation(); play(); }}
      className={`${dim} inline-flex items-center justify-center rounded-full bg-[#f3eefc] text-[#845ec2] hover:bg-[#e5d9f2] hover:text-[#4b3869] transition-all shadow-sm border border-[#e5d9f2] ${playing ? 'animate-pulse' : ''}`}
      title="Listen in context"
      aria-label="Listen in context"
    >
      <Volume2 className={size === 'md' ? 'w-4 h-4' : 'w-3.5 h-3.5'} strokeWidth={2.4} />
    </button>
  );
}

const RATING_META: Array<{ rating: VocabRating; label: string; sub: string; bg: string; border: string; key: string }> = [
  { rating: 1, label: 'Again', sub: 'forgot',       bg: '#FDE2E2', border: '#E25A5A', key: '1' },
  { rating: 2, label: 'Hard',  sub: 'got it, slow', bg: '#FDE8D0', border: '#E89B4A', key: '2' },
  { rating: 3, label: 'Good',  sub: 'got it',       bg: '#E6F6F9', border: '#50B0BF', key: '3' },
  { rating: 4, label: 'Easy',  sub: 'trivial',      bg: '#EAF7EB', border: '#5CA85E', key: '4' },
];

type Step = 'pool-select' | 'category-select' | 'flashcards' | 'fill-blank' | 'summary';

export default function VocabReviewPage() {
  // Auth-safe uid.
  const [uid, setUid] = useState<string>(() => auth.currentUser?.uid ?? '');
  useEffect(() => onAuthStateChanged(auth, (u) => setUid(u?.uid ?? '')), []);

  const [step, setStep] = useState<Step>('pool-select');
  const [poolId, setPoolId] = useState<VocabPoolId | null>(null);
  const [category, setCategory] = useState<VocabCategory | null>(null);

  // Student level from Daily Practice (or the forced-level script).
  // Only applied when the chosen pool actually declares cefrLevel on
  // its items (General English). `levelOverride` lets the student
  // temporarily switch levels without touching their Daily Practice
  // placement.
  const { poolLevel: autoLevel, rawLevel, wasClamped } = useStudentCefrLevel(uid || null);
  const [levelOverride, setLevelOverride] = useState<VocabCefrLevel | null>(null);
  const effectiveLevel: VocabCefrLevel = levelOverride ?? autoLevel;
  // Only pass a cefrLevel filter down when the pool uses it.
  const levelFilter: VocabCefrLevel | null =
    poolId === 'general-english' ? effectiveLevel : null;

  // Session bookkeeping.
  const [sessionItemIds, setSessionItemIds] = useState<string[]>([]);
  const [sessionStartedAt, setSessionStartedAt] = useState<string>('');
  const [blanksCorrect, setBlanksCorrect] = useState(0);
  const [blanksAttempted, setBlanksAttempted] = useState(0);
  const [recorded, setRecorded] = useState(false);

  const history = useVocabSessionHistory(uid || null);

  function resetSession() {
    setPoolId(null);
    setCategory(null);
    setLevelOverride(null);
    setSessionItemIds([]);
    setSessionStartedAt('');
    setBlanksCorrect(0);
    setBlanksAttempted(0);
    setRecorded(false);
    setStep('pool-select');
  }

  // ─── Sign-in guard ─────────────────────────────────────────────
  if (!uid) {
    return (
      <Shell>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="w-full max-w-sm bg-white rounded-3xl shadow-md border border-[#E8D5F0] p-8 text-center">
            <h1 className="font-fun text-2xl font-bold text-[#4b3869] mb-2">Sign in to review</h1>
            <p className="text-sm text-gray-500 mb-6">
              Sign in as a student to build long-term retention of your vocab.
            </p>
            <Link
              href="/dashboard/student"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-white bg-gradient-to-r from-[#5A3D7A] to-[#9B7CB8] shadow-md hover:shadow-lg active:scale-95 transition-all"
            >
              Back
            </Link>
          </div>
        </div>
      </Shell>
    );
  }

  const pool = poolId ? VOCAB_POOLS[poolId] : null;

  return (
    <Shell>
      {step === 'pool-select' && (
        <PoolSelect
          history={history}
          autoLevel={autoLevel}
          rawLevel={rawLevel}
          wasClamped={wasClamped}
          onPick={(p) => { setPoolId(p); setLevelOverride(null); setStep('category-select'); }}
        />
      )}

      {step === 'category-select' && pool && (
        <CategorySelect
          pool={pool}
          uid={uid}
          cefrLevel={levelFilter}
          levelOverride={levelOverride}
          onLevelOverride={setLevelOverride}
          autoLevel={autoLevel}
          onBack={() => setStep('pool-select')}
          onStart={(cat) => {
            setCategory(cat);
            setSessionItemIds([]);
            setSessionStartedAt(new Date().toISOString());
            setBlanksCorrect(0);
            setBlanksAttempted(0);
            setRecorded(false);
            setStep('flashcards');
          }}
        />
      )}

      {step === 'flashcards' && pool && uid && (
        <FlashcardRunner
          key={`${pool.id}:${category ?? 'all'}:${levelFilter ?? 'nolvl'}:${sessionStartedAt}`}
          uid={uid}
          pool={pool}
          category={category}
          cefrLevel={levelFilter}
          onCardReviewed={(itemId) => {
            setSessionItemIds((cur) => (cur.includes(itemId) ? cur : [...cur, itemId]));
          }}
          onFinishFlashcards={() => setStep('fill-blank')}
          onBack={() => setStep('category-select')}
        />
      )}

      {step === 'fill-blank' && pool && (
        <FillBlankRunner
          pool={pool}
          sessionItemIds={sessionItemIds}
          onFinish={(correct, attempted) => {
            setBlanksCorrect(correct);
            setBlanksAttempted(attempted);
            setStep('summary');
          }}
          onSkip={() => setStep('summary')}
        />
      )}

      {step === 'summary' && pool && (
        <SummaryScreen
          pool={pool}
          category={category}
          sessionItemIds={sessionItemIds}
          sessionStartedAt={sessionStartedAt}
          blanksCorrect={blanksCorrect}
          blanksAttempted={blanksAttempted}
          recorded={recorded}
          onRecord={async () => {
            if (recorded) return;
            await history.record({
              poolId:          pool.id,
              poolLabel:       pool.label,
              category:        category ?? 'all',
              categoryLabel:   category ? CATEGORY_LABEL[category] : 'All categories',
              startedAt:       sessionStartedAt,
              finishedAt:      new Date().toISOString(),
              itemIds:         sessionItemIds,
              cardsReviewed:   sessionItemIds.length,
              blanksAttempted,
              blanksCorrect,
              ...(levelFilter ? { cefrLevel: levelFilter } : {}),
            });
            // Session-completion XP bonus: 2 per blank right + 5 for
            // finishing. Still side-channel — no streak / mission bump.
            const bonus = blanksCorrect * 2 + 5;
            void awardBonusXp(uid, bonus);
            setRecorded(true);
          }}
          onDone={resetSession}
        />
      )}
    </Shell>
  );
}

// ─── Shell + hero ────────────────────────────────────────────────

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-grid">
      <div className="max-w-3xl mx-auto px-4 py-6 md:py-10">
        <div className="mb-5">
          <Link
            href="/dashboard/student"
            className="inline-flex items-center gap-1.5 text-sm text-[#5A3D7A]/80 hover:text-[#4A2060] font-semibold"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Dashboard
          </Link>
        </div>
        {children}
      </div>
    </div>
  );
}

function HeroCard({ title, subtitle, emoji, gradient }: {
  title: string; subtitle: string; emoji?: string; gradient: string;
}) {
  return (
    <div
      className="rounded-3xl p-6 md:p-8 relative overflow-hidden mb-6 shadow-md border border-white/30"
      style={{ background: gradient }}
    >
      <div
        className="absolute -right-10 -bottom-10 w-48 h-48 rounded-full pointer-events-none"
        style={{ background: 'rgba(255,255,255,0.18)', filter: 'blur(32px)' }}
      />
      <div className="relative z-10 text-white">
        <div className="flex items-center gap-2 mb-2">
          {emoji ? <span className="text-2xl md:text-3xl">{emoji}</span> : <Sparkles className="w-6 h-6" strokeWidth={2.3} />}
          <h1 className="font-fun text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">{title}</h1>
        </div>
        <p className="font-serif italic text-sm md:text-base opacity-90 leading-relaxed">{subtitle}</p>
      </div>
    </div>
  );
}

// ─── Step 1 · Pool select ────────────────────────────────────────

function PoolSelect({ history, autoLevel, rawLevel, wasClamped, onPick }: {
  history: ReturnType<typeof useVocabSessionHistory>;
  autoLevel: VocabCefrLevel;
  rawLevel: string | null;
  wasClamped: boolean;
  onPick: (p: VocabPoolId) => void;
}) {
  return (
    <>
      <HeroCard
        title="Review your vocabulary"
        subtitle="Spaced repetition tuned per card — we only resurface a word just before you&rsquo;re likely to forget it."
        emoji="✨"
        gradient="linear-gradient(135deg, #2D1B4E 0%, #5A3D7A 55%, #9B72B8 100%)"
      />

      <HistoryCard history={history} />

      <div className="mt-6">
        <div className="flex items-center gap-2 mb-3 px-1">
          <Target className="w-4 h-4 text-[#5A3D7A]" strokeWidth={2.4} />
          <h2 className="font-fun text-xl md:text-2xl font-bold text-[#4b3869]">Pick a deck</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {POOL_IDS.map((pid) => {
            const p = VOCAB_POOLS[pid];
            const isLevelled = p.id === 'general-english';
            const levelItems = isLevelled ? p.items.filter(it => it.cefrLevel === autoLevel).length : 0;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => onPick(p.id)}
                className="text-left bg-white rounded-3xl p-5 md:p-6 shadow-md border-2 border-[#E8D5F0] hover:border-[#9B72B8] hover:shadow-lg active:scale-[0.98] transition-all"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className="inline-flex items-center justify-center w-10 h-10 rounded-2xl text-xl"
                    style={{ background: `${p.accent}20`, color: p.accent }}
                  >
                    {p.emoji}
                  </span>
                  <h3 className="font-fun text-xl font-bold text-[#4b3869]">{p.label}</h3>
                </div>
                <p className="font-serif italic text-sm text-[#5a4a6e] leading-relaxed mb-3">{p.tagline}</p>
                {isLevelled && (
                  <div className="mb-3 flex items-center gap-2 flex-wrap">
                    <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider px-2 py-1 rounded-full bg-[#f3eefc] text-[#845ec2]">
                      Your level · {autoLevel}
                    </span>
                    {wasClamped && rawLevel && (
                      <span className="text-[10px] text-[#9474c4] italic">
                        (from {rawLevel} in Daily Practice)
                      </span>
                    )}
                  </div>
                )}
                <div className="flex items-center justify-between text-xs text-[#7A7387]">
                  <span>
                    {isLevelled
                      ? <>{levelItems} items at {autoLevel} · {p.items.length} total</>
                      : <>{p.items.length} items · {categoriesInPool(p.id).length} categories</>}
                  </span>
                  <ChevronRight className="w-4 h-4 text-[#9B72B8]" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}

function HistoryCard({ history }: { history: ReturnType<typeof useVocabSessionHistory> }) {
  if (history.loading && !history.sessions.length) {
    return (
      <div className="rounded-2xl bg-white border border-[#E8D5F0] p-4 shadow-sm">
        <p className="text-sm text-[#7A7387]">Loading your history…</p>
      </div>
    );
  }
  const latest = history.sessions.slice(0, 2);
  const older = history.sessions.slice(2);
  return (
    <div className="rounded-2xl bg-white border border-[#E8D5F0] p-4 md:p-5 shadow-sm">
      <div className="grid grid-cols-3 gap-2 mb-4">
        <Stat label="Streak"     value={history.streakDays}  suffix="d"   accent="#F4A261" icon={<Flame className="w-3.5 h-3.5" />} />
        <Stat label="Total cards" value={history.totalCards} accent="#845ec2" icon={<Sparkles className="w-3.5 h-3.5" />} />
        <Stat label="Blanks"      value={history.totalCorrect} suffix={`/${history.totalBlanks || 0}`} accent="#7BC67E" icon={<Target className="w-3.5 h-3.5" />} />
      </div>
      <div>
        <div className="flex items-center justify-between mb-2">
          <div className="text-[10px] font-bold uppercase tracking-wider text-[#7A7387]">Recent sessions</div>
          <div className="inline-flex items-center gap-1 text-[10px] font-bold text-[#7BC67E]">
            <Cloud className="w-3 h-3" strokeWidth={2.4} /> Your progress · auto-saved
          </div>
        </div>
        {latest.length === 0 ? (
          <p className="text-xs text-[#7A7387] italic">No sessions yet — pick a deck below to start one.</p>
        ) : (
          <>
            <ul className="space-y-1.5">
              {latest.map(s => <SessionRow key={s.id} s={s} />)}
            </ul>
            {older.length > 0 && (
              <details className="group mt-2">
                <summary className="cursor-pointer list-none inline-flex items-center gap-1 text-[11px] font-bold text-[#845ec2] hover:text-[#4b3869] select-none">
                  <ChevronRight className="w-3 h-3 transition-transform group-open:rotate-90" strokeWidth={2.6} />
                  Show {older.length} earlier session{older.length === 1 ? '' : 's'}
                </summary>
                <ul className="mt-2 space-y-1.5 pl-4 border-l border-[#e5d9f2]">
                  {older.map(s => <SessionRow key={s.id} s={s} />)}
                </ul>
              </details>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function SessionRow({ s }: { s: import('@/types/vocab').VocabSessionDoc }) {
  return (
    <li className="flex items-center justify-between text-xs">
      <div className="flex items-center gap-2 min-w-0">
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#845ec2]" />
        <span className="font-semibold text-[#4b3869] truncate">{s.poolLabel}</span>
        <span className="text-[#7A7387] truncate">· {s.categoryLabel}</span>
      </div>
      <span className="text-[#7A7387] whitespace-nowrap">
        {s.cardsReviewed} card{s.cardsReviewed === 1 ? '' : 's'}
        {s.blanksAttempted ? ` · ${s.blanksCorrect}/${s.blanksAttempted}` : ''}
      </span>
    </li>
  );
}

function Stat({ label, value, suffix, accent, icon }: { label: string; value: number | string; suffix?: string; accent: string; icon?: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-[#E8D5F0] bg-white px-3 py-2 text-center">
      <div className="flex items-center justify-center gap-1 text-[10px] font-bold uppercase tracking-wider" style={{ color: accent }}>
        {icon}{label}
      </div>
      <div className="text-xl font-extrabold text-[#4b3869] leading-tight mt-0.5">
        {value}{suffix ? <span className="text-sm font-bold text-[#7A7387]">{suffix}</span> : null}
      </div>
    </div>
  );
}

// ─── Step 2 · Category select ────────────────────────────────────

function CategorySelect({ pool, uid, cefrLevel, levelOverride, onLevelOverride, autoLevel, onBack, onStart }: {
  pool: VocabPool;
  uid: string;
  cefrLevel: VocabCefrLevel | null;
  levelOverride: VocabCefrLevel | null;
  onLevelOverride: (lvl: VocabCefrLevel | null) => void;
  autoLevel: VocabCefrLevel;
  onBack: () => void;
  onStart: (cat: VocabCategory | null) => void;
}) {
  // Peek at cards so we can show per-category due/new/mastered. We
  // subscribe to the FULL pool (no filter) because we need the counts
  // for every category — the filter happens on session start.
  const { cards } = useVocabReview(uid, { category: null });
  const now = new Date();
  const cats = categoriesInPool(pool.id);
  const isLevelled = pool.id === 'general-english';

  function countsFor(cat: VocabCategory | null) {
    let items = cat ? pool.items.filter(i => i.category === cat) : pool.items;
    // Scope by CEFR level only when the pool is levelled.
    if (isLevelled && cefrLevel) {
      items = items.filter(i => !i.cefrLevel || i.cefrLevel === cefrLevel);
    }
    let due = 0, fresh = 0, mastered = 0;
    for (const it of items) {
      const st = cards[it.id];
      if (!st) fresh++;
      else if (new Date(st.due).getTime() <= now.getTime()) due++;
      else if (st.state === 2 && st.stability > 7) mastered++;
    }
    return { due, fresh, mastered, total: items.length };
  }

  const gradient = `linear-gradient(135deg, ${pool.accent} 0%, ${pool.accent}CC 55%, #2D1B4E 120%)`;

  return (
    <>
      <HeroCard
        title={pool.label}
        subtitle={pool.tagline}
        emoji={pool.emoji}
        gradient={gradient}
      />
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-fun text-xl md:text-2xl font-bold text-[#4b3869]">Choose a category</h2>
        <button
          type="button"
          onClick={onBack}
          className="text-xs font-bold text-[#5A3D7A]/70 hover:text-[#4A2060]"
        >
          ← Change deck
        </button>
      </div>

      {isLevelled && (
        <div className="mb-4 rounded-2xl bg-white border border-[#E8D5F0] px-4 py-3 shadow-sm flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#845ec2]">Level</span>
            {VOCAB_POOL_LEVELS.map(lvl => {
              const active = cefrLevel === lvl;
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => onLevelOverride(lvl === autoLevel ? null : lvl)}
                  className="text-xs font-extrabold px-3 py-1 rounded-full transition-all"
                  style={{
                    background: active ? '#845ec2' : '#faf7fd',
                    color:      active ? 'white' : '#4b3869',
                    border:     `2px solid ${active ? '#845ec2' : '#e5d9f2'}`,
                  }}
                >
                  {lvl}
                </button>
              );
            })}
          </div>
          <div className="text-[11px] text-[#9474c4]">
            {levelOverride
              ? <>Override · <button type="button" onClick={() => onLevelOverride(null)} className="underline font-bold hover:text-[#845ec2]">back to your level ({autoLevel})</button></>
              : <>Matched to your Daily Practice level</>}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* "All" tile first */}
        <CategoryTile
          key="__all"
          label="All categories"
          accent={pool.accent}
          counts={countsFor(null)}
          onClick={() => onStart(null)}
        />
        {cats.map(cat => (
          <CategoryTile
            key={cat}
            label={CATEGORY_LABEL[cat]}
            accent={CATEGORY_ACCENT[cat]}
            counts={countsFor(cat)}
            onClick={() => onStart(cat)}
          />
        ))}
      </div>
    </>
  );
}

function CategoryTile({ label, accent, counts, onClick }: {
  label: string;
  accent: string;
  counts: { due: number; fresh: number; mastered: number; total: number };
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="text-left bg-white rounded-2xl p-4 md:p-5 shadow-sm border-2 border-[#E8D5F0] hover:shadow-md hover:border-[#9B72B8] active:scale-[0.98] transition-all flex flex-col gap-3"
    >
      <div className="flex items-center justify-between">
        <h3 className="font-fun text-base md:text-lg font-bold text-[#4b3869] leading-tight">{label}</h3>
        <span className="text-[10px] font-extrabold uppercase tracking-wider text-white px-2 py-0.5 rounded-full" style={{ background: accent }}>
          {counts.total}
        </span>
      </div>
      <div className="grid grid-cols-3 gap-1.5 text-center">
        <TileStat label="Due"      value={counts.due}      accent="#E87BAD" />
        <TileStat label="New"      value={counts.fresh}    accent="#F4A261" />
        <TileStat label="Mastered" value={counts.mastered} accent="#7BC67E" />
      </div>
      <div className="flex items-center justify-end text-xs font-bold" style={{ color: accent }}>
        Start <ChevronRight className="w-3.5 h-3.5" />
      </div>
    </button>
  );
}

function TileStat({ label, value, accent }: { label: string; value: number; accent: string }) {
  return (
    <div className="rounded-lg bg-[#FAF8FD] border border-[#EBE2F5] py-1.5">
      <div className="text-[9px] font-bold uppercase tracking-wider" style={{ color: accent }}>{label}</div>
      <div className="text-sm font-extrabold text-[#4b3869] leading-none mt-0.5">{value}</div>
    </div>
  );
}

// ─── Step 3 · Flashcard runner ───────────────────────────────────

function FlashcardRunner({ uid, pool, category, cefrLevel, onCardReviewed, onFinishFlashcards, onBack }: {
  uid: string;
  pool: VocabPool;
  category: VocabCategory | null;
  cefrLevel: VocabCefrLevel | null;
  onCardReviewed: (itemId: string) => void;
  onFinishFlashcards: () => void;
  onBack: () => void;
}) {
  // Filter the pool to the chosen category + level. We pass the filter
  // into useVocabReview so the queue is naturally scoped.
  const { loading, queue, dueCount, newCount, masteredCount, cards, rate } =
    useVocabReview(uid, { category, cefrLevel });

  // Local to this session: freeze the queue at mount so items added
  // mid-session (by another tab) don't reshuffle under the student.
  const [frozenQueue, setFrozenQueue] = useState<VocabItem[] | null>(null);
  useEffect(() => {
    if (!loading && frozenQueue === null) {
      // Scope to the chosen pool as well, since useVocabReview reads
      // ALL_VOCAB_ITEMS internally.
      const scoped = queue.filter(it => pool.items.some(p => p.id === it.id));
      setFrozenQueue(scoped);
    }
  }, [loading, queue, frozenQueue, pool.items]);

  // Prefetch audio URLs for every item we may render in this session.
  const audios = useVocabAudios(frozenQueue ? frozenQueue.map(it => it.id) : []);

  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  async function handleRate(r: VocabRating) {
    if (!frozenQueue) return;
    const cur = frozenQueue[idx];
    if (!cur) return;
    await rate(cur.id, r);
    onCardReviewed(cur.id);
    // Side-channel XP — tops up level only, no streak / mission bump.
    // Again=0 (effort but wrong), Hard=1, Good=2, Easy=3.
    const xp = r === 1 ? 0 : r === 2 ? 1 : r === 3 ? 2 : 3;
    if (xp > 0) { void awardBonusXp(uid, xp); }
    setFlipped(false);
    setIdx(i => i + 1);
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.repeat) return;
      if (!frozenQueue || !frozenQueue[idx]) return;
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); setFlipped(f => !f); return; }
      if (!flipped) return;
      if (e.key === '1') { e.preventDefault(); handleRate(1); }
      else if (e.key === '2') { e.preventDefault(); handleRate(2); }
      else if (e.key === '3') { e.preventDefault(); handleRate(3); }
      else if (e.key === '4') { e.preventDefault(); handleRate(4); }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [frozenQueue, idx, flipped]);

  if (loading || frozenQueue === null) {
    return <div className="text-center text-sm text-[#5A3D7A]/60 py-12">Loading your deck…</div>;
  }

  const total = frozenQueue.length;
  const cur = frozenQueue[idx];
  const done = !cur;

  return (
    <>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#845ec2]">
            {pool.label}{cefrLevel ? <> · <span className="text-[#4b3869]">{cefrLevel}</span></> : null}
          </div>
          <h2 className="font-fun text-xl md:text-2xl font-bold text-[#4b3869] leading-tight">
            {category ? CATEGORY_LABEL[category] : 'All categories'}
          </h2>
        </div>
        <button
          type="button"
          onClick={onBack}
          className="text-xs font-bold text-[#5A3D7A]/70 hover:text-[#4A2060]"
        >
          ← Change category
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-4">
        <Stat label="Due"      value={dueCount}      accent="#E87BAD" />
        <Stat label="New"      value={newCount}      accent="#F4A261" />
        <Stat label="Mastered" value={masteredCount} accent="#7BC67E" />
      </div>

      {done ? (
        <div className="bg-white rounded-3xl shadow-md border border-[#E8D5F0] p-8 text-center">
          <div className="text-5xl mb-3">🎯</div>
          <h3 className="font-fun text-xl font-bold text-[#4b3869] mb-2">Deck complete for now</h3>
          <p className="text-sm text-[#7A7387] mb-6 leading-relaxed">
            {total === 0
              ? 'Nothing due in this slice yet — pick another category or come back tomorrow.'
              : 'Ready for the next step? Let\'s see if you can use those words in context.'}
          </p>
          <div className="flex gap-2 justify-center">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold text-[#4A2060] border-2 border-[#E8D5F0] hover:bg-[#F3E9FC] transition-all"
            >
              Pick another category
            </button>
            <button
              type="button"
              onClick={onFinishFlashcards}
              disabled={total === 0}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-bold text-white bg-gradient-to-r from-[#5A3D7A] to-[#9B7CB8] shadow-md hover:shadow-lg active:scale-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Fill-in-the-blank <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <>
          <Progress idx={idx} total={total} />
          <Card item={cur} flipped={flipped} onFlip={() => setFlipped(f => !f)} state={cards[cur.id]} audioUrl={audios[cur.id]} />
          <RatingBar disabled={!flipped} onRate={handleRate} />
          <p className="text-[12px] text-[#7A7387] text-center mt-6">
            Space / Enter → flip · 1·2·3·4 → rate once flipped
          </p>
        </>
      )}
    </>
  );
}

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

function Card({ item, flipped, onFlip, state, audioUrl }: {
  item: VocabItem; flipped: boolean; onFlip: () => void; state: VocabCardState | undefined; audioUrl?: string;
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
        <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full text-white" style={{ background: accent }}>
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
          <p className="font-fun text-3xl md:text-4xl font-bold text-[#4b3869] leading-tight">{item.term}</p>
          <p className="mt-2 text-[12px] text-[#7A7387] italic">{item.pos}</p>
          <p className="mt-6 text-[11px] text-[#5A3D7A]/60 uppercase tracking-wider font-bold">Tap or press Space to flip</p>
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
            <div className="flex items-center justify-between gap-2">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#9B72B8]">Example</div>
              <AudioButton src={audioUrl} />
            </div>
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
          style={{ background: r.bg, border: `2px solid ${r.border}`, color: r.border }}
        >
          <div className="text-sm md:text-base">{r.label}</div>
          <div className="text-[10px] font-semibold opacity-80 mt-0.5">{r.sub}</div>
          <div className="text-[10px] font-bold opacity-60 mt-1">[{r.key}]</div>
        </button>
      ))}
    </div>
  );
}

// ─── Step 4 · Fill-blank ─────────────────────────────────────────

function FillBlankRunner({ pool, sessionItemIds, onFinish, onSkip }: {
  pool: VocabPool;
  sessionItemIds: string[];
  onFinish: (correct: number, attempted: number) => void;
  onSkip: () => void;
}) {
  const questions = useMemo<FillBlankQuestion[]>(() => {
    const items = sessionItemIds.map(findVocabItem).filter((x): x is VocabItem => !!x);
    if (!items.length) return [];
    return buildFillBlank(items, pool.items, { count: Math.min(10, items.length) });
  }, [sessionItemIds, pool.items]);

  // Prefetch audio for the items the student will see — but only play
  // after they've answered, so the audio never gives away the blank.
  const audios = useVocabAudios(questions.map(q => q.itemId));

  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [attemptedCount, setAttemptedCount] = useState(0);

  if (!questions.length) {
    return (
      <div className="bg-white rounded-3xl shadow-md border border-[#E8D5F0] p-8 text-center">
        <div className="text-5xl mb-3">📝</div>
        <h3 className="font-fun text-xl font-bold text-[#4b3869] mb-2">No fill-blank this round</h3>
        <p className="text-sm text-[#7A7387] mb-6 leading-relaxed">
          None of the items you reviewed had a sentence we can blank cleanly — that happens sometimes with
          multi-slot patterns. Jump to the summary and we&rsquo;ll log the session.
        </p>
        <button
          type="button"
          onClick={() => onFinish(0, 0)}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-bold text-white bg-gradient-to-r from-[#5A3D7A] to-[#9B7CB8] shadow-md hover:shadow-lg active:scale-95 transition-all"
        >
          Continue <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  const cur = questions[idx];
  const done = !cur;

  function pick(optionIdx: number) {
    if (picked !== null) return;
    setPicked(optionIdx);
    setAttemptedCount(c => c + 1);
    if (optionIdx === cur.correctIdx) setCorrectCount(c => c + 1);
  }

  function next() {
    setPicked(null);
    setIdx(i => i + 1);
  }

  if (done) {
    // Auto-finish once we fall off the end.
    onFinish(correctCount, attemptedCount);
    return null;
  }

  const [front, back] = cur.sentence.split('___');
  const feedback = picked === null ? null : picked === cur.correctIdx ? 'correct' : 'wrong';

  return (
    <>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#845ec2]">{pool.label} · Fill the blank</div>
          <h2 className="font-fun text-xl md:text-2xl font-bold text-[#4b3869] leading-tight">Put it to work</h2>
        </div>
        <button
          type="button"
          onClick={onSkip}
          className="text-xs font-bold text-[#5A3D7A]/70 hover:text-[#4A2060]"
        >
          Skip →
        </button>
      </div>

      <div className="flex items-center justify-between mb-2 text-[11px] font-bold text-[#5A3D7A]/70 uppercase tracking-wider">
        <span>Question {idx + 1} of {questions.length}</span>
        <span>{correctCount}/{attemptedCount} correct</span>
      </div>
      <div className="h-2 bg-[#E8D5F0] rounded-full overflow-hidden mb-6">
        <div className="h-full bg-gradient-to-r from-[#7BC67E] to-[#9B72B8]" style={{ width: `${Math.round(((idx + 1) * 100) / questions.length)}%` }} />
      </div>

      <div className="bg-white rounded-3xl shadow-md border border-[#E8D5F0] p-6 md:p-8">
        <p className="text-base md:text-lg text-[#4b3869] leading-relaxed font-medium">
          {front}
          <span className="inline-block px-2 py-0.5 mx-1 rounded-md border-b-2 border-[#9B72B8] bg-[#F3E9FC] font-bold text-[#4A2060] text-base align-baseline">
            {picked === null ? '______' : cur.options[cur.correctIdx]}
          </span>
          {back}
        </p>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2">
          {cur.options.map((opt, i) => {
            const isCorrect = i === cur.correctIdx;
            const isPicked  = picked === i;
            const show      = picked !== null;
            const base = 'text-left px-4 py-3 rounded-2xl border-2 text-sm font-semibold transition-all';
            let cls = `${base} bg-white border-[#E8D5F0] text-[#4b3869] hover:border-[#9B72B8]`;
            if (show) {
              if (isCorrect) cls = `${base} bg-[#EAF7EB] border-[#7BC67E] text-[#1e5c22]`;
              else if (isPicked) cls = `${base} bg-[#FDE2E2] border-[#E25A5A] text-[#9c2e5c]`;
              else cls = `${base} bg-white border-[#E8D5F0] text-[#7A7387] opacity-60`;
            }
            return (
              <button key={i} type="button" onClick={() => pick(i)} disabled={picked !== null} className={cls}>
                <span className="inline-block w-5 h-5 rounded-full border border-current text-[11px] font-extrabold leading-5 text-center mr-2">
                  {String.fromCharCode(65 + i)}
                </span>
                {opt}
                {show && isCorrect && <CheckCircle2 className="inline w-4 h-4 ml-2 align-middle" />}
                {show && isPicked && !isCorrect && <XCircle className="inline w-4 h-4 ml-2 align-middle" />}
              </button>
            );
          })}
        </div>

        {feedback && (
          <div className={`mt-4 p-3 rounded-2xl text-sm font-bold flex items-center justify-center gap-3 ${
            feedback === 'correct' ? 'bg-[#EAF7EB] text-[#1e5c22]' : 'bg-[#FDE2E2] text-[#9c2e5c]'
          }`}>
            <span>
              {feedback === 'correct'
                ? 'Nice — that one sticks.'
                : <>Not quite. The sentence wanted <b>{cur.options[cur.correctIdx]}</b>.</>}
            </span>
            <AudioButton src={audios[cur.itemId]} />
          </div>
        )}

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={next}
            disabled={picked === null}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-bold text-white bg-gradient-to-r from-[#5A3D7A] to-[#9B7CB8] shadow-md hover:shadow-lg active:scale-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {idx === questions.length - 1 ? 'Finish' : 'Next'} <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </>
  );
}

// ─── Step 5 · Summary ────────────────────────────────────────────

function SummaryScreen({ pool, category, sessionItemIds, sessionStartedAt, blanksCorrect, blanksAttempted, recorded, onRecord, onDone }: {
  pool: VocabPool;
  category: VocabCategory | null;
  sessionItemIds: string[];
  sessionStartedAt: string;
  blanksCorrect: number;
  blanksAttempted: number;
  recorded: boolean;
  onRecord: () => Promise<void>;
  onDone: () => void;
}) {
  // Record once on mount — idempotent (the component guards with `recorded`).
  useEffect(() => { onRecord(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, []);

  const minutes = Math.max(1, Math.round((Date.now() - new Date(sessionStartedAt).getTime()) / 60000));
  const pct = blanksAttempted ? Math.round((blanksCorrect * 100) / blanksAttempted) : 0;

  return (
    <>
      <HeroCard
        title="Session logged ✨"
        subtitle="Your schedule is updated. The next review for each card is already lined up."
        emoji="🏁"
        gradient="linear-gradient(135deg, #0F7A4F 0%, #33A26E 55%, #7BC67E 120%)"
      />

      <div className="bg-white rounded-3xl shadow-md border border-[#E8D5F0] p-6 md:p-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-6">
          <Stat label="Cards"    value={sessionItemIds.length} accent="#845ec2" />
          <Stat label="Blanks"   value={blanksCorrect} suffix={`/${blanksAttempted || 0}`} accent="#7BC67E" />
          <Stat label="Accuracy" value={pct} suffix="%" accent="#E87BAD" />
          <Stat label="Time"     value={minutes} suffix=" min" accent="#F4A261" />
        </div>

        <div className="mb-6">
          <div className="text-[10px] font-bold uppercase tracking-wider text-[#7A7387] mb-2">
            {pool.label} · {category ? CATEGORY_LABEL[category] : 'All categories'}
          </div>
          <p className="text-sm text-[#5A4A6E] leading-relaxed">
            {recorded
              ? 'Saved to your personal history. Come back tomorrow — the forgetting curve only bends with repetition.'
              : 'Saving your session…'}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 justify-end">
          <button
            type="button"
            onClick={onDone}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold text-[#4A2060] border-2 border-[#E8D5F0] hover:bg-[#F3E9FC] transition-all"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Another deck
          </button>
          <Link
            href="/dashboard/student"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-bold text-white bg-gradient-to-r from-[#5A3D7A] to-[#9B7CB8] shadow-md hover:shadow-lg active:scale-95 transition-all"
          >
            Back to dashboard
          </Link>
        </div>
      </div>
    </>
  );
}
