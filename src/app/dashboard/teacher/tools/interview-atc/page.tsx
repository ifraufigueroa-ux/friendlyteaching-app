// FriendlyTeaching.cl — DGAC · ATC Interview Simulator
//
// Rehearsal tool for a student preparing an Air Traffic Controller
// interview at Chile's DGAC. The teacher opens it in class, picks a
// block (Personal / Experience / Technical / Situational) or leaves
// all four on, and the deck serves questions one at a time with a
// skeleton (open / body / close) + useful chunks the student can lift
// verbatim.
//
// Flow mirrors the other FT speaking simulators (Random Topics, Q&A)
// but is built around a FIXED pool — not random exploration. The
// student practises the same question set until it flows. "Mark
// practised" + a next arrow + a shuffle button is all the state we
// need. No per-student Firestore persistence in this first pass; the
// teacher drives it live.

'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Sparkles, ChevronRight, RotateCcw, Shuffle, CheckCircle2, Globe2, Lightbulb } from 'lucide-react';
import TopBar from '@/components/layout/TopBar';
import FullscreenButton, { useIsFullscreen } from '@/components/ui/FullscreenButton';
import {
  ATC_INTERVIEW_QUESTIONS,
  ATC_INTERVIEW_BLOCKS,
  ATC_INTERVIEW_BLOCK_META,
  atcQuestionCounts,
  type AtcInterviewBlock,
  type AtcInterviewQuestion,
} from '@/lib/data/dgacAtcInterview';

const LS_BLOCKS     = 'atc-interview:blocks:v1';
const LS_PRACTISED  = 'atc-interview:practised:v1';
const LS_SHOW_ES    = 'atc-interview:showEs:v1';

export default function AtcInterviewPage() {
  const isFullscreen = useIsFullscreen();

  const [selectedBlocks, setSelectedBlocks] = useState<Set<AtcInterviewBlock>>(new Set());
  const [practisedIds,   setPractisedIds]   = useState<Set<string>>(new Set());
  const [showEs,         setShowEs]         = useState(false);

  const [index,    setIndex]    = useState(0);
  const [shuffled, setShuffled] = useState<string[]>([]);
  const [revealTips, setRevealTips] = useState(false);

  // Hydrate from localStorage
  useEffect(() => {
    try {
      const b = localStorage.getItem(LS_BLOCKS);
      if (b) {
        const arr = JSON.parse(b) as string[];
        const valid = new Set<AtcInterviewBlock>();
        arr.forEach(s => {
          if (ATC_INTERVIEW_BLOCKS.includes(s as AtcInterviewBlock)) {
            valid.add(s as AtcInterviewBlock);
          }
        });
        setSelectedBlocks(valid);
      }
      const p = localStorage.getItem(LS_PRACTISED);
      if (p) setPractisedIds(new Set(JSON.parse(p) as string[]));
      const es = localStorage.getItem(LS_SHOW_ES);
      if (es === '1') setShowEs(true);
    } catch { /* ignore */ }
  }, []);

  useEffect(() => { try { localStorage.setItem(LS_BLOCKS,    JSON.stringify([...selectedBlocks])); } catch {} }, [selectedBlocks]);
  useEffect(() => { try { localStorage.setItem(LS_PRACTISED, JSON.stringify([...practisedIds]));   } catch {} }, [practisedIds]);
  useEffect(() => { try { localStorage.setItem(LS_SHOW_ES,   showEs ? '1' : '0');                  } catch {} }, [showEs]);

  // Effective pool
  const pool = useMemo<AtcInterviewQuestion[]>(() => {
    if (selectedBlocks.size === 0) return ATC_INTERVIEW_QUESTIONS;
    return ATC_INTERVIEW_QUESTIONS.filter(q => selectedBlocks.has(q.block));
  }, [selectedBlocks]);

  // Sync shuffled order with the pool
  useEffect(() => {
    setShuffled(pool.map(q => q.id));
    setIndex(0);
    setRevealTips(false);
  }, [pool]);

  const current = useMemo(() => {
    if (shuffled.length === 0) return null;
    const id = shuffled[index % shuffled.length];
    return pool.find(q => q.id === id) ?? null;
  }, [shuffled, index, pool]);

  const counts = useMemo(() => atcQuestionCounts(), []);

  function toggleBlock(b: AtcInterviewBlock) {
    setSelectedBlocks(prev => {
      const next = new Set(prev);
      if (next.has(b)) next.delete(b); else next.add(b);
      return next;
    });
  }

  function shuffleDeck() {
    const arr = [...shuffled];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    setShuffled(arr);
    setIndex(0);
    setRevealTips(false);
  }

  function next() {
    setIndex(i => (i + 1) % shuffled.length);
    setRevealTips(false);
  }

  function markPractisedAndNext() {
    if (current) {
      setPractisedIds(prev => {
        const next = new Set(prev);
        next.add(current.id);
        return next;
      });
    }
    next();
  }

  function resetProgress() {
    setPractisedIds(new Set());
  }

  const practisedCount = practisedIds.size;

  return (
    <div className={`${isFullscreen ? '' : 'min-h-screen'} bg-grid`}>
      <div className={isFullscreen ? 'p-4' : 'p-4 sm:p-6 lg:p-8'}>
        {!isFullscreen && (
          <TopBar
            title="DGAC · ATC Interview"
            subtitle="Interview-prep simulator for Air Traffic Controller candidates at Chile's DGAC. Four blocks: personal, experience, technical, situational."
            breadcrumbs={[
              { label: 'Dashboard', href: '/dashboard' },
              { label: 'Tools', href: '/dashboard/teacher/tools' },
              { label: 'ATC Interview' },
            ]}
            actions={
              <div className="flex items-center gap-2">
                <div className="hidden sm:flex items-center gap-2 bg-[#ecfeff] pl-2 pr-3 py-1.5 rounded-2xl border border-[#a5f3fc] shadow-sm">
                  <div className="w-7 h-7 rounded-lg bg-sky-500 text-white flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={2.5} />
                  </div>
                  <div className="flex flex-col items-start leading-none">
                    <span className="text-[10px] font-bold text-sky-700 uppercase tracking-wider">Practised</span>
                    <span className="text-xs font-extrabold text-[#0c4a6e] leading-none mt-0.5">
                      {practisedCount} / {ATC_INTERVIEW_QUESTIONS.length}
                    </span>
                  </div>
                </div>
                {practisedCount > 0 && (
                  <button
                    onClick={resetProgress}
                    title="Reset practised"
                    className="text-[10px] font-semibold text-sky-700 hover:text-sky-900 underline"
                  >
                    reset
                  </button>
                )}
              </div>
            }
          />
        )}

        <div className="max-w-4xl mx-auto mt-8">

          {/* Hero */}
          <div
            className="rounded-3xl p-5 sm:p-6 md:p-8 relative overflow-hidden mb-6 shadow-sm border border-[#bae6fd]/60"
            style={{ background: 'linear-gradient(to right, #ffffff, #f0f9ff, #cffafe)' }}
          >
            <div className="absolute -right-6 -bottom-6 w-40 h-40 rounded-full pointer-events-none" style={{ background: 'rgba(14,165,233,0.18)', filter: 'blur(32px)' }} />
            <div className="absolute -left-10 -top-10 w-32 h-32 rounded-full pointer-events-none" style={{ background: 'rgba(16,185,129,0.14)', filter: 'blur(28px)' }} />
            <div className="relative z-10 text-center space-y-3 max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-sky-100 px-3 py-1 rounded-full text-sky-800 text-xs font-extrabold">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" strokeWidth={2.25} />
                <span>ATC Interview Prep · {ATC_INTERVIEW_QUESTIONS.length} questions</span>
              </div>
              <h1 className="font-fun text-3xl md:text-4xl font-bold text-[#0c4a6e] tracking-tight">
                DGAC · ATC Interview
              </h1>
              <p className="font-serif italic text-base text-[#334155] leading-relaxed" style={{ fontVariationSettings: '"SOFT" 50' }}>
                Rehearse the questions a Chilean DGAC panel actually asks. Each
                question comes with a skeleton — open, body, close — and useful
                English chunks you can lift verbatim.
              </p>
            </div>
          </div>

          {/* Block filter */}
          <div className="max-w-3xl mx-auto mb-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-sky-700 mb-2 text-center">Block</p>
            <div className="flex flex-wrap justify-center gap-2">
              {ATC_INTERVIEW_BLOCKS.map(b => {
                const meta = ATC_INTERVIEW_BLOCK_META[b];
                const active = selectedBlocks.has(b);
                return (
                  <button
                    key={b}
                    onClick={() => toggleBlock(b)}
                    className={`text-xs font-bold px-3 py-1.5 rounded-full border-2 transition-all ${
                      active
                        ? `${meta.chipBg} ${meta.chipText} border-transparent shadow-sm`
                        : 'bg-white text-[#0c4a6e] border-[#bae6fd] hover:border-sky-400'
                    }`}
                  >
                    {meta.emoji} {meta.label} <span className="opacity-70 ml-1">· {counts[b]}</span>
                  </button>
                );
              })}
              {selectedBlocks.size > 0 && (
                <button
                  onClick={() => setSelectedBlocks(new Set())}
                  className="text-xs font-bold px-3 py-1.5 rounded-full bg-white text-sky-700 border-2 border-dashed border-[#bae6fd] hover:border-sky-400"
                >
                  All blocks
                </button>
              )}
            </div>
            <p className="mt-3 text-center text-xs text-sky-700">
              {pool.length} question{pool.length === 1 ? '' : 's'} in your rehearsal
            </p>
          </div>

          {/* Toggle Spanish paraphrase */}
          <div className="flex justify-center mb-4">
            <button
              type="button"
              onClick={() => setShowEs(v => !v)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-900 bg-white border border-sky-200 rounded-full px-3 py-1"
            >
              <Globe2 className="w-3.5 h-3.5" strokeWidth={2.4} />
              {showEs ? 'Hide Spanish' : 'Show Spanish'}
            </button>
          </div>

          {/* Current question */}
          {current && (
            <div className="rounded-3xl bg-white shadow-md border-2 p-6 md:p-8 mb-5" style={{ borderColor: ATC_INTERVIEW_BLOCK_META[current.block].accent + '55' }}>

              <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                <div className="inline-flex items-center gap-2 flex-wrap">
                  <span
                    className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.2em] px-2.5 py-1 rounded-full text-white"
                    style={{ background: ATC_INTERVIEW_BLOCK_META[current.block].accent }}
                  >
                    {ATC_INTERVIEW_BLOCK_META[current.block].emoji} {current.block}
                  </span>
                  {current.official && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-[0.2em] px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
                      ⭐ Official ETA
                    </span>
                  )}
                </div>
                <span className="text-[11px] font-semibold text-slate-400">
                  {(index % shuffled.length) + 1} / {shuffled.length}
                  {practisedIds.has(current.id) && <span className="ml-2 inline-flex items-center gap-1 text-emerald-600 font-bold"><CheckCircle2 className="w-3 h-3" strokeWidth={2.5} />practised</span>}
                </span>
              </div>

              <h2 className="font-serif text-2xl md:text-[28px] font-bold text-[#0c4a6e] leading-tight mb-2">
                {current.question}
              </h2>
              {showEs && current.questionEs && (
                <p className="text-sm italic text-slate-500 mb-3">{current.questionEs}</p>
              )}
              {current.hint && (
                <p className="text-[12px] text-amber-700 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 inline-flex items-start gap-2 mb-5">
                  <Lightbulb className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" strokeWidth={2.4} />
                  <span>{current.hint}</span>
                </p>
              )}

              {!revealTips && (
                <button
                  type="button"
                  onClick={() => setRevealTips(true)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold text-sky-700 bg-sky-50 border-2 border-sky-200 hover:bg-sky-100 transition-colors"
                >
                  <Lightbulb className="w-3.5 h-3.5" strokeWidth={2.5} />
                  Show skeleton &amp; chunks
                </button>
              )}

              {revealTips && (
                <div className="space-y-4 mt-4">
                  <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
                    <p className="text-[10px] font-black uppercase tracking-wider text-slate-500 mb-2">Skeleton</p>
                    <ul className="space-y-1.5 text-sm text-slate-700 leading-snug">
                      <li><span className="inline-block w-12 text-[10px] font-black uppercase tracking-wider text-sky-600 mr-2">Open</span>{current.skeleton.open}</li>
                      <li><span className="inline-block w-12 text-[10px] font-black uppercase tracking-wider text-violet-600 mr-2">Body</span>{current.skeleton.body}</li>
                      <li><span className="inline-block w-12 text-[10px] font-black uppercase tracking-wider text-emerald-600 mr-2">Close</span>{current.skeleton.close}</li>
                    </ul>
                  </div>

                  <div className="rounded-2xl bg-sky-50 border border-sky-200 p-4">
                    <p className="text-[10px] font-black uppercase tracking-wider text-sky-700 mb-2">Useful chunks</p>
                    <ul className="space-y-1 text-sm text-[#0c4a6e] leading-snug">
                      {current.vocab.map((v, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="flex-shrink-0 w-4 h-4 rounded-full bg-sky-500 text-white text-[9px] font-bold flex items-center justify-center mt-0.5">{i+1}</span>
                          <span>{v}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={markPractisedAndNext}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-white bg-gradient-to-r from-sky-600 to-cyan-500 shadow-md hover:shadow-lg transition-all"
            >
              <CheckCircle2 className="w-4 h-4" strokeWidth={2.5} />
              Mark practised · next
            </button>
            <button
              type="button"
              onClick={next}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-[#0c4a6e] bg-white border-2 border-sky-200 hover:border-sky-400 transition-colors"
            >
              Skip <ChevronRight className="w-4 h-4" strokeWidth={2.5} />
            </button>
            <button
              type="button"
              onClick={shuffleDeck}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold text-sky-700 bg-white border-2 border-sky-200 hover:border-sky-400"
            >
              <Shuffle className="w-3.5 h-3.5" strokeWidth={2.5} />
              Shuffle
            </button>
            <button
              type="button"
              onClick={() => { setIndex(0); setRevealTips(false); }}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-full text-[11px] font-semibold text-slate-500 hover:text-sky-700"
            >
              <RotateCcw className="w-3 h-3" />
              Back to #1
            </button>
            <FullscreenButton />
          </div>

          <div className="mt-6 text-center">
            <Link href="/dashboard/teacher/tools" className="inline-flex items-center gap-1 text-[11px] font-semibold text-sky-700 hover:text-sky-900">
              <ArrowLeft className="w-3 h-3" /> Back to tools
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
