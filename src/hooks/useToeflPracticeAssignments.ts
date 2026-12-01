// FriendlyTeaching.cl — useToeflPracticeAssignments
//
// Teacher ↔ student channel for TOEFL assignments that chain into the
// shared /toefl-mock/[mockId] runner. Companion collection to
// toeflSessions (the actual attempts) — this collection stores the
// "homework" intent and its resolution.
//
// Mirrors the useToeflSpeakingAssignments shape (two reactive hooks,
// flat CRUD helpers) so the teacher dashboard and the student hub can
// subscribe without threading a store.

'use client';
import { useEffect, useState } from 'react';
import {
  collection, doc, onSnapshot, query, where, setDoc, updateDoc, deleteDoc,
  serverTimestamp,
  type QuerySnapshot, type DocumentData, type QueryDocumentSnapshot, type FirestoreError,
} from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import type { TOEFLPracticeAssignment, TOEFLSection } from '@/types/toefl';

const COLL = 'toeflPracticeAssignments';

function sortNewestFirst(list: TOEFLPracticeAssignment[]): TOEFLPracticeAssignment[] {
  return list.slice().sort((a, b) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const getMs = (x: TOEFLPracticeAssignment) => { const r = x.createdAt as any; return r?.seconds ? r.seconds * 1000 : 0; };
    return getMs(b) - getMs(a);
  });
}

// ── Teacher: every assignment they created ─────────────────────────

export function useToeflPracticeAssignments(teacherId: string) {
  const [assignments, setAssignments] = useState<TOEFLPracticeAssignment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!teacherId) { setLoading(false); return; }
    const q = query(collection(db, COLL), where('teacherId', '==', teacherId));
    const unsub = onSnapshot(
      q,
      (snap: QuerySnapshot<DocumentData>) => {
        const list = snap.docs.map((d: QueryDocumentSnapshot<DocumentData>) => ({
          id: d.id, ...d.data(),
        } as TOEFLPracticeAssignment));
        setAssignments(sortNewestFirst(list));
        setLoading(false);
      },
      (err: FirestoreError) => {
        console.error('useToeflPracticeAssignments:', err.message);
        setLoading(false);
      },
    );
    return () => unsub();
  }, [teacherId]);

  return { assignments, loading };
}

// ── Student: their own assignments (pending + in_progress + completed) ──

export function useStudentToeflPracticeAssignments(studentId: string) {
  const [assignments, setAssignments] = useState<TOEFLPracticeAssignment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!studentId) { setLoading(false); return; }
    const q = query(collection(db, COLL), where('studentId', '==', studentId));
    const unsub = onSnapshot(
      q,
      (snap: QuerySnapshot<DocumentData>) => {
        const list = snap.docs.map((d: QueryDocumentSnapshot<DocumentData>) => ({
          id: d.id, ...d.data(),
        } as TOEFLPracticeAssignment));
        setAssignments(sortNewestFirst(list));
        setLoading(false);
      },
      (err: FirestoreError) => {
        console.error('useStudentToeflPracticeAssignments:', err.message);
        setLoading(false);
      },
    );
    return () => unsub();
  }, [studentId]);

  return { assignments, loading };
}

// ── Teacher helpers for a single student (used inside the detail modal) ─

/** Same subscription as useToeflPracticeAssignments but scoped to ONE
 *  student. Avoids forcing the modal to filter the teacher's whole roster
 *  every render. */
export function useToeflPracticeAssignmentsForStudent(
  teacherId: string,
  studentId: string,
) {
  const [assignments, setAssignments] = useState<TOEFLPracticeAssignment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!teacherId || !studentId) { setLoading(false); return; }
    const q = query(
      collection(db, COLL),
      where('teacherId', '==', teacherId),
      where('studentId', '==', studentId),
    );
    const unsub = onSnapshot(
      q,
      (snap: QuerySnapshot<DocumentData>) => {
        const list = snap.docs.map((d: QueryDocumentSnapshot<DocumentData>) => ({
          id: d.id, ...d.data(),
        } as TOEFLPracticeAssignment));
        setAssignments(sortNewestFirst(list));
        setLoading(false);
      },
      (err: FirestoreError) => {
        console.error('useToeflPracticeAssignmentsForStudent:', err.message);
        setLoading(false);
      },
    );
    return () => unsub();
  }, [teacherId, studentId]);

  return { assignments, loading };
}

// ── CRUD helpers ────────────────────────────────────────────────────

export async function createToeflPracticeAssignment(data: {
  teacherId:     string;
  studentId:     string;
  studentName:   string;
  studentEmail?: string;
  mockId:        string;
  sections:      TOEFLSection[];
  note?:         string;
  requireReview?: boolean;
}): Promise<string> {
  const ref = doc(collection(db, COLL));
  const payload: Record<string, unknown> = {
    teacherId:   data.teacherId,
    studentId:   data.studentId,
    studentName: data.studentName,
    mockId:      data.mockId,
    sections:    data.sections,
    status:      'assigned',
    createdAt:   serverTimestamp(),
  };
  if (data.studentEmail)                 payload.studentEmail   = data.studentEmail;
  if (data.note && data.note.trim())     payload.note           = data.note.trim();
  if (data.requireReview === true)       payload.requireReview  = true;
  await setDoc(ref, payload);
  return ref.id;
}

/** The runner calls this when the student opens the assignment — flips
 *  status to 'in_progress' and pins the session the attempt lives on,
 *  so the teacher can jump straight to the live snapshot. */
export async function markToeflPracticeAssignmentStarted(
  assignmentId: string,
  sessionId:    string,
): Promise<void> {
  await updateDoc(doc(db, COLL, assignmentId), {
    status:        'in_progress',
    fromSessionId: sessionId,
    startedAt:     serverTimestamp(),
  });
}

/** The runner calls this on completion of the LAST enabled section.
 *  overallScore is the ETS 2026 1-6 band the runner just calculated. */
export async function markToeflPracticeAssignmentCompleted(
  assignmentId: string,
  overallScore: number,
): Promise<void> {
  await updateDoc(doc(db, COLL, assignmentId), {
    status:       'completed',
    overallScore,
    completedAt:  serverTimestamp(),
  });
}

/** Teacher withdraws an assignment before the student starts (or wants
 *  to re-assign cleanly). Keeps the doc for audit — just flips status. */
export async function cancelToeflPracticeAssignment(assignmentId: string): Promise<void> {
  await updateDoc(doc(db, COLL, assignmentId), {
    status:      'cancelled',
    cancelledAt: serverTimestamp(),
  });
}

/** Hard delete — teacher's "nope, never mind". Only used for assignments
 *  the student hasn't seen yet; for in-flight ones prefer cancel(). */
export async function deleteToeflPracticeAssignment(assignmentId: string): Promise<void> {
  await deleteDoc(doc(db, COLL, assignmentId));
}
