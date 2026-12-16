// FriendlyTeaching.cl — Monitoring (Administration)
//
// Teacher-facing snapshot of every student's Daily Practice activity:
// placement completion, session cadence, accuracy trend, grammar
// strengths/gaps. Live subscription — no manual refresh needed.
//
// Two views:
//   · Overview grid — one row per student with the headline metrics so
//     the teacher can spot who's slipping at a glance.
//   · Detail drawer — opens on click, shows the placement per-level +
//     per-topic breakdown, session history (last 50), and lifetime
//     accuracy by CEFR level based on the unit prefix.
//
// Data lives where it already does (practiceProgress,
// dailyPracticePlacement, practiceSessions/{uid}/items). No new writes
// introduced — this page is read-only.

'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Activity, X, Target, Flame, Zap, Clock, TrendingUp, TrendingDown, Minus, Search, GraduationCap, CheckCircle2, AlertCircle, ChevronDown, FileText, LogIn, ArrowUpDown, Sparkles,
} from 'lucide-react';
import TopBar from '@/components/layout/TopBar';
import { useStudents } from '@/hooks/useStudents';
import { impersonateStudent } from '@/lib/firebase/impersonate';
import {
  useStudentMonitoring,
  recentAccuracy, accuracyTrend, daysSinceLastPractice,
  sessionsInWindow, accuracyByPracticeLevel, placementTopicSkills,
} from '@/hooks/useStudentMonitoring';
import { DPP_QUESTIONS } from '@/lib/data/practice/placement-questions';
import type { DPPQuestion } from '@/types/daily-practice-placement';
import type { FTUser } from '@/types/firebase';
import type { PracticeLevel } from '@/types/practice';
import { useStudentExtraFeatures } from '@/hooks/useStudentExtraFeatures';
import { useVocabSessionHistory } from '@/hooks/useVocabSessionHistory';
import { useAtcInterviewResponses } from '@/hooks/useAtcInterviewResponses';
import { onSnapshot, doc, type DocumentSnapshot, type DocumentData } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import type { VocabCardState } from '@/types/vocab';
import { ALL_VOCAB_ITEMS } from '@/lib/data/vocab';

const LEVEL_PILL: Record<string, string> = {
  A0: 'bg-slate-100 text-slate-700 border-slate-200',
  A1: 'bg-sky-100 text-sky-700 border-sky-200',
  A2: 'bg-teal-100 text-teal-700 border-teal-200',
  B1: 'bg-violet-100 text-violet-700 border-violet-200',
  'B1+': 'bg-emerald-100 text-emerald-700 border-emerald-200',
  B2: 'bg-amber-100 text-amber-700 border-amber-200',
  'B2+': 'bg-orange-100 text-orange-700 border-orange-200',
  C1: 'bg-purple-100 text-purple-700 border-purple-200',
};

const CEFR_ORDER: PracticeLevel[] = ['A0', 'A1', 'A2', 'B1', 'B2', 'B2+', 'C1'];

function pct(n: number) { return `${Math.round(n * 100)}%`; }

// Sort options the teacher can pick from. Each option targets a metric
// the row already computes — the rows report their numbers back up so
// the parent can re-order the list without issuing extra queries.
type SortKey = 'name' | 'streak' | 'xp' | 'acc' | 'last7' | 'lastActive';

const SORT_LABELS: Record<SortKey, string> = {
  name:       'Name (A → Z)',
  streak:     'Streak (high → low)',
  xp:         'Total XP (high → low)',
  acc:        'Accuracy last 10 (high → low)',
  last7:      'Sessions last 7d (high → low)',
  lastActive: 'Last active (recent first)',
};

export interface RowMetrics {
  streak:       number;
  xp:           number;
  acc10:        number;   // 0..1 — NaN when hasSessions === false
  hasSessions:  boolean;
  last7:        number;
  daysAgo:      number;   // Infinity when the student has never practiced
}

export default function MonitoringPage() {
  const { students, loading: studentsLoading } = useStudents();
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('name');
  const [openStudentId, setOpenStudentId] = useState<string | null>(null);

  // Rows publish their derived metrics here so the parent can sort by
  // them without duplicating the Firestore subscriptions. Students that
  // haven't reported yet fall back to zeros / Infinity in the sort
  // comparator — they bubble to the end in every "high → low" order.
  const [metrics, setMetrics] = useState<Record<string, RowMetrics>>({});
  const reportMetrics = useCallback((uid: string, m: RowMetrics) => {
    setMetrics((prev) => {
      const old = prev[uid];
      if (old &&
          old.streak === m.streak &&
          old.xp === m.xp &&
          old.acc10 === m.acc10 &&
          old.hasSessions === m.hasSessions &&
          old.last7 === m.last7 &&
          old.daysAgo === m.daysAgo) {
        return prev;
      }
      return { ...prev, [uid]: m };
    });
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const base = q
      ? students.filter((s) =>
          s.fullName.toLowerCase().includes(q) ||
          (s.email ?? '').toLowerCase().includes(q),
        )
      : students;

    const m = (uid: string): RowMetrics =>
      metrics[uid] ?? { streak: 0, xp: 0, acc10: NaN, hasSessions: false, last7: 0, daysAgo: Infinity };

    const sorted = [...base];
    switch (sortKey) {
      case 'name':
        sorted.sort((a, b) => a.fullName.localeCompare(b.fullName, 'en', { sensitivity: 'base' }));
        break;
      case 'streak':
        sorted.sort((a, b) => m(b.uid).streak - m(a.uid).streak);
        break;
      case 'xp':
        sorted.sort((a, b) => m(b.uid).xp - m(a.uid).xp);
        break;
      case 'acc':
        sorted.sort((a, b) => {
          const A = m(a.uid), B = m(b.uid);
          // Push students with no sessions to the bottom regardless of
          // direction — an undefined accuracy isn't a 0%.
          if (!A.hasSessions && !B.hasSessions) return 0;
          if (!A.hasSessions) return 1;
          if (!B.hasSessions) return -1;
          return B.acc10 - A.acc10;
        });
        break;
      case 'last7':
        sorted.sort((a, b) => m(b.uid).last7 - m(a.uid).last7);
        break;
      case 'lastActive':
        // Lower daysAgo first; Infinity (never practiced) lands at the end.
        sorted.sort((a, b) => m(a.uid).daysAgo - m(b.uid).daysAgo);
        break;
    }
    return sorted;
  }, [students, search, sortKey, metrics]);

  const openStudent = useMemo(
    () => students.find((s) => s.uid === openStudentId) ?? null,
    [students, openStudentId],
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FBF8FF] via-[#F3EEFF] to-[#F9F5FF]">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-6">
        <TopBar
          title="Monitoring"
          subtitle="Live view of Daily Practice activity across your students — placement, streak, accuracy trend."
          breadcrumbs={[
            { label: 'Dashboard',       href: '/dashboard' },
            { label: 'Administration' },
            { label: 'Monitoring' },
          ]}
        />

        {/* Search + sort */}
        <div className="mt-6 flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[220px] max-w-sm">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" strokeWidth={2.5} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search students by name or email…"
              className="w-full pl-9 pr-3 py-2 border border-[#E5D9F2] rounded-xl text-sm bg-white focus:outline-none focus:border-[#9B7CB8]"
            />
          </div>
          <div className="relative inline-flex items-center gap-1.5">
            <ArrowUpDown className="w-3.5 h-3.5 text-[#5A3D7A]" strokeWidth={2.5} />
            <label htmlFor="monitoring-sort" className="text-[10px] font-black uppercase tracking-widest text-slate-500">Sort by</label>
            <select
              id="monitoring-sort"
              value={sortKey}
              onChange={(e) => setSortKey(e.target.value as SortKey)}
              className="text-xs font-semibold text-[#5A3D7A] bg-white border border-[#E5D9F2] rounded-xl px-2.5 py-2 pr-7 focus:outline-none focus:ring-2 focus:ring-[#C8A8DC]"
            >
              {(Object.keys(SORT_LABELS) as SortKey[]).map((k) => (
                <option key={k} value={k}>{SORT_LABELS[k]}</option>
              ))}
            </select>
          </div>
          <span className="text-[11px] text-slate-500 ml-auto">{filtered.length} / {students.length} students</span>
        </div>

        {/* List */}
        <div className="mt-5 space-y-2">
          {studentsLoading ? (
            <p className="text-sm text-slate-500 text-center py-16">Loading students…</p>
          ) : filtered.length === 0 ? (
            <p className="text-sm text-slate-500 text-center py-16">No students match that filter.</p>
          ) : (
            filtered.map((s) => (
              <MonitoringRow
                key={s.uid}
                student={s}
                onOpen={() => setOpenStudentId(s.uid)}
                onMetrics={reportMetrics}
              />
            ))
          )}
        </div>
      </div>

      {openStudent && (
        <DetailDrawer
          student={openStudent}
          onClose={() => setOpenStudentId(null)}
        />
      )}
    </div>
  );
}

// ─── Row ─────────────────────────────────────────────────────────

function MonitoringRow({
  student,
  onOpen,
  onMetrics,
}: {
  student:   FTUser;
  onOpen:    () => void;
  onMetrics: (uid: string, m: RowMetrics) => void;
}) {
  const data = useStudentMonitoring(student.uid);
  const level = data.progress?.currentLevel ?? student.studentData?.level ?? '—';
  const streak = data.progress?.currentStreak ?? 0;
  const xp = data.progress?.totalXp ?? 0;
  const hasSessions = data.sessions.length > 0;
  const acc10Raw = recentAccuracy(data.sessions, 10);
  const trend = accuracyTrend(data.sessions, 5);
  const last7 = sessionsInWindow(data.sessions, 7);
  const daysAgo = daysSinceLastPractice(data.sessions);
  const placement = data.placement;
  const placementDone = placement?.status === 'completed';
  const [impersonating, setImpersonating] = useState(false);

  // Push this row's derived numbers up so the page can sort the list.
  // Guarded against infinite loops by `onMetrics` doing a shallow-equal
  // short-circuit on the parent's side.
  useEffect(() => {
    onMetrics(student.uid, {
      streak,
      xp,
      acc10: hasSessions ? acc10Raw : NaN,
      hasSessions,
      last7,
      daysAgo,
    });
  }, [onMetrics, student.uid, streak, xp, acc10Raw, hasSessions, last7, daysAgo]);

  const Trend =
    trend === null ? Minus
    : trend > 2    ? TrendingUp
    : trend < -2   ? TrendingDown
    : Minus;
  const trendColor =
    trend === null || Math.abs(trend) <= 2 ? 'text-slate-400'
    : trend > 0 ? 'text-emerald-600' : 'text-rose-600';

  async function handleImpersonate(e: React.MouseEvent) {
    // Keep the click from bubbling up to the row, which would open the
    // detail drawer underneath the impersonation redirect.
    e.stopPropagation();
    if (!confirm(
      `Open ${student.fullName}'s account?\n\n` +
      `You'll be signed out of your teacher session and logged in as the student. ` +
      `A banner at the top lets you return with one click (your email will be prefilled).`,
    )) return;
    setImpersonating(true);
    try {
      await impersonateStudent({ studentId: student.uid });
      window.location.assign('/dashboard');
    } catch (err) {
      setImpersonating(false);
      alert('Impersonation failed: ' + ((err as Error).message ?? 'unknown error'));
    }
  }

  // Row is a div (not a button) so we can nest the inner "Login as"
  // action button without invalid HTML. Role + keyboard handlers
  // preserve the clickable-row affordance.
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpen(); } }}
      className="w-full bg-white border border-[#E5D9F2] hover:border-[#9B7CB8] rounded-2xl px-4 py-3 flex items-center gap-4 text-left shadow-sm hover:shadow-md transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9B7CB8]"
    >
      <div className="w-10 h-10 rounded-full bg-[#F7EFFF] text-[#5A3D7A] flex items-center justify-center text-sm font-bold flex-shrink-0">
        {student.fullName.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase()}
      </div>

      <div className="min-w-0 flex-1">
        <p className="font-semibold text-[#2D1B4E] text-sm truncate">{student.fullName}</p>
        <p className="text-[11px] text-slate-400 truncate">{student.email}</p>
      </div>

      <span className={`hidden sm:inline-flex text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full border ${LEVEL_PILL[level] ?? LEVEL_PILL.A0}`}>
        {level}
      </span>

      <div className="hidden md:inline-flex items-center gap-1 text-xs text-slate-600 w-24">
        {placementDone
          ? <span className="inline-flex items-center gap-1 text-emerald-600 font-semibold"><CheckCircle2 className="w-3 h-3" strokeWidth={2.5} /> Placed {placement?.placedLevel}</span>
          : <span className="inline-flex items-center gap-1 text-amber-600"><AlertCircle className="w-3 h-3" strokeWidth={2.5} /> No placement</span>}
      </div>

      <Stat
        icon={<Flame className="w-3 h-3" strokeWidth={2.5} />}
        value={`${streak}d`}
        label="streak"
        tone="orange"
        tooltip="Current Daily Practice streak — consecutive days with at least one completed session."
      />
      <Stat
        icon={<Zap className="w-3 h-3" strokeWidth={2.5} />}
        value={xp.toLocaleString()}
        label="XP"
        tone="violet"
        tooltip="Total experience points earned across every Daily Practice session, lifetime."
      />
      <Stat
        icon={<Target className="w-3 h-3" strokeWidth={2.5} />}
        value={hasSessions ? pct(acc10Raw) : '—'}
        label="acc10"
        tone="emerald"
        tooltip="Average accuracy across the student's 10 most recent practice sessions."
      />
      <Stat
        icon={<Trend className="w-3 h-3" strokeWidth={2.5} />}
        value={trend === null ? '—' : `${trend > 0 ? '+' : ''}${trend}pp`}
        label="trend"
        tone="slate"
        accent={trendColor}
        tooltip="Accuracy trend in percentage points — average of the newest 5 sessions minus the previous 5. Positive = improving."
      />
      <Stat
        icon={<Clock className="w-3 h-3" strokeWidth={2.5} />}
        value={last7.toString()}
        label="7d"
        tone="sky"
        tooltip="Number of Daily Practice sessions completed in the last 7 days."
      />
      <Stat
        icon={<Clock className="w-3 h-3" strokeWidth={2.5} />}
        value={
          daysAgo === Infinity ? '—'
          : daysAgo === 0 ? 'today'
          : `${daysAgo}d ago`
        }
        label="last"
        tone="slate"
        tooltip="Days since the student's most recent Daily Practice session."
      />

      <button
        type="button"
        onClick={handleImpersonate}
        disabled={impersonating}
        className="ml-1 px-3 py-1.5 bg-[#F7EFFF] hover:bg-[#EADAFB] text-[#5A3D7A] rounded-full text-[11px] font-bold transition-colors inline-flex items-center gap-1 disabled:opacity-40 flex-shrink-0"
        title="Sign in as this student (no password needed)"
      >
        <LogIn className="w-3 h-3" strokeWidth={2.5} />
        {impersonating ? '…' : 'Login as'}
      </button>
    </div>
  );
}

function Stat({ icon, value, label, tone, accent, tooltip }: {
  icon: React.ReactNode; value: string; label: string;
  tone: 'orange' | 'violet' | 'emerald' | 'sky' | 'slate';
  accent?: string;
  tooltip?: string;
}) {
  const palette = {
    orange:  'text-orange-600',
    violet:  'text-violet-700',
    emerald: 'text-emerald-700',
    sky:     'text-sky-700',
    slate:   'text-slate-500',
  }[tone];
  return (
    <div
      className="hidden md:flex flex-col items-end min-w-[52px] cursor-help"
      title={tooltip ? `${label.toUpperCase()} — ${tooltip}` : undefined}
    >
      <div className={`inline-flex items-center gap-1 text-xs font-bold ${accent ?? palette}`}>
        {icon}{value}
      </div>
      <span className="text-[9px] uppercase tracking-widest text-slate-400">{label}</span>
    </div>
  );
}

// ─── Detail drawer ───────────────────────────────────────────────

function DetailDrawer({ student, onClose }: { student: FTUser; onClose: () => void }) {
  const data = useStudentMonitoring(student.uid);
  const placement = data.placement;
  const perLevelPlacement = placement?.perLevelAccuracy ?? {};
  const perLevelLifetime = accuracyByPracticeLevel(data.sessions);
  const topicSkills = placementTopicSkills(placement);

  // Most-failed topics (placement run) — highlight where the student
  // needs practice right now.
  const topicRows = Object.entries(topicSkills)
    .sort(([, a], [, b]) => a.pct - b.pct)
    .slice(0, 10);

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex justify-end" onClick={onClose}>
      <div
        className="w-full max-w-2xl h-full bg-[#FBF8FF] border-l border-[#E5D9F2] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-[#E5D9F2] px-5 py-3 flex items-center gap-3 z-10">
          <GraduationCap className="w-5 h-5 text-[#5A3D7A]" strokeWidth={2.25} />
          <div className="flex-1 min-w-0">
            <p className="font-fun font-bold text-[#3D1F6B] text-base leading-tight truncate">{student.fullName}</p>
            <p className="text-[11px] text-slate-400 truncate">{student.email}</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white border border-[#E5D9F2] text-slate-400 hover:text-[#5A3D7A] hover:bg-[#F7EFFF] inline-flex items-center justify-center"
            aria-label="Close"
          >
            <X className="w-4 h-4" strokeWidth={2.5} />
          </button>
        </div>

        <div className="p-5 space-y-6">
          {/* Headline */}
          <section className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <Tile label="Level"   value={data.progress?.currentLevel ?? '—'} tone="violet" />
            <Tile label="Streak"  value={`${data.progress?.currentStreak ?? 0}d`} tone="orange" />
            <Tile label="Total XP" value={(data.progress?.totalXp ?? 0).toLocaleString()} tone="violet" />
            <Tile label="Mastered" value={`${Object.values(data.progress?.mastery ?? {}).filter((s) => s >= 3).length}`} tone="emerald" />
          </section>

          {/* Placement */}
          <section className="bg-white rounded-2xl border border-[#E5D9F2] p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-black uppercase tracking-widest text-[#5A3D7A] inline-flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5" strokeWidth={2.5} /> Placement test
              </h3>
              <span className="text-[11px] text-slate-500">
                {placement?.status === 'completed' ? `Completed · ${placement.answers?.length ?? 0} answers`
                : placement?.status === 'in_progress' ? `In progress · ${placement.answers?.length ?? 0} answers`
                : placement?.status === 'paused' ? `Paused · ${placement.answers?.length ?? 0} answers`
                : 'Not taken yet'}
              </span>
            </div>
            {placement ? (
              <>
                <div className="grid grid-cols-7 gap-1 text-[10px] mb-3">
                  {CEFR_ORDER.map((lvl) => {
                    const r = perLevelPlacement[lvl];
                    const hit = !!r && r.answered > 0;
                    const p = r ? Math.round(r.pct * 100) : 0;
                    return (
                      <div key={lvl} className={`rounded-xl p-2 text-center border ${hit ? 'border-[#C8A8DC] bg-[#F7EFFF]' : 'border-slate-100 bg-white text-slate-300'}`}>
                        <p className="font-black">{lvl}</p>
                        <p className="text-[10px]">{hit ? `${p}%` : '—'}</p>
                        {hit && <p className="text-[9px] text-slate-400 mt-0.5">{r!.correct}/{r!.answered}</p>}
                      </div>
                    );
                  })}
                </div>
                {topicRows.length > 0 && (
                  <>
                    <p className="text-[10px] font-black uppercase tracking-wider text-slate-500 mb-1.5">Weakest grammar topics (this run)</p>
                    <div className="space-y-1">
                      {topicRows.map(([topic, r]) => (
                        <div key={topic} className="flex items-center gap-2 text-xs">
                          <span className={`text-[9px] font-black uppercase px-1.5 py-0.5 rounded-full border ${LEVEL_PILL[r.level] ?? LEVEL_PILL.A0}`}>{r.level}</span>
                          <span className="flex-1 min-w-0 truncate text-slate-700">{topic}</span>
                          <span className={`font-bold ${r.pct < 0.5 ? 'text-rose-600' : r.pct < 0.75 ? 'text-amber-600' : 'text-emerald-700'}`}>
                            {Math.round(r.pct * 100)}%
                          </span>
                          <span className="text-[10px] text-slate-400 w-10 text-right">{r.correct}/{r.answered}</span>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </>
            ) : (
              <p className="text-xs text-slate-500">The student has not taken the placement test yet.</p>
            )}
          </section>

          {/* Full answer-by-answer review */}
          {placement && (placement.answers?.length ?? 0) > 0 && (
            <PlacementAnswerReview placement={placement} />
          )}

          {/* Lifetime accuracy by level */}
          <section className="bg-white rounded-2xl border border-[#E5D9F2] p-4">
            <h3 className="text-xs font-black uppercase tracking-widest text-[#5A3D7A] inline-flex items-center gap-1.5 mb-3">
              <Activity className="w-3.5 h-3.5" strokeWidth={2.5} /> Lifetime accuracy by level
            </h3>
            {Object.keys(perLevelLifetime).length === 0 ? (
              <p className="text-xs text-slate-500">No practice sessions yet.</p>
            ) : (
              <div className="grid grid-cols-7 gap-1 text-[10px]">
                {CEFR_ORDER.map((lvl) => {
                  const r = perLevelLifetime[lvl];
                  const hit = !!r && r.answered > 0;
                  const p = r ? Math.round(r.pct * 100) : 0;
                  return (
                    <div key={lvl} className={`rounded-xl p-2 text-center border ${hit ? 'border-[#C8A8DC] bg-[#F7EFFF]' : 'border-slate-100 bg-white text-slate-300'}`}>
                      <p className="font-black">{lvl}</p>
                      <p>{hit ? `${p}%` : '—'}</p>
                      {hit && <p className="text-[9px] text-slate-400 mt-0.5">{r!.correct}/{r!.answered}</p>}
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Session history */}
          <section className="bg-white rounded-2xl border border-[#E5D9F2] p-4">
            <h3 className="text-xs font-black uppercase tracking-widest text-[#5A3D7A] inline-flex items-center gap-1.5 mb-3">
              <Clock className="w-3.5 h-3.5" strokeWidth={2.5} /> Session history ({data.sessions.length})
            </h3>
            {data.sessions.length === 0 ? (
              <p className="text-xs text-slate-500">No sessions recorded yet.</p>
            ) : (
              <div className="space-y-1 max-h-80 overflow-y-auto">
                {data.sessions.map((s) => {
                  const d = (s.completedAt as unknown as { toDate?: () => Date })?.toDate?.();
                  const when = d ? d.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : s.date;
                  return (
                    <div key={s.id} className="flex items-center gap-2 text-xs py-1.5 border-b border-slate-50">
                      <span className="text-[10px] text-slate-400 w-28 flex-shrink-0">{when}</span>
                      <span className="flex-1 min-w-0 truncate text-slate-700 font-mono text-[11px]">{s.unitId}</span>
                      <span className="text-[10px] text-slate-500 w-14 text-right">{s.correctCount}/{s.totalCount}</span>
                      <span className={`text-[11px] font-bold w-10 text-right ${s.accuracy < 0.5 ? 'text-rose-600' : s.accuracy < 0.7 ? 'text-amber-600' : s.accuracy < 0.9 ? 'text-sky-700' : 'text-emerald-700'}`}>
                        {Math.round(s.accuracy * 100)}%
                      </span>
                      <span className="text-[10px] text-[#845ec2] w-10 text-right">+{s.xpEarned}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          <VocabReviewPanel studentId={student.uid} />

          <AtcInterviewMonitoringPanel studentId={student.uid} />
        </div>
      </div>
    </div>
  );
}

// ─── ATC Interview monitoring panel ──────────────────────────────
// Only renders when the student has the 'interview-atc' extra feature
// enabled. Reuses useAtcInterviewResponses (the same hook the student
// page uses) so the teacher sees every attempt the student has made —
// score, rubric, transcript, audio player, strengths, improvements.
// Temporary / in-session surface; a more permanent review hub can be
// built later.

function AtcInterviewMonitoringPanel({ studentId }: { studentId: string }) {
  const { enabled } = useStudentExtraFeatures(studentId);
  const isOn = enabled.has('interview-atc');
  const { rows, loading } = useAtcInterviewResponses(isOn ? studentId : null, 30);
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  if (!isOn) {
    return (
      <section className="bg-white rounded-2xl border border-[#E5D9F2] p-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-black uppercase tracking-widest text-sky-700 inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" strokeWidth={2.5} /> ATC Interview
          </h3>
          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-500">
            Not enabled
          </span>
        </div>
        <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
          Enable this extra for the student at{' '}
          <span className="font-mono text-[#845ec2]">/dashboard/teacher/assign/extras</span>{' '}
          to see their interview rehearsals, auto-grading and audio here.
        </p>
      </section>
    );
  }

  const totalAttempts = rows.length;
  const graded = rows.filter(r => typeof r.score === 'number');
  const avgScore = graded.length
    ? Math.round((graded.reduce((s, r) => s + (r.score ?? 0), 0) / graded.length) * 10) / 10
    : null;
  const uniqueQuestions = new Set(rows.map(r => r.questionId)).size;
  const lastAttempt = rows[0];

  return (
    <section className="bg-white rounded-2xl border border-[#E5D9F2] p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xs font-black uppercase tracking-widest text-sky-700 inline-flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" strokeWidth={2.5} /> ATC Interview
        </h3>
        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
          Enabled
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
        <Tile label="Attempts"      value={String(totalAttempts)}                   tone="sky"     />
        <Tile label="Avg score"     value={avgScore != null ? `${avgScore}/5` : '—'} tone="violet"  />
        <Tile label="Questions hit" value={`${uniqueQuestions}/22`}                  tone="emerald" />
        <Tile label="Last"          value={lastAttempt?.createdAt ? formatMonitoringDate(lastAttempt.createdAt) : '—'} tone="orange" />
      </div>

      {loading && rows.length === 0 && (
        <p className="text-[11px] text-slate-500 italic">Cargando historial…</p>
      )}

      {!loading && rows.length === 0 && (
        <p className="text-[11px] text-slate-500 italic">
          El estudiante todavía no ha grabado ninguna respuesta.
        </p>
      )}

      {rows.length > 0 && (
        <ul className="space-y-1.5">
          {rows.slice(0, 15).map(r => {
            const isOpen = expanded.has(r.id);
            const score = r.score;
            const scoreBg =
              score == null  ? 'bg-slate-200 text-slate-600' :
              score >= 4     ? 'bg-emerald-500 text-white'    :
              score >= 3     ? 'bg-sky-500 text-white'         :
              score >= 2     ? 'bg-amber-500 text-white'       :
                               'bg-rose-500 text-white';
            return (
              <li key={r.id} className="rounded-xl border border-slate-200 bg-slate-50/60">
                <button
                  type="button"
                  onClick={() => setExpanded(prev => {
                    const next = new Set(prev);
                    if (next.has(r.id)) next.delete(r.id); else next.add(r.id);
                    return next;
                  })}
                  className="w-full flex items-center gap-2 px-2.5 py-2 text-left hover:bg-slate-100 rounded-xl transition-colors"
                >
                  <span className={`flex-shrink-0 w-10 h-9 rounded-lg ${scoreBg} inline-flex items-center justify-center font-fun font-black text-xs`}>
                    {score != null ? `${score}/5` : '…'}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-bold text-slate-700 truncate">{r.question}</p>
                    <p className="text-[10px] text-slate-500 font-mono">
                      {r.block} · {r.durationSec}s · {r.createdAt ? formatMonitoringDate(r.createdAt) : '—'}
                    </p>
                  </div>
                  <span className="text-[10px] text-slate-400">{isOpen ? '▲' : '▼'}</span>
                </button>

                {isOpen && (
                  <div className="px-3 pb-3 pt-1 space-y-2">
                    {r.audioUrl && (
                      <audio controls src={r.audioUrl} className="w-full h-7" preload="none" />
                    )}

                    {r.transcript && (
                      <div className="rounded-lg bg-white border border-slate-200 p-2">
                        <p className="text-[9px] font-black uppercase tracking-wider text-slate-500 mb-0.5">Transcripción</p>
                        <p className="text-[11px] italic text-slate-700 leading-snug">&ldquo;{r.transcript}&rdquo;</p>
                      </div>
                    )}

                    {r.feedback && (
                      <div className="rounded-lg bg-[#f3eefc] border border-[#e5d9f2] p-2">
                        <p className="text-[9px] font-black uppercase tracking-wider text-[#845ec2] mb-0.5">Feedback IA</p>
                        <p className="text-[11px] text-[#4b3869] leading-snug">{r.feedback}</p>
                      </div>
                    )}

                    {r.rubric && (
                      <div className="grid grid-cols-4 gap-1.5">
                        {([
                          ['fluency',     'Fluency'],
                          ['content',     'Content'],
                          ['languageUse', 'Language'],
                          ['coverage',    'Coverage'],
                        ] as const).map(([k, lbl]) => (
                          <div key={k} className="rounded bg-white border border-slate-200 text-center py-1">
                            <p className="text-[8px] font-bold text-slate-500 uppercase tracking-wider">{lbl}</p>
                            <p className="font-fun text-xs font-bold text-sky-700">{r.rubric![k]}/5</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {(r.strengths?.length || r.improvements?.length) ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {r.strengths?.length ? (
                          <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-2">
                            <p className="text-[9px] font-black uppercase tracking-wider text-emerald-700 mb-0.5">Puntos sólidos</p>
                            <ul className="text-[11px] text-emerald-900 space-y-0.5">
                              {r.strengths.map((s, i) => <li key={i}>· {s}</li>)}
                            </ul>
                          </div>
                        ) : null}
                        {r.improvements?.length ? (
                          <div className="rounded-lg bg-amber-50 border border-amber-200 p-2">
                            <p className="text-[9px] font-black uppercase tracking-wider text-amber-700 mb-0.5">A trabajar</p>
                            <ul className="text-[11px] text-amber-900 space-y-0.5">
                              {r.improvements.map((s, i) => <li key={i}>· {s}</li>)}
                            </ul>
                          </div>
                        ) : null}
                      </div>
                    ) : null}

                    {r.aiError && (
                      <p className="text-[10px] text-rose-600">⚠ {r.aiError}</p>
                    )}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}

      {rows.length > 15 && (
        <p className="text-[10px] text-slate-400 italic text-center mt-2">
          Mostrando los últimos 15 intentos ({rows.length} en total).
        </p>
      )}
    </section>
  );
}

function formatMonitoringDate(ts: { toDate?: () => Date } | undefined): string {
  if (!ts?.toDate) return '—';
  const d = ts.toDate();
  const today = new Date(); today.setHours(0,0,0,0);
  const that  = new Date(d); that.setHours(0,0,0,0);
  const days  = Math.round((today.getTime() - that.getTime()) / 86_400_000);
  if (days === 0) return `hoy ${d.getHours().toString().padStart(2,'0')}:${d.getMinutes().toString().padStart(2,'0')}`;
  if (days === 1) return 'ayer';
  if (days < 7)   return `hace ${days}d`;
  return d.toLocaleDateString('es-CL', { month: 'short', day: 'numeric' });
}

// ─── Vocab Review (SRS) panel ────────────────────────────────────
// Only renders when the student has the vocab-review extra feature
// enabled through /dashboard/teacher/assign/extras. Shows the data
// the teacher needs to coach: streak, cards due, mastered, lifetime
// cards reviewed, blank accuracy, and the three most-recent sessions.

function VocabReviewPanel({ studentId }: { studentId: string }) {
  const { enabled } = useStudentExtraFeatures(studentId);
  const isOn = enabled.has('vocab-review');
  const history = useVocabSessionHistory(isOn ? studentId : null);
  const [cards, setCards] = useState<Record<string, VocabCardState>>({});
  useEffect(() => {
    if (!isOn) return;
    const ref = doc(db, 'vocabReviewProgress', studentId);
    return onSnapshot(ref, (snap: DocumentSnapshot<DocumentData>) => {
      const data = snap.exists() ? (snap.data() as { cards?: Record<string, VocabCardState> }) : {};
      setCards(data.cards ?? {});
    });
  }, [isOn, studentId]);

  if (!isOn) {
    return (
      <section className="bg-white rounded-2xl border border-[#E5D9F2] p-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-black uppercase tracking-widest text-[#5A3D7A] inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" strokeWidth={2.5} /> Vocab Review (SRS)
          </h3>
          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-500">
            Not enabled
          </span>
        </div>
        <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
          Enable this extra for the student at{' '}
          <span className="font-mono text-[#845ec2]">/dashboard/teacher/assign/extras</span>{' '}
          to see FSRS progress here.
        </p>
      </section>
    );
  }

  // Compute due / new / mastered live.
  const now = Date.now();
  let dueCount = 0, newCount = 0, masteredCount = 0;
  for (const it of ALL_VOCAB_ITEMS) {
    const st = cards[it.id];
    if (!st) newCount++;
    else if (new Date(st.due).getTime() <= now) dueCount++;
    else if (st.state === 2 && st.stability > 7) masteredCount++;
  }
  const accPct = history.totalBlanks > 0
    ? Math.round((history.totalCorrect * 100) / history.totalBlanks)
    : null;
  const recent = history.sessions.slice(0, 3);

  return (
    <section className="bg-white rounded-2xl border border-[#E5D9F2] p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xs font-black uppercase tracking-widest text-[#5A3D7A] inline-flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" strokeWidth={2.5} /> Vocab Review (SRS)
        </h3>
        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
          Enabled
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
        <Tile label="Streak"       value={`${history.streakDays}d`}                 tone="orange"  />
        <Tile label="Cards due"    value={String(dueCount)}                         tone="violet"  />
        <Tile label="Mastered"     value={String(masteredCount)}                    tone="emerald" />
        <Tile label="Lifetime cards" value={history.totalCards.toLocaleString()}    tone="sky"     />
      </div>

      <div className="grid grid-cols-2 gap-2 mb-3">
        <div className="bg-[#FBF8FF] rounded-xl border border-[#E5D9F2] p-2.5">
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Blank accuracy</p>
          <p className="text-base font-extrabold text-[#4b3869] mt-0.5">
            {accPct === null ? '—' : `${accPct}%`}
            {history.totalBlanks > 0 && (
              <span className="text-[10px] font-bold text-slate-400 ml-1">
                ({history.totalCorrect}/{history.totalBlanks})
              </span>
            )}
          </p>
        </div>
        <div className="bg-[#FBF8FF] rounded-xl border border-[#E5D9F2] p-2.5">
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Still new</p>
          <p className="text-base font-extrabold text-[#4b3869] mt-0.5">{newCount}</p>
        </div>
      </div>

      <div>
        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1.5">Recent sessions</p>
        {history.loading ? (
          <p className="text-[11px] text-slate-400 italic">Loading…</p>
        ) : recent.length === 0 ? (
          <p className="text-[11px] text-slate-400 italic">No sessions yet — student hasn&rsquo;t opened the deck.</p>
        ) : (
          <ul className="space-y-1">
            {recent.map((s) => {
              const d = new Date(s.finishedAt);
              const when = d.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
              return (
                <li key={s.id} className="flex items-center gap-2 text-xs py-1 border-b border-slate-50">
                  <span className="text-[10px] text-slate-400 w-28 flex-shrink-0">{when}</span>
                  <span className="flex-1 min-w-0 truncate text-slate-700 text-[11px]">
                    {s.poolLabel} · {s.categoryLabel}{s.cefrLevel ? ` · ${s.cefrLevel}` : ''}
                  </span>
                  <span className="text-[10px] text-slate-500 w-14 text-right">{s.cardsReviewed} cards</span>
                  {s.blanksAttempted > 0 && (
                    <span className="text-[10px] text-[#845ec2] w-14 text-right font-bold">
                      {s.blanksCorrect}/{s.blanksAttempted} ✓
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}

// ─── Placement answer-by-answer review ──────────────────────────
//
// For each answered question in the placement run: render the full
// question text, the student's pick (red if wrong), and the correct
// alternative (always shown green with a "+" chip). Looks up the
// question text / options from the DPP pool by id. Collapsed by
// default to avoid overwhelming the drawer; opens with filters for
// "Wrong only" so the teacher can zero in on gaps.

interface PlacementAnswerReviewProps {
  placement: {
    answers?: {
      questionId:  string;
      level:       string;
      topic:       string;
      pickedIndex: number;
      correct:     boolean;
      pickedText?: string;
    }[];
  };
}

function PlacementAnswerReview({ placement }: PlacementAnswerReviewProps) {
  const [open, setOpen] = useState(false);
  const [wrongOnly, setWrongOnly] = useState(false);
  const [levelFilter, setLevelFilter] = useState<string>('all');
  const answers = placement.answers ?? [];
  const correctCount = answers.filter((a) => a.correct).length;

  // Build a stable lookup from questionId → question. The pool is
  // small (~210 items) so a Map is both fast and memory-cheap. Memoised
  // across renders.
  const pool = useMemo(() => {
    const m = new Map<string, DPPQuestion>();
    for (const q of DPP_QUESTIONS) m.set(q.id, q);
    return m;
  }, []);

  const filtered = useMemo(() => {
    return answers.filter((a) => {
      if (wrongOnly && a.correct) return false;
      if (levelFilter !== 'all' && a.level !== levelFilter) return false;
      return true;
    });
  }, [answers, wrongOnly, levelFilter]);

  const levelsSeen = useMemo(() => {
    const set = new Set<string>();
    for (const a of answers) set.add(a.level);
    return CEFR_ORDER.filter((l) => set.has(l));
  }, [answers]);

  return (
    <section className="bg-white rounded-2xl border border-[#E5D9F2] p-4">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-2"
        aria-expanded={open}
      >
        <h3 className="text-xs font-black uppercase tracking-widest text-[#5A3D7A] inline-flex items-center gap-1.5">
          <FileText className="w-3.5 h-3.5" strokeWidth={2.5} /> Placement — answer review
          <span className="ml-2 px-2 py-0.5 rounded-full bg-[#F7EFFF] text-[#5A3D7A] text-[10px] font-black tabular-nums">
            {correctCount}/{answers.length}
          </span>
        </h3>
        <ChevronDown className={`w-4 h-4 text-[#5A3D7A] transition-transform ${open ? 'rotate-180' : ''}`} strokeWidth={2.5} />
      </button>

      {open && (
        <>
          <div className="mt-3 flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => setWrongOnly((v) => !v)}
              className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full border transition-colors ${
                wrongOnly
                  ? 'bg-rose-500 text-white border-rose-500'
                  : 'bg-white text-slate-500 border-slate-200 hover:border-rose-300 hover:text-rose-600'
              }`}
            >
              {wrongOnly ? '✓ Wrong only' : 'Wrong only'}
            </button>
            <div className="inline-flex items-center gap-1 ml-auto">
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Level</span>
              <select
                value={levelFilter}
                onChange={(e) => setLevelFilter(e.target.value)}
                className="text-[11px] font-semibold text-[#5A3D7A] bg-white border border-[#E5D9F2] rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-[#C8A8DC]"
              >
                <option value="all">All</option>
                {levelsSeen.map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            </div>
          </div>

          {filtered.length === 0 ? (
            <p className="mt-4 text-xs text-slate-500 text-center py-4">
              {wrongOnly ? 'No wrong answers at this filter.' : 'No answers at this filter.'}
            </p>
          ) : (
            <div className="mt-3 space-y-2">
              {filtered.map((a, i) => {
                const q = pool.get(a.questionId);
                // Correct label is safe to read off the raw pool — the
                // index points to the right option TEXT regardless of
                // how the shuffle moved things around. For the pick,
                // show the stored `pickedText` snapshot. Legacy answers
                // (before 2026-12-01) lack it; reconstructing from the
                // shuffle was unreliable because the session seed can
                // drift from the runner's (startedAt was a server
                // timestamp, often null at first write) and produced
                // "ghost-correct" labels that matched the right option
                // text even on wrong answers. Audit 2026-12-04 found 68
                // such ghosts across 865 OLD answers. Safer to show a
                // neutral placeholder than a false-confident label.
                const correctLabel = q?.options[q.correct] ?? '—';
                const pickedLabel = a.pickedText && a.pickedText.length > 0
                  ? a.pickedText
                  : `Option ${a.pickedIndex + 1}`;
                return (
                  <div key={`${a.questionId}-${i}`} className={`rounded-xl border p-3 text-xs ${a.correct ? 'border-emerald-100 bg-emerald-50/40' : 'border-rose-100 bg-rose-50/40'}`}>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className={`text-[9px] font-black uppercase px-1.5 py-0.5 rounded-full border ${LEVEL_PILL[a.level] ?? LEVEL_PILL.A0}`}>{a.level}</span>
                      <span className="text-[10px] text-slate-500 flex-1 min-w-0 truncate">{a.topic}</span>
                      {a.correct ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-black text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                          <CheckCircle2 className="w-3 h-3" strokeWidth={2.5} /> Correct
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[10px] font-black text-rose-700 bg-rose-100 px-2 py-0.5 rounded-full">
                          <AlertCircle className="w-3 h-3" strokeWidth={2.5} /> Wrong
                        </span>
                      )}
                    </div>
                    {q ? (
                      <>
                        <p className="text-[13px] text-[#2D1B4E] font-semibold leading-snug mb-2">{q.prompt}</p>
                        <div className="space-y-1">
                          <div className="flex items-start gap-2">
                            <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 w-16 flex-shrink-0 pt-0.5">Student</span>
                            <span className={`flex-1 text-[12px] ${a.correct ? 'text-emerald-800 font-semibold' : 'text-rose-700 line-through decoration-rose-400/70 font-semibold'}`}>
                              {pickedLabel}
                            </span>
                          </div>
                          {!a.correct && (
                            <div className="flex items-start gap-2">
                              <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 w-16 flex-shrink-0 pt-0.5">Correct</span>
                              <span className="flex-1 text-[12px] text-emerald-800 font-bold">
                                {correctLabel}
                              </span>
                            </div>
                          )}
                        </div>
                        {q.explain && (
                          <p className="mt-2 text-[11px] text-[#5A3D7A] bg-[#F7EFFF] border border-[#E5D9F2] rounded-lg px-2.5 py-1.5 leading-snug">
                            <strong className="font-bold">Why:</strong> {q.explain}
                          </p>
                        )}
                      </>
                    ) : (
                      <p className="text-[11px] text-slate-400 italic">
                        Question <code className="text-[10px]">{a.questionId}</code> is no longer in the pool — showing picked index {a.pickedIndex} only.
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}
    </section>
  );
}

function Tile({ label, value, tone }: { label: string; value: string; tone: 'violet' | 'orange' | 'emerald' | 'sky' }) {
  const palette = {
    violet:  { bg: 'bg-gradient-to-br from-[#845ec2] to-[#9474c4]', text: 'text-[#4b3869]' },
    orange:  { bg: 'bg-gradient-to-br from-orange-400 to-rose-500', text: 'text-rose-700' },
    emerald: { bg: 'bg-gradient-to-br from-emerald-400 to-emerald-600', text: 'text-emerald-700' },
    sky:     { bg: 'bg-gradient-to-br from-sky-400 to-sky-600', text: 'text-sky-700' },
  }[tone];
  return (
    <div className="bg-white rounded-2xl border border-[#E5D9F2] p-3">
      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{label}</p>
      <p className={`text-xl font-extrabold ${palette.text} leading-none mt-1`}>{value}</p>
      <div className={`mt-2 h-1 rounded-full ${palette.bg}`} />
    </div>
  );
}
