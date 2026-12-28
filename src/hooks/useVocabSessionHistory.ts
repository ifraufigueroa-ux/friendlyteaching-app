// FriendlyTeaching.cl — useVocabSessionHistory
//
// Subscribes to vocabReviewSessions/{uid}/sessions (ordered newest first,
// capped at 20 for the sidebar history widget). Also exposes an
// idempotent `recordSession(session)` that writes one doc.
//
// Streak + totals are derived client-side from the returned list so the
// hook has zero back-fill dependency on Cloud Functions.

'use client';

import { useEffect, useMemo, useState, useCallback } from 'react';
import {
  collection, doc, onSnapshot, setDoc, serverTimestamp,
  query, orderBy, limit,
  type QuerySnapshot, type QueryDocumentSnapshot, type DocumentData, type FirestoreError,
} from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import type { VocabSessionDoc } from '@/types/vocab';

const COLLECTION = 'vocabReviewSessions';

export interface UseVocabSessionHistoryResult {
  loading:        boolean;
  sessions:       VocabSessionDoc[];     // newest first
  totalCards:     number;
  streakDays:     number;                // consecutive calendar days with ≥1 session, today-anchored
  totalBlanks:    number;
  totalCorrect:   number;
  record:         (session: Omit<VocabSessionDoc, 'id'> & { id?: string }) => Promise<void>;
}

const HISTORY_LIMIT = 20;

function dateKey(iso: string): string {
  const d = new Date(iso);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function computeStreakDays(sessions: VocabSessionDoc[]): number {
  if (!sessions.length) return 0;
  const days = new Set(sessions.map(s => dateKey(s.finishedAt)));
  const today = new Date();
  // Walk back day-by-day from today (or yesterday if nothing today yet).
  let n = 0;
  const cursor = new Date(today);
  // Allow the streak to anchor at today OR yesterday — a student who
  // hasn't practised today yet shouldn't see "streak: 0".
  if (!days.has(dateKey(cursor.toISOString()))) {
    cursor.setDate(cursor.getDate() - 1);
    if (!days.has(dateKey(cursor.toISOString()))) return 0;
  }
  while (days.has(dateKey(cursor.toISOString()))) {
    n++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return n;
}

export function useVocabSessionHistory(studentId: string | null): UseVocabSessionHistoryResult {
  const [sessions, setSessions] = useState<VocabSessionDoc[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!studentId) {
      setSessions([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    const q = query(
      collection(db, COLLECTION, studentId, 'sessions'),
      orderBy('finishedAt', 'desc'),
      limit(HISTORY_LIMIT),
    );
    const unsub = onSnapshot(
      q,
      (snap: QuerySnapshot<DocumentData>) => {
        const list: VocabSessionDoc[] = snap.docs.map((d: QueryDocumentSnapshot<DocumentData>) => ({ id: d.id, ...(d.data() as Omit<VocabSessionDoc, 'id'>) }));
        setSessions(list);
        setLoading(false);
      },
      (err: FirestoreError) => {
        console.warn('[useVocabSessionHistory] listener error:', err.message);
        setLoading(false);
      },
    );
    return unsub;
  }, [studentId]);

  const { totalCards, totalBlanks, totalCorrect, streakDays } = useMemo(() => {
    let cards = 0, blanks = 0, correct = 0;
    for (const s of sessions) {
      cards   += s.cardsReviewed   ?? 0;
      blanks  += s.blanksAttempted ?? 0;
      correct += s.blanksCorrect   ?? 0;
    }
    return {
      totalCards:   cards,
      totalBlanks:  blanks,
      totalCorrect: correct,
      streakDays:   computeStreakDays(sessions),
    };
  }, [sessions]);

  const record = useCallback(
    async (session: Omit<VocabSessionDoc, 'id'> & { id?: string }) => {
      if (!studentId) return;
      const col = collection(db, COLLECTION, studentId, 'sessions');
      const sid = session.id || doc(col).id;
      await setDoc(doc(col, sid), {
        ...session,
        id: sid,
        createdAt: serverTimestamp(),
      });
    },
    [studentId],
  );

  return {
    loading,
    sessions,
    totalCards,
    streakDays,
    totalBlanks,
    totalCorrect,
    record,
  };
}
