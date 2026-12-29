import type { Narration } from '@/lib/practice/narration';
import { A1_VERB_TO_BE } from './a1-verb-to-be';
import a1VerbToBeAudio from './a1-verb-to-be.audio.json';

/** Units with a recorded voice. The rest work as silent decks. */
export const NARRATIONS: Record<string, Narration> = {
  'a1-verb-to-be': { cues: A1_VERB_TO_BE, audio: a1VerbToBeAudio },
};
