// FriendlyTeaching.cl — useVocabReview hook
//
// Subscribes to vocabReviewProgress/{studentId} — a single doc whose
// `cards` field is a map of itemId → VocabCardState. One listener, one
// payload, one update per rating. Rated items are computed through the
// FSRS wrapper and persisted via setDoc merge.
//
// Choice of single doc over subcollection: 180-item pool fits
// comfortably in one document (~20 KB at steady state) and keeps the
// rating write to a single dot-path update instead of N listener
// callbacks per session.

'use client';

import { useEffect, useMemo, useState, useCallback } from 'react';
import {
  doc, onSnapshot, setDoc, serverTimestamp,
  type DocumentSnapshot, type DocumentData,
} from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { nextState, isDue } from '@/lib/vocab/fsrs';
import { ALL_VOCAB_ITEMS, findVocabItem } from '@/lib/data/vocab';
import type { VocabCardState, VocabRating, VocabItem, VocabCategory, VocabCefrLevel } from '@/types/vocab';

const COLLECTION = 'vocabReviewProgress';

interface ProgressDoc {
  cards?:   Record<string, VocabCardState>;
  updatedAt?: unknown;
}

export interface UseVocabReviewOptions {
  /** Filter the pool to one category (null = all). */
  category?: VocabCategory | null;
  /** Filter to one CEFR level (null = don't filter). Only items whose
   *  cefrLevel exactly matches survive — items without cefrLevel are
   *  kept regardless so Academic English (unlevelled) still works. */
  cefrLevel?: VocabCefrLevel | null;
  /** When present, limits the pool to items whose id starts with this
   *  prefix. Used to scope a review session to a single pool when the
   *  hook is pointed at the global ALL_VOCAB_ITEMS set. */
  poolIdPrefix?: string | null;
  /** New-item introduction rate — never introduce more than this many
   *  brand-new items per session, to protect the spaced schedule. */
  maxNewPerSession?: number;
}

export interface UseVocabReviewResult {
  loading:        boolean;
  pool:           VocabItem[];
  cards:          Record<string, VocabCardState>;
  queue:          VocabItem[];        // ordered: due first, then new
  dueCount:       number;
  newCount:       number;
  masteredCount:  number;             // state === 2 (review) with stability > 7d
  rate:           (itemId: string, rating: VocabRating) => Promise<void>;
}

export function useVocabReview(
  studentId: string | null,
  opts: UseVocabReviewOptions = {},
): UseVocabReviewResult {
  const { category = null, cefrLevel = null, poolIdPrefix = null, maxNewPerSession = 15 } = opts;

  const [cards, setCards] = useState<Record<string, VocabCardState>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!studentId) {
      setCards({});
      setLoading(false);
      return;
    }
    setLoading(true);
    const ref = doc(db, COLLECTION, studentId);
    const unsub = onSnapshot(
      ref,
      (snap: DocumentSnapshot<DocumentData>) => {
        const data = (snap.exists() ? snap.data() : {}) as ProgressDoc;
        setCards(data.cards ?? {});
        setLoading(false);
      },
      (err: Error) => {
        console.warn('[useVocabReview] listener error:', err.message);
        setLoading(false);
      },
    );
    return unsub;
  }, [studentId]);

  // Pool, successively narrowed by (optional) id prefix → category →
  // CEFR level. CEFR filter is a no-op on items that don't carry
  // cefrLevel, so Academic English (unlevelled) always survives.
  const pool = useMemo(() => {
    let out = ALL_VOCAB_ITEMS as VocabItem[];
    if (poolIdPrefix) out = out.filter(it => it.id.startsWith(poolIdPrefix));
    if (category)    out = out.filter(it => it.category === category);
    if (cefrLevel)   out = out.filter(it => !it.cefrLevel || it.cefrLevel === cefrLevel);
    return out;
  }, [category, cefrLevel, poolIdPrefix]);

  // Classify every item into due / new / future.
  const { queue, dueCount, newCount, masteredCount } = useMemo(() => {
    const now = new Date();
    const dueItems:    VocabItem[] = [];
    const newItems:    VocabItem[] = [];
    let mastered = 0;
    for (const it of pool) {
      const st = cards[it.id];
      if (!st) {
        newItems.push(it);
      } else if (isDue(st, now)) {
        dueItems.push(it);
      } else if (st.state === 2 && st.stability > 7) {
        mastered++;
      }
    }
    // Stable order per session: due items first (hardest first — lower
    // stability = more at-risk of being forgotten), then up to
    // maxNewPerSession brand-new items in catalogue order.
    dueItems.sort((a, b) => {
      const sa = cards[a.id]?.stability ?? 0;
      const sb = cards[b.id]?.stability ?? 0;
      return sa - sb;
    });
    const nextNew = newItems.slice(0, maxNewPerSession);
    return {
      queue: [...dueItems, ...nextNew],
      dueCount: dueItems.length,
      newCount: newItems.length,
      masteredCount: mastered,
    };
  }, [pool, cards, maxNewPerSession]);

  // ─── Rate ──────────────────────────────────────────────────────
  const rate = useCallback(
    async (itemId: string, rating: VocabRating) => {
      if (!studentId) return;
      // Ignore rates on unknown items (defence against stale UI).
      if (!findVocabItem(itemId)) {
        console.warn('[useVocabReview] rate() on unknown item', itemId);
        return;
      }
      const prev = cards[itemId];
      const next = nextState(prev, rating);

      // Optimistic local update so the UI advances immediately.
      setCards(c => ({ ...c, [itemId]: next }));

      const ref = doc(db, COLLECTION, studentId);
      try {
        await setDoc(
          ref,
          {
            cards: { [itemId]: next },
            updatedAt: serverTimestamp(),
          },
          { merge: true },
        );
      } catch (err) {
        // Roll back the optimistic update on failure.
        setCards(c => {
          const n = { ...c };
          if (prev) n[itemId] = prev; else delete n[itemId];
          return n;
        });
        throw err;
      }
    },
    [studentId, cards],
  );

  return { loading, pool, cards, queue, dueCount, newCount, masteredCount, rate };
}
