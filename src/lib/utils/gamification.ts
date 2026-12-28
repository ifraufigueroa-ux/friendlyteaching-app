// FriendlyTeaching.cl — Gamification engine
// Badge definitions, XP calculations, streak logic, level thresholds.

import {
  Target,
  Flame,
  Star,
  Gem,
  Calendar,
  Trophy,
  Crown,
  FileText,
  Bird,
  BookOpen,
  Pencil,
  Rocket,
  Sparkles,
  BookMarked,
  PenTool,
  Medal,
  type LucideIcon,
} from 'lucide-react';
import type { Badge, BadgeId, StudentGamification } from '@/types/firebase';

// ── Badge Catalog ─────────────────────────────────────────────
// The `icon` field is a short string key kept for Firestore storage; the UI
// renders a Lucide component looked up from BADGE_ICONS by badge id.

export const BADGE_CATALOG: Record<BadgeId, Omit<Badge, 'unlockedAt'>> = {
  first_lesson:      { id: 'first_lesson',       name: 'First Step',         description: 'Complete your first lesson',                   icon: 'target',     xpReward: 20 },
  five_lessons:      { id: 'five_lessons',       name: 'On a Roll',            description: 'Complete 5 lessons',                          icon: 'flame',      xpReward: 50 },
  ten_lessons:       { id: 'ten_lessons',        name: 'Dedicated',            description: 'Complete 10 lessons',                         icon: 'star',       xpReward: 100 },
  perfect_score:     { id: 'perfect_score',      name: 'Perfection',          description: 'Score 100% on a homework task',                       icon: 'gem',        xpReward: 30 },
  streak_3:          { id: 'streak_3',           name: 'Consistent',         description: '3-day study streak',                    icon: 'calendar',   xpReward: 15 },
  streak_7:          { id: 'streak_7',           name: 'Full Week',     description: '7-day study streak',                    icon: 'trophy',     xpReward: 40 },
  streak_30:         { id: 'streak_30',          name: 'Unstoppable',           description: '30-day study streak',                   icon: 'crown',      xpReward: 150 },
  homework_hero:     { id: 'homework_hero',      name: 'Homework Hero',     description: 'Submit 10 homework tasks on time',                      icon: 'notes',      xpReward: 60 },
  early_bird:        { id: 'early_bird',         name: 'Early Bird',          description: 'Submit homework before the deadline 5 times',           icon: 'bird',       xpReward: 40 },
  vocabulary_master: { id: 'vocabulary_master',  name: 'Vocabulary Pro',     description: 'Complete 5 vocabulary slides',              icon: 'book-open',  xpReward: 35 },
  grammar_guru:      { id: 'grammar_guru',       name: 'Grammar Guru',      description: 'Complete 5 grammar slides',                icon: 'pencil',     xpReward: 35 },
  level_up:          { id: 'level_up',           name: 'Level Up',     description: 'Level up for the first time',                 icon: 'rocket',     xpReward: 25 },
  all_skills:        { id: 'all_skills',         name: 'All-Rounder',            description: 'Score 4+ in every skill',           icon: 'sparkles',   xpReward: 100 },
  word_first:        { id: 'word_first',         name: 'First Example',      description: 'Write your first Word of the Day example',  icon: 'book-mark',  xpReward: 15 },
  word_streak_7:     { id: 'word_streak_7',      name: 'Weekly Wordsmith', description: '7-day Word of the Day streak',            icon: 'notes',      xpReward: 40 },
  word_streak_14:    { id: 'word_streak_14',     name: 'Dedicated Writer',   description: '14-day Word of the Day streak',           icon: 'pen-tool',   xpReward: 75 },
  word_streak_30:    { id: 'word_streak_30',     name: 'Word Master', description: '30-day Word of the Day streak',           icon: 'medal',      xpReward: 150 },
};

// Lucide icon component for each badge — used by UI; keep in lockstep with BADGE_CATALOG.
export const BADGE_ICONS: Record<BadgeId, LucideIcon> = {
  first_lesson:      Target,
  five_lessons:      Flame,
  ten_lessons:       Star,
  perfect_score:     Gem,
  streak_3:          Calendar,
  streak_7:          Trophy,
  streak_30:         Crown,
  homework_hero:     FileText,
  early_bird:        Bird,
  vocabulary_master: BookOpen,
  grammar_guru:      Pencil,
  level_up:          Rocket,
  all_skills:        Sparkles,
  word_first:        BookMarked,
  word_streak_7:     FileText,
  word_streak_14:    PenTool,
  word_streak_30:    Medal,
};

// ── Level Thresholds ──────────────────────────────────────────

const XP_PER_LEVEL = 100;

export function xpToLevel(xp: number): number {
  return Math.floor(xp / XP_PER_LEVEL) + 1;
}

export function xpForNextLevel(xp: number): { current: number; needed: number; progress: number } {
  const currentLevelXp = xp % XP_PER_LEVEL;
  return {
    current: currentLevelXp,
    needed: XP_PER_LEVEL,
    progress: currentLevelXp / XP_PER_LEVEL,
  };
}

export function getLevelTitle(level: number): string {
  if (level <= 2)  return 'Principiante';
  if (level <= 5)  return 'Aprendiz';
  if (level <= 10) return 'Estudiante';
  if (level <= 20) return 'Avanzado';
  if (level <= 35) return 'Experto';
  return 'Maestro';
}

// ── Streak Logic ──────────────────────────────────────────────

/** Local YYYY-MM-DD. Using toISOString() would give the UTC date,
 *  which for Chile (UTC-3) rolls over at 9 p.m. local — a student
 *  submitting after that would get locked into "done for today"
 *  until the next UTC midnight, even though they intuitively expect
 *  a new day at local midnight. The "Resets in …" label on the
 *  missions card already counts to local midnight, so lining both
 *  up on local time removes the inconsistency. */
export function getTodayStr(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function getYesterdayStr(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function calculateStreak(lastActivityDate: string, currentStreak: number): { newStreak: number; isNewDay: boolean } {
  const today = getTodayStr();
  if (lastActivityDate === today) {
    return { newStreak: currentStreak, isNewDay: false };
  }
  const yesterday = getYesterdayStr();
  if (lastActivityDate === yesterday) {
    return { newStreak: currentStreak + 1, isNewDay: true };
  }
  // Streak broken — start fresh
  return { newStreak: 1, isNewDay: true };
}

// ── Badge Check Logic ─────────────────────────────────────────

export function checkNewBadges(stats: StudentGamification): BadgeId[] {
  const earned = new Set(stats.badges);
  const newBadges: BadgeId[] = [];

  const check = (id: BadgeId, condition: boolean) => {
    if (!earned.has(id) && condition) newBadges.push(id);
  };

  check('first_lesson',      stats.lessonsCompleted >= 1);
  check('five_lessons',      stats.lessonsCompleted >= 5);
  check('ten_lessons',       stats.lessonsCompleted >= 10);
  check('perfect_score',     stats.perfectScores >= 1);
  check('streak_3',          stats.currentStreak >= 3 || stats.longestStreak >= 3);
  check('streak_7',          stats.currentStreak >= 7 || stats.longestStreak >= 7);
  check('streak_30',         stats.currentStreak >= 30 || stats.longestStreak >= 30);
  check('homework_hero',     stats.homeworksOnTime >= 10);
  check('early_bird',        stats.homeworksOnTime >= 5);

  // Word of the Day badges
  check('word_first',        (stats.wordSubmissions ?? 0) >= 1);
  check('word_streak_7',     (stats.wordStreak ?? 0) >= 7);
  check('word_streak_14',    (stats.wordStreak ?? 0) >= 14);
  check('word_streak_30',    (stats.wordStreak ?? 0) >= 30);

  // level_up is checked externally when level changes

  return newBadges;
}

// ── Weekly XP Key ─────────────────────────────────────────────

export function getCurrentWeekKey(): string {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 1);
  const weekNo = Math.ceil(((now.getTime() - start.getTime()) / 86400000 + start.getDay() + 1) / 7);
  return `${now.getFullYear()}-W${String(weekNo).padStart(2, '0')}`;
}

// ── Default Gamification Profile ──────────────────────────────

export function createDefaultGamification(studentId: string): Omit<StudentGamification, 'id' | 'createdAt'> {
  return {
    studentId,
    totalXp: 0,
    level: 1,
    currentStreak: 0,
    longestStreak: 0,
    lastActivityDate: '',
    lessonsCompleted: 0,
    homeworksSubmitted: 0,
    homeworksOnTime: 0,
    perfectScores: 0,
    wordSubmissions: 0,
    wordStreak: 0,
    badges: [],
    weeklyXp: {},
  };
}
