// FriendlyTeaching.cl — useAtcInterviewResponses
//
// Subscribes to atcInterviewResponses/{uid}/responses (ordered newest-
// first) so the student can see their history inline below the question
// and the teacher review panel can list every attempt a student has
// made. One-way: readers use the hook, the writer is the student
// recorder itself (via addDoc in the ATC interview page).

'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  collection, onSnapshot, query, orderBy, limit, type Timestamp,
  type QuerySnapshot, type DocumentData, type FirestoreError,
} from 'firebase/firestore';
import { db } from '@/lib/firebase/config';

export interface AtcInterviewRubric {
  fluency:     number;
  content:     number;
  languageUse: number;
  coverage:    number;
}

export interface AtcInterviewResponseDoc {
  id:            string;
  studentId:     string;
  teacherId?:    string;
  questionId:    string;
  question:      string;
  block:         string;
  transcript:    string;
  audioUrl:      string;
  storagePath:   string;
  durationSec:   number;
  // Grading — present once Claude responds. If grading failed we keep
  // the rest of the doc and surface an error line in the UI.
  score?:        number;          // 0-5
  rubric?:       AtcInterviewRubric;
  feedback?:     string;
  strengths?:    string[];
  improvements?: string[];
  aiError?:      string;          // non-empty if the grading call failed
  createdAt?:    Timestamp;
  gradedAt?:     Timestamp;
}

/** All responses for a given student, newest-first. Pass the student uid
 *  from either the student themselves (practising) or the teacher
 *  (reviewing). Firestore rules enforce ownership. */
export function useAtcInterviewResponses(studentId: string | null | undefined, max = 60) {
  const [rows, setRows] = useState<AtcInterviewResponseDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!studentId) {
      setRows([]); setLoading(false); return;
    }
    setLoading(true);
    const q = query(
      collection(db, 'atcInterviewResponses', studentId, 'responses'),
      orderBy('createdAt', 'desc'),
      limit(max),
    );
    const unsub = onSnapshot(
      q,
      (snap: QuerySnapshot<DocumentData>) => {
        const list = snap.docs.map((d: DocumentData) => ({ id: d.id, ...d.data() } as AtcInterviewResponseDoc));
        setRows(list);
        setLoading(false);
      },
      (err: FirestoreError) => {
        console.warn('[useAtcInterviewResponses] listener error:', err.message);
        setError(err.message);
        setLoading(false);
      },
    );
    return unsub;
  }, [studentId, max]);

  /** Grouped by questionId so a per-question history card can render
   *  "last 5 attempts" without re-filtering in the view. */
  const byQuestion = useMemo(() => {
    const map = new Map<string, AtcInterviewResponseDoc[]>();
    for (const r of rows) {
      const arr = map.get(r.questionId) ?? [];
      arr.push(r);
      map.set(r.questionId, arr);
    }
    return map;
  }, [rows]);

  return { rows, byQuestion, loading, error };
}
