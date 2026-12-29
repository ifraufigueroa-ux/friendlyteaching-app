'use client';

import { useEffect, useState } from 'react';
import { Timestamp } from 'firebase/firestore';
import StudentGamifiedBoard from '@/components/students/StudentGamifiedBoard';
import StudentProfileView, { AccountGroup, AccountRow } from '@/components/students/StudentProfileView';
import { getTodayStr } from '@/lib/utils/gamification';
import type { LevelHistoryEntry, Progress, SkillScores, StudentGamification } from '@/types/firebase';

const ts = (iso: string) => Timestamp.fromDate(new Date(`${iso}T12:00:00`));

const HISTORY = [
  { id: '1', fromLevel: null, toLevel: 'A2', changedAt: ts('2026-03-10') },
  { id: '2', fromLevel: 'A2', toLevel: 'B1', changedAt: ts('2026-10-06'), notes: 'Much more confident telling stories in the past.' },
] as LevelHistoryEntry[];

const SKILLS: SkillScores = { speaking: 3, listening: 3.5, reading: 4.5, writing: 3.5, grammar: 4, vocabulary: 4 };

const PROGRESS = Array.from({ length: 23 }, (_, i) => ({
  id: `${i}`, lessonId: `lesson-${i}`, status: 'completed', overallScore: 2.4, duration: 40,
})) as unknown as Progress[];

function sampleGamification(): StudentGamification {
  return {
    id: 'sample', studentId: 'sample', totalXp: 640, level: 7, currentStreak: 5, longestStreak: 12,
    lastActivityDate: getTodayStr(), lessonsCompleted: 23, homeworksSubmitted: 14, homeworksOnTime: 11,
    perfectScores: 2, wordSubmissions: 31, wordStreak: 5,
    badges: ['first_lesson', 'streak_3', 'five_lessons', 'streak_7', 'ten_lessons', 'homework_hero'],
    weeklyXp: {}, createdAt: ts('2026-03-10'),
  };
}

const INPUT = 'w-full min-h-11 px-3 py-2 border-2 border-[#e5d9f2] rounded-xl text-base text-[#2d1b4e] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#845ec2]';

function Field({ id, label, ...input }: { id: string; label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-[#4b3869] mb-1">{label}</label>
      <input id={id} className={INPUT} {...input} />
    </div>
  );
}

function SampleAccount() {
  const stop = (e: React.FormEvent) => e.preventDefault();
  const button = 'btn-game min-h-12 px-6 rounded-2xl font-fun font-bold text-base w-full sm:w-auto';
  return (
    <AccountGroup>
      <AccountRow title="Personal details" summary="camila@example.com">
        <form onSubmit={stop} className="space-y-4">
          <Field id="name" label="Full name" defaultValue="Camila Sample" autoComplete="name" />
          <Field id="phone" label="Phone (optional)" type="tel" placeholder="+56 9 XXXX XXXX" autoComplete="tel" />
          <p className="text-sm text-[#5a4a6e]">Your email cannot be changed.</p>
          <button className={button}>Save changes</button>
        </form>
      </AccountRow>
      <AccountRow title="Password" summary="Change the password you sign in with">
        <form onSubmit={stop} className="space-y-4">
          <Field id="pw-current" label="Current password" type="password" autoComplete="current-password" />
          <Field id="pw-new" label="New password" type="password" autoComplete="new-password" />
          <Field id="pw-confirm" label="Confirm new password" type="password" autoComplete="new-password" />
          <button className={button}>Change password</button>
        </form>
      </AccountRow>
      <AccountRow title="Are you a teacher?" summary="Switch this account with a teacher code">
        <form onSubmit={stop} className="space-y-4">
          <Field id="code" label="Teacher code" autoComplete="off" />
          <button className={button}>Activate role</button>
        </form>
      </AccountRow>
    </AccountGroup>
  );
}

type View = 'proposal' | 'current' | 'new-student';
const VIEWS: { id: View; label: string }[] = [
  { id: 'proposal', label: 'Proposal' },
  { id: 'new-student', label: 'Proposal, new student' },
  { id: 'current', label: 'Current' },
];

export default function ProfilePreview() {
  // Mounted-only: streak, dates and countdowns depend on the local clock.
  const [view, setView] = useState<View | null>(null);
  useEffect(() => {
    const v = new URLSearchParams(window.location.search).get('view');
    setView(VIEWS.find((x) => x.id === v)?.id ?? 'proposal');
  }, []);
  if (!view) return null;

  const gamification = sampleGamification();
  const isNew = view === 'new-student';

  return (
    <div className="min-h-screen bg-grid">
      <div role="group" aria-label="Preview version" className="flex flex-wrap gap-2 px-3 sm:px-4 md:px-8 py-3 bg-white border-b-2 border-[#e5d9f2]">
        {VIEWS.map((v) => (
          <button
            key={v.id}
            type="button"
            aria-pressed={view === v.id}
            onClick={() => { setView(v.id); window.history.replaceState(null, '', `?view=${v.id}`); }}
            className={`min-h-11 px-4 rounded-full text-sm font-semibold ${view === v.id ? 'bg-[#4b3869] text-white' : 'bg-[#f3eefc] text-[#4b3869]'}`}
          >
            {v.label}
          </button>
        ))}
      </div>

      <main className={`mx-auto ${view === 'current' ? 'max-w-7xl p-4 md:p-8' : 'max-w-6xl p-3 sm:p-4 md:p-8'}`}>
        {view === 'current' ? (
          <StudentGamifiedBoard
            firstName="Camila" email="camila@example.com" level="B1" memberSince="Mar 2026"
            gamification={gamification} progress={PROGRESS} skillScores={SKILLS} levelHistory={HISTORY}
            practiceDoneToday={false} wordDoneToday practiceXp={1180}
          />
        ) : (
          <StudentProfileView
            key={view}
            fullName="Camila Sample"
            level={isNew ? undefined : 'B1'}
            memberSince={isNew ? 'December 2026' : 'March 2026'}
            gamification={isNew ? null : gamification}
            practiceXp={isNew ? 0 : 1180}
            practiceDoneToday={false}
            progress={isNew ? [] : PROGRESS}
            skillScores={isNew ? null : SKILLS}
            levelHistory={isNew ? [] : HISTORY}
            classDays={isNew ? [] : ['Tuesday', 'Thursday']}
            classesPerWeek={isNew ? 0 : 2}
            accountSlot={<SampleAccount />}
          />
        )}
      </main>
    </div>
  );
}
