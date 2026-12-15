// FriendlyTeaching.cl — useStudentExtraFeatures
//
// Subscribes to studentExtraFeatures/{uid} and exposes:
//   · enabled     — Set<string> of feature ids the teacher turned on
//   · loading     — true until first snapshot arrives
//   · setEnabled  — teacher-side setter (single toggle). Writes the full
//                   enabled array back so rules can validate; uses
//                   arrayUnion / arrayRemove under the hood would be
//                   racier, so we just rewrite the slice.
//
// Shape of the Firestore doc:
//   { enabled: string[], updatedAt: Timestamp, updatedBy: string }

'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  doc, onSnapshot, setDoc, serverTimestamp,
  type DocumentSnapshot, type DocumentData, type FirestoreError,
} from 'firebase/firestore';
import { db } from '@/lib/firebase/config';

const COLLECTION = 'studentExtraFeatures';

interface ExtraFeaturesDoc {
  enabled?:   string[];
  updatedAt?: unknown;
  updatedBy?: string;
}

export interface UseStudentExtraFeaturesResult {
  loading:    boolean;
  enabled:    Set<string>;
  isEnabled:  (featureId: string) => boolean;
  /** Teacher-side writer. Pass the signed-in teacher's uid as `actorUid`
   *  so the Firestore doc keeps an audit trail. */
  setEnabled: (featureId: string, enabled: boolean, actorUid: string) => Promise<void>;
}

export function useStudentExtraFeatures(studentId: string | null): UseStudentExtraFeaturesResult {
  const [enabledArr, setEnabledArr] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!studentId) {
      setEnabledArr([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    const ref = doc(db, COLLECTION, studentId);
    const unsub = onSnapshot(
      ref,
      (snap: DocumentSnapshot<DocumentData>) => {
        const data = (snap.exists() ? snap.data() : {}) as ExtraFeaturesDoc;
        setEnabledArr(Array.isArray(data.enabled) ? data.enabled : []);
        setLoading(false);
      },
      (err: FirestoreError) => {
        // Reads are allowed for owner + teacher; a permission error here
        // just means the viewer can't see this student's features. Fall
        // through as "nothing enabled" so the sidebar still renders.
        console.warn('[useStudentExtraFeatures] listener error:', err.message);
        setEnabledArr([]);
        setLoading(false);
      },
    );
    return unsub;
  }, [studentId]);

  const enabled = useMemo(() => new Set(enabledArr), [enabledArr]);

  const isEnabled = useCallback((featureId: string) => enabled.has(featureId), [enabled]);

  const setEnabledFn = useCallback(
    async (featureId: string, enable: boolean, actorUid: string) => {
      if (!studentId) throw new Error('setEnabled called without a studentId');
      const next = new Set(enabledArr);
      if (enable) next.add(featureId);
      else next.delete(featureId);
      // Optimistic local update so the toggle UI advances instantly.
      setEnabledArr([...next]);
      const ref = doc(db, COLLECTION, studentId);
      try {
        await setDoc(
          ref,
          {
            enabled:   [...next],
            updatedAt: serverTimestamp(),
            updatedBy: actorUid,
          },
          { merge: true },
        );
      } catch (err) {
        // Roll back if the write failed.
        setEnabledArr(enabledArr);
        throw err;
      }
    },
    [studentId, enabledArr],
  );

  return { loading, enabled, isEnabled, setEnabled: setEnabledFn };
}
