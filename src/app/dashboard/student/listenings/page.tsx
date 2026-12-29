// Friendlistenings® — student library.
//
// Shows ONLY the Friendlistenings lessons the student's teacher has
// assigned. Layout: a small hero with per-status counts, an optional
// "Continue where you left off" strip for in-progress items, and
// level-grouped collapsible sections (A1 → C2) so a student with
// lessons across the CEFR ladder can see the shape of their path
// without a wall of 20 cards.

'use client';

import { useEffect, useMemo, useState } from 'react';
import { LessonIcon } from '@/components/friendlistenings/LessonIcon';
import Link from 'next/link';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '@/lib/firebase/config';
import {
  Headphones, ArrowLeft, Check, Clock, Sparkles, ChevronDown, Play, Trophy,
} from 'lucide-react';
import { useStudentListeningAssignments } from '@/hooks/useFriendlisteningAssignments';
import { FRIENDLISTENINGS_LESSONS } from '@/lib/data/friendlistenings';
import type { FLLesson, FLLevel } from '@/types/friendlistenings';
import type { FriendlisteningAssignment } from '@/types/firebase';
import { LevelFolder, LEVEL_ORDER, LEVEL_THEME, getLevelTheme } from '@/components/friendlistenings/LevelFolder';

const BRAND = {
  purple:   '#9B72B8',
  purpleDk: '#4A2060',
  pink:     '#E87BAD',
  pinkLt:   '#FBE7F1',
  purpleLt: '#E8D8F5',
  ink:      '#2E2A33',
  mute:     '#7A7387',
};

// LEVEL_ORDER / LEVEL_SEQUENCE / LEVEL_THEME live in
// `components/friendlistenings/LevelFolder.tsx` so the teacher catalog
// shares the exact same chrome. Re-aliased here for local readability.

type Status = 'assigned' | 'in_progress' | 'completed';

interface Card {
  assignmentId: string;
  lessonId:     string;
  title:        string;
  subtitle?:    string;
  level?:       string;
  emoji?:       string;
  accent?:      string;
  estimatedMin?: number;
  status:       Status;
  assignedAtMs: number;
}

function buildCards(assignments: FriendlisteningAssignment[]): Card[] {
  const rows: Card[] = [];
  for (const a of assignments) {
    const catalog: FLLesson | undefined =
      FRIENDLISTENINGS_LESSONS.find(l => l.id === a.lessonId);
    rows.push({
      assignmentId: a.id,
      lessonId:     a.lessonId,
      title:        a.lessonTitle || catalog?.title || 'Listening',
      subtitle:     catalog?.subtitle,
      level:        a.lessonLevel || catalog?.level,
      emoji:        catalog?.cover.emoji,
      accent:       catalog?.cover.accent,
      estimatedMin: catalog?.estimatedMin,
      status:       a.status,
      assignedAtMs: a.assignedAt?.toDate?.().getTime() ?? 0,
    });
  }
  // Newest assignment first within whatever group they fall into.
  rows.sort((x, y) => y.assignedAtMs - x.assignedAtMs);
  return rows;
}

export default function FriendlisteningsLibrary() {
  const [uid, setUid] = useState<string | null>(null);
  useEffect(() => onAuthStateChanged(auth, u => setUid(u?.uid ?? null)), []);

  const { assignments, loading } = useStudentListeningAssignments(uid ?? '');
  const cards = useMemo(() => buildCards(assignments), [assignments]);

  const inProgress = cards.filter(c => c.status === 'in_progress');
  const assigned   = cards.filter(c => c.status === 'assigned');
  const completed  = cards.filter(c => c.status === 'completed');
  const toDoCount  = inProgress.length + assigned.length;

  // Group every card by level, then order groups by CEFR. Keep a stable
  // "Unleveled" bucket at the end just in case an assignment loses its
  // level metadata.
  const byLevel = useMemo(() => {
    const m = new Map<string, Card[]>();
    for (const c of cards) {
      const k = c.level || 'Unleveled';
      if (!m.has(k)) m.set(k, []);
      m.get(k)!.push(c);
    }
    return m;
  }, [cards]);
  const orderedLevels = useMemo(() => {
    const seen = Array.from(byLevel.keys());
    return seen.sort((a, b) => (LEVEL_ORDER[a] ?? 99) - (LEVEL_ORDER[b] ?? 99));
  }, [byLevel]);

  // Collapsed-state persistence per browser so a student doesn't lose
  // their layout on reload. Default: all levels OPEN (library is small
  // today), but we respect any saved overrides.
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set());
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('ft-fl-library-collapsed');
      if (saved) {
        const arr = JSON.parse(saved) as string[];
        if (Array.isArray(arr)) setCollapsed(new Set(arr));
      }
    } catch { /* ignore */ }
  }, []);
  // Accordion behaviour (user request 2026-12-18): opening one level
  // collapses every other one. If the clicked level is already open,
  // close it (no level stays open). "orderedLevels" here is the full
  // set of levels currently in the student's library — collapse all
  // of them, then selectively un-collapse the clicked one.
  function toggleLevel(lvl: string) {
    setCollapsed(prev => {
      const wasOpen = !prev.has(lvl);
      const allLvls = orderedLevels.length > 0 ? orderedLevels : [lvl];
      const next = new Set<string>(allLvls);
      if (!wasOpen) next.delete(lvl);
      try { window.localStorage.setItem('ft-fl-library-collapsed', JSON.stringify([...next])); }
      catch { /* ignore */ }
      return next;
    });
  }

  return (
    <div className="relative min-h-full bg-gradient-to-br from-[#E8D8F5] to-[#FFFDF5] text-[#2E2A33]">
      <div className="max-w-5xl mx-auto px-4 pt-6 pb-20">
        {/* ── Header ───────────────────────────────────────── */}
        <div className="flex items-center gap-3 mb-6">
          <Link
            href="/dashboard/student/lessons"
            className="w-9 h-9 rounded-full bg-white/80 hover:bg-white text-[#4A2060] flex items-center justify-center transition-colors"
            aria-label="Back to My lessons"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={2.5} />
          </Link>
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-black uppercase tracking-[0.25em] text-[#9B72B8]">
              Library
            </p>
            <h1 className="font-serif text-2xl md:text-3xl font-bold text-[#2E2A33] leading-tight">
              Friendlistenings
            </h1>
          </div>
          <div
            className="w-11 h-11 rounded-2xl flex items-center justify-center text-white shadow-sm"
            style={{ background: BRAND.purple }}
            aria-hidden
          >
            <Headphones className="w-5 h-5" strokeWidth={2.5} />
          </div>
        </div>

        {/* ── Stats hero (compact) ─────────────────────────── */}
        {!loading && cards.length > 0 && (
          <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-5">
            <StatTile
              icon={<Clock className="w-4 h-4" strokeWidth={2.5} />}
              label="To do"
              value={toDoCount}
              tone="purple"
            />
            <StatTile
              icon={<Play className="w-4 h-4 fill-current" strokeWidth={2.5} />}
              label="In progress"
              value={inProgress.length}
              tone="amber"
            />
            <StatTile
              icon={<Trophy className="w-4 h-4" strokeWidth={2.5} />}
              label="Completed"
              value={completed.length}
              tone="green"
            />
          </div>
        )}

        {/* ── Continue strip — only when there IS unfinished work ── */}
        {!loading && inProgress.length > 0 && (
          <div className="mb-6 rounded-3xl bg-gradient-to-r from-[#5A3D7A] via-[#4A2060] to-[#2D1B4E] p-5 text-white shadow-lg">
            <div className="flex items-center gap-2 mb-3">
              <Play className="w-4 h-4 fill-current" strokeWidth={2.5} />
              <p className="text-[11px] font-black uppercase tracking-[0.25em]">
                Continue where you left off
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {inProgress.slice(0, 2).map(c => (
                <Link
                  key={c.assignmentId}
                  href={`/dashboard/student/listenings/${c.lessonId}`}
                  className="group bg-white/10 hover:bg-white/15 rounded-2xl p-3 flex items-center gap-3 transition-colors"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 bg-white/15 overflow-hidden"
                    aria-hidden
                  >
                    <LessonIcon lessonId={c.lessonId} emoji={c.emoji} className="w-full h-full" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-black uppercase tracking-wider text-white/70">
                      {c.level ?? ''} {typeof c.estimatedMin === 'number' ? `· ~${c.estimatedMin} min` : ''}
                    </p>
                    <p className="font-serif text-sm font-bold leading-tight truncate">
                      {c.title}
                    </p>
                  </div>
                  <ChevronDown className="w-4 h-4 -rotate-90 text-white/60 group-hover:text-white/90 transition-colors flex-shrink-0" strokeWidth={2.5} />
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* ── Body ─────────────────────────────────────────── */}
        {loading ? (
          <LoadingGrid />
        ) : cards.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="space-y-6">
            {orderedLevels.map(level => {
              const rows = byLevel.get(level) ?? [];
              const theme = getLevelTheme(level);
              const isOpen = !collapsed.has(level);
              const doneHere = rows.filter(r => r.status === 'completed').length;
              const inProgressHere = rows.filter(r => r.status === 'in_progress').length;
              const previews = rows.slice(0, 5).map(r => <LessonIcon key={r.assignmentId} lessonId={r.lessonId} emoji={r.emoji} className="w-full h-full" />);
              return (
                <LevelFolder
                  key={level}
                  level={level}
                  theme={theme}
                  count={rows.length}
                  doneCount={doneHere}
                  inProgressCount={inProgressHere}
                  previews={previews}
                  isOpen={isOpen}
                  onToggle={() => toggleLevel(level)}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {rows.map(c => <LessonCard key={c.assignmentId} card={c} />)}
                  </div>
                </LevelFolder>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Stat tile ──────────────────────────────────────────────

function StatTile({
  icon, label, value, tone,
}: {
  icon:  React.ReactNode;
  label: string;
  value: number;
  tone:  'purple' | 'amber' | 'green';
}) {
  const palette = {
    purple: { bg: 'bg-white/80 border-[#E8D8F5]', text: 'text-[#4A2060]', iconBg: 'bg-[#E8D8F5] text-[#4A2060]' },
    amber:  { bg: 'bg-white/80 border-amber-200',  text: 'text-amber-800', iconBg: 'bg-amber-100 text-amber-700'  },
    green:  { bg: 'bg-white/80 border-green-200',  text: 'text-green-800', iconBg: 'bg-green-100 text-green-700'  },
  }[tone];
  return (
    <div className={`rounded-2xl ${palette.bg} border p-3 flex items-center gap-2.5 shadow-sm`}>
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${palette.iconBg}`} aria-hidden>
        {icon}
      </div>
      <div className="min-w-0">
        <p className={`font-serif text-lg font-bold leading-none tabular-nums ${palette.text}`}>
          {value}
        </p>
        <p className="text-[10px] font-black uppercase tracking-wider text-[#7A7387]">
          {label}
        </p>
      </div>
    </div>
  );
}

// LevelFolder lives in `components/friendlistenings/LevelFolder.tsx`.

// ─── Lesson card ────────────────────────────────────────────

function LessonCard({ card }: { card: Card }) {
  const theme = LEVEL_THEME[card.level ?? ''] ?? LEVEL_THEME.B1;
  const isDone = card.status === 'completed';
  const isNew  = card.status === 'assigned';
  const accent = card.accent ?? theme.accent;

  const statusPill = isDone
    ? { className: 'bg-green-100 text-green-700',       label: 'Completed',  icon: <Check     className="w-3 h-3" strokeWidth={3} /> }
    : card.status === 'in_progress'
    ? { className: 'bg-amber-100 text-amber-700',       label: 'In progress',icon: <Clock    className="w-3 h-3" strokeWidth={3} /> }
    : { className: 'bg-[#F0E5FF] text-[#5A3D7A]',       label: 'New',        icon: <Sparkles className="w-3 h-3" strokeWidth={3} /> };

  return (
    <Link
      href={`/dashboard/student/listenings/${card.lessonId}`}
      className="group card-interactive rounded-2xl overflow-hidden bg-white flex flex-col"
    >
      <div
        className="h-20 flex items-center justify-center text-3xl relative overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${accent}22, ${accent}55)` }}
        aria-hidden
      >
        <LessonIcon lessonId={card.lessonId} emoji={card.emoji} className="w-16 h-16 rounded-2xl" />
        {isDone && (
          <span className="absolute top-2 right-2 w-5 h-5 rounded-full bg-green-500 text-white flex items-center justify-center shadow-sm">
            <Check className="w-3 h-3" strokeWidth={3} />
          </span>
        )}
      </div>
      <div className="p-3.5 flex-1 flex flex-col">
        <div className="flex items-center gap-1.5 mb-1.5 flex-wrap">
          <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full inline-flex items-center gap-1 ${statusPill.className}`}>
            {statusPill.icon} {statusPill.label}
          </span>
          {typeof card.estimatedMin === 'number' && (
            <span className="text-[10px] font-semibold text-[#7A7387] inline-flex items-center gap-0.5">
              <Clock className="w-2.5 h-2.5" strokeWidth={2.5} /> ~{card.estimatedMin} min
            </span>
          )}
        </div>
        <h3 className="font-serif text-sm font-bold leading-tight text-[#2E2A33] group-hover:text-[#4A2060] transition-colors">
          {card.title}
        </h3>
        {card.subtitle && (
          <p className="text-[11px] text-[#7A7387] mt-1 line-clamp-2 leading-snug">
            {card.subtitle}
          </p>
        )}
      </div>
      {isNew && (
        <div className="h-1" style={{ background: accent }} aria-hidden />
      )}
    </Link>
  );
}

// ─── Loading / empty states ─────────────────────────────────

function LoadingGrid() {
  return (
    <div className="space-y-5">
      {Array.from({ length: 2 }).map((_, i) => (
        <div key={i} className="space-y-3">
          <div className="h-6 w-40 rounded-full bg-white/50 animate-pulse" aria-hidden />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {Array.from({ length: 3 }).map((_, j) => (
              <div
                key={j}
                className="h-40 rounded-2xl bg-white/60 animate-pulse"
                aria-hidden
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function EmptyState() {
  return (
    <div className="max-w-xl mx-auto mt-10 text-center bg-white rounded-3xl p-10 shadow-sm">
      <p className="text-5xl mb-3">🎧</p>
      <h2 className="font-serif text-xl font-bold text-[#2E2A33] mb-2">
        No Friendlistenings assigned yet
      </h2>
      <p className="text-sm text-[#7A7387] mb-5">
        When your teacher assigns a listening lesson, it will appear here.
        In the meantime, you can see everything that&apos;s been assigned to
        you in My lessons.
      </p>
      <Link
        href="/dashboard/student/lessons"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-white shadow-sm"
        style={{ background: BRAND.purple }}
      >
        Go to My lessons
      </Link>
    </div>
  );
}
