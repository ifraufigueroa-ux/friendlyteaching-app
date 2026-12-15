// FriendlyTeaching.cl — vocab registry. Start of SRS content catalog.
// Right now a single pool (IELTS Academic, 180 items). Future waves —
// IELTS General, TOEFL, business English, Daily Practice collocations —
// slot in here without any downstream change.

import type { VocabItem, VocabCategory } from '@/types/vocab';
import { IELTS_ACADEMIC_VOCAB } from './ielts-academic';
import { GENERAL_ENGLISH_VOCAB } from './general-english';

export type VocabPoolId = 'ielts-academic' | 'general-english';

export interface VocabPool {
  id:          VocabPoolId;
  label:       string;              // "IELTS Academic"
  tagline:     string;              // one-line pitch on the pool picker
  emoji:       string;
  accent:      string;              // hex
  items:       VocabItem[];
}

export const VOCAB_POOLS: Record<VocabPoolId, VocabPool> = {
  'general-english': {
    id:      'general-english',
    label:   'General English',
    tagline: 'Phrasal verbs, everyday adjectives and natural idioms — the vocab that makes you sound fluent in real conversation.',
    emoji:   '🗣️',
    accent:  '#F4A261',
    items:   GENERAL_ENGLISH_VOCAB,
  },
  'ielts-academic': {
    id:      'ielts-academic',
    label:   'Academic English',
    tagline: 'Linking adverbs, subordinators, academic collocations and sentence openers — the advanced register moves for Writing and Speaking.',
    emoji:   '📘',
    accent:  '#845ec2',
    items:   IELTS_ACADEMIC_VOCAB,
  },
};

export const POOL_IDS: VocabPoolId[] = ['general-english', 'ielts-academic'];

export const ALL_VOCAB_ITEMS: VocabItem[] = POOL_IDS.flatMap(id => VOCAB_POOLS[id].items);

export function findVocabItem(id: string): VocabItem | undefined {
  return ALL_VOCAB_ITEMS.find(it => it.id === id);
}

/** Returns the categories actually present in a pool, in canonical
 *  catalogue order (preserves the author's intended sequence). */
export function categoriesInPool(poolId: VocabPoolId): VocabCategory[] {
  const seen = new Set<VocabCategory>();
  const out: VocabCategory[] = [];
  for (const it of VOCAB_POOLS[poolId].items) {
    if (!seen.has(it.category)) {
      seen.add(it.category);
      out.push(it.category);
    }
  }
  return out;
}

export { IELTS_ACADEMIC_VOCAB, GENERAL_ENGLISH_VOCAB };
