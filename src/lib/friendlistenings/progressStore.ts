// Friendlistenings® — per-student lesson progress.
//
// One doc per student + lesson at friendlisteningProgress/{uid}_{lessonId}.
// The student owns everything except `teacherFeedback` / `reviewedAt`,
// which only a teacher can write (see firestore.rules). Student saves use
// mergeFields so they never touch the teacher's fields.

import {
  collection, doc, getDoc, onSnapshot, query, serverTimestamp, setDoc, updateDoc, where,
  type DocumentData, type FirestoreError, type QueryDocumentSnapshot,
  type QuerySnapshot, type Timestamp,
} from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import type { FLAnswer } from '@/lib/friendlistenings/grading';

const COLLECTION = 'friendlisteningProgress';

/** AI feedback on a recorded answer. Scores go from 0 to 5. */
export interface FLSpeakingGrade {
  score:        number;
  rubric:       { fluency: number; content: number; languageUse: number; coverage: number };
  feedback:     string;
  strengths:    string[];
  improvements: string[];
}

export interface FLSpeaking {
  audioUrl:    string;
  storagePath: string;
  durationSec: number;
  transcript:  string;
  recordedAt:  string;   // ISO
  /** Missing until the AI has graded it (and on recordings from before). */
  grade?:      FLSpeakingGrade;
  /** Older attempts, newest first. */
  previous?:   { audioUrl: string; recordedAt: string; score: number | null }[];
}

/** What the student's client writes. */
export interface FLProgressData {
  studentId:   string;
  teacherId:   string;
  lessonId:    string;
  status:      'in_progress' | 'completed';
  stepIdx:     number;
  answers:     Record<string, FLAnswer>;
  openText:    Record<string, string>;
  speaking:    FLSpeaking | null;
  correct:     number;
  total:       number;   // questions checked so far
  available:   number;   // questions in the lesson
  attempts:    number;
  completedAt: string | null;   // ISO, first completion
}

export interface FLProgress extends FLProgressData {
  updatedAt?:       Timestamp;
  teacherFeedback?: string;
}

const progressRef = (uid: string, lessonId: string) => doc(db, COLLECTION, `${uid}_${lessonId}`);

export async function loadProgress(uid: string, lessonId: string): Promise<FLProgress | null> {
  const snap = await getDoc(progressRef(uid, lessonId));
  return snap.exists() ? (snap.data() as FLProgress) : null;
}

export async function saveProgress(data: FLProgressData): Promise<void> {
  const payload = { ...data, updatedAt: serverTimestamp() };
  await setDoc(progressRef(data.studentId, data.lessonId), payload, {
    mergeFields: Object.keys(payload),
  });
}

export async function saveTeacherFeedback(uid: string, lessonId: string, text: string): Promise<void> {
  await updateDoc(progressRef(uid, lessonId), {
    teacherFeedback: text,
    reviewedAt:      serverTimestamp(),
  });
}

export function watchTeacherProgress(
  teacherId: string,
  onRows:    (rows: FLProgress[]) => void,
  onError:   (message: string) => void,
): () => void {
  return onSnapshot(
    query(collection(db, COLLECTION), where('teacherId', '==', teacherId)),
    (snap: QuerySnapshot<DocumentData>) =>
      onRows(snap.docs.map((d: QueryDocumentSnapshot<DocumentData>) => d.data() as FLProgress)),
    (err: FirestoreError) => onError(err.message),
  );
}
