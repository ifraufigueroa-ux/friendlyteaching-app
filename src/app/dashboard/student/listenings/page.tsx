// Friendlistenings® — student library.
//
// Shows ONLY the Friendlistenings lessons the student's teacher has
// assigned (we don't open the full static catalog on the student side,
// same policy as before). The runner's close button lands here so the
// student gets a focused Friendlistenings space instead of the merged
// "My lessons" grid.

'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '@/lib/firebase/config';
import { Headphones, ArrowLeft, Check, Clock, Sparkles } from 'lucide-react';
import { useStudentListeningAssignments } from '@/hooks/useFriendlisteningAssignments';
import { FRIENDLISTENINGS_LESSONS } from '@/lib/data/friendlistenings';
import type { FLLesson } from '@/types/friendlistenings';
import type { FriendlisteningAssignment } from '@/types/firebase';

const BRAND = {
  purple:   '#9B72B8',
  purpleDk: '#4A2060',
  pink:     '#E87BAD',
  pinkLt:   '#FBE7F1',
  purpleLt: '#E8D8F5',
  ink:      '#2E2A33',
  mute:     '#7A7387',
};

const LEVEL_COLORS: Record<string, string> = {
  A1:    'bg-blue-100 text-blue-700',
  A2:    'bg-sky-100 text-sky-700',
  B1:    'bg-green-100 text-green-700',
  'B1+': 'bg-emerald-100 text-emerald-700',
  B2:    'bg-amber-100 text-amber-700',
  'B2+': 'bg-orange-100 text-orange-700',
  C1:    'bg-purple-100 text-purple-700',
  C2:    'bg-fuchsia-100 text-fuchsia-700',
};

interface Card {
  assignmentId: string;
  lessonId:     string;
  title:        string;
  subtitle?:    string;
  level?:       string;
  emoji?:       string;
  accent?:      string;
  estimatedMin?: number;
  status:       'assigned' | 'in_progress' | 'completed';
  assignedAtMs: number;
}

function buildCards(
  assignments: FriendlisteningAssignment[],
): Card[] {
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
  // Active work first (assigned / in_progress), completed last.
  rows.sort((x, y) => {
    const rank = (s: Card['status']) => (s === 'completed' ? 1 : 0);
    const r = rank(x.status) - rank(y.status);
    if (r !== 0) return r;
    return y.assignedAtMs - x.assignedAtMs;
  });
  return rows;
}

export default function FriendlisteningsLibrary() {
  // Subscribe directly to onAuthStateChanged — useAuthStore can briefly
  // report null after a reload in this app.
  const [uid, setUid] = useState<string | null>(null);
  useEffect(() => onAuthStateChanged(auth, u => setUid(u?.uid ?? null)), []);

  const { assignments, loading } =
    useStudentListeningAssignments(uid ?? '');

  const cards = useMemo(() => buildCards(assignments), [assignments]);

  const activeCount = cards.filter(c => c.status !== 'completed').length;
  const doneCount   = cards.filter(c => c.status === 'completed').length;

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#E8D8F5] to-[#FFFDF5] text-[#2E2A33]">
      <div className="max-w-5xl mx-auto px-4 pt-6 pb-20">
        {/* Header */}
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

        {/* Counts */}
        {!loading && cards.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-5 text-xs font-bold">
            {activeCount > 0 && (
              <span className="px-3 py-1.5 rounded-full bg-white/80 text-[#4A2060] inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" strokeWidth={2.5} /> {activeCount} to do
              </span>
            )}
            {doneCount > 0 && (
              <span className="px-3 py-1.5 rounded-full bg-green-100 text-green-700 inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5" strokeWidth={2.5} /> {doneCount} completed
              </span>
            )}
          </div>
        )}

        {/* Body */}
        {loading ? (
          <LoadingGrid />
        ) : cards.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {cards.map(c => <LessonCard key={c.assignmentId} card={c} />)}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Card ───────────────────────────────────────────────────

function LessonCard({ card }: { card: Card }) {
  const levelColor = LEVEL_COLORS[card.level ?? ''] ?? 'bg-gray-100 text-gray-600';
  const isDone = card.status === 'completed';
  const isNew  = card.status === 'assigned';
  const accent = card.accent ?? BRAND.purple;

  const statusPill = isDone
    ? { className: 'bg-green-100 text-green-700',       label: 'Completed', icon: <Check     className="w-3 h-3" strokeWidth={3} /> }
    : card.status === 'in_progress'
    ? { className: 'bg-amber-100 text-amber-700',       label: 'In progress', icon: <Clock    className="w-3 h-3" strokeWidth={3} /> }
    : { className: 'bg-[#F0E5FF] text-[#5A3D7A]',       label: 'New',        icon: <Sparkles className="w-3 h-3" strokeWidth={3} /> };

  return (
    <Link
      href={`/dashboard/student/listenings/${card.lessonId}`}
      className="group card-interactive rounded-2xl overflow-hidden bg-white flex flex-col"
    >
      <div
        className="h-24 flex items-center justify-center text-4xl"
        style={{ background: `linear-gradient(135deg, ${accent}22, ${accent}44)` }}
        aria-hidden
      >
        <span>{card.emoji ?? '🎧'}</span>
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex items-center gap-2 mb-2">
          {card.level && (
            <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${levelColor}`}>
              {card.level}
            </span>
          )}
          <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full inline-flex items-center gap-1 ${statusPill.className}`}>
            {statusPill.icon} {statusPill.label}
          </span>
        </div>
        <h3 className="font-serif text-base font-bold leading-tight text-[#2E2A33] group-hover:text-[#4A2060] transition-colors">
          {card.title}
        </h3>
        {card.subtitle && (
          <p className="text-xs text-[#7A7387] mt-1 line-clamp-2">
            {card.subtitle}
          </p>
        )}
        {typeof card.estimatedMin === 'number' && (
          <p className="text-[11px] text-[#7A7387] mt-2 inline-flex items-center gap-1">
            <Clock className="w-3 h-3" strokeWidth={2.5} /> ~{card.estimatedMin} min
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
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="h-52 rounded-2xl bg-white/60 animate-pulse"
          aria-hidden
        />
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
