// FriendlyTeaching.cl — Student profile
//
// The dashboard answers "what do I do today?". This page answers "how far
// have I come?", so it carries no missions and no greeting. The CEFR climb
// is the one loud element; everything under it stays quiet.
'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { Check, ChevronDown, Flame, Play } from 'lucide-react';
import { BADGE_CATALOG, BADGE_ICONS, getTodayStr, xpForNextLevel, xpToLevel } from '@/lib/utils/gamification';
import type {
  LessonLevel, LevelHistoryEntry, Progress, SkillScores, StudentGamification,
} from '@/types/firebase';

const LEVELS: LessonLevel[] = ['A0', 'A1', 'A2', 'B1', 'B1+', 'B2', 'B2+', 'C1'];

const LEVEL_NAMES: Record<LessonLevel, string> = {
  A0: 'Absolute beginner',
  A1: 'Beginner',
  A2: 'Elementary',
  B1: 'Intermediate',
  'B1+': 'Upper intermediate',
  B2: 'Advanced intermediate',
  'B2+': 'Pre-advanced',
  C1: 'Advanced',
};

const SKILLS: { key: keyof SkillScores; label: string }[] = [
  { key: 'speaking', label: 'Speaking' },
  { key: 'listening', label: 'Listening' },
  { key: 'reading', label: 'Reading' },
  { key: 'writing', label: 'Writing' },
  { key: 'grammar', label: 'Grammar' },
  { key: 'vocabulary', label: 'Vocabulary' },
];

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const FOCUS = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#845ec2]';

function formatDate(entry: LevelHistoryEntry): string {
  return entry.changedAt.toDate().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

/** Days of the current week covered by the streak (Monday first). */
function activeWeekdays(gamification: StudentGamification | null): boolean[] {
  const active: boolean[] = Array(7).fill(false);
  if (!gamification) return active;
  const todayIdx = (new Date().getDay() + 6) % 7;
  let cursor = gamification.lastActivityDate === getTodayStr() ? todayIdx : todayIdx - 1;
  for (let left = gamification.currentStreak; left > 0 && cursor >= 0; left -= 1, cursor -= 1) {
    active[cursor] = true;
  }
  return active;
}

export interface StudentProfileViewProps {
  fullName: string;
  level: LessonLevel | undefined;
  memberSince: string | null;
  gamification: StudentGamification | null;
  /** Daily Practice XP lives in its own doc; folded into the total here. */
  practiceXp: number;
  practiceDoneToday: boolean;
  progress: Progress[];
  skillScores: SkillScores | null;
  levelHistory: LevelHistoryEntry[];
  /** Weekday names of the student's recurring classes, e.g. ['Tue', 'Thu']. */
  classDays: string[];
  classesPerWeek: number;
  /** Personal details, password and teacher-code forms. */
  accountSlot: ReactNode;
}

export default function StudentProfileView(props: StudentProfileViewProps) {
  return (
    <div className="space-y-5 sm:space-y-6">
      <LevelClimb {...props} />
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 sm:gap-6">
        <div className="lg:col-span-3"><Skills scores={props.skillScores} /></div>
        <div className="lg:col-span-2"><Habit {...props} /></div>
      </div>
      <Achievements {...props} />
      <section aria-labelledby="account-title">
        <h2 id="account-title" className="font-fun font-bold text-[#4b3869] text-xl mb-3">Your account</h2>
        {props.accountSlot}
      </section>
    </div>
  );
}

// ── Level climb (signature element) ──────────────────────────

function LevelClimb({ fullName, level, memberSince, levelHistory }: StudentProfileViewProps) {
  const initials = fullName.split(' ').filter(Boolean).map((n) => n[0]).join('').slice(0, 2).toUpperCase() || '?';
  const currentIdx = level ? LEVELS.indexOf(level) : -1;
  const nextLevel = currentIdx >= 0 ? LEVELS[currentIdx + 1] : undefined;
  const history = levelHistory.filter((h) => h.changedAt).sort((a, b) => a.changedAt.toMillis() - b.changedAt.toMillis());
  const reached = [...history].reverse().find((h) => h.toLevel === level);

  return (
    <section aria-labelledby="profile-name" className="rounded-3xl bg-[#3d2558] text-white p-5 sm:p-7 md:p-8">
      <div className="flex flex-col md:flex-row md:items-end gap-7 md:gap-10">
        <div className="md:w-72 md:flex-shrink-0 md:self-stretch flex flex-col">
          <h1
            id="profile-name"
            className="font-serif text-3xl sm:text-4xl font-semibold leading-tight tracking-tight [overflow-wrap:anywhere]"
            style={{ fontVariationSettings: '"SOFT" 50' }}
          >
            {fullName}
          </h1>
          {memberSince && <p className="mt-2 text-sm text-[#d9c8ea]">Learning here since {memberSince}</p>}

          <div className="mt-5 md:mt-auto md:pt-8">
            {level ? (
              <>
                <p className="font-fun text-lg font-semibold text-[#ffd27a]">{LEVEL_NAMES[level]}</p>
                <p className="mt-1 text-sm leading-relaxed text-[#eadff5]">
                  {reached ? `You reached ${level} in ${formatDate(reached)}. ` : `You are at ${level}. `}
                  {nextLevel ? `The next step is ${nextLevel}.` : 'That is the top of the climb.'}
                </p>
              </>
            ) : (
              <p className="text-sm leading-relaxed text-[#eadff5]">
                Your level will appear here once it is set.
              </p>
            )}
          </div>
        </div>

        <ol aria-label="English levels from A0 to C1" className="flex-1 grid grid-cols-8 items-end gap-1 sm:gap-2">
          {LEVELS.map((l, i) => {
            const isCurrent = i === currentIdx;
            const isPast = i < currentIdx;
            return (
              <li key={l} aria-current={isCurrent ? 'step' : undefined} className="flex flex-col items-center">
                {isCurrent && (
                  <span
                    aria-hidden="true"
                    className="mb-2 w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-white text-[#3d2558] font-fun font-bold text-sm sm:text-lg flex items-center justify-center"
                  >
                    {initials}
                  </span>
                )}
                <span
                  className={`w-full rounded-t-lg sm:rounded-t-xl flex flex-col items-center justify-between py-2 font-fun font-bold text-xs sm:text-base ${
                    isCurrent
                      ? 'bg-[#ffc24b] text-[#3d2558]'
                      : isPast
                        ? 'bg-[#a67dd4] text-[#241238]'
                        : 'bg-[#543a73] text-[#d9c8ea]'
                  }`}
                  style={{ height: `${60 + i * 16}px` }}
                >
                  {l}
                  {isPast && <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" strokeWidth={3} aria-hidden="true" />}
                  <span className="sr-only">
                    {isCurrent ? ', your current level' : isPast ? ', completed' : ', not reached yet'}
                  </span>
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      {history.length > 1 && (
        <details className="group mt-5 border-t border-white/15 pt-2">
          <summary className="inline-flex items-center gap-1.5 min-h-11 cursor-pointer list-none [&::-webkit-details-marker]:hidden text-sm font-semibold text-[#eadff5] hover:text-white rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            See how you got here
            <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
          </summary>
          <ol className="pb-1 pt-1 space-y-3">
            {history.map((h) => (
              <li key={h.id} className="flex gap-4 text-sm">
                <span className="w-9 flex-shrink-0 font-fun font-bold text-[#ffd27a]">{h.toLevel}</span>
                <span className="text-[#eadff5]">
                  {formatDate(h)}
                  {h.notes && <span className="block font-serif italic text-[#d9c8ea]">“{h.notes}”</span>}
                </span>
              </li>
            ))}
          </ol>
        </details>
      )}
    </section>
  );
}

// ── Skills ───────────────────────────────────────────────────

function Skills({ scores }: { scores: SkillScores | null }) {
  const ranked = scores ? [...SKILLS].sort((a, b) => scores[b.key] - scores[a.key]) : [];
  const best = ranked[0];
  const focus = ranked[ranked.length - 1];
  const isFlat = !!scores && scores[best.key] === scores[focus.key];

  return (
    <section aria-labelledby="skills-title" className="h-full rounded-2xl bg-white border-2 border-[#e5d9f2] p-5 sm:p-6">
      <h2 id="skills-title" className="font-fun font-bold text-[#4b3869] text-xl">Your skills</h2>
      {scores ? (
        <>
          <p className="mt-1 text-sm text-[#5a4a6e]">
            {isFlat
              ? 'Your skills are evenly balanced.'
              : `${best.label} is your strongest skill. ${focus.label} is the one to work on next.`}
          </p>
          <dl className="mt-5 space-y-3.5">
            {SKILLS.map(({ key, label }) => {
              const isFocus = !isFlat && key === focus.key;
              return (
                <div key={key} className="grid grid-cols-[5.5rem_1fr_2.5rem] items-center gap-3">
                  <dt className="text-sm font-semibold text-[#4b3869]">{label}</dt>
                  <dd className="contents">
                    <span aria-hidden="true" className="h-3 rounded-full bg-[#f3eefc] overflow-hidden">
                      <span
                        className={`block h-full rounded-full ${isFocus ? 'bg-[#f0a020]' : 'bg-[#845ec2]'}`}
                        style={{ width: `${(scores[key] / 5) * 100}%` }}
                      />
                    </span>
                    <span className="text-sm text-right tabular-nums text-[#5a4a6e]">
                      {Number(scores[key].toFixed(1))}<span className="sr-only"> out of 5</span><span aria-hidden="true">/5</span>
                    </span>
                  </dd>
                </div>
              );
            })}
          </dl>
        </>
      ) : (
        <>
          <p className="mt-1 text-sm text-[#5a4a6e]">Your teacher has not assessed these yet.</p>
          <ul className="mt-5 space-y-3.5">
            {SKILLS.map(({ key, label }) => (
              <li key={key} className="grid grid-cols-[5.5rem_1fr] items-center gap-3 text-sm font-semibold text-[#4b3869]">
                {label}
                <span aria-hidden="true" className="h-3 rounded-full bg-[#f3eefc]" />
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

// ── Habit ────────────────────────────────────────────────────

function Habit({ gamification, practiceDoneToday, classDays, classesPerWeek }: StudentProfileViewProps) {
  const streak = gamification?.currentStreak ?? 0;
  const longest = gamification?.longestStreak ?? 0;
  const week = activeWeekdays(gamification);

  return (
    <section aria-labelledby="habit-title" className="h-full flex flex-col rounded-2xl bg-white border-2 border-[#e5d9f2] p-5 sm:p-6">
      <h2 id="habit-title" className="font-fun font-bold text-[#4b3869] text-xl flex items-center gap-2">
        <Flame className={`w-5 h-5 text-[#d97706] ${streak > 0 ? 'fill-[#ffc24b]' : ''}`} strokeWidth={2.25} aria-hidden="true" />
        {streak > 0 ? `${streak}-day streak` : 'Start a streak'}
      </h2>
      <p className="mt-1 text-sm text-[#5a4a6e]">
        {longest > streak
          ? `Your best so far is ${longest} days.`
          : streak > 0
            ? 'This is your best streak yet.'
            : 'Practice today to light the flame.'}
      </p>

      <ol aria-label="This week" className="mt-5 grid grid-cols-7 gap-1.5">
        {DAYS.map((d, i) => (
          <li key={d} className="flex flex-col items-center gap-1.5 text-xs font-semibold text-[#5a4a6e]">
            <span
              className={`w-full max-w-10 aspect-square rounded-lg flex items-center justify-center ${
                week[i] ? 'bg-[#ffc24b] text-[#3d2558]' : 'bg-[#f3eefc]'
              }`}
            >
              {week[i] && <Check className="w-4 h-4" strokeWidth={3} aria-hidden="true" />}
              <span className="sr-only">{week[i] ? 'Active on' : 'No activity on'}</span>
            </span>
            {d}
          </li>
        ))}
      </ol>

      <p className="mt-5 mb-5 text-sm text-[#5a4a6e]">
        {classesPerWeek > 0
          ? `You have ${classesPerWeek} ${classesPerWeek === 1 ? 'class' : 'classes'} a week, on ${new Intl.ListFormat('en').format(classDays)}. `
          : 'You have no weekly classes booked. '}
        <Link href="/dashboard/student/schedule" className={`font-semibold text-[#6b4c9a] underline underline-offset-2 rounded ${FOCUS}`}>
          Open schedule
        </Link>
      </p>

      <Link
        href="/dashboard/student/practice"
        className={`btn-game ${practiceDoneToday ? 'btn-game--ghost' : ''} mt-auto min-h-12 px-5 rounded-2xl font-fun font-bold text-base flex items-center justify-center gap-2 ${FOCUS}`}
      >
        <Play className="w-4 h-4 fill-current" aria-hidden="true" />
        {practiceDoneToday ? 'Practice again' : 'Practice today'}
      </Link>
    </section>
  );
}

// ── Achievements ─────────────────────────────────────────────

function Achievements({ gamification, practiceXp, progress }: StudentProfileViewProps) {
  const totalXp = (gamification?.totalXp ?? 0) + practiceXp;
  const xpLevel = xpToLevel(totalXp);
  const { current, needed } = xpForNextLevel(totalXp);
  const lessons = new Set(progress.filter((p) => p.status === 'completed').map((p) => p.lessonId)).size;
  // `badges` is appended to as they unlock, so the tail is the newest.
  const recent = [...(gamification?.badges ?? [])].filter((id) => BADGE_CATALOG[id] && BADGE_ICONS[id]).reverse().slice(0, 4);

  const facts = [
    { label: lessons === 1 ? 'lesson completed' : 'lessons completed', value: lessons },
    { label: 'homework tasks sent', value: gamification?.homeworksSubmitted ?? 0 },
    { label: 'Words of the Day written', value: gamification?.wordSubmissions ?? 0 },
  ];

  return (
    <section aria-labelledby="badges-title" className="rounded-2xl bg-white border-2 border-[#e5d9f2] p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h2 id="badges-title" className="font-fun font-bold text-[#4b3869] text-xl">What you have earned</h2>
        <Link href="/dashboard/student/badges" className={`inline-flex items-center min-h-11 text-sm font-semibold text-[#6b4c9a] underline underline-offset-2 rounded ${FOCUS}`}>
          See all badges
        </Link>
      </div>

      {recent.length > 0 ? (
        <ul className="mt-2 grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-5">
          {recent.map((id) => {
            const Icon = BADGE_ICONS[id];
            return (
              <li key={id} className="flex flex-col sm:flex-row items-start gap-2 sm:gap-3">
                <span className="w-12 h-12 flex-shrink-0 rounded-full bg-[#845ec2] text-white border-b-4 border-[#6b4c9a] flex items-center justify-center">
                  <Icon className="w-5 h-5" strokeWidth={2.25} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block font-fun font-bold text-base leading-tight text-[#4b3869]">{BADGE_CATALOG[id].name}</span>
                  <span className="block mt-0.5 text-xs leading-snug text-[#5a4a6e]">{BADGE_CATALOG[id].description}</span>
                </span>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="mt-1 text-sm text-[#5a4a6e]">Complete your first lesson to earn your first badge.</p>
      )}

      <div className="mt-6 pt-5 border-t-2 border-[#f3eefc] flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-10">
        <div className="lg:w-72 lg:flex-shrink-0">
          <p className="text-sm text-[#5a4a6e]">
            <strong className="font-fun text-base text-[#4b3869]">{totalXp.toLocaleString('en-US')} XP</strong>, player level {xpLevel}
          </p>
          <div aria-hidden="true" className="mt-2 h-2.5 rounded-full bg-[#f3eefc] overflow-hidden">
            <div className="h-full rounded-full bg-[#845ec2]" style={{ width: `${needed > 0 ? Math.min(100, (current / needed) * 100) : 100}%` }} />
          </div>
          {needed > current && <p className="mt-1.5 text-xs text-[#5a4a6e]">{needed - current} XP to level {xpLevel + 1}</p>}
        </div>
        <ul className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-[#5a4a6e]">
          {facts.map((f) => (
            <li key={f.label}><strong className="font-fun text-base text-[#4b3869] tabular-nums">{f.value}</strong> {f.label}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// ── Account building blocks ──────────────────────────────────

export function AccountGroup({ children }: { children: ReactNode }) {
  return <div className="rounded-2xl bg-white border-2 border-[#e5d9f2] divide-y-2 divide-[#f3eefc] overflow-hidden">{children}</div>;
}

export function AccountRow({ title, summary, children }: { title: string; summary: string; children: ReactNode }) {
  return (
    <details className="group">
      <summary className="flex items-center justify-between gap-4 min-h-16 px-5 sm:px-6 py-3 cursor-pointer list-none [&::-webkit-details-marker]:hidden hover:bg-[#f9f7fc] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#845ec2]">
        <span className="min-w-0">
          <span className="block font-semibold text-[#4b3869]">{title}</span>
          <span className="block text-sm text-[#5a4a6e] [overflow-wrap:anywhere]">{summary}</span>
        </span>
        <ChevronDown className="w-5 h-5 flex-shrink-0 text-[#6b4c9a] transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
      </summary>
      <div className="px-5 sm:px-6 pb-6 pt-2 max-w-xl">{children}</div>
    </details>
  );
}
