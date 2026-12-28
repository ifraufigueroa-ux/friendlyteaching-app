// FriendlyTeaching.cl — Random Topic Simulator · A2
//
// Elementary-friendly variant of the general RTS. Same deck-of-cards
// mechanic (draw 5 face-down cards, pick one, flip it to reveal the
// topic + follow-ups) but the pool is the A2 bank from
// src/lib/data/randomTopicsA2.ts — short follow-ups, concrete prompts,
// no abstract vocabulary.
//
// Extra filter row vs the general RTS: three level chips (A2 / A2+ /
// A2→B1) so the teacher can keep the deck safely at elementary level
// or push a student toward B1 with the bridge subset.
//
// Deliberately leaner than the general RTS:
//   · No per-student Firestore progress tracking — a session is just
//     the local practiced counter. A2 students tend to practice in
//     short sessions, and the teacher usually knows what they've
//     covered without needing the persisted list.
//   · If we want tracking later, we can port useRandomTopicProgress
//     with a different collection suffix — out of scope for this
//     first pass.

'use client';

import { useEffect, useMemo, useState } from 'react';
import { Crown, Target, Sparkles, HelpCircle, X } from 'lucide-react';
import TopBar from '@/components/layout/TopBar';
import FullscreenButton, { useIsFullscreen } from '@/components/ui/FullscreenButton';
import {
  A2_RANDOM_TOPICS,
  A2_RANDOM_TOPIC_CATEGORIES,
  A2_RANDOM_TOPIC_CATEGORY_META,
  A2_RANDOM_TOPIC_LEVELS,
  A2_LEVEL_META,
  a2RandomTopicCounts,
  a2RandomTopicLevelCounts,
  type RandomTopicA2,
  type RandomTopicA2Level,
} from '@/lib/data/randomTopicsA2';
import type { RandomTopicCategory } from '@/lib/data/randomTopics';

// localStorage keys — distinct from the general RTS so preferences
// don't collide.
const LS_CATS   = 'rt-sim-a2:selectedCategories:v1';
const LS_LEVELS = 'rt-sim-a2:selectedLevels:v1';
const LS_DISA   = 'rt-sim-a2:disabledTopicIds:v1';

// How many cards the deck deals in one draw. Matches the general RTS.
const DRAW_SIZE = 5;

// ── Card view ────────────────────────────────────────────────────────
function TopicCard({
  topic, flipped, onClick, small,
}: {
  topic: RandomTopicA2;
  flipped: boolean;
  onClick?: () => void;
  small?: boolean;
}) {
  const meta  = A2_RANDOM_TOPIC_CATEGORY_META[topic.category];
  const lvl   = A2_LEVEL_META[topic.level];
  // "?" hint popover state. Local to the card so each dealt card has
  // its own open/closed flag. Tapping the "?" stops propagation so the
  // card doesn't flip / navigate under the modal.
  const [tipsOpen, setTipsOpen] = useState(false);
  const interactive = !!onClick;
  return (
    <div
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      onClick={onClick}
      onKeyDown={interactive
        ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick?.(); } }
        : undefined}
      className={`relative ${small ? 'w-40 h-56' : 'w-[26rem] max-w-full h-[34rem]'} ${interactive ? 'cursor-pointer' : 'cursor-default'} group focus:outline-none`}
      style={{ perspective: '1500px' }}
    >
      <div
        className="absolute inset-0 transition-transform duration-700"
        style={{ transformStyle: 'preserve-3d', transform: flipped ? 'rotateY(180deg)' : 'rotateY(0)' }}
      >
        {/* Face-down */}
        <div
          className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${meta.gradient} shadow-2xl border-2 border-white/20 overflow-hidden flex flex-col items-center justify-center text-white p-6 group-hover:scale-[1.03] group-disabled:group-hover:scale-100 transition-transform`}
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="absolute inset-3 border-2 border-white/15 rounded-xl" />
          <div className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-widest text-white/40">Topic · A2</div>
          <div className="absolute bottom-3 right-3 text-[10px] font-bold uppercase tracking-widest text-white/40">Speak</div>
          <div className="text-[64px] drop-shadow-xl">🎴</div>
          <div className="mt-3 text-xs font-bold uppercase tracking-widest text-white/80">FriendlyTeaching</div>
        </div>

        {/* Face-up */}
        <div
          className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${meta.gradient} shadow-2xl border-2 border-white/30 overflow-hidden text-white p-6`}
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          {/* Inner white panel for readability */}
          <div className="absolute inset-3 bg-white rounded-xl flex flex-col p-5">
            <div className="flex items-center justify-between mb-2">
              <span className={`text-[10px] font-extrabold uppercase tracking-widest px-2 py-0.5 rounded-full bg-gradient-to-br ${meta.gradient} text-white`}>
                {meta.icon} {topic.category}
              </span>
              <span className={`text-[10px] font-extrabold uppercase tracking-widest px-2 py-0.5 rounded-full ${lvl.chipBg} ${lvl.chipText}`}>
                {lvl.label}
              </span>
            </div>

            <div className="flex-1 flex flex-col justify-center mt-4">
              <div className={`${small ? 'text-4xl' : 'text-6xl'} mb-3`}>{topic.emoji}</div>

              {/* Topic line + "?" hint toggle. The button only renders
                  on the full-size card (we don't want the small dealt
                  card to carry it). It stops click propagation so the
                  parent card doesn't register the click as a flip. */}
              <div className="flex items-start justify-between gap-2 mb-5">
                <h2 className={`${small ? 'text-sm' : 'text-2xl md:text-[26px]'} font-bold text-[#4b3869] leading-tight font-serif flex-1`}>
                  {topic.topic}
                </h2>
                {!small && topic.answerTips && (
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); setTipsOpen(true); }}
                    aria-label="Show recommended tenses and phrases"
                    title="How to answer"
                    className="flex-shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#f3eefc] text-[#845ec2] hover:bg-[#e5d9f2] hover:text-[#4b3869] border border-[#e5d9f2] transition-colors shadow-sm"
                  >
                    <HelpCircle className="w-4 h-4" strokeWidth={2.5} />
                  </button>
                )}
              </div>

              {!small && (
                <>
                  <p className="font-serif italic text-[13px] text-[#845ec2]/80 mb-2 tracking-wide">Follow-ups</p>
                  <ul className="space-y-2">
                    {topic.followUps.map((q, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className={`flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br ${meta.gradient} text-white text-[11px] font-bold flex items-center justify-center mt-0.5`}>
                          {i + 1}
                        </span>
                        <p className="text-[#4b3869] text-[15px] leading-snug pt-0.5">{q}</p>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* "?" hint popover — fixed overlay, click outside to dismiss */}
      {tipsOpen && topic.answerTips && (
        <div
          onClick={(e) => { e.stopPropagation(); setTipsOpen(false); }}
          className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4 cursor-default"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-5 border-2 border-[#e5d9f2] cursor-default"
          >
            <div className="flex items-start justify-between mb-3 gap-2">
              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-black uppercase tracking-widest text-[#845ec2] mb-1">How to answer</p>
                <h3 className="font-serif text-base font-bold text-[#4b3869] leading-tight">{topic.topic}</h3>
              </div>
              <button
                type="button"
                onClick={() => setTipsOpen(false)}
                aria-label="Close"
                className="flex-shrink-0 w-8 h-8 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 inline-flex items-center justify-center"
              >
                <X className="w-4 h-4" strokeWidth={2.5} />
              </button>
            </div>

            <div className="space-y-3">
              <div className="rounded-2xl bg-[#f3eefc] border border-[#e5d9f2] p-3">
                <p className="text-[10px] font-black uppercase tracking-widest text-[#845ec2] mb-1.5">Recommended tenses</p>
                <ul className="space-y-0.5 text-sm text-[#4b3869] leading-snug">
                  {topic.answerTips.tenses.map((t, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#9474c4] flex-shrink-0 mt-0.5">·</span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3">
                <p className="text-[10px] font-black uppercase tracking-widest text-emerald-700 mb-1.5">Short phrases you can use</p>
                <ul className="space-y-0.5 text-sm text-emerald-900 leading-snug">
                  {topic.answerTips.phrases.map((p, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-emerald-500 flex-shrink-0 mt-0.5">›</span>
                      <span className="italic">&ldquo;{p}&rdquo;</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-[11px] text-slate-500 text-center italic mt-2">
                Use these as a jump-off — your own words always win.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Helpers ──────────────────────────────────────────────────────────
function shuffleIndices(n: number): number[] {
  const arr = Array.from({ length: n }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// ── Page ─────────────────────────────────────────────────────────────
export default function RandomTopicsA2Page() {
  const isFullscreen = useIsFullscreen();

  const [selectedCats,   setSelectedCats]   = useState<Set<RandomTopicCategory>>(new Set());
  const [selectedLevels, setSelectedLevels] = useState<Set<RandomTopicA2Level>>(new Set());
  const [disabledIds,    setDisabledIds]    = useState<Set<string>>(new Set());

  const [pickedId, setPickedId] = useState<string | null>(null);
  const [practiced, setPracticed] = useState(0);
  const [deckSeed, setDeckSeed] = useState(0);
  const [rollKey, setRollKey] = useState(0);

  const [drawnFive, setDrawnFive] = useState<string[] | null>(null);
  const [drawKey, setDrawKey]     = useState(0);

  // ── Hydrate from localStorage (client-only) ──
  useEffect(() => {
    try {
      const rawC = localStorage.getItem(LS_CATS);
      if (rawC) {
        const arr = JSON.parse(rawC) as string[];
        const valid = new Set<RandomTopicCategory>();
        arr.forEach(s => {
          if (A2_RANDOM_TOPIC_CATEGORIES.includes(s as RandomTopicCategory)) {
            valid.add(s as RandomTopicCategory);
          }
        });
        setSelectedCats(valid);
      }
      const rawL = localStorage.getItem(LS_LEVELS);
      if (rawL) {
        const arr = JSON.parse(rawL) as string[];
        const valid = new Set<RandomTopicA2Level>();
        arr.forEach(s => {
          if (A2_RANDOM_TOPIC_LEVELS.includes(s as RandomTopicA2Level)) {
            valid.add(s as RandomTopicA2Level);
          }
        });
        setSelectedLevels(valid);
      }
      const rawD = localStorage.getItem(LS_DISA);
      if (rawD) setDisabledIds(new Set(JSON.parse(rawD) as string[]));
    } catch { /* ignore */ }
  }, []);

  useEffect(() => {
    try { localStorage.setItem(LS_CATS, JSON.stringify([...selectedCats])); } catch {}
  }, [selectedCats]);
  useEffect(() => {
    try { localStorage.setItem(LS_LEVELS, JSON.stringify([...selectedLevels])); } catch {}
  }, [selectedLevels]);
  useEffect(() => {
    try { localStorage.setItem(LS_DISA, JSON.stringify([...disabledIds])); } catch {}
  }, [disabledIds]);

  // ── Effective pool ──
  const pool = useMemo(() => {
    let out: RandomTopicA2[] = A2_RANDOM_TOPICS;
    if (selectedCats.size > 0)   out = out.filter(t => selectedCats.has(t.category));
    if (selectedLevels.size > 0) out = out.filter(t => selectedLevels.has(t.level));
    return out.filter(t => !disabledIds.has(t.id));
  }, [selectedCats, selectedLevels, disabledIds]);

  const shuffled = useMemo(() => shuffleIndices(pool.length), [pool, deckSeed]);

  const picked = pickedId ? A2_RANDOM_TOPICS.find(t => t.id === pickedId) ?? null : null;
  const counts      = useMemo(() => a2RandomTopicCounts(),      []);
  const levelCounts = useMemo(() => a2RandomTopicLevelCounts(), []);

  // ── Actions ──
  function drawFive() {
    if (pool.length === 0) return;
    const take = shuffled.slice(0, Math.min(DRAW_SIZE, pool.length));
    const ids = take.map(i => pool[i].id);
    setDrawnFive(ids);
    setDrawKey(k => k + 1);
    setPickedId(null);
  }

  function pickFromDrawn(id: string) {
    setPickedId(id);
    setRollKey(k => k + 1);
  }

  function backToDeck() {
    setPickedId(null);
    setDrawnFive(null);
  }

  function markDoneAndDraw() {
    if (picked) setPracticed(p => p + 1);
    setPickedId(null);
    setDeckSeed(s => s + 1);
    setDrawnFive(null);
  }

  function toggleCat(cat: RandomTopicCategory) {
    setSelectedCats(prev => {
      const next = new Set(prev);
      if (next.has(cat)) next.delete(cat); else next.add(cat);
      return next;
    });
    backToDeck();
  }

  function toggleLevel(lvl: RandomTopicA2Level) {
    setSelectedLevels(prev => {
      const next = new Set(prev);
      if (next.has(lvl)) next.delete(lvl); else next.add(lvl);
      return next;
    });
    backToDeck();
  }

  // ── Render ──
  return (
    <div className={`${isFullscreen ? '' : 'min-h-screen'} bg-grid`}>
      <div className={isFullscreen ? 'p-4' : 'p-4 sm:p-6 lg:p-8'}>
        {!isFullscreen && (
          <TopBar
            title="A2 Random Topics"
            subtitle="A2-friendly speaking roulette. Short follow-ups, concrete topics, no abstract vocabulary."
            breadcrumbs={[
              { label: 'Dashboard', href: '/dashboard' },
              { label: 'Tools', href: '/dashboard/teacher/tools' },
              { label: 'A2 Random Topics' },
            ]}
            actions={
              <div className="hidden sm:flex items-center gap-2 bg-[#f3eefc] pl-2 pr-3 py-1.5 rounded-2xl border border-[#e5d9f2] shadow-sm">
                <div className="w-7 h-7 rounded-lg bg-[#845ec2] text-white flex items-center justify-center flex-shrink-0">
                  <Target className="w-3.5 h-3.5" strokeWidth={2.5} />
                </div>
                <div className="flex flex-col items-start leading-none">
                  <span className="text-[10px] font-bold text-[#9474c4] uppercase tracking-wider">Practiced</span>
                  <span className="text-xs font-extrabold text-[#4b3869] leading-none mt-0.5">{practiced}</span>
                </div>
              </div>
            }
          />
        )}

        <div className="max-w-6xl mx-auto mt-8">

          {/* Hero */}
          <div
            className="rounded-3xl p-5 sm:p-6 md:p-8 relative overflow-hidden mb-6 shadow-sm border border-[#e5d9f2]/60"
            style={{ background: 'linear-gradient(to right, #ffffff, #fcfbfe, #f3eefc)' }}
          >
            <div className="absolute -right-6 -bottom-6 w-40 h-40 rounded-full pointer-events-none" style={{ background: 'rgba(236, 227, 247, 0.55)', filter: 'blur(32px)' }} />
            <div className="absolute -left-10 -top-10 w-32 h-32 rounded-full pointer-events-none" style={{ background: 'rgba(252, 246, 230, 0.7)', filter: 'blur(28px)' }} />
            <div className="relative z-10 text-center space-y-3 max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-[#e5d9f2]/80 px-3 py-1 rounded-full text-[#4b3869] text-xs font-extrabold">
                <Crown className="w-3.5 h-3.5 text-amber-500" strokeWidth={2.25} />
                <span>A2 Roulette · {A2_RANDOM_TOPICS.length} topics</span>
              </div>
              <h1 className="font-fun text-3xl md:text-4xl font-bold text-[#4b3869] tracking-tight">
                A2 Random Topics
              </h1>
              <p className="font-serif italic text-base text-[#5a4a6e] leading-relaxed" style={{ fontVariationSettings: '"SOFT" 50' }}>
                Casual talking points for elementary learners. Short follow-ups
                in present and past simple. Three level filters so you can keep
                the deck pure A2 or stretch toward B1.
              </p>
            </div>
          </div>

          {/* Level filter row */}
          <div className="max-w-3xl mx-auto mb-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#9474c4] mb-2 text-center">Level</p>
            <div className="flex flex-wrap justify-center gap-2">
              {A2_RANDOM_TOPIC_LEVELS.map(lvl => {
                const meta = A2_LEVEL_META[lvl];
                const active = selectedLevels.has(lvl);
                return (
                  <button
                    key={lvl}
                    onClick={() => toggleLevel(lvl)}
                    className={`text-xs font-bold px-3 py-1.5 rounded-full border-2 transition-all ${
                      active
                        ? `${meta.chipBg} ${meta.chipText} border-transparent shadow-sm`
                        : 'bg-white text-[#4b3869] border-[#e5d9f2] hover:border-[#9474c4]'
                    }`}
                  >
                    {meta.label} <span className="opacity-70 ml-1">· {levelCounts[lvl]}</span>
                  </button>
                );
              })}
              {selectedLevels.size > 0 && (
                <button
                  onClick={() => { setSelectedLevels(new Set()); backToDeck(); }}
                  className="text-xs font-bold px-3 py-1.5 rounded-full bg-white text-[#9474c4] border-2 border-dashed border-[#e5d9f2] hover:border-[#9474c4]"
                >
                  All levels
                </button>
              )}
            </div>
          </div>

          {/* Category filter chips */}
          <div className="max-w-3xl mx-auto mb-6">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#9474c4] mb-2 text-center">Category</p>
            <div className="flex flex-wrap justify-center gap-2">
              {A2_RANDOM_TOPIC_CATEGORIES.map(cat => {
                const meta = A2_RANDOM_TOPIC_CATEGORY_META[cat];
                const active = selectedCats.has(cat);
                return (
                  <button
                    key={cat}
                    onClick={() => toggleCat(cat)}
                    className={`text-xs font-bold px-3 py-1.5 rounded-full border-2 transition-all ${
                      active
                        ? `${meta.chipBg} ${meta.chipText} border-transparent shadow-sm`
                        : 'bg-white text-[#4b3869] border-[#e5d9f2] hover:border-[#9474c4]'
                    }`}
                  >
                    {meta.icon} {cat} <span className="opacity-70 ml-1">· {counts[cat] ?? 0}</span>
                  </button>
                );
              })}
              {selectedCats.size > 0 && (
                <button
                  onClick={() => { setSelectedCats(new Set()); backToDeck(); }}
                  className="text-xs font-bold px-3 py-1.5 rounded-full bg-white text-[#9474c4] border-2 border-dashed border-[#e5d9f2] hover:border-[#9474c4]"
                >
                  All categories
                </button>
              )}
            </div>
            <p className="mt-3 text-center text-xs text-[#9474c4]">
              {pool.length} topic{pool.length === 1 ? '' : 's'} in your deck
              {selectedLevels.size > 0 && <> · {[...selectedLevels].join(' / ')}</>}
            </p>
          </div>

          {/* Deck / drawn / picked ─────────────────────────────── */}
          {!picked && !drawnFive && (
            <div className="flex flex-col items-center gap-5">
              <div
                className="relative w-44 h-60"
                onClick={drawFive}
                role="button"
                aria-label="Draw cards"
              >
                {[0,1,2,3,4].map(i => (
                  <div
                    key={i}
                    className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#5a3d7a] to-[#845ec2] shadow-xl border-2 border-white/20 cursor-pointer transition-transform hover:-translate-y-1"
                    style={{ transform: `translate(${i*2}px, ${i*2}px) rotate(${(i-2)*0.6}deg)` }}
                  >
                    <div className="absolute inset-2 border-2 border-white/15 rounded-xl flex items-center justify-center">
                      <span className="text-5xl drop-shadow-lg">🎴</span>
                    </div>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={drawFive}
                disabled={pool.length === 0}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-white bg-gradient-to-r from-[#5A3D7A] to-[#9B7CB8] shadow-md hover:shadow-lg transition-all disabled:opacity-40"
              >
                <Sparkles className="w-4 h-4" strokeWidth={2.5} />
                Draw {Math.min(DRAW_SIZE, pool.length)} card{Math.min(DRAW_SIZE, pool.length) === 1 ? '' : 's'}
              </button>
              <FullscreenButton />
            </div>
          )}

          {drawnFive && !picked && (
            <div className="flex flex-col items-center gap-5">
              <p className="font-fun text-sm text-[#4b3869] text-center">
                Pick one of these {drawnFive.length} cards…
              </p>
              <div
                key={`fan-${drawKey}`}
                className="flex flex-wrap items-center justify-center gap-3"
              >
                {drawnFive.map((id) => {
                  const t = A2_RANDOM_TOPICS.find(x => x.id === id);
                  if (!t) return null;
                  return (
                    <div
                      key={`drawn-${id}-${drawKey}`}
                      style={{ animation: `rt-deal 420ms cubic-bezier(.34,1.56,.64,1) both` }}
                    >
                      <TopicCard
                        topic={t}
                        flipped={false}
                        onClick={() => pickFromDrawn(id)}
                        small
                      />
                    </div>
                  );
                })}
              </div>
              <style>{`
                @keyframes rt-deal {
                  0%   { transform: translateY(-20px) scale(0.92) rotate(-6deg); opacity: 0; }
                  100% { transform: translateY(0) scale(1) rotate(0deg); opacity: 1; }
                }
              `}</style>
              <button
                type="button"
                onClick={backToDeck}
                className="text-xs font-semibold text-[#9474c4] hover:text-[#5a3d7a] underline"
              >
                Back to deck
              </button>
            </div>
          )}

          {picked && (
            <div className="flex flex-col items-center gap-5">
              <div key={`reveal-${rollKey}`} style={{ animation: `rt-pop 380ms cubic-bezier(.34,1.56,.64,1) both` }}>
                <TopicCard topic={picked} flipped onClick={undefined} />
              </div>
              <style>{`
                @keyframes rt-pop {
                  0%   { transform: scale(0.85); opacity: 0; }
                  100% { transform: scale(1); opacity: 1; }
                }
              `}</style>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={markDoneAndDraw}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-white bg-gradient-to-r from-[#5A3D7A] to-[#9B7CB8] shadow-md"
                >
                  Done · draw next
                </button>
                <button
                  type="button"
                  onClick={backToDeck}
                  className="text-xs font-semibold text-[#9474c4] hover:text-[#5a3d7a] underline"
                >
                  Back to deck
                </button>
                <FullscreenButton />
              </div>
            </div>
          )}

          {!picked && !drawnFive && pool.length === 0 && (
            <p className="text-center text-sm text-[#9474c4] mt-6">
              No topics match your current filters. Turn one on above.
            </p>
          )}

        </div>
      </div>
    </div>
  );
}
