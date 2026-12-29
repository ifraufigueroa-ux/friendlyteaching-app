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

export interface RandomTopicA2AnswerTips {
  /** CEFR grammar structures useful for THIS topic — short labels,
   *  not whole lessons. 1-3 items. Example: ["present simple",
   *  "frequency adverbs (always, usually)"]. */
  tenses:  string[];
  /** Ready-to-lift chunks the student can paste into a real answer.
   *  2-4 items. Example: ["I usually…", "My favourite part is…"]. */
  phrases: string[];
}

export interface RandomTopicA2 {
  id:        string;
  category:  RandomTopicCategory;
  level:     RandomTopicA2Level;  // 'A2' = safe anytime; 'A2+' = mild stretch; 'A2→B1' = opinion/plan bridge
  emoji:     string;
  topic:     string;              // 1 line, A2 vocabulary
  followUps: string[];            // Exactly 3 short follow-ups (≤ 6 words each for A2)
  /** Optional "?" hint attached to the card. When set, the A2 card
   *  shows a question-mark button that pops up the recommended
   *  tenses + ready-to-lift phrases for answering this topic.
   *  Written per-topic (not per follow-up) because the same grammar
   *  tends to repeat across the three follow-ups of one topic. */
  answerTips?: RandomTopicA2AnswerTips;
}

// A2 pool uses a subset of the general categories the A2 register
// supports well. Tech and Money stay with everyday things (your phone,
// shopping). Society and Culture need vocabulary beyond A2: use the
// general RTS for those.
export const A2_RANDOM_TOPIC_CATEGORIES: RandomTopicCategory[] = [
  'Life', 'Fun', 'Food', 'Travel', 'Health', 'Nature',
  'Relationships', 'Work', 'Tech', 'Money',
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
//  · Follow-ups ≤ 8 words, whole wh-questions (no loose "Why?").
//  · A2 topics stay in present simple, past simple, or "like/love/hate
//    + -ing". A2+ allows "going to" plans and short comparisons.
//  · A2→B1 topics introduce one opinion/justification move ("why…?",
//    "which is better…?") — still at a sentence level, not a
//    paragraph level.

// ─── Answer-tip presets ─────────────────────────────────────────
//
// Instead of writing `answerTips: {...}` on every topic (55 copies
// of near-identical grammar hints), we define 6 presets by the kind
// of answer the topic invites, and attach them by id-prefix lookup
// in the enrichment pass below. Each preset is short on purpose —
// the "?" popover should fit on one phone screen.

const TIPS_ROUTINE: RandomTopicA2AnswerTips = {
  tenses: ['present simple', 'frequency adverbs (always, usually, sometimes, never)'],
  phrases: ['I usually…', 'Every day I…', 'Most of the time I…', 'On weekends I…'],
};
const TIPS_PAST_EVENT: RandomTopicA2AnswerTips = {
  tenses: ['past simple (regular + irregular verbs)', 'time markers (yesterday, last week, when I was…)'],
  phrases: ['I went to…', 'We had a great time.', 'It was really…', 'I remember when…'],
};
const TIPS_PREFERENCE: RandomTopicA2AnswerTips = {
  tenses: ['like / love / hate + -ing', 'because + reason'],
  phrases: ['My favourite is…', 'I love it because…', 'I prefer X to Y.', 'I can\'t stand…'],
};
const TIPS_PLAN_WANT: RandomTopicA2AnswerTips = {
  tenses: ['"going to" for plans', '"want to" + base verb'],
  phrases: ['I\'m going to…', 'I want to try…', 'One day I\'d like to…', 'My plan is to…'],
};
const TIPS_OPINION: RandomTopicA2AnswerTips = {
  tenses: ['"I think" + reason', '"should" for mild advice'],
  phrases: ['I think it\'s important because…', 'For me, the best thing is…', 'In my opinion…', 'We should…'],
};
const TIPS_DESCRIBE_PEOPLE: RandomTopicA2AnswerTips = {
  tenses: ['present simple', 'simple adjectives (kind, funny, patient, serious)'],
  phrases: ['She / he is really…', 'We get along because…', 'What I like about them is…'],
};

// Lookup by topic id. First prefix that matches wins. Any topic
// without a match falls through with no tips (the "?" button hides).
const TIP_RULES: Array<{ ids: string[]; preset: RandomTopicA2AnswerTips }> = [
  // Past events / stories
  { ids: ['a2-life-weekend', 'a2-life-childhood-toy', 'a2-life-school', 'a2-rel-party', 'a2-rel-kind-person',
          'a2-travel-last-trip', 'a2-travel-fav-place', 'a2-travel-plane', 'a2-travel-souvenir',
          'a2-health-doctor', 'a2-rel-grandparents'],
    preset: TIPS_PAST_EVENT },
  // Plans / future / "want to"
  { ids: ['a2-life-dream-house', 'a2-fun-weekend-plan', 'a2-fun-new-hobby',
          'a2-travel-dream', 'a2-work-dream-job', 'a2-work-learn'],
    preset: TIPS_PLAN_WANT },
  // Preference / favourite / "I love… because"
  { ids: ['a2-food-fav-dish', 'a2-food-restaurant', 'a2-food-sweet', 'a2-food-dont-like', 'a2-food-snack',
          'a2-fun-hobby', 'a2-fun-music', 'a2-fun-movie', 'a2-fun-series', 'a2-fun-game', 'a2-fun-dance',
          'a2-nature-season', 'a2-nature-animal', 'a2-nature-pet',
          'a2-travel-beach-mts'],
    preset: TIPS_PREFERENCE },
  // Opinions / mild should / healthy habits
  { ids: ['a2-food-healthy', 'a2-health-stress', 'a2-nature-save'],
    preset: TIPS_OPINION },
  // People / describing family and friends
  { ids: ['a2-rel-family', 'a2-rel-best-friend', 'a2-rel-brother-sister',
          'a2-rel-meeting-people', 'a2-work-colleague'],
    preset: TIPS_DESCRIBE_PEOPLE },
  // Daily routines / present-simple descriptions (catch-all)
  { ids: ['a2-life-morning', 'a2-life-home', 'a2-life-city', 'a2-life-chores',
          'a2-food-breakfast', 'a2-food-cooking',
          'a2-health-sport', 'a2-health-sleep', 'a2-health-walking', 'a2-health-water',
          'a2-nature-weather', 'a2-nature-park',
          'a2-travel-transport',
          'a2-work-job', 'a2-work-day', 'a2-work-money'],
    preset: TIPS_ROUTINE },
];

function enrichWithTips(t: RandomTopicA2): RandomTopicA2 {
  if (t.answerTips) return t;
  const rule = TIP_RULES.find(r => r.ids.includes(t.id));
  return rule ? { ...t, answerTips: rule.preset } : t;
}

const A2_RANDOM_TOPICS_RAW: RandomTopicA2[] = [

  // ── Life · rutinas, familia, recuerdos simples ─────────────────
  { id: 'a2-life-morning',       category: 'Life', level: 'A2', emoji: '☀️', topic: 'Your morning routine.',
    followUps: ['What time do you wake up?', 'What do you do first?', 'What is different on weekends?'] },
  { id: 'a2-life-weekend',       category: 'Life', level: 'A2', emoji: '📅', topic: 'What you did last weekend.',
    followUps: ['Where did you go?', 'Who were you with?', 'What was the best part?'] },
  { id: 'a2-life-home',          category: 'Life', level: 'A2', emoji: '🏠', topic: 'Your home.',
    followUps: ['How many rooms does it have?', 'What is your favourite room?', 'What do you do there?'] },
  { id: 'a2-life-childhood-toy', category: 'Life', level: 'A2', emoji: '🧸', topic: 'A toy you had as a child.',
    followUps: ['What was it?', 'Who gave it to you?', 'How did you play with it?'] },
  { id: 'a2-life-school',        category: 'Life', level: 'A2', emoji: '📚', topic: 'Your school when you were a child.',
    followUps: ['Where was it?', 'Who was your favourite teacher?', 'What subject did you like?'] },
  { id: 'a2-life-city',          category: 'Life', level: 'A2+', emoji: '🏙️', topic: 'The city where you live.',
    followUps: ['Is it big or small?', 'What can you do there?', 'What do you like about it?'] },
  { id: 'a2-life-dream-house',   category: 'Life', level: 'A2→B1', emoji: '🏡', topic: 'Your dream house.',
    followUps: ['Where is it?', 'How many rooms does it have?', 'Why do you want it?'] },
  { id: 'a2-life-chores',        category: 'Life', level: 'A2+', emoji: '🧹', topic: 'Chores you do at home.',
    followUps: ['What do you do?', 'How often do you do it?', 'Which chore do you hate?'] },
  { id: 'a2-life-evening', category: 'Life', level: 'A2', emoji: '🌙', topic: 'Your evening at home.', answerTips: TIPS_ROUTINE,
    followUps: ['What time do you get home?', 'What do you have for dinner?', 'What do you do before bed?'] },
  { id: 'a2-life-birthday', category: 'Life', level: 'A2', emoji: '🎂', topic: 'Your last birthday.', answerTips: TIPS_PAST_EVENT,
    followUps: ['What did you do?', 'Who was with you?', 'What presents did you get?'] },
  { id: 'a2-life-favourite-day', category: 'Life', level: 'A2', emoji: '📆', topic: 'Your favourite day of the week.', answerTips: TIPS_PREFERENCE,
    followUps: ['Which day is it?', 'What do you do that day?', 'Why do you like it?'] },
  { id: 'a2-life-lost-something', category: 'Life', level: 'A2+', emoji: '🔑', topic: 'Something you lost.', answerTips: TIPS_PAST_EVENT,
    followUps: ['What did you lose?', 'Where did you look for it?', 'What happened in the end?'] },
  { id: 'a2-life-change-home', category: 'Life', level: 'A2→B1', emoji: '🛋️', topic: 'Something you want to change in your home.', answerTips: TIPS_PLAN_WANT,
    followUps: ['What is it?', 'What is the problem now?', 'What are you going to do?'] },

  // ── Relationships · familia y amigos (A2 nuclear) ───────────────
  { id: 'a2-rel-family',         category: 'Relationships', level: 'A2', emoji: '👨‍👩‍👧', topic: 'Your family.',
    followUps: ['How many people are there?', 'Who is the funniest?', 'What do you do together?'] },
  { id: 'a2-rel-best-friend',    category: 'Relationships', level: 'A2', emoji: '🤝', topic: 'Your best friend.',
    followUps: ['What is their name?', 'Where did you meet?', 'What do you do together?'] },
  { id: 'a2-rel-brother-sister', category: 'Relationships', level: 'A2', emoji: '👯', topic: 'A brother, sister or cousin.',
    followUps: ['What is their name?', 'What do they like?', 'What do you do together?'] },
  { id: 'a2-rel-grandparents',   category: 'Relationships', level: 'A2', emoji: '👵', topic: 'Your grandparents, or an older person you know.',
    followUps: ['What are their names?', 'What do you remember about them?', 'What did you do together?'] },
  { id: 'a2-rel-meeting-people', category: 'Relationships', level: 'A2+', emoji: '💬', topic: 'How you meet new people.',
    followUps: ['Where do you meet them?', 'What do you say first?', 'What is difficult about it?'] },
  { id: 'a2-rel-party',          category: 'Relationships', level: 'A2', emoji: '🎉', topic: 'A party you went to.',
    followUps: ['Whose party was it?', 'What did you eat?', 'What did you do there?'] },
  { id: 'a2-rel-kind-person',    category: 'Relationships', level: 'A2→B1', emoji: '💝', topic: 'A kind person in your life.',
    followUps: ['Who is it?', 'What did they do for you?', 'Why was it kind?'] },
  { id: 'a2-rel-neighbour', category: 'Relationships', level: 'A2', emoji: '🚪', topic: 'One of your neighbours.', answerTips: TIPS_DESCRIBE_PEOPLE,
    followUps: ['What is their name?', 'What are they like?', 'When do you see them?'] },
  { id: 'a2-rel-friend-different', category: 'Relationships', level: 'A2+', emoji: '🎭', topic: 'A friend who is very different from you.', answerTips: TIPS_DESCRIBE_PEOPLE,
    followUps: ['What are they like?', 'What are you like?', 'Why are you friends?'] },
  { id: 'a2-rel-gift', category: 'Relationships', level: 'A2', emoji: '🎁', topic: 'A present you gave to someone.', answerTips: TIPS_PAST_EVENT,
    followUps: ['Who was it for?', 'Where did you buy it?', 'What did they say?'] },
  { id: 'a2-rel-good-friend', category: 'Relationships', level: 'A2→B1', emoji: '💛', topic: 'A good friend: what do they do?', answerTips: TIPS_OPINION,
    followUps: ['What do they do for you?', 'What do they never do?', 'Which is more important: honest or funny?'] },
  { id: 'a2-rel-first-day', category: 'Relationships', level: 'A2+', emoji: '👋', topic: 'The day you met a good friend.', answerTips: TIPS_PAST_EVENT,
    followUps: ['Where were you?', 'What did you talk about?', 'What did you think of them?'] },

  // ── Food · comidas, hábitos, preferencias ───────────────────────
  { id: 'a2-food-fav-dish',      category: 'Food', level: 'A2', emoji: '🍝', topic: 'Your favourite food.',
    followUps: ['What is it?', 'Who cooks it?', 'How often do you eat it?'] },
  { id: 'a2-food-breakfast',     category: 'Food', level: 'A2', emoji: '🥞', topic: 'What you eat for breakfast.',
    followUps: ['What do you drink?', 'Is it sweet or salty?', 'What do you eat on Sundays?'] },
  { id: 'a2-food-restaurant',    category: 'Food', level: 'A2', emoji: '🍽️', topic: 'A restaurant you like.',
    followUps: ['Where is it?', 'What do you order?', 'Who do you go with?'] },
  { id: 'a2-food-cooking',       category: 'Food', level: 'A2+', emoji: '👩‍🍳', topic: 'Cooking at home.',
    followUps: ['Who cooks in your house?', 'What can you make?', 'How do you make it?'] },
  { id: 'a2-food-sweet',         category: 'Food', level: 'A2', emoji: '🍫', topic: 'Sweet things you love.',
    followUps: ['What is your favourite?', 'When do you eat it?', 'Where do you buy it?'] },
  { id: 'a2-food-dont-like',     category: 'Food', level: 'A2', emoji: '🤢', topic: 'A food you don\'t like.',
    followUps: ['What is it?', 'Why don\'t you like it?', 'What do you eat instead?'] },
  { id: 'a2-food-healthy',       category: 'Food', level: 'A2→B1', emoji: '🥗', topic: 'Eating healthy food.',
    followUps: ['What healthy food do you eat?', 'What is difficult about it?', 'Why is it important?'] },
  { id: 'a2-food-snack',         category: 'Food', level: 'A2', emoji: '🍪', topic: 'Your favourite snack.',
    followUps: ['What is it?', 'Where do you buy it?', 'When do you eat it?'] },
  { id: 'a2-food-lunch', category: 'Food', level: 'A2', emoji: '🥪', topic: 'Your lunch on a normal day.', answerTips: TIPS_ROUTINE,
    followUps: ['Where do you eat?', 'What do you eat?', 'Who do you eat with?'] },
  { id: 'a2-food-supermarket', category: 'Food', level: 'A2', emoji: '🛒', topic: 'Shopping for food.', answerTips: TIPS_ROUTINE,
    followUps: ['Where do you buy your food?', 'What do you always buy?', 'What is expensive now?'] },
  { id: 'a2-food-visitor', category: 'Food', level: 'A2+', emoji: '👩‍🍳', topic: 'A dinner for a friend.', answerTips: TIPS_PLAN_WANT,
    followUps: ['What are you going to cook?', 'What do you need to buy?', 'What is for dessert?'] },
  { id: 'a2-food-typical', category: 'Food', level: 'A2+', emoji: '🫓', topic: 'A typical food from your country.', answerTips: TIPS_ROUTINE,
    followUps: ['What is in it?', 'When do people eat it?', 'Who makes the best one?'] },
  { id: 'a2-food-home-or-out', category: 'Food', level: 'A2→B1', emoji: '🍔', topic: 'Eating at home or in a restaurant.', answerTips: TIPS_OPINION,
    followUps: ['Which do you prefer?', 'Which is better for you?', 'Why do people eat out?'] },

  // ── Fun · hobbies, música, películas ────────────────────────────
  { id: 'a2-fun-hobby',          category: 'Fun', level: 'A2', emoji: '🎨', topic: 'A hobby you have.',
    followUps: ['What is it?', 'When did you start?', 'Why do you like it?'] },
  { id: 'a2-fun-music',          category: 'Fun', level: 'A2', emoji: '🎵', topic: 'Music you listen to.',
    followUps: ['Who is your favourite singer?', 'When do you listen to music?', 'What song do you love now?'] },
  { id: 'a2-fun-movie',          category: 'Fun', level: 'A2', emoji: '🎬', topic: 'A movie you love.',
    followUps: ['What is it about?', 'Who is in it?', 'Why do you love it?'] },
  { id: 'a2-fun-series',         category: 'Fun', level: 'A2+', emoji: '📺', topic: 'A TV series you watch.',
    followUps: ['What is it called?', 'What is it about?', 'Who is your favourite character?'] },
  { id: 'a2-fun-game',           category: 'Fun', level: 'A2', emoji: '🎮', topic: 'A game you like.',
    followUps: ['What is it?', 'Who do you play with?', 'How do you play it?'] },
  { id: 'a2-fun-weekend-plan',   category: 'Fun', level: 'A2+', emoji: '🗓️', topic: 'Your plans for next weekend.',
    followUps: ['Where are you going?', 'Who are you going with?', 'What are you going to do?'] },
  { id: 'a2-fun-dance',          category: 'Fun', level: 'A2', emoji: '💃', topic: 'Dancing and parties.',
    followUps: ['Where do people dance in your city?', 'What music do you like?', 'Who dances well in your family?'] },
  { id: 'a2-fun-new-hobby',      category: 'Fun', level: 'A2→B1', emoji: '🎯', topic: 'A hobby you want to try.',
    followUps: ['What is it?', 'Why do you want to try it?', 'What do you need to start?'] },
  { id: 'a2-fun-weekend-good', category: 'Fun', level: 'A2', emoji: '🎈', topic: 'A fun day you had.', answerTips: TIPS_PAST_EVENT,
    followUps: ['Where were you?', 'What did you do?', 'What was the best moment?'] },
  { id: 'a2-fun-photo', category: 'Fun', level: 'A2', emoji: '📷', topic: 'A photo on your phone.', answerTips: TIPS_ROUTINE,
    followUps: ['Who is in it?', 'Where are you?', 'What are you doing?'] },
  { id: 'a2-fun-book', category: 'Fun', level: 'A2', emoji: '📖', topic: 'A story you like: book, movie or comic.', answerTips: TIPS_PREFERENCE,
    followUps: ['What is it called?', 'What is it about?', 'Who is in the story?'] },
  { id: 'a2-fun-free-time', category: 'Fun', level: 'A2+', emoji: '⏳', topic: 'Your free time now and before.', answerTips: TIPS_PAST_EVENT,
    followUps: ['What do you do now?', 'What did you do at ten years old?', 'Which was more fun?'] },
  { id: 'a2-fun-perfect-day', category: 'Fun', level: 'A2→B1', emoji: '🌞', topic: 'A perfect free day.', answerTips: TIPS_PLAN_WANT,
    followUps: ['Where do you want to go?', 'Who do you want to be with?', 'What do you want to eat?'] },

  // ── Travel · lugares, transporte, planes ────────────────────────
  { id: 'a2-travel-last-trip',   category: 'Travel', level: 'A2', emoji: '🧳', topic: 'A trip you took.',
    followUps: ['Where did you go?', 'Who went with you?', 'What did you do there?'] },
  { id: 'a2-travel-fav-place',   category: 'Travel', level: 'A2', emoji: '🏖️', topic: 'A place you love to visit.',
    followUps: ['Where is it?', 'When did you go?', 'Why do you like it?'] },
  { id: 'a2-travel-transport',   category: 'Travel', level: 'A2', emoji: '🚌', topic: 'How you travel in your city.',
    followUps: ['Bus, car, bike or metro?', 'How long does it take?', 'What do you do on the way?'] },
  { id: 'a2-travel-plane',       category: 'Travel', level: 'A2+', emoji: '✈️', topic: 'A long trip: by plane, bus or car.',
    followUps: ['Where did you go?', 'How long was it?', 'What did you do on the way?'] },
  { id: 'a2-travel-dream',       category: 'Travel', level: 'A2→B1', emoji: '🌍', topic: 'A country you want to visit.',
    followUps: ['Which country is it?', 'Why do you want to go?', 'What do you want to do there?'] },
  { id: 'a2-travel-beach-mts',   category: 'Travel', level: 'A2→B1', emoji: '⛰️', topic: 'Beach or mountains?',
    followUps: ['Which do you prefer?', 'Why do you prefer it?', 'What do you do there?'] },
  { id: 'a2-travel-souvenir',    category: 'Travel', level: 'A2+', emoji: '🎁', topic: 'A souvenir or a special thing you have.',
    followUps: ['What is it?', 'Where is it from?', 'Why is it special?'] },
  { id: 'a2-travel-pack', category: 'Travel', level: 'A2', emoji: '🎒', topic: 'What you take on a trip.', answerTips: TIPS_ROUTINE,
    followUps: ['What do you always take?', 'What do you forget?', 'Big bag or small bag?'] },
  { id: 'a2-travel-my-town', category: 'Travel', level: 'A2', emoji: '🗺️', topic: 'A tourist in your town.', answerTips: TIPS_ROUTINE,
    followUps: ['What can they visit?', 'Where can they eat?', 'What is the best month to come?'] },
  { id: 'a2-travel-hotel', category: 'Travel', level: 'A2+', emoji: '🏨', topic: 'A place where you slept on a trip.', answerTips: TIPS_PAST_EVENT,
    followUps: ['What was it like?', 'What did you like there?', 'What was the problem?'] },
  { id: 'a2-travel-next-holiday', category: 'Travel', level: 'A2+', emoji: '🏝️', topic: 'Your next holiday.', answerTips: TIPS_PLAN_WANT,
    followUps: ['Where are you going to go?', 'How are you going to travel?', 'What are you going to do there?'] },
  { id: 'a2-travel-city-or-country', category: 'Travel', level: 'A2→B1', emoji: '🌾', topic: 'A holiday in the city or in the country.', answerTips: TIPS_OPINION,
    followUps: ['Which do you prefer?', 'What can you do there?', 'Which is better for children?'] },

  // ── Health · deporte, sueño, hábitos ────────────────────────────
  { id: 'a2-health-sport',       category: 'Health', level: 'A2', emoji: '⚽', topic: 'A sport you do or watch.',
    followUps: ['Which sport is it?', 'How often do you do or watch it?', 'Why do you like it?'] },
  { id: 'a2-health-sleep',       category: 'Health', level: 'A2', emoji: '😴', topic: 'Your sleep.',
    followUps: ['How many hours do you sleep?', 'What time do you go to bed?', 'What helps you sleep well?'] },
  { id: 'a2-health-walking',     category: 'Health', level: 'A2', emoji: '🚶', topic: 'Walking.',
    followUps: ['Where do you walk?', 'Who do you walk with?', 'What do you see?'] },
  { id: 'a2-health-doctor',      category: 'Health', level: 'A2+', emoji: '🩺', topic: 'A day you were sick.',
    followUps: ['What was the problem?', 'What did you do?', 'Who helped you?'] },
  { id: 'a2-health-stress',      category: 'Health', level: 'A2→B1', emoji: '🧘', topic: 'What you do when you are stressed.',
    followUps: ['What relaxes you?', 'Who do you talk to?', 'What do you do first?'] },
  { id: 'a2-health-water',       category: 'Health', level: 'A2', emoji: '💧', topic: 'What you drink every day.',
    followUps: ['What do you drink in the morning?', 'How much water do you drink?', 'Which drinks are bad for you?'] },
  { id: 'a2-health-tired', category: 'Health', level: 'A2', emoji: '🥱', topic: 'A day when you are tired.', answerTips: TIPS_ROUTINE,
    followUps: ['Why are you tired?', 'What do you do?', 'What do you drink or eat?'] },
  { id: 'a2-health-good-habit', category: 'Health', level: 'A2+', emoji: '🌟', topic: 'A good habit you have.', answerTips: TIPS_ROUTINE,
    followUps: ['What is it?', 'When do you do it?', 'How do you feel after it?'] },
  { id: 'a2-health-weekend-active', category: 'Health', level: 'A2', emoji: '🚴', topic: 'Moving your body.', answerTips: TIPS_PREFERENCE,
    followUps: ['What exercise do you like?', 'Where do you do it?', 'What exercise do you hate?'] },
  { id: 'a2-health-advice', category: 'Health', level: 'A2→B1', emoji: '💡', topic: 'Advice for a friend who sleeps badly.', answerTips: TIPS_OPINION,
    followUps: ['What should they do at night?', 'What should they not drink?', 'What works for you?'] },

  // ── Nature · animales, estaciones, clima ────────────────────────
  { id: 'a2-nature-pet',         category: 'Nature', level: 'A2', emoji: '🐶', topic: 'A pet you have, had or want.',
    followUps: ['What animal is it?', 'What does it look like?', 'What does it do all day?'] },
  { id: 'a2-nature-weather',     category: 'Nature', level: 'A2', emoji: '☔', topic: 'The weather today.',
    followUps: ['Is it hot or cold?', 'What are you wearing?', 'What do you do on rainy days?'] },
  { id: 'a2-nature-season',      category: 'Nature', level: 'A2', emoji: '🍂', topic: 'Your favourite season.',
    followUps: ['Which season is it?', 'Why do you like it?', 'What do you do then?'] },
  { id: 'a2-nature-park',        category: 'Nature', level: 'A2', emoji: '🌳', topic: 'A park near your home.',
    followUps: ['What is it called?', 'What can you do there?', 'When do you go?'] },
  { id: 'a2-nature-animal',      category: 'Nature', level: 'A2+', emoji: '🦁', topic: 'Your favourite animal.',
    followUps: ['Which animal is it?', 'Where does it live?', 'What does it eat?'] },
  { id: 'a2-nature-save',        category: 'Nature', level: 'A2→B1', emoji: '🌱', topic: 'Taking care of nature.',
    followUps: ['What do you recycle at home?', 'What is difficult?', 'Why is it important?'] },
  { id: 'a2-nature-beach-day', category: 'Nature', level: 'A2', emoji: '🏖️', topic: 'A day at the beach, a lake or a river.', answerTips: TIPS_PAST_EVENT,
    followUps: ['Where was it?', 'Who did you go with?', 'What did you do in the water?'] },
  { id: 'a2-nature-plants', category: 'Nature', level: 'A2', emoji: '🪴', topic: 'Plants and flowers.', answerTips: TIPS_ROUTINE,
    followUps: ['What plants are in your home?', 'Who takes care of them?', 'What is your favourite flower?'] },
  { id: 'a2-nature-bad-weather', category: 'Nature', level: 'A2+', emoji: '🌧️', topic: 'A day with very bad weather.', answerTips: TIPS_PAST_EVENT,
    followUps: ['What was the weather like?', 'Where were you?', 'What did you do?'] },
  { id: 'a2-nature-city-animals', category: 'Nature', level: 'A2+', emoji: '🐦', topic: 'Animals you see in your city.', answerTips: TIPS_ROUTINE,
    followUps: ['Which animals do you see?', 'Where do you see them?', 'Are you afraid of any animal?'] },

  // ── Work · trabajo / estudios / futuro cercano ──────────────────
  { id: 'a2-work-job',           category: 'Work', level: 'A2', emoji: '💼', topic: 'Your job or your studies.',
    followUps: ['What do you do?', 'Where do you do it?', 'What do you like about it?'] },
  { id: 'a2-work-day',           category: 'Work', level: 'A2', emoji: '🗓️', topic: 'A normal day at work or school.',
    followUps: ['What time do you start?', 'What do you do first?', 'When do you finish?'] },
  { id: 'a2-work-dream-job',     category: 'Work', level: 'A2→B1', emoji: '🚀', topic: 'Your dream job.',
    followUps: ['What is it?', 'Why do you want it?', 'What do you need to learn?'] },
  { id: 'a2-work-colleague',     category: 'Work', level: 'A2+', emoji: '👔', topic: 'A person you work or study with.',
    followUps: ['Who is it?', 'What are they like?', 'What do you do together?'] },
  { id: 'a2-work-learn',         category: 'Work', level: 'A2→B1', emoji: '📖', topic: 'Something you want to learn.',
    followUps: ['What is it?', 'Why do you want to learn it?', 'How are you going to learn it?'] },
  { id: 'a2-work-money',         category: 'Work', level: 'A2+', emoji: '💰', topic: 'Saving money.',
    followUps: ['What are you saving for?', 'How do you save?', 'What do you spend too much on?'] },
  { id: 'a2-work-first-day', category: 'Work', level: 'A2+', emoji: '🪪', topic: 'Your first day at a job or a school.', answerTips: TIPS_PAST_EVENT,
    followUps: ['Where was it?', 'How did you feel?', 'Who helped you?'] },
  { id: 'a2-work-break', category: 'Work', level: 'A2', emoji: '☕', topic: 'Your break at work or school.', answerTips: TIPS_ROUTINE,
    followUps: ['What time is it?', 'Where do you go?', 'What do you do?'] },
  { id: 'a2-work-jobs-family', category: 'Work', level: 'A2', emoji: '🧑‍🚒', topic: 'The jobs in your family.', answerTips: TIPS_DESCRIBE_PEOPLE,
    followUps: ['Who works in your family?', 'What do they do?', 'Which job is the most difficult?'] },
  { id: 'a2-work-home-office', category: 'Work', level: 'A2→B1', emoji: '🏡', topic: 'Working or studying at home.', answerTips: TIPS_OPINION,
    followUps: ['What is good about it?', 'What is difficult about it?', 'Which do you prefer, and why?'] },

  // ── Tech · concrete, everyday only ──────────────────────────────
  { id: 'a2-tech-phone', category: 'Tech', level: 'A2', emoji: '📱', topic: 'Your phone.', answerTips: TIPS_ROUTINE,
    followUps: ['What do you use it for?', 'Which app do you use most?', 'How many hours a day?'] },
  { id: 'a2-tech-messages', category: 'Tech', level: 'A2', emoji: '💬', topic: 'Messages you send every day.', answerTips: TIPS_ROUTINE,
    followUps: ['Who do you write to?', 'Text, audio or call?', 'What do you talk about?'] },
  { id: 'a2-tech-photos-online', category: 'Tech', level: 'A2+', emoji: '🤳', topic: 'Photos on social media.', answerTips: TIPS_ROUTINE,
    followUps: ['What photos do you post?', 'Whose photos do you like?', 'What do you never post?'] },
  { id: 'a2-tech-no-phone', category: 'Tech', level: 'A2→B1', emoji: '📵', topic: 'A day without your phone.', answerTips: TIPS_OPINION,
    followUps: ['What is difficult?', 'What can you do instead?', 'Why is it good for you?'] },
  { id: 'a2-tech-problem', category: 'Tech', level: 'A2+', emoji: '🔋', topic: 'A problem with your phone or computer.', answerTips: TIPS_PAST_EVENT,
    followUps: ['What happened?', 'What did you do?', 'Who helped you?'] },

  // ── Money · concrete, everyday only ──────────────────────────────
  { id: 'a2-money-shopping', category: 'Money', level: 'A2', emoji: '🛍️', topic: 'Going shopping.', answerTips: TIPS_PREFERENCE,
    followUps: ['Where do you go?', 'What do you like buying?', 'Who do you go with?'] },
  { id: 'a2-money-last-thing', category: 'Money', level: 'A2', emoji: '🧾', topic: 'The last thing you bought.', answerTips: TIPS_PAST_EVENT,
    followUps: ['What was it?', 'How much did it cost?', 'Why did you buy it?'] },
  { id: 'a2-money-clothes', category: 'Money', level: 'A2', emoji: '👕', topic: 'Clothes you like.', answerTips: TIPS_PREFERENCE,
    followUps: ['What colours do you wear?', 'Where do you buy your clothes?', 'What do you wear to a party?'] },
  { id: 'a2-money-online', category: 'Money', level: 'A2+', emoji: '📦', topic: 'Shopping online or in a shop.', answerTips: TIPS_PREFERENCE,
    followUps: ['Which do you prefer?', 'What do you buy online?', 'What was a bad purchase?'] },
  { id: 'a2-money-hundred-dollars', category: 'Money', level: 'A2→B1', emoji: '💵', topic: 'You have one hundred dollars today.', answerTips: TIPS_PLAN_WANT,
    followUps: ['What do you want to buy?', 'Who do you want to invite?', 'How much are you going to save?'] },

];

/** The pool the UI consumes — raw list enriched with per-topic
 *  answer tips (recommended tenses + ready-to-lift phrases). */
export const A2_RANDOM_TOPICS: RandomTopicA2[] = A2_RANDOM_TOPICS_RAW.map(enrichWithTips);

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
