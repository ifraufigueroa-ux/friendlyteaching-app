// FriendlyTeaching.cl — loads the recorded voice of one Quick Lesson
//
// Script and timings live next to the clips (public/practice-narration/<unit>)
// so each lesson downloads only its own.
'use client';

import { useEffect, useState } from 'react';
import type { Narration } from '@/lib/practice/narration';

/** undefined while loading, null when the unit has no voice. */
export function useLessonVoice(unitId: string): Narration | null | undefined {
  const [found, setFound] = useState<{ unitId: string; voice: Narration | null }>();
  useEffect(() => {
    let alive = true;
    fetch(`/practice-narration/${unitId}/voice.json`)
      .then((r) => (r.ok ? r.json() as Promise<Narration> : null))
      .catch(() => null)
      .then((voice) => { if (alive) setFound({ unitId, voice }); });
    return () => { alive = false; };
  }, [unitId]);
  return found?.unitId === unitId ? found.voice : undefined;
}
