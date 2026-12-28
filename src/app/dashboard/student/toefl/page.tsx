// FriendlyTeaching.cl — Student TOEFL Practice Hub
//
// The entry point for autonomous TOEFL practice. Shown only to students
// with profile.studentData.toeflAccess === true (set by the teacher in
// StudentDetailModal). Students who land here without access see a locked
// state that explains how to request it.
//
// Three zones, top to bottom:
//   1. Full Mock cards     — the 4 TOEFL_MOCKS as cover-style cards
//   2. Practice by section — Reading, Listening, Speaking (LR / TI),
//                            Writing (BAS / Email / AD) — each with a
//                            "Quick review" button + a "Start now" button
//   3. Your recent practice — autonomous sessions keyed by linkedStudentId
//
// The runner at /toefl-mock/[mockId] accepts ?selfStudent=1 to pull the
// student's name/email/teacherId from their profile and jump straight to
// the intro, skipping the manual landing form.

'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  collection, getDocs, orderBy, query, where, limit,
  type DocumentData, type QueryDocumentSnapshot,
} from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import TopBar from '@/components/layout/TopBar';
import {
  BookOpen, Headphones, Mic, PenLine, FlaskConical, Sparkles, Lock,
  ArrowRight, Clock, Trophy, ClipboardCheck,
} from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { TOEFL_MOCKS } from '@/lib/data/toefl/mock-1';
import { useStudentToeflPracticeAssignments } from '@/hooks/useToeflPracticeAssignments';
import type { TOEFLSession, TOEFLPracticeAssignment, TOEFLSection } from '@/types/toefl';
import { TOEFL_SECTION_META } from '@/types/toefl';

// ─── Component roster ────────────────────────────────────────────────────
// Each row = one thing the student can practise. The runner is the same
// /toefl-mock/[mockId] page; the `sections` query param scopes which
// section plays. Reviews map to /dashboard/student/toefl/review/[reviewId].

type ComponentRow = {
  key:      string;
  label:    string;
  blurb:    string;
  icon:     typeof BookOpen;
  accent:   string;          // tailwind gradient from-to
  sections: string;          // comma-separated — passed as ?sections=
  reviewId?: string;         // matches TOEFLQuickReviewId
  subtaskHint?: string;      // small tag under the title ("Writing · 1 of 3")
};

const COMPONENTS: ComponentRow[] = [
  {
    key: 'reading',
    label: 'Reading',
    blurb: '2 passages, 20 questions, 35 min — one close-reading sprint.',
    icon: BookOpen,
    accent: 'from-sky-500 to-sky-700',
    sections: 'reading',
    reviewId: 'reading',
  },
  {
    key: 'listening',
    label: 'Listening',
    blurb: '1 lecture + 1 conversation, 20 min — notes make or break it.',
    icon: Headphones,
    accent: 'from-cyan-500 to-cyan-700',
    sections: 'listening',
    reviewId: 'listening',
  },
  {
    key: 'speaking',
    label: 'Speaking',
    blurb: '7 Listen & Repeat + 4 Interview questions. Full 2026 section.',
    icon: Mic,
    accent: 'from-violet-500 to-violet-700',
    sections: 'speaking',
    reviewId: 'speaking-take-an-interview',
    subtaskHint: '2 sub-tasks · reviews available for each',
  },
  {
    key: 'writing',
    label: 'Writing',
    blurb: 'Build a Sentence + Email + Academic Discussion. 3 sub-tasks.',
    icon: PenLine,
    accent: 'from-emerald-500 to-emerald-700',
    sections: 'writing',
    reviewId: 'writing-academic-discussion',
    subtaskHint: '3 sub-tasks · reviews available for each',
  },
];

// Speaking + Writing have an optional "deeper" sub-task picker so the
// student can jump straight to a review for a sub-task without starting
// the whole section. These point the review viewer at a specific id.
type SubtaskRow = { key: string; label: string; reviewId: string };

const SPEAKING_SUBTASKS: SubtaskRow[] = [
  { key: 'lr', label: 'Listen and Repeat', reviewId: 'speaking-listen-and-repeat' },
  { key: 'ti', label: 'Take an Interview', reviewId: 'speaking-take-an-interview' },
];

const WRITING_SUBTASKS: SubtaskRow[] = [
  { key: 'bas',   label: 'Build a Sentence',    reviewId: 'writing-build-sentence' },
  { key: 'email', label: 'Email Response',       reviewId: 'writing-email' },
  { key: 'ad',    label: 'Academic Discussion',  reviewId: 'writing-academic-discussion' },
];

// ─── Hub page ────────────────────────────────────────────────────────────

export default function StudentToeflHubPage() {
  const { profile, firebaseUser } = useAuthStore();
  const uid = firebaseUser?.uid ?? '';
  const hasAccess = profile?.studentData?.toeflAccess === true;

  // Teacher-assigned practice. Pending + in_progress bubble to the top
  // of the hub; completed assignments drop into the history list below.
  const { assignments: practiceAssignments } = useStudentToeflPracticeAssignments(uid);
  const pendingAssignments = useMemo(
    () => practiceAssignments.filter(a => a.status === 'assigned' || a.status === 'in_progress'),
    [practiceAssignments],
  );

  const [history, setHistory] = useState<TOEFLSession[] | null>(null);
  useEffect(() => {
    if (!uid || !hasAccess) { setHistory([]); return; }
    (async () => {
      try {
        const q = query(
          collection(db, 'toeflSessions'),
          where('linkedStudentId', '==', uid),
          orderBy('createdAt', 'desc'),
          limit(10),
        );
        const snap = await getDocs(q);
        setHistory(snap.docs.map((d: QueryDocumentSnapshot<DocumentData>) => ({ id: d.id, ...(d.data() as Omit<TOEFLSession, 'id'>) })));
      } catch (err) {
        console.warn('[student-toefl] history load failed:', err);
        setHistory([]);
      }
    })();
  }, [uid, hasAccess]);

  const bestBand = useMemo(() => {
    if (!history) return null;
    const bands = history.map(s => s.overallScore ?? 0).filter(n => n > 0);
    return bands.length ? Math.max(...bands) : null;
  }, [history]);

  if (!hasAccess) return <LockedState />;

  return (
    <Shell>
      {/* ── Hero ────────────────────────────────────────────── */}
      <section className="rounded-3xl bg-gradient-to-br from-[#2D1B4E] via-[#4b2d78] to-[#7A4A00] p-6 md:p-8 text-white shadow-lg mb-6">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.2em] bg-white/15 px-2.5 py-1 rounded-full">
              <FlaskConical className="w-3 h-3" strokeWidth={2.5} /> TOEFL iBT · 2026 Practice
            </p>
            <h1 className="font-fun text-3xl md:text-4xl font-extrabold mt-2 tracking-tight">
              Practice your TOEFL on your own time
            </h1>
            <p className="text-white/70 text-sm mt-1 max-w-xl">
              Full mocks, individual sections, or sub-tasks — each with an optional 2-minute
              review of what to expect and how it&apos;s scored.
            </p>
          </div>
          {bestBand !== null && (
            <div className="text-right">
              <p className="text-5xl font-extrabold leading-none">
                {bestBand.toFixed(1)}
                <span className="text-xl text-white/60">/6</span>
              </p>
              <p className="text-[11px] uppercase tracking-widest text-white/60 mt-1">
                best band so far
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ── 0. Teacher-assigned practice (only when any) ────── */}
      {pendingAssignments.length > 0 && (
        <>
          <SectionHeading
            icon={ClipboardCheck}
            label="Assigned by your teacher"
            caption={`You have ${pendingAssignments.length} practice ${pendingAssignments.length === 1 ? 'assignment' : 'assignments'} to complete.`}
          />
          <div className="grid gap-4 md:grid-cols-2 mb-10">
            {pendingAssignments.map(a => (
              <AssignmentCard key={a.id} assignment={a} />
            ))}
          </div>
        </>
      )}

      {/* ── 1. Full mock cards ──────────────────────────────── */}
      <SectionHeading icon={Trophy} label="Full mocks" caption="~90 min · all 4 sections end-to-end" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-10">
        {TOEFL_MOCKS.map(m => (
          <Link
            key={m.id}
            href={`/toefl-mock/${m.id}?selfStudent=1&mode=practice`}
            className="group rounded-2xl border-2 border-[#e5d9f2] bg-white p-5 shadow-sm hover:-translate-y-0.5 hover:shadow-md transition-all"
          >
            <p className="text-[10px] font-black uppercase tracking-widest text-[#9B7CB8] mb-2">
              Mock
            </p>
            <h3 className="font-extrabold text-[#4b3869] text-lg leading-tight mb-2">
              {m.title}
            </h3>
            <p className="text-xs text-slate-500 leading-snug mb-4">
              R · L · S · W
            </p>
            <span className="inline-flex items-center gap-1 text-[12px] font-bold text-[#5A3D7A] group-hover:gap-2 transition-all">
              Start mock <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />
            </span>
          </Link>
        ))}
      </div>

      {/* ── 2. Practice by section ─────────────────────────── */}
      <SectionHeading
        icon={Sparkles}
        label="Practice by section"
        caption="Run one piece at a time. Each card offers an optional 2-min review first."
      />
      <div className="grid gap-4 md:grid-cols-2 mb-10">
        {COMPONENTS.map(c => (
          <ComponentCard key={c.key} row={c} />
        ))}
      </div>

      {/* ── 3. Sub-task reviews ────────────────────────────── */}
      <SectionHeading
        icon={BookOpen}
        label="Review a sub-task"
        caption="Zoom into a Speaking or Writing piece without starting the section."
      />
      <div className="grid gap-4 md:grid-cols-2 mb-10">
        <SubtaskStack title="Speaking sub-tasks" rows={SPEAKING_SUBTASKS} accent="from-violet-500 to-violet-700" />
        <SubtaskStack title="Writing sub-tasks"  rows={WRITING_SUBTASKS}  accent="from-emerald-500 to-emerald-700" />
      </div>

      {/* ── 4. Recent practice ─────────────────────────────── */}
      <SectionHeading icon={Clock} label="Your recent practice" caption="The last 10 autonomous sessions." />
      <HistoryList history={history} />
    </Shell>
  );
}

// ─── Assignment card ─────────────────────────────────────────────────────

function AssignmentCard({ assignment }: { assignment: TOEFLPracticeAssignment }) {
  const mock = TOEFL_MOCKS.find(m => m.id === assignment.mockId);
  const sections = assignment.sections ?? [];
  const sectionLabels = sections.map(s => TOEFL_SECTION_META[s]?.label ?? s).join(' · ');
  const minutesTotal = sections.reduce((sum, s) => sum + (TOEFL_SECTION_META[s]?.minutes ?? 0), 0);
  const inProgress = assignment.status === 'in_progress';
  const runHref =
    `/toefl-mock/${assignment.mockId}` +
    `?selfStudent=1&mode=practice&assignmentId=${assignment.id}`;

  return (
    <div className="rounded-2xl border-2 border-amber-200 bg-gradient-to-br from-amber-50 to-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="min-w-0">
          <p className="text-[10px] font-black uppercase tracking-widest text-amber-700 mb-0.5">
            {inProgress ? 'In progress' : 'Assigned'}
          </p>
          <h3 className="font-extrabold text-[#4b3869] text-base leading-tight">
            {mock?.title ?? assignment.mockId}
          </h3>
        </div>
        {assignment.requireReview && (
          <span className="text-[9px] font-black uppercase tracking-wider bg-amber-200 text-amber-900 px-2 py-0.5 rounded-full shrink-0">
            Review suggested
          </span>
        )}
      </div>

      <div className="text-xs text-slate-600 leading-snug mb-3">
        <p>
          <span className="font-bold text-[#4b3869]">Sections:</span>{' '}
          {sectionLabels || '—'}
          {minutesTotal > 0 && <span className="text-slate-400"> · ~{minutesTotal} min</span>}
        </p>
        {assignment.note && (
          <p className="mt-2 italic text-slate-500 border-l-2 border-amber-300 pl-2">
            &ldquo;{assignment.note}&rdquo;
          </p>
        )}
      </div>

      <Link
        href={runHref}
        className="inline-flex items-center justify-center gap-1 w-full text-[12px] font-bold py-2.5 rounded-xl bg-amber-500 text-white hover:bg-amber-600 transition"
      >
        {inProgress ? 'Resume assignment' : 'Start assignment'} <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />
      </Link>
    </div>
  );
}

// ─── Section heading ─────────────────────────────────────────────────────

function SectionHeading({ icon: Icon, label, caption }: { icon: typeof BookOpen; label: string; caption: string }) {
  return (
    <div className="mb-3">
      <h2 className="text-xs font-black uppercase tracking-[0.18em] text-[#5A3D7A] flex items-center gap-1.5">
        <Icon className="w-3.5 h-3.5" strokeWidth={2.5} /> {label}
      </h2>
      <p className="text-xs text-slate-500 mt-0.5">{caption}</p>
    </div>
  );
}

// ─── Component card ──────────────────────────────────────────────────────

function ComponentCard({ row }: { row: ComponentRow }) {
  const { icon: Icon } = row;
  const runHref = `/toefl-mock/mock-1?selfStudent=1&mode=practice&sections=${row.sections}`;
  const reviewHref = row.reviewId
    ? `/dashboard/student/toefl/review/${row.reviewId}`
    : null;

  return (
    <div className="rounded-2xl border-2 border-[#e5d9f2] bg-white p-5 shadow-sm">
      <div className="flex items-center gap-3 mb-3">
        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${row.accent} flex items-center justify-center shadow-sm`}>
          <Icon className="w-5 h-5 text-white" strokeWidth={2.25} />
        </div>
        <div className="min-w-0">
          <h3 className="font-extrabold text-[#4b3869] leading-tight">{row.label}</h3>
          {row.subtaskHint && (
            <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mt-0.5">
              {row.subtaskHint}
            </p>
          )}
        </div>
      </div>
      <p className="text-xs text-slate-600 leading-snug mb-4">{row.blurb}</p>
      <div className="flex items-center gap-2">
        {reviewHref && (
          <Link
            href={reviewHref}
            className="flex-1 text-center text-[12px] font-bold py-2.5 rounded-xl border-2 border-[#e5d9f2] text-[#5A3D7A] hover:border-[#C8A8DC] hover:bg-[#F5EEFF] transition"
          >
            Quick review · 2-3 min
          </Link>
        )}
        <Link
          href={runHref}
          className="flex-1 inline-flex items-center justify-center gap-1 text-[12px] font-bold py-2.5 rounded-xl bg-[#5A3D7A] text-white hover:bg-[#4b3869] transition"
        >
          Start now <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />
        </Link>
      </div>
    </div>
  );
}

// ─── Sub-task stack ──────────────────────────────────────────────────────

function SubtaskStack({ title, rows, accent }: { title: string; rows: SubtaskRow[]; accent: string }) {
  return (
    <div className="rounded-2xl border-2 border-[#e5d9f2] bg-white p-5 shadow-sm">
      <p className={`text-[10px] font-black uppercase tracking-widest mb-3 bg-gradient-to-r ${accent} bg-clip-text text-transparent`}>
        {title}
      </p>
      <div className="space-y-2">
        {rows.map(r => (
          <Link
            key={r.key}
            href={`/dashboard/student/toefl/review/${r.reviewId}`}
            className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg border border-slate-200 hover:border-[#C8A8DC] hover:bg-[#F5EEFF] transition"
          >
            <span className="text-sm font-bold text-[#4b3869]">{r.label}</span>
            <span className="text-[10px] font-semibold text-[#9B7CB8] uppercase tracking-wider inline-flex items-center gap-1">
              Review <ArrowRight className="w-3 h-3" strokeWidth={2.5} />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

// ─── History list ────────────────────────────────────────────────────────

function HistoryList({ history }: { history: TOEFLSession[] | null }) {
  if (history === null) {
    return (
      <div className="rounded-2xl border-2 border-dashed border-[#e5d9f2] p-6 text-center text-xs text-slate-400 font-semibold">
        Loading…
      </div>
    );
  }
  if (history.length === 0) {
    return (
      <div className="rounded-2xl border-2 border-dashed border-[#e5d9f2] p-6 text-center">
        <p className="text-sm font-bold text-[#4b3869]">No practice sessions yet</p>
        <p className="text-xs text-slate-500 mt-1">Pick a mock or a section above to get started.</p>
      </div>
    );
  }
  return (
    <div className="rounded-2xl border-2 border-[#e5d9f2] bg-white divide-y divide-slate-100 overflow-hidden">
      {history.map(s => {
        const date = s.createdAt?.toDate?.() ?? null;
        const dateLabel = date
          ? date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
          : '—';
        const sectionList = (s.enabledSections ?? ['reading', 'listening', 'speaking', 'writing'])
          .map(x => x[0]!.toUpperCase())
          .join(' · ');
        return (
          <div key={s.id} className="px-4 py-3 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="font-bold text-[#4b3869] text-sm truncate">
                {s.mockId} · {sectionList}
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">
                {dateLabel} · {s.status}
              </p>
            </div>
            <div className="text-right">
              {s.overallScore != null ? (
                <p className="text-2xl font-extrabold text-[#5A3D7A] leading-none">
                  {s.overallScore.toFixed(1)}
                  <span className="text-xs text-slate-400 font-bold">/6</span>
                </p>
              ) : (
                <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                  In progress
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ─── Locked / shell ──────────────────────────────────────────────────────

function LockedState() {
  return (
    <Shell>
      <div className="max-w-md mx-auto bg-white rounded-3xl shadow-md border-2 border-[#e5d9f2] p-8 text-center mt-6">
        <Lock className="w-10 h-10 text-[#C8A8DC] mx-auto mb-3" strokeWidth={1.8} />
        <h2 className="text-xl font-extrabold text-[#4b3869] mb-2">TOEFL Practice is locked</h2>
        <p className="text-sm text-slate-500">
          This area is reserved for students preparing for the TOEFL. Ask your teacher to
          turn on TOEFL Mocks for your account from the student panel.
        </p>
      </div>
    </Shell>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-grid">
      <div className="p-6">
        <TopBar
          title="TOEFL Practice"
          subtitle="Full mocks, section practice, and sub-task reviews — at your own pace."
          breadcrumbs={[
            { label: 'Dashboard', href: '/dashboard' },
            { label: 'TOEFL Practice' },
          ]}
        />
        <div className="max-w-5xl mx-auto mt-6">
          {children}
        </div>
      </div>
    </div>
  );
}
