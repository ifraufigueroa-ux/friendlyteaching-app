// FriendlyTeaching.cl — useVocabAudios
//
// Fetches the hosted example-audio URL for a set of vocab item ids
// from vocabAudios/{itemId}. Returns a lookup map the UI uses to
// decide whether to show a 🔊 button (and which src to play).
//
// We use `getDocs` once per unique itemId set instead of a live
// onSnapshot listener because the audio URLs are immutable (one bake,
// one URL, no edits from the client). Firestore `in` clause caps at
// 30 values so we batch; most review sessions are 15 cards so most
// calls are a single batch.

'use client';

import { useEffect, useState } from 'react';
import { collection, documentId, getDocs, query, where } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';

const COLLECTION = 'vocabAudios';
const IN_CHUNK   = 30;

function chunk<T>(arr: T[], n: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += n) out.push(arr.slice(i, i + n));
  return out;
}

export function useVocabAudios(itemIds: string[]): Record<string, string> {
  // Freeze the key so unordered item-id arrays don't re-fetch on
  // every parent render.
  const key = [...new Set(itemIds)].sort().join('|');
  const [map, setMap] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!key) { setMap({}); return; }
    const ids = key.split('|').filter(Boolean);
    if (ids.length === 0) { setMap({}); return; }
    let cancelled = false;
    (async () => {
      const out: Record<string, string> = {};
      for (const slice of chunk(ids, IN_CHUNK)) {
        try {
          const q = query(collection(db, COLLECTION), where(documentId(), 'in', slice));
          const snap = await getDocs(q);
          for (const d of snap.docs) {
            const url = (d.data() as { audioUrl?: string }).audioUrl;
            if (url) out[d.id] = url;
          }
        } catch (err) {
          console.warn('[useVocabAudios] batch read failed:', (err as Error).message);
        }
      }
      if (!cancelled) setMap(out);
    })();
    return () => { cancelled = true; };
  }, [key]);

  return map;
}
