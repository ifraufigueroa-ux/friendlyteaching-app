// FriendlyTeaching.cl — Random Topic Simulator (A2 / A2→B1)
//
// Casual conversation topics calibrated for elementary learners
// (A2 core, with a sprinkle of A2→B1 bridge topics so the teacher can
// pull a student toward B1 without leaving the pool). Same shape as
// the general RANDOM_TOPICS bank — ONLY the follow-up phrasing and
// topic complexity change: short follow-ups, concrete prompts, no
// hypotheticals, no abstract nouns.
//
// Each topic's `level` field lets the teacher filter the pool to pure
// A2 topics (safe for anyone at elementary) or include the A2→B1
// bridge topics (opinions, plans, mild justification — stretches
// students who are close to B1).
//
// Categories reuse the general RTS palette so the card chrome and
// chip colours in the A2 runner match the general runner. Any topic
// here could in principle be filtered / recoloured by category in
// the runner — we don't need a new palette for A2.

import type { RandomTopicCategory, RandomTopicCategoryMeta } from './randomTopics';
import { RANDOM_TOPIC_CATEGORY_META } from './randomTopics';

export type RandomTopicA2Level = 'A2' | 'A2+' | 'A2→B1';

export interface RandomTopicA2 {
  id:        string;
  category:  RandomTopicCategory;
  level:     RandomTopicA2Level;  // 'A2' = safe anytime; 'A2+' = mild stretch; 'A2→B1' = opinion/plan bridge
  emoji:     string;
  topic:     string;              // 1 line, A2 vocabulary
  followUps: string[];            // Exactly 3 short follow-ups (≤ 6 words each for A2)
}

// A2 pool uses a subset of the general categories the A2 register
// supports well. Skipping Tech / Society / Money for the main pool
// since the topic vocab there is too advanced; any teacher who needs
// those can use the general RTS.
export const A2_RANDOM_TOPIC_CATEGORIES: RandomTopicCategory[] = [
  'Life', 'Fun', 'Food', 'Travel', 'Health', 'Nature',
  'Relationships', 'Work',
];

export const A2_RANDOM_TOPIC_LEVELS: RandomTopicA2Level[] = ['A2', 'A2+', 'A2→B1'];

export const A2_LEVEL_META: Record<RandomTopicA2Level, { label: string; chipBg: string; chipText: string; tag: string }> = {
  'A2':    { label: 'A2',    chipBg: 'bg-emerald-500', chipText: 'text-white', tag: 'A2 · elementary' },
  'A2+':   { label: 'A2+',   chipBg: 'bg-amber-500',   chipText: 'text-white', tag: 'A2+ · stretch' },
  'A2→B1': { label: 'A2→B1', chipBg: 'bg-sky-500',     chipText: 'text-white', tag: 'A2→B1 · bridge' },
};

/** Re-export so the A2 runner doesn't need to import from two files. */
export const A2_RANDOM_TOPIC_CATEGORY_META: Record<RandomTopicCategory, RandomTopicCategoryMeta> = RANDOM_TOPIC_CATEGORY_META;

// ─── A2 topic bank ─────────────────────────────────────────────────
// Register rules:
//  · Topic prompt ≤ 10 words, concrete, no abstract nouns.
//  · Follow-ups ≤ 6 words, close-ended wh-questions when possible.
//  · A2 topics stay in present simple, past simple, or "like/love/hate
//    + -ing". A2+ allows "going to" plans and short comparisons.
//  · A2→B1 topics introduce one opinion/justification move ("why…?",
//    "which is better…?") — still at a sentence level, not a
//    paragraph level.

export const A2_RANDOM_TOPICS: RandomTopicA2[] = [

  // ── Life · rutinas, familia, recuerdos simples ─────────────────
  { id: 'a2-life-morning',       category: 'Life', level: 'A2', emoji: '☀️', topic: 'Your morning routine.',
    followUps: ['What time do you wake up?', 'What do you eat for breakfast?', 'Do you like mornings?'] },
  { id: 'a2-life-weekend',       category: 'Life', level: 'A2', emoji: '📅', topic: 'What you did last weekend.',
    followUps: ['Where did you go?', 'Who were you with?', 'Did you have fun?'] },
  { id: 'a2-life-home',          category: 'Life', level: 'A2', emoji: '🏠', topic: 'Your home.',
    followUps: ['How many rooms?', 'What is your favourite room?', 'Who lives with you?'] },
  { id: 'a2-life-childhood-toy', category: 'Life', level: 'A2', emoji: '🧸', topic: 'A toy you had as a child.',
    followUps: ['What was it?', 'Who gave it to you?', 'Do you still have it?'] },
  { id: 'a2-life-school',        category: 'Life', level: 'A2', emoji: '📚', topic: 'Your school when you were a child.',
    followUps: ['Where was it?', 'Who was your favourite teacher?', 'What subject did you like?'] },
  { id: 'a2-life-city',          category: 'Life', level: 'A2+', emoji: '🏙️', topic: 'The city where you live.',
    followUps: ['Is it big or small?', 'What can you do there?', 'Do you like it?'] },
  { id: 'a2-life-dream-house',   category: 'Life', level: 'A2→B1', emoji: '🏡', topic: 'Your dream house.',
    followUps: ['Where is it?', 'How many rooms does it have?', 'Why do you want it?'] },
  { id: 'a2-life-chores',        category: 'Life', level: 'A2+', emoji: '🧹', topic: 'Chores you do at home.',
    followUps: ['What do you do?', 'How often?', 'Which chore do you hate?'] },

  // ── Relationships · familia y amigos (A2 nuclear) ───────────────
  { id: 'a2-rel-family',         category: 'Relationships', level: 'A2', emoji: '👨‍👩‍👧', topic: 'Your family.',
    followUps: ['How many people?', 'Who is the funniest?', 'Who do you call the most?'] },
  { id: 'a2-rel-best-friend',    category: 'Relationships', level: 'A2', emoji: '🤝', topic: 'Your best friend.',
    followUps: ['What is their name?', 'Where did you meet?', 'What do you do together?'] },
  { id: 'a2-rel-brother-sister', category: 'Relationships', level: 'A2', emoji: '👯', topic: 'A brother or sister.',
    followUps: ['Older or younger?', 'What do they like?', 'Do you argue?'] },
  { id: 'a2-rel-grandparents',   category: 'Relationships', level: 'A2', emoji: '👵', topic: 'Your grandparents.',
    followUps: ['Where do they live?', 'How often do you see them?', 'What do they cook?'] },
  { id: 'a2-rel-meeting-people', category: 'Relationships', level: 'A2+', emoji: '💬', topic: 'How you meet new people.',
    followUps: ['Where do you meet them?', 'Is it easy or hard?', 'Why?'] },
  { id: 'a2-rel-party',          category: 'Relationships', level: 'A2', emoji: '🎉', topic: 'A party you went to.',
    followUps: ['Whose party was it?', 'What did you eat?', 'Did you dance?'] },
  { id: 'a2-rel-kind-person',    category: 'Relationships', level: 'A2→B1', emoji: '💝', topic: 'A kind person in your life.',
    followUps: ['Who is it?', 'What did they do for you?', 'Why was it kind?'] },

  // ── Food · comidas, hábitos, preferencias ───────────────────────
  { id: 'a2-food-fav-dish',      category: 'Food', level: 'A2', emoji: '🍝', topic: 'Your favourite food.',
    followUps: ['What is it?', 'Who cooks it?', 'How often do you eat it?'] },
  { id: 'a2-food-breakfast',     category: 'Food', level: 'A2', emoji: '🥞', topic: 'What you eat for breakfast.',
    followUps: ['What do you drink?', 'Is it sweet or salty?', 'Do you eat it every day?'] },
  { id: 'a2-food-restaurant',    category: 'Food', level: 'A2', emoji: '🍽️', topic: 'A restaurant you like.',
    followUps: ['Where is it?', 'What do you order?', 'Who do you go with?'] },
  { id: 'a2-food-cooking',       category: 'Food', level: 'A2+', emoji: '👩‍🍳', topic: 'Cooking at home.',
    followUps: ['Do you cook?', 'What do you make?', 'Is it easy or hard?'] },
  { id: 'a2-food-sweet',         category: 'Food', level: 'A2', emoji: '🍫', topic: 'Sweet things you love.',
    followUps: ['Chocolate or candy?', 'When do you eat it?', 'Is it good for you?'] },
  { id: 'a2-food-dont-like',     category: 'Food', level: 'A2', emoji: '🤢', topic: 'A food you don\'t like.',
    followUps: ['What is it?', 'Why don\'t you like it?', 'Did you try it as a child?'] },
  { id: 'a2-food-healthy',       category: 'Food', level: 'A2→B1', emoji: '🥗', topic: 'Eating healthy.',
    followUps: ['Is it important?', 'What do you eat?', 'What is difficult about it?'] },
  { id: 'a2-food-snack',         category: 'Food', level: 'A2', emoji: '🍪', topic: 'Your favourite snack.',
    followUps: ['What is it?', 'Where do you buy it?', 'When do you eat it?'] },

  // ── Fun · hobbies, música, películas ────────────────────────────
  { id: 'a2-fun-hobby',          category: 'Fun', level: 'A2', emoji: '🎨', topic: 'A hobby you have.',
    followUps: ['What is it?', 'How long have you done it?', 'Why do you like it?'] },
  { id: 'a2-fun-music',          category: 'Fun', level: 'A2', emoji: '🎵', topic: 'Music you listen to.',
    followUps: ['Who is your favourite singer?', 'When do you listen?', 'Do you sing?'] },
  { id: 'a2-fun-movie',          category: 'Fun', level: 'A2', emoji: '🎬', topic: 'A movie you love.',
    followUps: ['What is it about?', 'Who is in it?', 'How many times have you seen it?'] },
  { id: 'a2-fun-series',         category: 'Fun', level: 'A2+', emoji: '📺', topic: 'A TV series you watch.',
    followUps: ['What is it called?', 'Who is your favourite character?', 'How many seasons?'] },
  { id: 'a2-fun-game',           category: 'Fun', level: 'A2', emoji: '🎮', topic: 'A game you like playing.',
    followUps: ['On phone or computer?', 'How often do you play?', 'Alone or with friends?'] },
  { id: 'a2-fun-weekend-plan',   category: 'Fun', level: 'A2+', emoji: '🗓️', topic: 'Your plans for next weekend.',
    followUps: ['Where are you going?', 'Who with?', 'Why?'] },
  { id: 'a2-fun-dance',          category: 'Fun', level: 'A2', emoji: '💃', topic: 'Dancing.',
    followUps: ['Do you dance?', 'What music?', 'Where?'] },
  { id: 'a2-fun-new-hobby',      category: 'Fun', level: 'A2→B1', emoji: '🎯', topic: 'A hobby you want to try.',
    followUps: ['What is it?', 'Why do you want to try it?', 'Is it difficult?'] },

  // ── Travel · lugares, transporte, planes ────────────────────────
  { id: 'a2-travel-last-trip',   category: 'Travel', level: 'A2', emoji: '🧳', topic: 'A trip you took.',
    followUps: ['Where did you go?', 'Who went with you?', 'What did you do there?'] },
  { id: 'a2-travel-fav-place',   category: 'Travel', level: 'A2', emoji: '🏖️', topic: 'A place you love to visit.',
    followUps: ['Where is it?', 'When did you go?', 'Why do you like it?'] },
  { id: 'a2-travel-transport',   category: 'Travel', level: 'A2', emoji: '🚌', topic: 'How you travel in your city.',
    followUps: ['Bus, car, or metro?', 'How long does it take?', 'Do you like it?'] },
  { id: 'a2-travel-plane',       category: 'Travel', level: 'A2+', emoji: '✈️', topic: 'A plane trip.',
    followUps: ['Where did you fly?', 'Was it a long flight?', 'Did you sleep?'] },
  { id: 'a2-travel-dream',       category: 'Travel', level: 'A2→B1', emoji: '🌍', topic: 'A country you want to visit.',
    followUps: ['Which country?', 'Why do you want to go?', 'What will you do there?'] },
  { id: 'a2-travel-beach-mts',   category: 'Travel', level: 'A2→B1', emoji: '⛰️', topic: 'Beach or mountains?',
    followUps: ['Which do you prefer?', 'Why?', 'When did you go last?'] },
  { id: 'a2-travel-souvenir',    category: 'Travel', level: 'A2+', emoji: '🎁', topic: 'A souvenir you have.',
    followUps: ['What is it?', 'Where is it from?', 'Who gave it to you?'] },

  // ── Health · deporte, sueño, hábitos ────────────────────────────
  { id: 'a2-health-sport',       category: 'Health', level: 'A2', emoji: '⚽', topic: 'A sport you do or watch.',
    followUps: ['Which sport?', 'How often?', 'Alone or with others?'] },
  { id: 'a2-health-sleep',       category: 'Health', level: 'A2', emoji: '😴', topic: 'Your sleep.',
    followUps: ['How many hours?', 'Do you sleep well?', 'What time do you go to bed?'] },
  { id: 'a2-health-walking',     category: 'Health', level: 'A2', emoji: '🚶', topic: 'Walking.',
    followUps: ['Do you walk every day?', 'Where do you walk?', 'Is it good for you?'] },
  { id: 'a2-health-doctor',      category: 'Health', level: 'A2+', emoji: '🩺', topic: 'The last time you went to the doctor.',
    followUps: ['Why did you go?', 'Was it a long visit?', 'How did you feel after?'] },
  { id: 'a2-health-stress',      category: 'Health', level: 'A2→B1', emoji: '🧘', topic: 'What you do when you are stressed.',
    followUps: ['What relaxes you?', 'Who do you talk to?', 'Does it help?'] },
  { id: 'a2-health-water',       category: 'Health', level: 'A2', emoji: '💧', topic: 'Drinking water.',
    followUps: ['How much do you drink?', 'Hot or cold?', 'Is it important?'] },

  // ── Nature · animales, estaciones, clima ────────────────────────
  { id: 'a2-nature-pet',         category: 'Nature', level: 'A2', emoji: '🐶', topic: 'A pet you have or had.',
    followUps: ['What animal?', 'What is its name?', 'What does it like?'] },
  { id: 'a2-nature-weather',     category: 'Nature', level: 'A2', emoji: '☔', topic: 'The weather today.',
    followUps: ['Is it hot or cold?', 'Do you like it?', 'What are you wearing?'] },
  { id: 'a2-nature-season',      category: 'Nature', level: 'A2', emoji: '🍂', topic: 'Your favourite season.',
    followUps: ['Which season?', 'Why?', 'What do you do then?'] },
  { id: 'a2-nature-park',        category: 'Nature', level: 'A2', emoji: '🌳', topic: 'A park near your home.',
    followUps: ['What is it called?', 'What can you do there?', 'When do you go?'] },
  { id: 'a2-nature-animal',      category: 'Nature', level: 'A2+', emoji: '🦁', topic: 'Your favourite animal.',
    followUps: ['Which animal?', 'Where does it live?', 'Have you seen one?'] },
  { id: 'a2-nature-save',        category: 'Nature', level: 'A2→B1', emoji: '🌱', topic: 'Taking care of nature.',
    followUps: ['What do you do?', 'Is it easy?', 'Why is it important?'] },

  // ── Work · trabajo / estudios / futuro cercano ──────────────────
  { id: 'a2-work-job',           category: 'Work', level: 'A2', emoji: '💼', topic: 'Your job or your studies.',
    followUps: ['What do you do?', 'Where?', 'Do you like it?'] },
  { id: 'a2-work-day',           category: 'Work', level: 'A2', emoji: '🗓️', topic: 'A normal day at work or school.',
    followUps: ['What time do you start?', 'What do you do first?', 'When do you finish?'] },
  { id: 'a2-work-dream-job',     category: 'Work', level: 'A2→B1', emoji: '🚀', topic: 'Your dream job.',
    followUps: ['What is it?', 'Why do you want it?', 'What do you need to learn?'] },
  { id: 'a2-work-colleague',     category: 'Work', level: 'A2+', emoji: '👔', topic: 'A person you work or study with.',
    followUps: ['Who is it?', 'What do you do together?', 'Is it fun?'] },
  { id: 'a2-work-learn',         category: 'Work', level: 'A2→B1', emoji: '📖', topic: 'Something you want to learn.',
    followUps: ['What is it?', 'Why?', 'How will you learn it?'] },
  { id: 'a2-work-money',         category: 'Work', level: 'A2+', emoji: '💰', topic: 'Saving money.',
    followUps: ['Do you save?', 'What for?', 'Is it easy?'] },

];

/** Filter the A2 bank by one or more categories AND one or more levels.
 *  Empty / null sets return "all". */
export function filterA2RandomTopics(
  categories: ReadonlySet<RandomTopicCategory> | null,
  levels:     ReadonlySet<RandomTopicA2Level>  | null,
): RandomTopicA2[] {
  return A2_RANDOM_TOPICS.filter((t) => {
    if (categories && categories.size > 0 && !categories.has(t.category)) return false;
    if (levels     && levels.size     > 0 && !levels.has(t.level))        return false;
    return true;
  });
}

export function a2RandomTopicCounts(): Record<RandomTopicCategory, number> {
  const counts = {} as Record<RandomTopicCategory, number>;
  A2_RANDOM_TOPIC_CATEGORIES.forEach((c) => { counts[c] = 0; });
  for (const t of A2_RANDOM_TOPICS) counts[t.category] += 1;
  return counts;
}

export function a2RandomTopicLevelCounts(): Record<RandomTopicA2Level, number> {
  const counts = { 'A2': 0, 'A2+': 0, 'A2→B1': 0 } as Record<RandomTopicA2Level, number>;
  for (const t of A2_RANDOM_TOPICS) counts[t.level] += 1;
  return counts;
}
