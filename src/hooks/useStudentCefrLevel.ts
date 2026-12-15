// FriendlyTeaching.cl — useStudentCefrLevel
//
// Reads the student's currentLevel out of practiceProgress/{uid}
// (same source of truth as Daily Practice + the forced-level script)
// and clamps it to the subset of CEFR levels the vocab pool actually
// carries. A0 / A1 students fall to A2; B2+ / C1 students fall to B2.
// Students without a progress doc default to A2.

'use client';

import { useEffect, useState } from 'react';
import { doc, onSnapshot, type DocumentSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import type { VocabCefrLevel } from '@/types/vocab';

const COLLECTION = 'practiceProgress';

export const VOCAB_POOL_LEVELS: VocabCefrLevel[] = ['A2', 'B1', 'B2'];

/** Clamp the Daily Practice level enum ('A0', 'A1', 'A2', 'B1', 'B2',
 *  'B2+', 'C1') down to the subset covered by the current vocab pool. */
export function clampToPoolLevel(raw: string | null | undefined): VocabCefrLevel {
  if (!raw) return 'A2';
  if (raw === 'A0' || raw === 'A1') return 'A2';
  if (raw === 'B2+' || raw === 'C1') return 'B2';
  if (raw === 'A2' || raw === 'B1' || raw === 'B2') return raw;
  return 'A2';
}

export interface UseStudentCefrLevelResult {
  /** True while the first snapshot is in flight. */
  loading:     boolean;
  /** Raw level from practiceProgress — e.g. 'A0', 'B2+', or null. */
  rawLevel:    string | null;
  /** Level clamped to the vocab pool's supported set. */
  poolLevel:   VocabCefrLevel;
  /** True when rawLevel sits outside the pool and had to be clamped. */
  wasClamped:  boolean;
}

export function useStudentCefrLevel(uid: string | null): UseStudentCefrLevelResult {
  const [rawLevel, setRawLevel] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!uid) { setRawLevel(null); setLoading(false); return; }
    setLoading(true);
    const ref = doc(db, COLLECTION, uid);
    const unsub = onSnapshot(
      ref,
      (snap: DocumentSnapshot) => {
        const data = snap.exists() ? (snap.data() as { currentLevel?: string }) : null;
        setRawLevel(data?.currentLevel ?? null);
        setLoading(false);
      },
      (err: Error) => {
        console.warn('[useStudentCefrLevel] listener error:', err.message);
        setLoading(false);
      },
    );
    return unsub;
  }, [uid]);

  const poolLevel = clampToPoolLevel(rawLevel);
  const wasClamped = !!rawLevel && rawLevel !== poolLevel;

  return { loading, rawLevel, poolLevel, wasClamped };
}
