// FriendlyTeaching.cl — Student gamified board
//
// Shared surface used by both /dashboard/profile and /dashboard/student.
// Previously inline in the profile page; extracted so the student
// dashboard can present the same look + feel without duplicating ~350
// lines. Takes optional slots so each host can inject its own blocks
// (e.g. Next Lesson card, Word of the Day) into the flow without
// forking the layout.
'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import {
  CalendarDays, Crown, Flame, Headphones, PenTool, CheckCircle2,
  Play, Target, Timer, GraduationCap, Star, TrendingUp, Zap, ChevronDown, History,
  Medal,
} from 'lucide-react';
import { xpForNextLevel, xpToLevel, getTodayStr } from '@/lib/utils/gamification';
import { LevelTimeline } from '@/components/students/LevelTimeline';
import { SkillRadarChart } from '@/components/students/SkillRadarChart';
import type {
  LessonLevel, Progress, SkillScores, LevelHistoryEntry, StudentGamification,
} from '@/types/firebase';

const LEVEL_LABELS: Record<LessonLevel, string> = {
  A0: 'A0 — Absolute beginner',
  A1: 'A1 — Beginner',
  A2: 'A2 — Elementary',
  B1: 'B1 — Intermediate',
  'B1+': 'B1+ — Upper intermediate',
  B2: 'B2 — Advanced intermediate',
  'B2+': 'B2+ — Pre-Advanced',
  C1: 'C1 — Advanced',
};

const DAY_LABELS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

function formatDuration(mins?: number) {
  if (!mins) return '—';
  if (mins < 60) return `${mins}m`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m === 0 ? `${h}h` : `${h}h ${m}m`;
}

function startOfDay(d: Date): Date {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}

function todayCompletedLessons(progress: Progress[]): number {
  const today = startOfDay(new Date()).getTime();
  const tomorrow = today + 86400000;
  return progress.filter((p) => {
    if (p.status !== 'completed') return false;
    const t = p.startedAt?.toDate?.().getTime() ?? 0;
    return t >= today && t < tomorrow;
  }).length;
}

function weekdayGrid(gamification: StudentGamification | null): boolean[] {
  // Marks the last 7 days (Mon–Sun of current week) as active based on
  // currentStreak + lastActivityDate. We only know the student was
  // active today; everything else is inferred from the streak length.
  const now = new Date();
  const dayIdx = (now.getDay() + 6) % 7;
  const active: boolean[] = Array(7).fill(false);
  if (!gamification) return active;
  const todayStr = getTodayStr();
  const wasToday = gamification.lastActivityDate === todayStr;
  const streak = gamification.currentStreak ?? 0;
  if (!wasToday && streak === 0) return active;
  let cursor = wasToday ? dayIdx : dayIdx - 1;
  let left = streak + (wasToday ? 0 : 0);
  while (cursor >= 0 && left > 0) {
    active[cursor] = true;
    cursor -= 1;
    left -= 1;
  }
  return active;
}

function timeUntilMidnightLabel(): string {
  const now = new Date();
  const mid = new Date(now);
  mid.setHours(24, 0, 0, 0);
  const diff = Math.max(0, mid.getTime() - now.getTime());
  const h = Math.floor(diff / 3_600_000);
  const m = Math.floor((diff % 3_600_000) / 60_000);
  return `${h}h ${m.toString().padStart(2, '0')}m`;
}

export interface StudentGamifiedBoardProps {
  firstName: string;
  email: string;
  level: LessonLevel | undefined;
  memberSince: string | null;
  gamification: StudentGamification | null;
  progress: Progress[];
  skillScores: SkillScores | null;
  levelHistory: LevelHistoryEntry[];
  /** Optional block rendered right after the welcome hero. Kept for
   *  surfaces that still need a full-width block under the hero. */
  afterHeroSlot?: ReactNode;
  /** Optional block rendered inside the hero, in the right-hand slot
   *  that previously held the Level Progress card. The dashboard uses
   *  this for a compact Next Lesson card — the single most actionable
   *  piece of info a student has on entry. */
  heroSideSlot?: ReactNode;
  /** Optional block rendered between the stats strip and the CEFR / Skills
   *  section. The dashboard uses it for the Word of the Day. */
  beforeSkillsSlot?: ReactNode;
  /** Hides the "learning stats strip" + "My English progress" + badges
   *  pill. Dashboard uses compact=true to stay action-focused; Profile
   *  leaves it false so the full progress review renders there. */
  compact?: boolean;
  /** Extra XP to fold into the pill on top of `gamification.totalXp`.
   *  Daily Practice writes XP to its own `practiceProgress.totalXp` doc
   *  (separate from the universal gamification doc), so without this
   *  prop a student like Guillermo who practices heavily sees the pill
   *  stuck at the login/WOD/homework total and thinks their Daily
   *  Practice XP has vanished. Caller passes `practiceProgress.totalXp`
   *  (0 if the doc hasn't been seeded yet). The pill recomputes level
   *  and progress-to-next from the combined total; the stored
   *  `gamification.level` is left alone. */
  practiceXp?: number;
  /** Content for the 3rd stat tile (replaces "Total time"). Profile
   *  page injects a Billing / Class plan summary here so the tile does
   *  double duty: billing state in the same row as XP + lessons. */
  billingTileSlot?: ReactNode;
  /** Was today's Daily Practice lesson completed? Daily Practice writes
   *  to its own doc (`practiceProgress.lastPracticedAt`) — not to the
   *  general `progress` collection — so the "Complete today's Daily
   *  Practice" mission needs this signal injected by the parent.
   *  Falls back to the generic "any completed lesson today" check for
   *  surfaces that don't pass it. */
  practiceDoneToday?: boolean;
  /** Was today's Word of the Day submitted? `wordOfDaySubmissions` is a
   *  per-day doc keyed on `(studentId, date='YYYY-MM-DD')`, and the
   *  parent is expected to inject a boolean from
   *  `useWordOfDay(uid).todaySubmission !== null`. Without this signal
   *  the mission only had `wordStreak > 0` to go on — and streak is a
   *  CUMULATIVE counter that survives the day, so a student with a
   *  streak from yesterday would see the mission marked done just for
   *  opening the app today, without submitting. Audit 2026-12-02. */
  wordDoneToday?: boolean;
  /** Hooks a small (?) button next to the XP pill. When wired, the
   *  button opens the dashboard walkthrough tour. Only the dashboard
   *  passes this today — the profile surface omits it so no (?) shows
   *  up there. */
  onOpenWalkthrough?: () => void;
}

export default function StudentGamifiedBoard({
  firstName, email, level, memberSince, gamification,
  progress, skillScores, levelHistory,
  afterHeroSlot, heroSideSlot, beforeSkillsSlot,
  compact = false, billingTileSlot, practiceDoneToday, wordDoneToday: wordDoneTodaySignal,
  practiceXp = 0,
  onOpenWalkthrough,
}: StudentGamifiedBoardProps) {
  const [resetLabel, setResetLabel] = useState(timeUntilMidnightLabel);
  useEffect(() => {
    const id = window.setInterval(() => setResetLabel(timeUntilMidnightLabel()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  // The pill reports the student's TRUE total XP by folding Daily
  // Practice XP (stored in a separate `practiceProgress` doc) into the
  // universal `gamification.totalXp`. Level and progress-to-next are
  // recomputed from that combined total so a heavy Daily Practice user
  // (Guillermo, 2026-12-21 audit: 515 gam + 2325 practice = 2840 true
  // total) sees their real level instead of the pill stuck at the
  // gamification-only number.
  const gamificationXp = gamification?.totalXp ?? 0;
  const totalXp = gamificationXp + (practiceXp ?? 0);
  const playerLevel = totalXp > gamificationXp ? xpToLevel(totalXp) : (gamification?.level ?? 1);
  const { current: levelXp, needed: levelNeeded, progress: levelProgress } = xpForNextLevel(totalXp);
  const xpToNext = Math.max(0, levelNeeded - levelXp);

  const currentStreak = gamification?.currentStreak ?? 0;
  const longestStreak = gamification?.longestStreak ?? 0;
  const todayStr = getTodayStr();
  const wasActiveToday = gamification?.lastActivityDate === todayStr;

  const completed = progress.filter((p) => p.status === 'completed');
  const uniqueLessons = new Set(completed.map((p) => p.lessonId)).size;
  const totalMinutes = completed.reduce((acc, p) => acc + (p.duration ?? 0), 0);
  const scores = completed.map((p) => p.overallScore).filter((s): s is number => typeof s === 'number');
  const avgScore = scores.length ? (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1) : null;

  const todayLessons = todayCompletedLessons(progress);
  const loggedInToday = wasActiveToday;
  // Word of Day resets daily by DATE, not by streak. The old
  // `wordStreak > 0` heuristic treated a cumulative counter as a daily
  // flag, so any student with a streak from yesterday saw the mission
  // "done" the moment they opened the app today without actually
  // submitting. Prefer the explicit per-day signal when the parent
  // injects it; the streak-based fallback stays only for surfaces that
  // haven't been updated yet.
  const wordDoneToday = wordDoneTodaySignal ?? (wasActiveToday && (gamification?.wordStreak ?? 0) > 0);
  // The "Complete today's Daily Practice" mission is specifically about
  // Daily Practice, which writes to practiceProgress — a separate
  // collection from `progress`. Prefer the explicit signal the parent
  // injects; fall back to the generic "any completed lesson today" for
  // hosts that haven't been updated yet.
  const lessonDoneToday = practiceDoneToday ?? (todayLessons > 0);

  // Each mission carries an optional href so the pill doubles as the
  // entry point to the activity it tracks. The "Open FriendlyTeaching
  // today" mission completes just by being on this page, so it has no
  // destination and renders as a plain pill. The other two redirect to
  // their corresponding product: Word of the Day → its dedicated
  // section, Daily Practice → the practice runner.
  const missions: {
    key: string; title: string; icon: ReactNode; xp: number;
    done: boolean; pct: number; tone: string; href?: string;
  }[] = [
    { key: 'login',  title: 'Open FriendlyTeaching today', icon: <CheckCircle2 className="w-5 h-5" strokeWidth={2.25} />, xp: 5,  done: loggedInToday,   pct: loggedInToday ? 100 : 0,   tone: 'emerald' },
    { key: 'word',   title: "Submit today's Word of the Day", icon: <PenTool className="w-5 h-5" strokeWidth={2.25} />,     xp: 15, done: wordDoneToday,   pct: wordDoneToday ? 100 : 0,   tone: 'ft',     href: '/dashboard/student/word-of-the-day' },
    { key: 'lesson', title: "Complete today's Daily Practice", icon: <Headphones className="w-5 h-5" strokeWidth={2.25} />, xp: 25, done: lessonDoneToday, pct: lessonDoneToday ? 100 : 0, tone: 'amber', href: '/dashboard/student/practice' },
  ];

  const weekGrid = weekdayGrid(gamification);
  const levelLabel = level ? `${level} · ${LEVEL_LABELS[level].split('—')[1]?.trim() ?? ''}` : 'Level pending';

  return (
    <>
      {/* ── Header stat badges ──────────────────────────────── */}
      <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2 sm:gap-3 mb-4">
        <div className="flex items-center gap-1.5 bg-amber-50 px-3 py-1.5 rounded-2xl border border-amber-200 shadow-sm">
          <div className="w-6 h-6 rounded-lg bg-amber-500 text-white flex items-center justify-center">
            {/* Polish C — tiny flicker while the streak is alive. */}
            <Flame className={`w-3.5 h-3.5 ${currentStreak > 0 ? 'animate-flame' : ''}`} strokeWidth={2.5} />
          </div>
          <span className="text-xs font-bold text-amber-700">
            {currentStreak} day{currentStreak === 1 ? '' : 's'} streak
          </span>
        </div>
        {/* XP pill — upgraded to carry what the old hero progress card
            used to say. Shows Level + XP + "N to next level" plus a
            tiny inline progress bar, so the info lives in the running-
            counter row instead of competing for hero real estate. */}
        <div data-walkthrough="xp-pill" className="flex items-center gap-2 bg-[#f3eefc] pl-2 pr-3 py-1.5 rounded-2xl border border-[#e5d9f2] shadow-sm">
          <div className="w-7 h-7 rounded-lg bg-[#845ec2] text-white flex items-center justify-center flex-shrink-0">
            <Zap className="w-3.5 h-3.5" strokeWidth={2.5} />
          </div>
          <div className="flex flex-col items-start leading-none">
            <span className="text-xs font-bold text-[#6b4c9a] leading-none">
              Level {playerLevel} · {totalXp.toLocaleString()} XP
            </span>
            <div className="flex items-center gap-1.5 mt-1">
              <div className="w-14 h-1 bg-white rounded-full overflow-hidden border border-[#e5d9f2]">
                <div
                  className="h-full bg-gradient-to-r from-[#845ec2] to-[#a67dd4] rounded-full"
                  style={{ width: `${Math.round(levelProgress * 100)}%` }}
                />
              </div>
              <span className="text-[10px] font-semibold text-[#9474c4] leading-none">
                {xpToNext > 0 ? `${xpToNext} to L${playerLevel + 1}` : 'MAX'}
              </span>
            </div>
          </div>
        </div>

        {/* Walkthrough trigger — small (?) button next to the XP pill.
            Autoshow on first visit is handled by the dashboard page;
            this button lets the student replay the tour any time. */}
        {onOpenWalkthrough && (
          <button
            type="button"
            onClick={onOpenWalkthrough}
            aria-label="Show dashboard walkthrough"
            title="Show dashboard tour"
            className="w-8 h-8 rounded-full bg-white border border-[#e5d9f2] text-[#845ec2] hover:bg-[#f3eefc] hover:border-[#d0bdf4] shadow-sm inline-flex items-center justify-center font-fun font-bold text-sm transition-colors"
          >
            ?
          </button>
        )}
      </div>

      {/* ── Welcome hero ─────────────────────────────────────── */}
      <div
        className="game-card rounded-3xl p-5 sm:p-6 md:p-8 relative overflow-hidden mb-6"
        style={{ background: 'linear-gradient(to right, #ffffff, #fcfbfe, #f3eefc)' }}
      >
        <div
          className="absolute -right-6 -bottom-6 w-40 h-40 rounded-full pointer-events-none"
          style={{ background: 'rgba(236, 227, 247, 0.5)', filter: 'blur(32px)' }}
        />

        <div className="flex flex-col md:flex-row items-center justify-between gap-5 md:gap-6 relative z-10">
          <div className="space-y-3 text-center md:text-left min-w-0 w-full md:w-auto">
            <div className="inline-flex items-center gap-2 bg-[#e5d9f2]/80 px-3 py-1 rounded-full text-[#4b3869] text-xs font-extrabold">
              <Crown className="w-3.5 h-3.5 text-amber-500" strokeWidth={2.25} />
              <span className="truncate">Level {playerLevel}{level ? ` — ${levelLabel.split(' · ').slice(1).join(' · ') || level}` : ''}</span>
            </div>
            <h1 className="font-fun text-2xl sm:text-3xl md:text-4xl font-bold text-[#4b3869] tracking-tight">
              Hi, {firstName}! <span>🚀</span>
            </h1>
            {/* Hero subtext in Fraunces italic — the warmer, voice-driven
                face already loaded platform-wide. Inter reads too
                geometric here; Fraunces with the SOFT axis gives the
                line the editorial, hand-written feel the hero asks
                for. */}
            <p
              className="font-serif italic text-base sm:text-lg text-[#5a4a6e] max-w-lg leading-relaxed"
              style={{ fontVariationSettings: '"SOFT" 50' }}
            >
              {currentStreak > 0
                ? `You're building a real habit. Finish today's missions to keep your streak — and your English — growing.`
                : `Today's a good day to practice. Finish one mission to start your streak and get your progress rolling.`}
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-3 gap-y-1 text-[11px] text-slate-400 pt-1 min-w-0">
              <span className="truncate max-w-full">{email}</span>
              {memberSince && (
                <span className="inline-flex items-center gap-1 whitespace-nowrap">
                  <CalendarDays className="w-3 h-3" strokeWidth={2.25} /> Since {memberSince}
                </span>
              )}
            </div>
          </div>

          {/* Right-hand slot in the hero. Previously held a redundant
              Level Progress card; that info now lives in the XP pill
              above. The dashboard fills this slot with a compact Next
              Lesson card — the single most actionable piece of info
              for a student on entry. */}
          {heroSideSlot && (
            <div className="w-full md:w-[22rem] lg:w-[24rem] md:flex-shrink-0">
              {heroSideSlot}
            </div>
          )}
        </div>
      </div>

      {/* ── Dashboard-only block (e.g. Next Lesson) ─────────── */}
      {afterHeroSlot && <div className="mb-5">{afterHeroSlot}</div>}

      {/* ── Daily missions + streak ──────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">
        <div data-walkthrough="missions" className="lg:col-span-2 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-fun font-bold text-[#4b3869] text-lg inline-flex items-center gap-2">
              <Target className="w-4 h-4 text-[#845ec2]" strokeWidth={2.25} />
              Daily missions
            </h3>
            <span className="text-xs font-bold text-slate-400">Resets in {resetLabel}</span>
          </div>

          {missions.map((m) => {
            const toneMap: Record<string, { leftBar: string; iconBg: string; iconFg: string; chipBg: string; chipFg: string; bar: string }> = {
              emerald: { leftBar: 'border-l-emerald-500', iconBg: 'bg-emerald-100', iconFg: 'text-emerald-600', chipBg: 'bg-emerald-50 border-emerald-200', chipFg: 'text-emerald-700', bar: 'bg-emerald-500' },
              ft:      { leftBar: 'border-l-[#845ec2]',  iconBg: 'bg-[#f3eefc]',  iconFg: 'text-[#845ec2]',  chipBg: 'bg-[#f3eefc] border-[#e5d9f2]', chipFg: 'text-[#845ec2]', bar: 'bg-[#845ec2]' },
              amber:   { leftBar: 'border-l-amber-500',  iconBg: 'bg-amber-100',  iconFg: 'text-amber-600',   chipBg: 'bg-amber-50 border-amber-200', chipFg: 'text-amber-700', bar: 'bg-amber-500' },
            };
            const t = toneMap[m.tone];
            // Only pending missions with an href become links — a done
            // mission stays a plain pill (nothing to redo), and the
            // "login" mission has no destination at all.
            const actionable = !!m.href && !m.done;
            const Wrapper: React.ElementType = actionable ? Link : 'div';
            const wrapperProps = actionable ? { href: m.href! } : {};
            return (
              /* Polish E — card tilt on hover. Opposite tilt per even
                 row so a 3-card strip feels like a dealt hand. When
                 actionable, the row also gets a ring on hover + a
                 translate-y lift so it reads as a tappable call-to-
                 action instead of a passive status card. */
              <Wrapper
                key={m.key}
                {...wrapperProps}
                className={`game-card game-card--tilt rounded-2xl p-3 sm:p-4 flex items-center justify-between gap-3 border-l-4 ${t.leftBar} ${
                  actionable ? 'cursor-pointer hover:-translate-y-0.5 hover:shadow-md transition-transform' : ''
                }`}
              >
                <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
                  <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-2xl ${t.iconBg} ${t.iconFg} flex items-center justify-center flex-shrink-0`}>
                    {m.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-fun font-bold text-[#4b3869] text-sm truncate">{m.title}</h4>
                    {/* Progress bar flex-grows into whatever room the row
                        has; the old `w-40 sm:w-56` pinned it to 160px
                        even on 320px phones, which pushed the XP chip
                        off-screen on small devices. */}
                    <div className="w-full bg-[#f3eefc] h-2 rounded-full mt-1.5 overflow-hidden border border-[#e5d9f2]">
                      <div className={`${t.bar} h-full rounded-full transition-all`} style={{ width: `${m.pct}%` }} />
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  {/* Polish D — the "Done!" chip lands with a rubber-stamp
                      motion the first time it mounts. The animation runs
                      once; subsequent renders keep the final rotated pose. */}
                  <span className={`inline-block text-[11px] font-fun font-bold px-2.5 py-1 rounded-xl border ${t.chipBg} ${t.chipFg} whitespace-nowrap ${m.done ? 'animate-stamp' : ''}`}>
                    {m.done ? 'Done!' : `+${m.xp} XP`}
                  </span>
                  {actionable && (
                    <span
                      aria-hidden="true"
                      className={`hidden sm:inline-flex items-center gap-0.5 text-[11px] font-fun font-bold px-2.5 py-1 rounded-xl ${t.bar} text-white whitespace-nowrap shadow-sm`}
                    >
                      Go →
                    </span>
                  )}
                </div>
              </Wrapper>
            );
          })}
        </div>

        <div className="space-y-4">
          <div
            data-walkthrough="streak"
            className="game-card rounded-3xl p-6 text-center border-amber-300 shadow-md"
            style={{ background: 'linear-gradient(to bottom, rgba(254, 243, 199, 0.5), #ffffff)', boxShadow: '0 4px 0 0 #fcd34d' }}
          >
            <div className="w-16 h-16 rounded-3xl bg-amber-500 text-white flex items-center justify-center mx-auto mb-3 shadow-lg shadow-amber-500/30">
              {/* Polish C — flicker instead of bounce; reads as a candle,
                  not a basketball. Static when the streak is 0. */}
              <Flame className={`w-8 h-8 ${currentStreak > 0 ? 'animate-flame' : ''}`} strokeWidth={2.25} />
            </div>
            <h3 className="font-fun text-2xl font-bold text-amber-800 leading-tight">
              {currentStreak} day{currentStreak === 1 ? '' : 's'} streak
            </h3>
            <p className="text-xs text-slate-600 mt-1 leading-snug">
              {wasActiveToday
                ? 'Today is already counted. See you tomorrow!'
                : currentStreak > 0
                  ? "Study today so you don't lose the flame."
                  : 'Finish one mission today to light the flame.'}
            </p>
            <div className="mt-5 pt-4 border-t border-amber-200 grid grid-cols-7 gap-1 text-[10px] font-bold">
              {DAY_LABELS.map((d, i) => (
                <div
                  key={i}
                  className={`p-1 rounded-lg ${weekGrid[i] ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-400'}`}
                >
                  {d}
                </div>
              ))}
            </div>
            {longestStreak > 0 && (
              <p className="mt-3 text-[10px] font-bold uppercase tracking-wider text-amber-600/80">
                Best · {longestStreak} days
              </p>
            )}
          </div>

          {/* Polish A — ember variant. This is THE primary action of the
              dashboard: today's practice. The ember separates it from
              the lavender field so the student's eye lands on it first. */}
          <Link
            href="/dashboard/student/practice"
            className="btn-game btn-game--ember w-full py-4 font-fun font-bold rounded-2xl text-sm flex items-center justify-center gap-2 uppercase tracking-wider"
          >
            <Play className="w-3.5 h-3.5 fill-current" strokeWidth={2.25} />
            Continue practice
          </Link>
        </div>
      </div>

      {/* ── Learning stats strip ─────────────────────────────── */}
      {/* Rendered only on surfaces that pass compact=false (today:
          Profile). Dashboard stays action-focused. The 3rd tile is the
          Billing / Class plan slot — the Profile page injects it; if
          no slot is provided we fall back to Total time. The 4th tile
          replaces the old numeric "Avg. grade" with a 1–3 star rating,
          matching the platform's actual scoring convention. */}
      {!compact && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
          <div className="game-card game-card--tilt rounded-2xl p-4 text-center">
            <div className="mb-0.5 flex justify-center text-[#845ec2]"><Zap className="w-5 h-5" strokeWidth={2.25} /></div>
            <p className="font-fun text-xl font-bold text-[#845ec2]">{totalXp.toLocaleString()}</p>
            <p className="text-[10px] text-slate-500 mt-0.5 leading-tight">Total XP</p>
          </div>

          <div className="game-card game-card--tilt rounded-2xl p-4 text-center">
            <div className="mb-0.5 flex justify-center text-emerald-600"><GraduationCap className="w-5 h-5" strokeWidth={2.25} /></div>
            <p className="font-fun text-xl font-bold text-emerald-600">{uniqueLessons}</p>
            <p className="text-[10px] text-slate-500 mt-0.5 leading-tight">Completed lessons</p>
          </div>

          {billingTileSlot ?? (
            <div className="game-card game-card--tilt rounded-2xl p-4 text-center">
              <div className="mb-0.5 flex justify-center text-blue-600"><Timer className="w-5 h-5" strokeWidth={2.25} /></div>
              <p className="font-fun text-xl font-bold text-blue-600">{formatDuration(totalMinutes)}</p>
              <p className="text-[10px] text-slate-500 mt-0.5 leading-tight">Total time</p>
            </div>
          )}

          <div className="game-card game-card--tilt rounded-2xl p-4 text-center">
            <div className="mb-0.5 flex justify-center text-amber-600"><Star className="w-5 h-5" strokeWidth={2.25} /></div>
            <div className="h-7 flex items-center justify-center">
              <StarsRow value={scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : null} />
            </div>
            <p className="text-[10px] text-slate-500 mt-0.5 leading-tight">Avg. stars</p>
          </div>
        </div>
      )}

      {/* ── Dashboard-only block (e.g. Word of the Day) ─────── */}
      {beforeSkillsSlot && <div className="mb-5">{beforeSkillsSlot}</div>}

      {/* ── Skills radar + collapsible level history ────────
          Timeline is hidden by default — too noisy on the student's
          own dashboard — and lives behind a toggle inside the card
          header so it's still one tap away. Gated behind !compact so
          the dashboard doesn't repeat what the Profile covers. */}
      {!compact && (skillScores || level) && (
        <ProgressCard
          skillScores={skillScores}
          level={level ?? null}
          levelHistory={levelHistory}
        />
      )}

      {/* Audit D.2 — badges moved to their own home at
          /dashboard/student/badges (trophy case). The dashboard stays
          focused on today's loop; the unlock toast still fires here
          when a new badge is earned. */}
      {gamification && gamification.badges.length > 0 && (
        <Link
          href="/dashboard/student/badges"
          className="group inline-flex items-center gap-2 mb-5 text-xs font-fun font-bold text-[#845ec2] hover:text-[#5A3D7A] bg-[#f3eefc] hover:bg-[#e5d9f2] border border-[#e5d9f2] rounded-full px-4 py-2 transition-colors"
        >
          <Medal className="w-3.5 h-3.5" strokeWidth={2.5} />
          {gamification.badges.length} badge{gamification.badges.length === 1 ? '' : 's'} earned
          <span className="opacity-60 group-hover:translate-x-0.5 transition-transform">→</span>
        </Link>
      )}
    </>
  );
}

// ── Stars row (1–3) ──────────────────────────────────────────
//
// The platform scores performance on a 1–3 star rubric, not a
// decimal grade. This component renders an avg-score number (clamped
// 0–3) as three star glyphs with the earned ones filled.

function StarsRow({ value }: { value: number | null }) {
  const rounded = value == null ? 0 : Math.max(0, Math.min(3, Math.round(value)));
  return (
    <div className="flex items-center justify-center gap-0.5" aria-label={`${rounded} of 3 stars`}>
      {[1, 2, 3].map((i) => (
        <Star
          key={i}
          className={`w-5 h-5 ${
            i <= rounded
              ? 'fill-amber-400 text-amber-500'
              : 'fill-slate-100 text-slate-300'
          }`}
          strokeWidth={2}
        />
      ))}
    </div>
  );
}

// ── My English progress card with collapsible history ─────────

function ProgressCard({
  skillScores, level, levelHistory,
}: {
  skillScores: SkillScores | null;
  level:       LessonLevel | null;
  levelHistory: LevelHistoryEntry[];
}) {
  const [showHistory, setShowHistory] = useState(false);
  const hasHistory = levelHistory.length > 0 && !!level;

  return (
    <div className="game-card rounded-2xl overflow-hidden mb-5">
      <div className="px-4 pt-4 pb-2 flex items-center justify-between gap-2">
        <p className="font-fun font-bold text-[#4b3869] text-sm inline-flex items-center gap-1.5">
          <TrendingUp className="w-4 h-4 text-[#845ec2]" strokeWidth={2.25} /> My English progress
        </p>
        {hasHistory && (
          <button
            type="button"
            onClick={() => setShowHistory((v) => !v)}
            aria-expanded={showHistory}
            className="inline-flex items-center gap-1 text-[11px] font-bold text-[#845ec2] hover:text-[#5A3D7A] px-2 py-1 rounded-lg hover:bg-[#F7EFFF] transition-colors"
          >
            <History className="w-3 h-3" strokeWidth={2.5} />
            {showHistory ? 'Hide history' : 'Level history'}
            <ChevronDown className={`w-3 h-3 transition-transform ${showHistory ? 'rotate-180' : ''}`} strokeWidth={2.5} />
          </button>
        )}
      </div>

      {skillScores && (
        <div className="px-4 py-4">
          <p className="text-xs font-semibold text-slate-400 mb-1 uppercase tracking-wider">Skills</p>
          <SkillRadarChart scores={skillScores} compact />
        </div>
      )}

      {hasHistory && showHistory && level && (
        <div className="px-4 pb-4 pt-0 border-t border-[#e5d9f2]">
          <LevelTimeline history={levelHistory} currentLevel={level} />
        </div>
      )}
    </div>
  );
}
