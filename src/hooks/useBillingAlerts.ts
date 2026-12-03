// FriendlyTeaching.cl — Billing quota alerts
//
// Counts how many lesson plans for the current teacher have reached
// their completed-classes quota, so the sidebar can show a red (N)
// badge next to Billing when students are ready to be charged for
// the next cycle. The counting logic mirrors the billing page's own
// `planDataMap` computation (auto-count attended classes since the
// plan's startDate, fall back to the manually-set count) so the
// badge and the page never disagree.
//
// Returns 0 whenever `teacherId` is empty (unauthenticated, or the
// sidebar is running for a student) — the hook is safe to call on
// every render.

'use client';

import { useMemo } from 'react';
import { useLessonPlans } from './useLessonPlans';
import { useClassHistory } from './useClassHistory';
import { useBookingStudentIdMap } from './useBookings';
import { areSimilarNames } from '@/lib/utils/nameUtils';
import type { ClassHistoryEntry } from './useClassHistory';
import type { LessonPlan } from './useLessonPlans';

interface Timestampish {
  toDate?: () => Date;
  seconds?: number;
}

function toMs(v: Timestampish | null | undefined): number {
  if (!v) return 0;
  if (typeof v.toDate === 'function') return v.toDate().getTime();
  if (typeof v.seconds === 'number') return v.seconds * 1000;
  return 0;
}

export function useBillingAlerts(teacherId: string) {
  const { plans, loading: plansLoading } = useLessonPlans(teacherId);
  // Classes are stamped against the plan's startDate; 90 days of
  // history matches what the billing page uses by default, which is
  // enough to cover a typical 1-month plan cycle plus some slack.
  const { history, loading: historyLoading } = useClassHistory(teacherId, 90);
  const bookingStudentMap = useBookingStudentIdMap(teacherId);

  const completedCount = useMemo(() => {
    if (!teacherId || plans.length === 0) return 0;

    let count = 0;
    for (const plan of plans) {
      const startMs = toMs(plan.startDate as unknown as Timestampish);
      let autoCount = 0;

      for (const h of history) {
        if (!h.attended) continue;
        // Same precedence as the billing page: direct studentId match,
        // then booking → studentId lookup, then normalized name match.
        const directId = plan.studentId && h.studentId && h.studentId === plan.studentId;
        const viaBooking = !directId && plan.studentId && h.bookingId
          && bookingStudentMap.get(h.bookingId) === plan.studentId;
        const nameMatch = !directId && !viaBooking
          && areSimilarNames(plan.studentName, h.studentName);
        if (!directId && !viaBooking && !nameMatch) continue;

        const ms = toMs(h.date as unknown as Timestampish);
        if (ms >= startMs) autoCount += 1;
      }

      const manualCount = plan.manualCompletedCount ?? 0;
      const effectiveCount = Math.max(autoCount, manualCount);
      if (plan.totalClasses > 0 && effectiveCount >= plan.totalClasses) {
        count += 1;
      }
    }
    return count;
  }, [teacherId, plans, history, bookingStudentMap]);

  return {
    completedCount,
    loading: plansLoading || historyLoading,
  };
}

// Pure helper exposed for anyone that needs to compute completion
// against a static snapshot of plans + history (e.g. a one-off
// aggregation). The hook above is the real consumer; this exists so
// the billing page could migrate off its inline logic later without
// a new round-trip.
export function countCompletedPlans(
  plans: LessonPlan[],
  history: ClassHistoryEntry[],
  bookingStudentMap: Map<string, string>,
): number {
  let count = 0;
  for (const plan of plans) {
    const startMs = toMs(plan.startDate as unknown as Timestampish);
    let autoCount = 0;
    for (const h of history) {
      if (!h.attended) continue;
      const directId = plan.studentId && h.studentId && h.studentId === plan.studentId;
      const viaBooking = !directId && plan.studentId && h.bookingId
        && bookingStudentMap.get(h.bookingId) === plan.studentId;
      const nameMatch = !directId && !viaBooking
        && areSimilarNames(plan.studentName, h.studentName);
      if (!directId && !viaBooking && !nameMatch) continue;
      const ms = toMs(h.date as unknown as Timestampish);
      if (ms >= startMs) autoCount += 1;
    }
    const manualCount = plan.manualCompletedCount ?? 0;
    const effectiveCount = Math.max(autoCount, manualCount);
    if (plan.totalClasses > 0 && effectiveCount >= plan.totalClasses) count += 1;
  }
  return count;
}
