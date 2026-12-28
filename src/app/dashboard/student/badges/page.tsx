// FriendlyTeaching.cl — Student · My Badges (trophy case)
//
// Dedicated home for badges. Lives under Tracking in the sidebar so the
// main dashboard can stay focused on today's loop (Audit D.2). Shows
// earned + locked badges grouped by category; locked badges invite
// rather than scold — each one reads as a goal, not a gap.
//
// Progress toward locked badges comes from StudentGamification where it
// can be computed cheaply (streaks, word streak) and from
// useStudentProgress (lesson counts). Badges whose condition is binary
// (perfect score, level up, all skills) show the description as a hint.

'use client';

import Link from 'next/link';
import { ArrowLeft, Lock, Medal, Sparkles, Trophy, Zap } from 'lucide-react';
import TopBar from '@/components/layout/TopBar';
import { useAuthStore } from '@/store/authStore';
import { useGamification } from '@/hooks/useGamification';
import { useStudentProgress } from '@/hooks/useProgress';
import { BADGE_CATALOG, BADGE_ICONS } from '@/lib/utils/gamification';
import type { BadgeId } from '@/types/firebase';

// ── Category grouping ─────────────────────────────────────────
//
// Each category is a thematic grouping of badge ids — the catalog
// doesn't carry a category field yet, so we derive the groups here.
// Order matters: earliest-game categories at the top so a new student
// sees the achievable ones first.

const CATEGORIES: {
  id: string;
  title: string;
  description: string;
  badgeIds: BadgeId[];
}[] = [
  {
    id: 'streaks',
    title: 'Streaks',
    description: 'Showing up every day is the real secret.',
    badgeIds: ['streak_3', 'streak_7', 'streak_30'],
  },
  {
    id: 'lessons',
    title: 'Daily lessons',
    description: 'Every lesson you finish adds a little more fluency.',
    badgeIds: ['first_lesson', 'five_lessons', 'ten_lessons'],
  },
  {
    id: 'skills',
    title: 'Skill growth',
    description: 'For the moments you really made something click.',
    badgeIds: ['perfect_score', 'vocabulary_master', 'grammar_guru', 'all_skills'],
  },
  {
    id: 'word',
    title: 'Word of the Day',
    description: "A new word today, a new sentence tomorrow.",
    badgeIds: ['word_first', 'word_streak_7', 'word_streak_14', 'word_streak_30'],
  },
  {
    id: 'homework',
    title: 'Homework',
    description: 'For the student who sends their work on time.',
    badgeIds: ['homework_hero', 'early_bird'],
  },
  {
    id: 'milestones',
    title: 'Milestones',
    description: 'One-time rewards for reaching bigger goals.',
    badgeIds: ['level_up'],
  },
];

// ── Progress hints for locked badges ──────────────────────────
//
// For each badge, if the condition is a number-to-reach, describe
// "You're at X / Y" so the student can see how close they are. Pure
// binary badges (perfect score, all skills) return null — the
// description alone is the hint.

type Metrics = {
  currentStreak: number;
  longestStreak: number;
  wordStreak: number;
  completedLessons: number;
  totalXp: number;
};

function progressFor(badgeId: BadgeId, m: Metrics): { current: number; needed: number; label: string } | null {
  switch (badgeId) {
    case 'streak_3':       return { current: Math.min(m.longestStreak, 3),  needed: 3,  label: 'day streak' };
    case 'streak_7':       return { current: Math.min(m.longestStreak, 7),  needed: 7,  label: 'day streak' };
    case 'streak_30':      return { current: Math.min(m.longestStreak, 30), needed: 30, label: 'day streak' };
    case 'first_lesson':   return { current: Math.min(m.completedLessons, 1),  needed: 1,  label: 'lesson' };
    case 'five_lessons':   return { current: Math.min(m.completedLessons, 5),  needed: 5,  label: 'lessons' };
    case 'ten_lessons':    return { current: Math.min(m.completedLessons, 10), needed: 10, label: 'lessons' };
    case 'word_first':     return { current: Math.min(m.wordStreak, 1),  needed: 1,  label: 'word submitted' };
    case 'word_streak_7':  return { current: Math.min(m.wordStreak, 7),  needed: 7,  label: 'day streak' };
    case 'word_streak_14': return { current: Math.min(m.wordStreak, 14), needed: 14, label: 'day streak' };
    case 'word_streak_30': return { current: Math.min(m.wordStreak, 30), needed: 30, label: 'day streak' };
    default:               return null;
  }
}

// ── Page ──────────────────────────────────────────────────────

export default function MyBadgesPage() {
  const { firebaseUser } = useAuthStore();
  const uid = firebaseUser?.uid ?? '';

  const { gamification } = useGamification(uid);
  const { progress } = useStudentProgress(uid);

  const earnedIds = new Set<BadgeId>(gamification?.badges ?? []);
  const totalBadges = Object.keys(BADGE_CATALOG).length;
  const earnedCount = earnedIds.size;
  const pct = totalBadges > 0 ? Math.round((earnedCount / totalBadges) * 100) : 0;

  const xpFromBadges = Object.values(BADGE_CATALOG)
    .filter(b => earnedIds.has(b.id))
    .reduce((acc, b) => acc + b.xpReward, 0);

  const completedLessons = progress.filter(p => p.status === 'completed').length;
  const metrics: Metrics = {
    currentStreak:   gamification?.currentStreak ?? 0,
    longestStreak:   gamification?.longestStreak ?? 0,
    wordStreak:      gamification?.wordStreak ?? 0,
    completedLessons,
    totalXp:         gamification?.totalXp ?? 0,
  };

  return (
    <div className="min-h-full bg-grid">
      <div className="max-w-5xl mx-auto p-3 sm:p-5 md:p-8">

        <TopBar
          title="My Badges"
          subtitle="Milestones along your English journey."
          breadcrumbs={[
            { label: 'Dashboard', href: '/dashboard/student' },
            { label: 'My Badges' },
          ]}
        />

        <Link
          href="/dashboard/student"
          className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#9B7CB8] hover:text-[#5A3D7A] mt-2 mb-4"
        >
          <ArrowLeft className="w-3 h-3" strokeWidth={2.5} /> Back to dashboard
        </Link>

        {/* ── Hero ───────────────────────────────────────────── */}
        <div
          className="game-card rounded-3xl p-6 sm:p-7 md:p-8 relative overflow-hidden mb-8"
          style={{ background: 'linear-gradient(135deg, #5A3D7A, #845ec2 70%, #a67dd4)' }}
        >
          <div
            className="absolute -right-8 -top-10 w-56 h-56 rounded-full pointer-events-none"
            style={{ background: 'rgba(255, 255, 255, 0.08)', filter: 'blur(32px)' }}
          />

          <div className="flex items-center gap-5 relative z-10 flex-wrap">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-white/15 border-2 border-white/30 flex items-center justify-center shadow-[inset_0_2px_12px_rgba(255,255,255,0.15)] flex-shrink-0">
              <Trophy className="w-10 h-10 sm:w-12 sm:h-12 text-amber-300" strokeWidth={2} />
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-amber-300 mb-1 inline-flex items-center gap-1.5">
                <Sparkles className="w-3 h-3" strokeWidth={2.5} /> Trophy case
              </p>
              <h1 className="font-fun text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight tracking-tight">
                You've earned <span className="text-amber-300">{earnedCount}</span> of {totalBadges} badges
              </h1>
              <p className="text-sm text-white/80 mt-2 max-w-md leading-relaxed">
                {earnedCount === 0
                  ? "Your badges will show up here as you learn. Open any lesson or practice to earn your first one."
                  : earnedCount < 5
                    ? "Great start. Keep showing up — the next badge is closer than you think."
                    : earnedCount < totalBadges
                      ? "You're well on your way. Every category below has a next goal waiting for you."
                      : "You've collected them all. That's an entire English journey in one page."}
              </p>

              <div className="mt-4 flex items-center gap-4 flex-wrap">
                <div className="flex-1 min-w-[180px] max-w-xs">
                  <div className="h-2 bg-white/15 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-300 transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <p className="text-[10px] uppercase tracking-widest text-white/60 font-bold mt-1.5">
                    {pct}% complete
                  </p>
                </div>
                <div className="inline-flex items-center gap-2 bg-white/15 px-3 py-1.5 rounded-full border border-white/20">
                  <Zap className="w-3.5 h-3.5 text-amber-300" strokeWidth={2.5} />
                  <span className="text-xs font-bold text-white">+{xpFromBadges} XP earned from badges</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Categories ─────────────────────────────────────── */}
        <div className="space-y-10">
          {CATEGORIES.map((cat) => {
            const catEarned = cat.badgeIds.filter(id => earnedIds.has(id)).length;
            return (
              <section key={cat.id}>
                <div className="flex items-baseline justify-between gap-3 mb-3 flex-wrap">
                  <div>
                    <h2 className="font-fun text-xl font-bold text-[#4b3869] leading-tight">
                      {cat.title}
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">{cat.description}</p>
                  </div>
                  <span className="text-[11px] font-bold text-[#845ec2] bg-[#f3eefc] border border-[#e5d9f2] rounded-full px-3 py-1 whitespace-nowrap">
                    {catEarned} / {cat.badgeIds.length} earned
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {cat.badgeIds.map((id) => (
                    <BadgeCard
                      key={id}
                      badgeId={id}
                      earned={earnedIds.has(id)}
                      metrics={metrics}
                    />
                  ))}
                </div>
              </section>
            );
          })}
        </div>

      </div>
    </div>
  );
}

// ── Single badge card ─────────────────────────────────────────

function BadgeCard({
  badgeId, earned, metrics,
}: {
  badgeId: BadgeId;
  earned: boolean;
  metrics: Metrics;
}) {
  const badge = BADGE_CATALOG[badgeId];
  const Icon = BADGE_ICONS[badgeId];
  const prog = earned ? null : progressFor(badgeId, metrics);
  const progPct = prog && prog.needed > 0 ? Math.round((prog.current / prog.needed) * 100) : 0;

  if (earned) {
    return (
      <div className="game-card rounded-2xl p-4 flex items-start gap-3 border-l-4 border-l-amber-400 bg-gradient-to-br from-amber-50/80 to-white">
        <div className="w-11 h-11 rounded-2xl bg-amber-500 text-white flex items-center justify-center shadow-md shadow-amber-500/30 flex-shrink-0">
          <Icon className="w-5 h-5" strokeWidth={2.25} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <h3 className="font-fun font-bold text-sm text-[#4b3869] leading-tight">
              {badge.name}
            </h3>
            <span className="text-[10px] font-fun font-bold text-amber-700 bg-amber-100 border border-amber-200 rounded-full px-2 py-0.5 whitespace-nowrap">
              +{badge.xpReward} XP
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1 leading-snug">{badge.description}</p>
          <p className="text-[10px] uppercase tracking-widest font-bold text-amber-600 mt-2 inline-flex items-center gap-1">
            <Medal className="w-2.5 h-2.5" strokeWidth={2.5} /> Earned
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="game-card rounded-2xl p-4 flex items-start gap-3 border-l-4 border-l-slate-200 bg-white relative">
      <div className="w-11 h-11 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center flex-shrink-0 relative">
        <Icon className="w-5 h-5" strokeWidth={2.25} />
        <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-white border border-slate-200 flex items-center justify-center">
          <Lock className="w-2.5 h-2.5 text-slate-400" strokeWidth={2.5} />
        </span>
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <h3 className="font-fun font-bold text-sm text-slate-500 leading-tight">
            {badge.name}
          </h3>
          <span className="text-[10px] font-fun font-bold text-slate-400 bg-slate-50 border border-slate-200 rounded-full px-2 py-0.5 whitespace-nowrap">
            +{badge.xpReward} XP
          </span>
        </div>
        <p className="text-xs text-slate-400 mt-1 leading-snug">{badge.description}</p>

        {prog ? (
          <div className="mt-2.5">
            <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#9B7CB8] rounded-full transition-all"
                style={{ width: `${progPct}%` }}
              />
            </div>
            <p className="text-[10px] font-semibold text-slate-400 mt-1">
              {prog.current} / {prog.needed} {prog.label}
            </p>
          </div>
        ) : (
          <p className="text-[10px] uppercase tracking-widest font-bold text-slate-400 mt-2">
            Keep going to unlock
          </p>
        )}
      </div>
    </div>
  );
}
