// Pulls the Meet URL set on a teacher's profile so each student is
// routed to the Meet room of THEIR teacher instead of a single
// academy-wide link. Lightweight: one Firestore doc read per
// teacherId, and the result is cached inside the hook's state so
// rerenders don't refetch.
//
// Fallback: if the teacher has no meetUrl set (new teacher, not seeded
// yet), the hook returns `null`. The dashboard then falls back to the
// legacy historical URL so a student never sees a dead button in the
// middle of a Meet rollout.

'use client';

import { useEffect, useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';

export function useTeacherMeetUrl(teacherId: string | undefined | null): string | null {
  const [url, setUrl] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    if (!teacherId) { setUrl(null); return; }
    (async () => {
      try {
        const snap = await getDoc(doc(db, 'users', teacherId));
        if (cancelled) return;
        const data = snap.data() as { teacherData?: { meetUrl?: string } } | undefined;
        const raw = data?.teacherData?.meetUrl?.trim();
        setUrl(raw && raw.length > 0 ? raw : null);
      } catch {
        if (!cancelled) setUrl(null);
      }
    })();
    return () => { cancelled = true; };
  }, [teacherId]);

  return url;
}
