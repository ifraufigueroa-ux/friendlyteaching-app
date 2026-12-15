// FriendlyTeaching.cl — vocab registry. Start of SRS content catalog.
// Right now a single pool (IELTS Academic, 180 items). Future waves —
// IELTS General, TOEFL, business English, Daily Practice collocations —
// slot in here without any downstream change.

import type { VocabItem } from '@/types/vocab';
import { IELTS_ACADEMIC_VOCAB } from './ielts-academic';

export const VOCAB_POOLS: Record<string, { label: string; items: VocabItem[] }> = {
  'ielts-academic': {
    label: 'IELTS Academic',
    items: IELTS_ACADEMIC_VOCAB,
  },
};

export const ALL_VOCAB_ITEMS: VocabItem[] = Object.values(VOCAB_POOLS)
  .flatMap(p => p.items);

export function findVocabItem(id: string): VocabItem | undefined {
  return ALL_VOCAB_ITEMS.find(it => it.id === id);
}

export { IELTS_ACADEMIC_VOCAB };
