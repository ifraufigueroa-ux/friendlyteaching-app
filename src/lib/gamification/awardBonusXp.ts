// FriendlyTeaching.cl — awardBonusXp
//
// Side-channel XP writer used by opt-in features (vocab SRS review,
// and future per-student extras) that MUST NOT feed the universal
// Daily Practice streak or the daily-mission pipeline. The teacher
// brief (2026-12-15) was explicit: vocab review gives XP that boosts
// the student's level and shows up in the XP pill, but it doesn't
// extend streaks or complete missions that non-opt-in students can't
// even start.
//
// Writes totalXp (+ recomputed level) directly on the gamification
// doc. Never touches currentStreak, lastActivityDate, weeklyXp, or
// any mission counter.
//
// Safe to call optimistically from any component — if the gamification
// doc doesn't exist yet (first-time student), we no-op silently rather
// than seed a half-formed doc from the client.

import { doc, getDoc, updateDoc, increment, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { xpToLevel } from '@/lib/utils/gamification';

export async function awardBonusXp(studentId: string | null | undefined, xp: number): Promise<void> {
  if (!studentId) return;
  if (!Number.isFinite(xp) || xp <= 0) return;
  const ref = doc(db, 'gamification', studentId);
  const snap = await getDoc(ref);
  if (!snap.exists()) return; // Don't seed from the client — useGamification handles that.
  const current = snap.data() as { totalXp?: number };
  const newTotal = (current.totalXp ?? 0) + xp;
  const newLevel = xpToLevel(newTotal);
  await updateDoc(ref, {
    totalXp:   increment(xp),
    level:     newLevel,
    updatedAt: Timestamp.now(),
  });
}
