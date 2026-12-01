// FriendlyTeaching.cl — useRandomTopicProgress hook
// Tracks which Random Topic Simulator cue cards each student has
// already practiced so the teacher can resume where they left off and
// avoid repeating prompts across sessions.
'use client';

import { useEffect, useState, useCallback } from 'react';
import {
  doc, onSnapshot, setDoc, serverTimestamp,
  arrayUnion, type FieldValue, type DocumentSnapshot, type DocumentData,
} from 'firebase/firestore';
import { db } from '@/lib/firebase/config';

export interface RandomTopicProgress {
  practicedIds: string[];
  updatedAt?: unknown;        // Timestamp | FieldValue — not read on client
  sessionStartedAt?: unknown; // Timestamp | FieldValue — not read on client
}

const COLLECTION = 'randomTopicProgress';

export function useRandomTopicProgress(studentId: string | null) {
  const [practicedIds, setPracticedIds] = useState<Set<string>>(new Set());
  const [exists, setExists] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!studentId) {
      setPracticedIds(new Set());
      setExists(false);
      setLoading(false);
      return;
    }

    setLoading(true);
    const ref = doc(db, COLLECTION, studentId);
    const unsub = onSnapshot(
      ref,
      (snap: DocumentSnapshot<DocumentData>) => {
        if (snap.exists()) {
          const data = snap.data() as RandomTopicProgress;
          setPracticedIds(new Set(data.practicedIds ?? []));
          setExists(true);
        } else {
          setPracticedIds(new Set());
          setExists(false);
        }
        setLoading(false);
      },
      (err: Error) => {
        console.warn('[useRandomTopicProgress] listener error:', err.message);
        setLoading(false);
      },
    );

    return unsub;
  }, [studentId]);

  // Fire-and-forget persistence. Uses setDoc + merge:true + arrayUnion
  // so the write is safe regardless of whether the doc already exists
  // locally — kills the race where two rapid "Done" clicks on a brand
  // new student doc both see exists=false and the second setDoc
  // overwrites the first. Returns a boolean so the UI can toast on
  // failure instead of silently swallowing permission/offline errors.
  const markPracticed = useCallback(
    async (topicId: string): Promise<boolean> => {
      if (!studentId) return false;
      const ref = doc(db, COLLECTION, studentId);
      try {
        await setDoc(
          ref,
          {
            practicedIds: arrayUnion(topicId),
            updatedAt: serverTimestamp() as FieldValue,
          },
          { merge: true },
        );
        return true;
      } catch (err) {
        console.warn('[useRandomTopicProgress] markPracticed failed:', err);
        return false;
      }
    },
    [studentId],
  );

  const resetProgress = useCallback(async () => {
    if (!studentId) return;
    const ref = doc(db, COLLECTION, studentId);
    try {
      await setDoc(ref, {
        practicedIds: [],
        sessionStartedAt: serverTimestamp() as FieldValue,
        updatedAt: serverTimestamp() as FieldValue,
      });
    } catch (err) {
      console.warn('[useRandomTopicProgress] resetProgress failed:', err);
    }
  }, [studentId]);

  return { practicedIds, exists, loading, markPracticed, resetProgress };
}
