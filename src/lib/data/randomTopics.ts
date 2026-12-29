// FriendlyTeaching.cl — Random Topic Simulator
// Casual conversation topics with 3 follow-up questions each.
// Not exam-specific — designed as a general-purpose speaking prompt bank
// that complements Q&A Simulator (bare questions) and IELTS Cue Cards
// (exam-style bullets). Add topics freely; the runner categorises visually.
//
// Writing a card:
//  - 1st question: something concrete, easy to start with.
//    2nd: tell or explain. 3rd: compare, imagine or give an opinion.
//  - Open questions (what, how, why…). A yes/no question ends the talk.
//  - Everyone must be able to answer: no card that needs a trip, a job or a
//    partner without another way in, and nothing that asks for a painful story.
//  - Never change or reuse an id: it is how each student's progress is saved.
//  Check with: npx tsx scripts/check-random-topics.mts

export type RandomTopicCategory =
  | 'Life'
  | 'Work'
  | 'Culture'
  | 'Tech'
  | 'Society'
  | 'Fun'
  | 'Travel'
  | 'Relationships'
  | 'Gaming'
  | 'Food'
  | 'Health'
  | 'Nature'
  | 'Money';

export interface RandomTopic {
  id:        string;
  category:  RandomTopicCategory;
  emoji:     string;
  topic:     string;          // The main prompt shown big on the card
  followUps: string[];        // Exactly 3 short follow-up questions
}

export const RANDOM_TOPIC_CATEGORIES: RandomTopicCategory[] = [
  'Life', 'Work', 'Culture', 'Tech', 'Society', 'Fun', 'Travel', 'Relationships', 'Gaming',
  'Food', 'Health', 'Nature', 'Money',
];

export interface RandomTopicCategoryMeta {
  icon:     string;   // Category emoji used in chips
  gradient: string;   // Tailwind gradient classes used for the card face + back
  chipBg:   string;   // Tailwind bg class for the small filter chip when active
  chipText: string;   // Tailwind text class for the small filter chip when active
}

export const RANDOM_TOPIC_CATEGORY_META: Record<RandomTopicCategory, RandomTopicCategoryMeta> = {
  'Life':          { icon: '🌱', gradient: 'from-emerald-500 to-teal-500',   chipBg: 'bg-emerald-500',  chipText: 'text-white' },
  'Work':          { icon: '💼', gradient: 'from-amber-500 to-orange-500',   chipBg: 'bg-amber-500',    chipText: 'text-white' },
  'Culture':       { icon: '🌎', gradient: 'from-rose-500 to-pink-500',      chipBg: 'bg-rose-500',     chipText: 'text-white' },
  'Tech':          { icon: '📱', gradient: 'from-sky-500 to-blue-500',       chipBg: 'bg-sky-500',      chipText: 'text-white' },
  'Society':       { icon: '💭', gradient: 'from-indigo-500 to-violet-500',  chipBg: 'bg-indigo-500',   chipText: 'text-white' },
  'Fun':           { icon: '🎨', gradient: 'from-fuchsia-500 to-purple-500', chipBg: 'bg-fuchsia-500',  chipText: 'text-white' },
  'Travel':        { icon: '✈️', gradient: 'from-cyan-500 to-teal-500',      chipBg: 'bg-cyan-500',     chipText: 'text-white' },
  'Relationships': { icon: '👥', gradient: 'from-red-500 to-rose-500',       chipBg: 'bg-red-500',      chipText: 'text-white' },
  'Gaming':        { icon: '🎮', gradient: 'from-purple-600 to-pink-600',    chipBg: 'bg-purple-600',   chipText: 'text-white' },
  'Food':          { icon: '🍜', gradient: 'from-lime-500 to-green-600',     chipBg: 'bg-lime-600',     chipText: 'text-white' },
  'Health':        { icon: '🧘', gradient: 'from-teal-400 to-emerald-600',   chipBg: 'bg-teal-600',     chipText: 'text-white' },
  'Nature':        { icon: '🌿', gradient: 'from-green-500 to-emerald-700',  chipBg: 'bg-green-700',    chipText: 'text-white' },
  'Money':         { icon: '💰', gradient: 'from-yellow-500 to-amber-600',   chipBg: 'bg-amber-600',    chipText: 'text-white' },
};

// Illustrated flashcards (the paper deck the teacher uses in class) —
// one PNG per category, shown as the face-down art in the deck instead
// of the generic gradient + emoji. The image already carries the
// category title, illustration and FT mascot, so face-down overlays
// (TOPIC / SPEAK / "Click to reveal") are suppressed when a flashcard
// image is used. Categories missing from this map fall back to the
// gradient design.
export const RANDOM_TOPIC_CARD_IMAGE: Partial<Record<RandomTopicCategory, string>> = {
  'Culture':       '/random-topics/culture.png',
  'Life':          '/random-topics/life.png',
  'Health':        '/random-topics/health.png',
  'Relationships': '/random-topics/relationships.png',
  'Work':          '/random-topics/work.png',
  'Tech':          '/random-topics/tech.png',
  'Society':       '/random-topics/society.png',
  'Fun':           '/random-topics/fun.png',
  'Travel':        '/random-topics/travel.png',
  'Gaming':        '/random-topics/gaming.png',
  'Food':          '/random-topics/food.png',
  'Nature':        '/random-topics/nature.png',
  'Money':         '/random-topics/money.png',
};

export const RANDOM_TOPICS: RandomTopic[] = [

  // ── Life & Growing Up ────────────────────────────────────────────────
  { id: 'life-childhood-memory', category: 'Life', emoji: '🧸', topic: 'A childhood memory that makes you smile.',
    followUps: [
      'Where were you?',
      'Who was with you?',
      'Why do you still remember it?',
    ] },
  { id: 'life-influential-person', category: 'Life', emoji: '🌟', topic: 'The person who influenced you most.',
    followUps: [
      'Who are they?',
      'How did they influence you?',
      'What do you do today because of them?',
    ] },
  { id: 'life-time-you-failed', category: 'Life', emoji: '💥', topic: 'A time you failed at something.',
    followUps: [
      'What were you trying to do?',
      'What went wrong?',
      'What would you do differently now?',
    ] },
  { id: 'life-teenage-years', category: 'Life', emoji: '🎧', topic: 'You as a teenager.',
    followUps: [
      'What were you like?',
      'What music or shows did you love?',
      'What would you tell your 15-year-old self?',
    ] },
  { id: 'life-family-tradition', category: 'Life', emoji: '🕯️', topic: 'A family tradition you keep.',
    followUps: [
      'What is it and when do you do it?',
      'Where does it come from?',
      'What new tradition would you start?',
    ] },
  { id: 'life-nickname', category: 'Life', emoji: '🏷️', topic: 'A nickname you had, or one you gave someone.',
    followUps: [
      'Where did it come from?',
      'How did you or they feel about it?',
      'What makes a good nickname?',
    ] },
  { id: 'life-superstition', category: 'Life', emoji: '🍀', topic: 'A superstition you follow, or one people around you follow.',
    followUps: [
      'What is it?',
      'Where does it come from?',
      'Why do people keep doing it?',
    ] },
  { id: 'life-advice-to-younger-self', category: 'Life', emoji: '⏳', topic: 'Advice for your younger self.',
    followUps: [
      'What would you say first?',
      'Why did you need to hear it then?',
      'What advice would you not give, and why?',
    ] },
  { id: 'life-first-adult-moment', category: 'Life', emoji: '🗝️', topic: 'The moment you felt like an adult.',
    followUps: [
      'What were you doing?',
      'What changed after that?',
      'What does being an adult mean to you?',
    ] },
  { id: 'life-small-daily-ritual', category: 'Life', emoji: '☕', topic: 'A small daily ritual you love.',
    followUps: [
      'What is it?',
      'How did it start?',
      'How is your day different when you skip it?',
    ] },
  { id: 'life-turning-point', category: 'Life', emoji: '🔀', topic: 'A decision that changed your path.',
    followUps: [
      'What were your options?',
      'What made you decide?',
      'Where would you be now with the other option?',
    ] },
  { id: 'life-object-story', category: 'Life', emoji: '📦', topic: 'An object you would save from a fire.',
    followUps: [
      'What is it?',
      'What is the story behind it?',
      'What does it say about you?',
    ] },
  { id: 'life-changed-opinion', category: 'Life', emoji: '🔁', topic: 'Something you changed your mind about.',
    followUps: [
      'What did you think before?',
      'What made you change?',
      'What would make you change back?',
    ] },
  { id: 'life-brave-moment', category: 'Life', emoji: '🦁', topic: 'The bravest thing you have done.',
    followUps: [
      'What was the situation?',
      'What were you afraid of?',
      'How would you help someone else be brave?',
    ] },
  { id: 'life-neighbourhood', category: 'Life', emoji: '🏘️', topic: 'The neighbourhood where you grew up.',
    followUps: [
      'What was it like?',
      'Who do you remember from there?',
      'How has it changed?',
    ] },
  { id: 'life-ten-years', category: 'Life', emoji: '🔭', topic: 'Your life ten years from now.',
    followUps: [
      'Where are you living?',
      'What does a normal Tuesday look like?',
      'What do you need to do now to get there?',
    ] },

  // ── Work & Ambitions ─────────────────────────────────────────────────
  { id: 'work-dream-job', category: 'Work', emoji: '🚀', topic: 'Your dream job.',
    followUps: [
      'What does a normal day look like?',
      'What makes it perfect for you?',
      'What stops people from getting their dream job?',
    ] },
  { id: 'work-best-boss', category: 'Work', emoji: '👔', topic: 'The best boss or teacher you had.',
    followUps: [
      'What made them special?',
      'What did they do differently?',
      'Do you copy anything from them?',
    ] },
  { id: 'work-home-vs-office', category: 'Work', emoji: '🏠', topic: 'Working from home or in an office.',
    followUps: [
      'Which do you prefer?',
      'What are the pros and cons?',
      'How will work look in 10 years?',
    ] },
  { id: 'work-game-changing-skill', category: 'Work', emoji: '🛠️', topic: 'A skill that would change your career.',
    followUps: [
      'What skill is it?',
      'Why haven\'t you learned it yet?',
      'What is your plan to start?',
    ] },
  { id: 'work-difficult-decision', category: 'Work', emoji: '⚖️', topic: 'A hard decision at work or school.',
    followUps: [
      'What were the options?',
      'How did you decide?',
      'What would you tell someone in the same situation?',
    ] },
  { id: 'work-worst-interview', category: 'Work', emoji: '😬', topic: 'A job interview or exam that went badly.',
    followUps: [
      'What happened?',
      'How did you feel afterwards?',
      'What would you do differently?',
    ] },
  { id: 'work-side-project', category: 'Work', emoji: '🧪', topic: 'A project you would like to start.',
    followUps: [
      'What is it about?',
      'What is the first small step?',
      'What could get in the way?',
    ] },
  { id: 'work-annoying-habit', category: 'Work', emoji: '🙄', topic: 'A habit that annoys people at work or in class.',
    followUps: [
      'What is it?',
      'What is the best way to talk about it?',
      'Which of your habits might annoy others?',
    ] },
  { id: 'work-money-vs-passion', category: 'Work', emoji: '💸', topic: 'Money or passion in your job.',
    followUps: [
      'Which one matters more to you now?',
      'When is it right to choose the money?',
      'How good is the advice "do what you love"?',
    ] },
  { id: 'work-mistake-that-taught-you', category: 'Work', emoji: '🧯', topic: 'A work mistake that taught you something.',
    followUps: [
      'What happened?',
      'How did people react?',
      'What did you learn?',
    ] },
  { id: 'work-first-job', category: 'Work', emoji: '🥇', topic: 'Your first job, or the first one you want.',
    followUps: [
      'What do you do in it?',
      'What is difficult about the first weeks?',
      'What can a first job teach you?',
    ] },
  { id: 'work-meetings', category: 'Work', emoji: '📅', topic: 'Meetings that could be an email.',
    followUps: [
      'What makes a meeting useless?',
      'What does a good meeting look like?',
      'What would happen with half the meetings?',
    ] },
  { id: 'work-four-day-week', category: 'Work', emoji: '🗓️', topic: 'A four-day working week.',
    followUps: [
      'Which day would you take off?',
      'What problems could it cause?',
      'Which jobs could never do it?',
    ] },
  { id: 'work-invisible-job', category: 'Work', emoji: '🧹', topic: 'A job nobody notices until it stops.',
    followUps: [
      'Which job is it?',
      'What happens when it stops?',
      'How could we value it more?',
    ] },
  { id: 'work-teamwork', category: 'Work', emoji: '🧩', topic: 'The best team you have been part of.',
    followUps: [
      'What did you do together?',
      'What was your role?',
      'What breaks a good team?',
    ] },
  { id: 'work-explain-to-child', category: 'Work', emoji: '🧒', topic: 'Explaining what you do to a child.',
    followUps: [
      'How would you explain it?',
      'What would they find boring or fun?',
      'What do most people get wrong about it?',
    ] },

  // ── Culture & Identity ───────────────────────────────────────────────
  { id: 'culture-proud-chilean', category: 'Culture', emoji: '🇨🇱', topic: 'Something that makes you proud of Chile.',
    followUps: [
      'What is it?',
      'When did you first notice it?',
      'Do foreigners understand it?',
    ] },
  { id: 'culture-chilean-food', category: 'Culture', emoji: '🍽️', topic: 'A Chilean food every foreigner should try.',
    followUps: [
      'What is it and how does it taste?',
      'Where is the best place to eat it?',
      'What might surprise a foreigner about it?',
    ] },
  { id: 'culture-untranslatable-expression', category: 'Culture', emoji: '💬', topic: 'A Chilean expression that is hard to translate.',
    followUps: [
      'Which one do you use most?',
      'How would you explain it in English?',
      'Is there a similar expression in English?',
    ] },
  { id: 'culture-must-visit-place', category: 'Culture', emoji: '🏔️', topic: 'A place in Chile everyone should visit.',
    followUps: [
      'Where is it and why?',
      'What should visitors do there?',
      'What should they know before they go?',
    ] },
  { id: 'culture-change-about-chile', category: 'Culture', emoji: '🔄', topic: 'Something you would change about Chile.',
    followUps: [
      'What is it?',
      'How does it affect people?',
      'What would have to happen for it to change?',
    ] },
  { id: 'culture-santiago-vs-regions', category: 'Culture', emoji: '🚆', topic: 'Santiago or the regions.',
    followUps: [
      'Which do you prefer?',
      'What does each one do best?',
      'Where would you move tomorrow?',
    ] },
  { id: 'culture-chilean-humor', category: 'Culture', emoji: '😂', topic: 'What makes Chilean humor different.',
    followUps: [
      'How would you describe it?',
      'Who is the funniest person you know, and why?',
      'What jokes don\'t work with foreigners?',
    ] },
  { id: 'culture-18-de-septiembre', category: 'Culture', emoji: '🎉', topic: 'How you spend the 18 de septiembre.',
    followUps: [
      'Where do you usually spend it?',
      'Which food or drink can\'t be missing?',
      'How has the celebration changed over the years?',
    ] },
  { id: 'culture-foreign-obsession', category: 'Culture', emoji: '🎌', topic: 'A foreign culture you love.',
    followUps: [
      'Which one and how did it start?',
      'What have you learned from it?',
      'What would be hard about living there?',
    ] },
  { id: 'culture-generation-gap', category: 'Culture', emoji: '👴', topic: 'Something your parents did that your generation doesn\'t.',
    followUps: [
      'What is it?',
      'Why did it change?',
      'What will your generation be remembered for?',
    ] },
  { id: 'culture-small-talk', category: 'Culture', emoji: '🗨️', topic: 'How strangers talk to each other in your city.',
    followUps: [
      'Where do strangers start a conversation?',
      'Which topics are safe, and which are not?',
      'How is it different in other countries?',
    ] },
  { id: 'culture-time-punctuality', category: 'Culture', emoji: '⏰', topic: 'Being on time.',
    followUps: [
      'How late is "late" in your culture?',
      'When does it really matter?',
      'How do you feel when others are late?',
    ] },
  { id: 'culture-greetings', category: 'Culture', emoji: '🤗', topic: 'Kissing, hugging or shaking hands.',
    followUps: [
      'How do people greet each other where you live?',
      'When does it get awkward?',
      'How would you explain the rules to a visitor?',
    ] },
  { id: 'culture-art-that-matters', category: 'Culture', emoji: '🖼️', topic: 'A song, book or movie that explains your country.',
    followUps: [
      'Which one is it?',
      'What does it show about people there?',
      'What would a foreigner not understand?',
    ] },
  { id: 'culture-rude-or-normal', category: 'Culture', emoji: '😳', topic: 'Something normal at home that is rude in other places.',
    followUps: [
      'What is it?',
      'How did you find out?',
      'What foreign habit seems rude to you?',
    ] },
  { id: 'culture-language-identity', category: 'Culture', emoji: '🗣️', topic: 'Who you are when you speak English.',
    followUps: [
      'How does your personality change?',
      'What is hard to express in English?',
      'What do you like about yourself in English?',
    ] },

  // ── Tech & Modern Life ───────────────────────────────────────────────
  { id: 'tech-no-social-media', category: 'Tech', emoji: '📵', topic: 'A month without social media.',
    followUps: [
      'How would the first week feel?',
      'What would you miss most?',
      'What would get better in your life?',
    ] },
  { id: 'tech-ai-daily-life', category: 'Tech', emoji: '🤖', topic: 'AI in your daily life.',
    followUps: [
      'Where do you use it already?',
      'What do you not want AI to do for you?',
      'How will it change your job or studies?',
    ] },
  { id: 'tech-your-phone', category: 'Tech', emoji: '📱', topic: 'Your relationship with your phone.',
    followUps: [
      'What do you use it for most?',
      'What happens when you leave it at home?',
      'What rule would you like to follow with it?',
    ] },
  { id: 'tech-online-dating', category: 'Tech', emoji: '💘', topic: 'Online dating.',
    followUps: [
      'Why do so many people use it?',
      'What are the risks?',
      'How is it different from meeting in person?',
    ] },
  { id: 'tech-kids-screen-time', category: 'Tech', emoji: '📺', topic: 'Screen time for kids today.',
    followUps: [
      'How much is too much?',
      'What did you do for fun at their age?',
      'What rules would you set?',
    ] },
  { id: 'tech-app-cant-delete', category: 'Tech', emoji: '📲', topic: 'The app that takes most of your time.',
    followUps: [
      'Which one is it?',
      'What makes it so hard to close?',
      'What would you do with that time instead?',
    ] },
  { id: 'tech-first-computer', category: 'Tech', emoji: '💾', topic: 'Your first computer, console or phone.',
    followUps: [
      'What was it?',
      'What did you do on it?',
      'How would it feel to use it today?',
    ] },
  { id: 'tech-regret-purchase', category: 'Tech', emoji: '🧾', topic: 'A gadget you wanted and hardly used.',
    followUps: [
      'What was it?',
      'Why did you want it so much?',
      'What happened to it?',
    ] },
  { id: 'tech-privacy', category: 'Tech', emoji: '🕵️', topic: 'Apps that track everything you do.',
    followUps: [
      'How do you feel about it?',
      'What is the strangest ad you have seen?',
      'How much would you pay for more privacy?',
    ] },
  { id: 'tech-remote-friendship', category: 'Tech', emoji: '📨', topic: 'Friendships that only exist online.',
    followUps: [
      'How do they usually start?',
      'What do they have that other friendships don\'t?',
      'What could go wrong if the friends met in person?',
    ] },
  { id: 'tech-invention-uninvent', category: 'Tech', emoji: '🗑️', topic: 'An invention the world would be better without.',
    followUps: [
      'Which one is it?',
      'What would people use instead?',
      'Who would complain the most?',
    ] },
  { id: 'tech-old-way-better', category: 'Tech', emoji: '📼', topic: 'Something that was better before the internet.',
    followUps: [
      'What was it?',
      'What did we lose?',
      'How could we get some of it back?',
    ] },
  { id: 'tech-voice-messages', category: 'Tech', emoji: '🎙️', topic: 'Voice messages, texts or calls.',
    followUps: [
      'Which do you use, and with whom?',
      'How long is too long for a voice message?',
      'What do people\'s messages say about them?',
    ] },
  { id: 'tech-fake-news', category: 'Tech', emoji: '📰', topic: 'Photos and videos that are not real.',
    followUps: [
      'What is the last fake thing you saw?',
      'How can you tell what is real?',
      'Who should stop it?',
    ] },
  { id: 'tech-smart-home', category: 'Tech', emoji: '🏠', topic: 'A house that does everything for you.',
    followUps: [
      'What should it do first?',
      'What would you never let it control?',
      'What could go wrong?',
    ] },
  { id: 'tech-help-older-person', category: 'Tech', emoji: '👵', topic: 'Teaching technology to an older person.',
    followUps: [
      'What is hardest to explain?',
      'What do they do better than us?',
      'What will you find hard when you are eighty?',
    ] },

  // ── Society & Ideas ──────────────────────────────────────────────────
  { id: 'society-change-a-law', category: 'Society', emoji: '🏛️', topic: 'A law you would change in Chile.',
    followUps: [
      'Which law and how?',
      'Who would benefit most?',
      'Who would be against the change?',
    ] },
  { id: 'society-young-people-problem', category: 'Society', emoji: '🎓', topic: 'The biggest problem for young people today.',
    followUps: [
      'What is it?',
      'Was it different when you were young?',
      'What could help?',
    ] },
  { id: 'society-money-happiness', category: 'Society', emoji: '💰', topic: 'What a fair salary looks like.',
    followUps: [
      'Which jobs are paid too little?',
      'Which jobs are paid too much?',
      'How should a society decide what is fair?',
    ] },
  { id: 'society-define-success', category: 'Society', emoji: '🏆', topic: 'How you define success.',
    followUps: [
      'What does it look like for you?',
      'How has your idea changed over time?',
      'Who do you know that is really successful, and why?',
    ] },
  { id: 'society-future-planet', category: 'Society', emoji: '🌍', topic: 'The future of the planet.',
    followUps: [
      'What makes you hopeful?',
      'What frustrates you most?',
      'Who should do more: people, companies or governments?',
    ] },
  { id: 'society-education-broken', category: 'Society', emoji: '🏫', topic: 'What is wrong with schools today.',
    followUps: [
      'What would you fix first?',
      'What did school teach you that was useless?',
      'What should schools teach that they don\'t?',
    ] },
  { id: 'society-cancel-culture', category: 'Society', emoji: '🚫', topic: 'People who lose their job over something they posted.',
    followUps: [
      'When is it fair?',
      'When does it go too far?',
      'How should people be able to repair a mistake?',
    ] },
  { id: 'society-mental-health', category: 'Society', emoji: '🧠', topic: 'Things your parents\' generation didn\'t talk about.',
    followUps: [
      'What was hard to talk about?',
      'Why did people stay quiet?',
      'What do we still avoid today?',
    ] },
  { id: 'society-work-life-boundary', category: 'Society', emoji: '🛑', topic: 'Answering work messages after hours.',
    followUps: [
      'When is it OK?',
      'Whose job is it to set the limit?',
      'How do you really disconnect?',
    ] },
  { id: 'society-consumerism', category: 'Society', emoji: '🛍️', topic: 'Something you have too many of.',
    followUps: [
      'What is it?',
      'Why do you keep buying or keeping more?',
      'What would you do if you had to keep only one?',
    ] },
  { id: 'society-volunteer', category: 'Society', emoji: '🤲', topic: 'Helping people you don\'t know.',
    followUps: [
      'What kind of help makes a real difference?',
      'Why don\'t more people volunteer?',
      'Which cause would you give a year to?',
    ] },
  { id: 'society-perfect-city', category: 'Society', emoji: '🏙️', topic: 'Designing the perfect city.',
    followUps: [
      'How do people move around?',
      'What does every neighbourhood have?',
      'What would you not allow?',
    ] },
  { id: 'society-fame', category: 'Society', emoji: '🌟', topic: 'Being famous for a year.',
    followUps: [
      'What would you like to be famous for?',
      'What would you hate about it?',
      'What do famous people owe the public?',
    ] },
  { id: 'society-old-age', category: 'Society', emoji: '👴', topic: 'Getting old in your country.',
    followUps: [
      'What is life like for older people?',
      'What do they need most?',
      'How do you imagine yourself at eighty?',
    ] },
  { id: 'society-rules-nobody-follows', category: 'Society', emoji: '🚧', topic: 'A rule nobody follows.',
    followUps: [
      'What is it?',
      'Why does everyone ignore it?',
      'How would you make people follow it?',
    ] },
  { id: 'society-one-day-president', category: 'Society', emoji: '🎤', topic: 'President for one day.',
    followUps: [
      'What is the first thing you would do?',
      'Who would you ask for help?',
      'What would people say the next morning?',
    ] },

  // ── Fun & Free Time ──────────────────────────────────────────────────
  { id: 'fun-hobby-never-started', category: 'Fun', emoji: '🎯', topic: 'A hobby you want to start but haven\'t.',
    followUps: [
      'What is it?',
      'What stops you?',
      'What would the first month look like?',
    ] },
  { id: 'fun-perfect-weekend', category: 'Fun', emoji: '🌤️', topic: 'Your perfect weekend.',
    followUps: [
      'What does it look like?',
      'Who is with you?',
      'How often does it really happen?',
    ] },
  { id: 'fun-rewatchable-movie', category: 'Fun', emoji: '🎬', topic: 'A movie or show you watch again and again.',
    followUps: [
      'Which one?',
      'What do you notice each time?',
      'Who would you recommend it to?',
    ] },
  { id: 'fun-mood-music', category: 'Fun', emoji: '🎵', topic: 'Music that changes your mood.',
    followUps: [
      'What song or artist?',
      'When do you play it?',
      'What memory does it bring?',
    ] },
  { id: 'fun-book-podcast-that-changed-you', category: 'Fun', emoji: '📚', topic: 'A book or podcast that changed how you think.',
    followUps: [
      'Which one?',
      'What idea stuck with you?',
      'Who should read it or listen to it?',
    ] },
  { id: 'fun-guilty-pleasure-show', category: 'Fun', emoji: '📺', topic: 'A show you love but don\'t admit.',
    followUps: [
      'What is it?',
      'Why don\'t you admit it?',
      'What makes it so easy to watch?',
    ] },
  { id: 'fun-comfort-food-secret', category: 'Fun', emoji: '🍜', topic: 'A strange food combination you love.',
    followUps: [
      'What is it?',
      'How did you discover it?',
      'How would you convince someone to try it?',
    ] },
  { id: 'fun-danced-and-meant-it', category: 'Fun', emoji: '💃', topic: 'A party or concert you still remember.',
    followUps: [
      'Where was it and who was there?',
      'What was the best moment?',
      'What makes a party really good?',
    ] },
  { id: 'fun-nostalgia-album', category: 'Fun', emoji: '💿', topic: 'An album that reminds you of a year.',
    followUps: [
      'Which album and year?',
      'What were you doing then?',
      'How do you feel when you hear it now?',
    ] },
  { id: 'fun-hidden-talent', category: 'Fun', emoji: '🎩', topic: 'A talent few people know you have.',
    followUps: [
      'What is it?',
      'How did you discover it?',
      'When has it been useful?',
    ] },
  { id: 'fun-dinner-guests', category: 'Fun', emoji: '🍷', topic: 'Dinner with three people, alive or dead.',
    followUps: [
      'Who do you invite?',
      'What do you ask each one?',
      'What goes wrong during the dinner?',
    ] },
  { id: 'fun-board-games', category: 'Fun', emoji: '🎲', topic: 'Game night with friends or family.',
    followUps: [
      'What do you play?',
      'Who can\'t stand losing?',
      'What game would you invent?',
    ] },
  { id: 'fun-superpower', category: 'Fun', emoji: '🦸', topic: 'A small, useless superpower.',
    followUps: [
      'What is it?',
      'When would you use it?',
      'How could it cause problems?',
    ] },
  { id: 'fun-bad-movie', category: 'Fun', emoji: '🍿', topic: 'A terrible movie you enjoyed.',
    followUps: [
      'What is it about?',
      'What makes it so bad?',
      'Why was it still fun?',
    ] },
  { id: 'fun-free-day', category: 'Fun', emoji: '🛌', topic: 'A free day with no phone and no plans.',
    followUps: [
      'How does it start?',
      'What do you do in the afternoon?',
      'How do you feel at the end of it?',
    ] },
  { id: 'fun-local-plan', category: 'Fun', emoji: '📍', topic: 'The best cheap plan in your city.',
    followUps: [
      'What is it?',
      'Who would you do it with?',
      'What makes it better than an expensive one?',
    ] },

  // ── Travel & Adventure ───────────────────────────────────────────────
  { id: 'travel-unforgettable-trip', category: 'Travel', emoji: '🗺️', topic: 'A trip you will never forget.',
    followUps: [
      'Where and when?',
      'What surprised you?',
      'What would you do differently next time?',
    ] },
  { id: 'travel-alone-vs-company', category: 'Travel', emoji: '🧳', topic: 'Traveling alone or with people.',
    followUps: [
      'Which do you prefer, and why?',
      'What is the hardest part of each one?',
      'Who is your ideal travel partner?',
    ] },
  { id: 'travel-country-live-a-year', category: 'Travel', emoji: '🌐', topic: 'A country you\'d live in for a year.',
    followUps: [
      'Which country?',
      'What would be hard?',
      'What would you miss most from home?',
    ] },
  { id: 'travel-worst-travel-story', category: 'Travel', emoji: '😱', topic: 'A trip where something went wrong.',
    followUps: [
      'What happened?',
      'How did you solve it?',
      'What do you always do now because of it?',
    ] },
  { id: 'travel-what-kind-of-tourist', category: 'Travel', emoji: '🏖️', topic: 'What kind of tourist you are.',
    followUps: [
      'What do you do first in a new place?',
      'How has your travel style changed?',
      'What tourist habit annoys you?',
    ] },
  { id: 'travel-hyped-city-disappointment', category: 'Travel', emoji: '📍', topic: 'A famous place that is not as good as people say.',
    followUps: [
      'Where is it?',
      'What is the problem with it?',
      'Where would you send people instead?',
    ] },
  { id: 'travel-best-food-abroad', category: 'Travel', emoji: '🍽️', topic: 'The best thing you ate away from home.',
    followUps: [
      'Where were you and what was it?',
      'How would you describe the taste?',
      'How far would you travel to eat it again?',
    ] },
  { id: 'travel-stranger-helped', category: 'Travel', emoji: '🤲', topic: 'A time a stranger helped you.',
    followUps: [
      'What was the problem?',
      'What did they do?',
      'When did you last help a stranger?',
    ] },
  { id: 'travel-packing-style', category: 'Travel', emoji: '🎒', topic: 'How you pack for a trip.',
    followUps: [
      'When do you start packing?',
      'What do you always forget?',
      'What is the strangest thing you take?',
    ] },
  { id: 'travel-tourist-trap-worth-it', category: 'Travel', emoji: '🎪', topic: 'A very touristy place that is worth it.',
    followUps: [
      'Which one?',
      'What makes it worth it?',
      'What is the best way to visit it?',
    ] },
  { id: 'travel-road-trip', category: 'Travel', emoji: '🚗', topic: 'The perfect road trip.',
    followUps: [
      'Where does it start and end?',
      'Who is driving, and who picks the music?',
      'What do you stop for?',
    ] },
  { id: 'travel-time-machine', category: 'Travel', emoji: '⏱️', topic: 'A trip to another time.',
    followUps: [
      'Which year and place do you choose?',
      'What do you want to see?',
      'What would you be careful about?',
    ] },
  { id: 'travel-souvenir', category: 'Travel', emoji: '🧲', topic: 'What you bring back from a trip.',
    followUps: [
      'What do you usually buy?',
      'What is the best thing you ever brought home?',
      'Why do people buy souvenirs?',
    ] },
  { id: 'travel-get-lost', category: 'Travel', emoji: '🧭', topic: 'Getting lost.',
    followUps: [
      'When did it last happen to you?',
      'How did you find your way?',
      'What good things can come from getting lost?',
    ] },
  { id: 'travel-host', category: 'Travel', emoji: '🛎️', topic: 'A foreign visitor stays with you for a weekend.',
    followUps: [
      'Where do you take them first?',
      'What do you cook?',
      'What would you warn them about?',
    ] },
  { id: 'travel-slow-or-fast', category: 'Travel', emoji: '🐢', topic: 'Ten cities in ten days, or one city.',
    followUps: [
      'Which would you choose?',
      'What do you miss with each one?',
      'What makes you feel you really know a place?',
    ] },

  // ── Relationships & People ───────────────────────────────────────────
  { id: 'rel-real-friend', category: 'Relationships', emoji: '🤝', topic: 'What makes a real friend.',
    followUps: [
      'What qualities matter most?',
      'How do you know someone is a real friend?',
      'Why is it harder to make friends as an adult?',
    ] },
  { id: 'rel-conversation-that-changed-you', category: 'Relationships', emoji: '🗣️', topic: 'A conversation that changed you.',
    followUps: [
      'Who was it with?',
      'What did they say?',
      'How are you different because of it?',
    ] },
  { id: 'rel-love-at-first-sight', category: 'Relationships', emoji: '💞', topic: 'Love at first sight.',
    followUps: [
      'What do you think it really is?',
      'What matters more in the long term?',
      'What movie or story shows it well?',
    ] },
  { id: 'rel-someone-you-miss', category: 'Relationships', emoji: '💌', topic: 'Someone you would like to see more often.',
    followUps: [
      'Who is it?',
      'Why don\'t you see each other more?',
      'What would you do together?',
    ] },
  { id: 'rel-difficult-person', category: 'Relationships', emoji: '🌪️', topic: 'Dealing with difficult people.',
    followUps: [
      'What kind of person is hardest for you?',
      'What do you do to stay calm?',
      'What have difficult people taught you?',
    ] },
  { id: 'rel-family-story-late', category: 'Relationships', emoji: '🗂️', topic: 'A story your family always tells.',
    followUps: [
      'What is the story?',
      'Who tells it best?',
      'How true do you think it is?',
    ] },
  { id: 'rel-forgiveness', category: 'Relationships', emoji: '🕊️', topic: 'Saying sorry.',
    followUps: [
      'What makes a good apology?',
      'Why is it so hard for some people?',
      'When is saying sorry not enough?',
    ] },
  { id: 'rel-first-crush', category: 'Relationships', emoji: '💘', topic: 'The first person you liked at school.',
    followUps: [
      'What were they like?',
      'How did you act around them?',
      'What would you say to your younger self?',
    ] },
  { id: 'rel-hard-goodbye', category: 'Relationships', emoji: '👋', topic: 'A goodbye that was hard.',
    followUps: [
      'Who or what were you saying goodbye to?',
      'Why was it so hard?',
      'What helped you afterwards?',
    ] },
  { id: 'rel-boundary-set', category: 'Relationships', emoji: '🧱', topic: 'Saying no to people you love.',
    followUps: [
      'When is it hardest for you?',
      'How do you say it without hurting them?',
      'What happens if you never say no?',
    ] },
  { id: 'rel-family-roles', category: 'Relationships', emoji: '👨‍👩‍👧', topic: 'Your role in your family or group of friends.',
    followUps: [
      'Are you the organiser, the joker or something else?',
      'How did you get that role?',
      'What role would you like to have?',
    ] },
  { id: 'rel-good-listener', category: 'Relationships', emoji: '👂', topic: 'What makes a good listener.',
    followUps: [
      'Who listens to you best?',
      'What do bad listeners do?',
      'How could you listen better?',
    ] },
  { id: 'rel-meet-partner-family', category: 'Relationships', emoji: '🫣', topic: 'Meeting someone\'s family for the first time.',
    followUps: [
      'What are you nervous about?',
      'What should you never say?',
      'What makes a good first impression?',
    ] },
  { id: 'rel-long-distance', category: 'Relationships', emoji: '🛫', topic: 'Friends or couples who live far apart.',
    followUps: [
      'What is the hardest part?',
      'What helps them stay close?',
      'How long can it work?',
    ] },
  { id: 'rel-neighbours', category: 'Relationships', emoji: '🚪', topic: 'Good and bad neighbours.',
    followUps: [
      'What are yours like?',
      'What makes a perfect neighbour?',
      'How do you solve a problem with one?',
    ] },
  { id: 'rel-gift', category: 'Relationships', emoji: '🎁', topic: 'The best gift you gave or received.',
    followUps: [
      'What was it?',
      'Why was it so special?',
      'What do you give someone who has everything?',
    ] },

  // ── Gaming ───────────────────────────────────────────────────────────
  { id: 'gaming-first-obsession', category: 'Gaming', emoji: '🕹️', topic: 'The first game you were obsessed with.',
    followUps: [
      'What was it and how old were you?',
      'What made it so hard to stop?',
      'How would it feel to play it today?',
    ] },
  { id: 'gaming-best-multiplayer-moment', category: 'Gaming', emoji: '🎧', topic: 'A game night you still remember.',
    followUps: [
      'Which game was it, and who was there?',
      'What happened?',
      'Why is playing together different from playing alone?',
    ] },
  { id: 'gaming-rage-quit', category: 'Gaming', emoji: '💢', topic: 'The last time a game made you angry.',
    followUps: [
      'What went wrong?',
      'What did you do next?',
      'Why do people keep playing games that make them angry?',
    ] },
  { id: 'gaming-story-that-stayed', category: 'Gaming', emoji: '📖', topic: 'A game story that stayed with you.',
    followUps: [
      'Which game?',
      'What happens in the story?',
      'What can a game do that a movie can\'t?',
    ] },
  { id: 'gaming-comfort-game', category: 'Gaming', emoji: '🛋️', topic: 'Your comfort game for a bad day.',
    followUps: [
      'What is it?',
      'Why does it feel like home?',
      'When did you first play it?',
    ] },
  { id: 'gaming-character-crush', category: 'Gaming', emoji: '💖', topic: 'A game character you would like to meet.',
    followUps: [
      'Who is it, and from which game?',
      'What are they like?',
      'What would you do together for a day?',
    ] },
  { id: 'gaming-side-character-remembered', category: 'Gaming', emoji: '🗨️', topic: 'A villain you secretly liked.',
    followUps: [
      'Who was it, and from which game or movie?',
      'What did they want?',
      'What makes a good villain?',
    ] },
  { id: 'gaming-cheat-or-not', category: 'Gaming', emoji: '🃏', topic: 'Cheating in games.',
    followUps: [
      'When have you done it, or seen it?',
      'What is the difference between cheating and playing smart?',
      'What should happen to online cheaters?',
    ] },
  { id: 'gaming-console-bring-back', category: 'Gaming', emoji: '📼', topic: 'An old console or game you miss.',
    followUps: [
      'Which one?',
      'What did it get right?',
      'How much of that is just nostalgia?',
    ] },
  { id: 'gaming-outgrew', category: 'Gaming', emoji: '🚪', topic: 'A game or genre you grew out of.',
    followUps: [
      'What did you like about it?',
      'What changed: you or the games?',
      'What do you play now instead?',
    ] },
  { id: 'gaming-design-a-game', category: 'Gaming', emoji: '🧠', topic: 'A game you would create.',
    followUps: [
      'What is it about?',
      'How do you win?',
      'Who would play it?',
    ] },
  { id: 'gaming-live-in-a-game', category: 'Gaming', emoji: '🌌', topic: 'A game world you would live in.',
    followUps: [
      'Which one?',
      'What would your job be there?',
      'What would kill you first?',
    ] },
  { id: 'gaming-esports', category: 'Gaming', emoji: '🏆', topic: 'Video games as a sport.',
    followUps: [
      'What makes something a sport?',
      'What is the life of a professional player like?',
      'What would you say if your child wanted to be one?',
    ] },
  { id: 'gaming-in-game-money', category: 'Gaming', emoji: '💎', topic: 'Paying real money inside a game.',
    followUps: [
      'What do people buy?',
      'When does it become a problem?',
      'What should the rules be for kids?',
    ] },
  { id: 'gaming-learn-from-games', category: 'Gaming', emoji: '🎓', topic: 'What games can teach you.',
    followUps: [
      'What have you learned from one?',
      'How could schools use them?',
      'What can a game never teach?',
    ] },
  { id: 'gaming-non-gamer', category: 'Gaming', emoji: '🎮', topic: 'Choosing a game for someone who never plays.',
    followUps: [
      'Which game do you pick?',
      'How do you explain it to them?',
      'What would make them give up?',
    ] },

  // ── Food & Drink ─────────────────────────────────────────────────────
  { id: 'food-defend-dish', category: 'Food', emoji: '🍲', topic: 'A dish you would defend forever.',
    followUps: [
      'What is it?',
      'What do people get wrong about it?',
      'Who makes the best version?',
    ] },
  { id: 'food-weirdest', category: 'Food', emoji: '🦑', topic: 'The weirdest thing you have eaten.',
    followUps: [
      'Where were you?',
      'How did it taste?',
      'What would you never try?',
    ] },
  { id: 'food-cook-for-others', category: 'Food', emoji: '👨‍🍳', topic: 'Cooking for other people.',
    followUps: [
      'What part do you enjoy, and what stresses you?',
      'What is your safe meal?',
      'What was your worst cooking disaster?',
    ] },
  { id: 'food-comfort', category: 'Food', emoji: '🍜', topic: 'Comfort food on a bad day.',
    followUps: [
      'What is it?',
      'What memory comes with it?',
      'Why does food change how we feel?',
    ] },
  { id: 'food-trend-weird', category: 'Food', emoji: '🌈', topic: 'A food trend you don\'t understand.',
    followUps: [
      'What is it?',
      'Why is it popular?',
      'What food trend do you actually like?',
    ] },
  { id: 'food-breakfast-world', category: 'Food', emoji: '🥐', topic: 'Breakfast around the world.',
    followUps: [
      'What is a typical breakfast in your country?',
      'Which foreign breakfast would you adopt?',
      'How does your breakfast change on weekends?',
    ] },
  { id: 'food-street', category: 'Food', emoji: '🌮', topic: 'Street food.',
    followUps: [
      'What is the best street food you have had?',
      'How do you know a place is safe to eat at?',
      'What would you sell if you had a food truck?',
    ] },
  { id: 'food-restaurant-change', category: 'Food', emoji: '🍽️', topic: 'A restaurant you would recommend to anyone.',
    followUps: [
      'Where is it, and what is it like?',
      'What should people order?',
      'What ruins a restaurant for you?',
    ] },
  { id: 'food-drink-meaning', category: 'Food', emoji: '🍵', topic: 'A drink that means something to you.',
    followUps: [
      'What is it?',
      'Which person or place does it remind you of?',
      'How do you prepare it?',
    ] },
  { id: 'food-last-meal', category: 'Food', emoji: '🍰', topic: 'Your perfect dinner, with no limits.',
    followUps: [
      'What is on the table?',
      'Who is with you?',
      'Where are you eating it?',
    ] },
  { id: 'food-family-recipe', category: 'Food', emoji: '📜', topic: 'A recipe that should never be lost.',
    followUps: [
      'What dish is it?',
      'Who makes it, and how?',
      'How would you pass it on?',
    ] },
  { id: 'food-picky-eaters', category: 'Food', emoji: '🥦', topic: 'A food you hated as a child.',
    followUps: [
      'What was it?',
      'What did your family do about it?',
      'How do you feel about it now?',
    ] },
  { id: 'food-no-meat', category: 'Food', emoji: '🥗', topic: 'A week without meat.',
    followUps: [
      'What would you eat?',
      'What would be the hardest moment?',
      'Why do more people eat less meat now?',
    ] },
  { id: 'food-delivery', category: 'Food', emoji: '🛵', topic: 'Ordering food at home.',
    followUps: [
      'What do you order, and when?',
      'What is the worst order you ever received?',
      'What do we lose when we don\'t cook?',
    ] },
  { id: 'food-supermarket', category: 'Food', emoji: '🛒', topic: 'What your shopping basket says about you.',
    followUps: [
      'What is always in it?',
      'What do you buy when nobody is looking?',
      'How do you decide between two brands?',
    ] },
  { id: 'food-table-manners', category: 'Food', emoji: '🍴', topic: 'Table manners.',
    followUps: [
      'Which rules did you learn at home?',
      'What annoys you at the table?',
      'How would you explain the rules to a foreigner?',
    ] },

  // ── Health & Mind ────────────────────────────────────────────────────
  { id: 'health-habit-change', category: 'Health', emoji: '🌱', topic: 'A habit that changed your life.',
    followUps: [
      'What started the change?',
      'How long before it felt natural?',
      'What is the next habit on your list?',
    ] },
  { id: 'health-sleep', category: 'Health', emoji: '😴', topic: 'Your relationship with sleep.',
    followUps: [
      'Are you a night owl or an early bird?',
      'What ruins your sleep?',
      'What would you change about it?',
    ] },
  { id: 'health-stress', category: 'Health', emoji: '🫧', topic: 'How you deal with stress.',
    followUps: [
      'How do you notice you are stressed?',
      'What really helps you?',
      'What advice about stress is useless?',
    ] },
  { id: 'health-mental-country', category: 'Health', emoji: '🧠', topic: 'Mental health in your country.',
    followUps: [
      'How openly do people talk about it?',
      'How has that changed in the last ten years?',
      'What still needs to change?',
    ] },
  { id: 'health-exercise', category: 'Health', emoji: '🏃', topic: 'Exercise and movement.',
    followUps: [
      'How does it fit in your life?',
      'What movement makes you feel good?',
      'Why is it so hard to keep a routine?',
    ] },
  { id: 'health-burnout', category: 'Health', emoji: '🔥', topic: 'When work or study becomes too much.',
    followUps: [
      'What are the first signs?',
      'What helps people recover?',
      'What could companies or schools do about it?',
    ] },
  { id: 'health-calm-moment', category: 'Health', emoji: '🪷', topic: 'A moment of real calm.',
    followUps: [
      'Where were you?',
      'What made it special?',
      'How often do you get moments like that?',
    ] },
  { id: 'health-social-mood', category: 'Health', emoji: '📱', topic: 'Social media and your mood.',
    followUps: [
      'Which platform affects people most?',
      'How do you feel after an hour on it?',
      'What would a healthy relationship with it look like?',
    ] },
  { id: 'health-therapy', category: 'Health', emoji: '🛋️', topic: 'What people think about therapy.',
    followUps: [
      'How do people around you see it?',
      'What stops people from going?',
      'How could it be easier to get?',
    ] },
  { id: 'health-best-advice', category: 'Health', emoji: '💡', topic: 'The best health advice you got.',
    followUps: [
      'Who gave it to you?',
      'Why did it work?',
      'What popular health advice do you not believe?',
    ] },
  { id: 'health-morning-or-night', category: 'Health', emoji: '🌗', topic: 'The time of day when you work best.',
    followUps: [
      'When is it?',
      'What do you do with that time?',
      'What would your perfect schedule look like?',
    ] },
  { id: 'health-doctor-google', category: 'Health', emoji: '🔎', topic: 'Looking for symptoms on the internet.',
    followUps: [
      'What do people usually find?',
      'When is it useful?',
      'What do doctors think about it?',
    ] },
  { id: 'health-sitting', category: 'Health', emoji: '🪑', topic: 'Sitting all day.',
    followUps: [
      'How many hours do you sit?',
      'How does your body tell you?',
      'What could you change in your workspace?',
    ] },
  { id: 'health-laugh', category: 'Health', emoji: '😂', topic: 'The last time you laughed until it hurt.',
    followUps: [
      'What happened?',
      'Who were you with?',
      'How does laughing change a bad day?',
    ] },
  { id: 'health-doing-nothing', category: 'Health', emoji: '☁️', topic: 'Doing nothing.',
    followUps: [
      'What does it look like for you?',
      'Why do people feel guilty about it?',
      'When do you get your best ideas?',
    ] },
  { id: 'health-free-year', category: 'Health', emoji: '⛵', topic: 'A year off to rest and recover.',
    followUps: [
      'How would you spend the first month?',
      'What would you learn?',
      'What would be hard about going back?',
    ] },

  // ── Nature & Environment ─────────────────────────────────────────────
  { id: 'nature-place-moves', category: 'Nature', emoji: '🏔️', topic: 'A place in nature that moves you.',
    followUps: [
      'Where is it?',
      'What makes it special?',
      'When were you there last?',
    ] },
  { id: 'nature-animal-close', category: 'Nature', emoji: '🦌', topic: 'An animal moment you remember.',
    followUps: [
      'What animal was it, and where?',
      'How did you react?',
      'How did it change the way you see them?',
    ] },
  { id: 'nature-climate-life', category: 'Nature', emoji: '🌡️', topic: 'Climate change in your daily life.',
    followUps: [
      'What have you noticed around you?',
      'What have you changed in your routine?',
      'What makes you hopeful, or not?',
    ] },
  { id: 'nature-disaster', category: 'Nature', emoji: '🌊', topic: 'A natural event you lived through.',
    followUps: [
      'What happened?',
      'What detail will you never forget?',
      'How did your community react?',
    ] },
  { id: 'nature-camping', category: 'Nature', emoji: '⛺', topic: 'Camping — fun or no thanks?',
    followUps: [
      'What is the best part, and the worst?',
      'What was your worst night outdoors?',
      'What would you never go camping without?',
    ] },
  { id: 'nature-pets', category: 'Nature', emoji: '🐾', topic: 'Pets in your life.',
    followUps: [
      'What pets have you had, or wanted?',
      'What do pets teach people?',
      'Which animal should never be a pet?',
    ] },
  { id: 'nature-ocean', category: 'Nature', emoji: '🌊', topic: 'The ocean.',
    followUps: [
      'How do you feel when you are near it?',
      'What is your strongest memory of it?',
      'What scares people about the ocean?',
    ] },
  { id: 'nature-light-time', category: 'Nature', emoji: '🌅', topic: 'Sunrise or sunset?',
    followUps: [
      'Which one and why?',
      'What is the best one you have seen?',
      'When did you last stop to watch one?',
    ] },
  { id: 'nature-season-love', category: 'Nature', emoji: '🍂', topic: 'A season you love.',
    followUps: [
      'Which one?',
      'What do you do only in that season?',
      'What would you miss if it lasted all year?',
    ] },
  { id: 'nature-gardening', category: 'Nature', emoji: '🌱', topic: 'Growing plants, herbs or food.',
    followUps: [
      'What have you tried to grow?',
      'What makes it relaxing or frustrating?',
      'If you had space, what would you grow?',
    ] },
  { id: 'nature-wild-animal-city', category: 'Nature', emoji: '🦊', topic: 'Wild animals in the city.',
    followUps: [
      'Which ones have you seen?',
      'How do people react to them?',
      'How can cities and animals live together?',
    ] },
  { id: 'nature-night-sky', category: 'Nature', emoji: '🌌', topic: 'Looking at the stars.',
    followUps: [
      'Where is the best sky you have seen?',
      'What do you think about when you look up?',
      'What would you ask an astronomer?',
    ] },
  { id: 'nature-storm', category: 'Nature', emoji: '⛈️', topic: 'A storm you remember.',
    followUps: [
      'Where were you?',
      'What did you do?',
      'What do you like, or not, about storms?',
    ] },
  { id: 'nature-zoos', category: 'Nature', emoji: '🦓', topic: 'Zoos today.',
    followUps: [
      'What was your last visit like?',
      'What are they good for?',
      'What should a modern zoo look like?',
    ] },
  { id: 'nature-plastic', category: 'Nature', emoji: '♻️', topic: 'A week without plastic.',
    followUps: [
      'What would be the first problem?',
      'What could you use instead?',
      'Who should pay for the change?',
    ] },
  { id: 'nature-desert-forest', category: 'Nature', emoji: '🏜️', topic: 'Desert, forest, mountain or coast.',
    followUps: [
      'Where would you live?',
      'What would your house be like?',
      'What would you find hard there?',
    ] },

  // ── Money & Choices ──────────────────────────────────────────────────
  { id: 'money-childhood', category: 'Money', emoji: '🏦', topic: 'What you learned about money as a child.',
    followUps: [
      'Who taught you?',
      'What lesson stayed with you?',
      'What do you see differently now?',
    ] },
  { id: 'money-regret-buy', category: 'Money', emoji: '🫣', topic: 'Something you bought and didn\'t need.',
    followUps: [
      'What was it?',
      'Why did you buy it?',
      'How do you stop yourself now?',
    ] },
  { id: 'money-worth-extra', category: 'Money', emoji: '✨', topic: 'Something worth paying extra for.',
    followUps: [
      'What is it?',
      'What is the cheap version missing?',
      'What do you never pay extra for?',
    ] },
  { id: 'money-save-spend', category: 'Money', emoji: '⚖️', topic: 'Saving or spending.',
    followUps: [
      'Which side are you on?',
      'Where does that habit come from?',
      'What is worth saving for?',
    ] },
  { id: 'money-broke', category: 'Money', emoji: '🪙', topic: 'Living on very little money for a month.',
    followUps: [
      'What would you stop buying first?',
      'What would be the hardest part?',
      'What cheap plans would you still enjoy?',
    ] },
  { id: 'money-happiness', category: 'Money', emoji: '🎈', topic: 'Does money buy happiness?',
    followUps: [
      'What is your honest answer?',
      'How much is "enough" for you?',
      'What happy moment of yours cost nothing?',
    ] },
  { id: 'money-credit', category: 'Money', emoji: '💳', topic: 'Credit cards and debt.',
    followUps: [
      'When is a credit card a good idea?',
      'Why do so many people get into debt?',
      'What would you tell a 20-year-old?',
    ] },
  { id: 'money-teach-kids', category: 'Money', emoji: '🧒', topic: 'Teaching kids about money.',
    followUps: [
      'What should they learn first?',
      'How should they learn it?',
      'How much should kids know about the family\'s money?',
    ] },
  { id: 'money-free-love', category: 'Money', emoji: '🎁', topic: 'A free thing you love.',
    followUps: [
      'What is it?',
      'Why don\'t more people use it?',
      'What free thing should every city have?',
    ] },
  { id: 'money-economy-country', category: 'Money', emoji: '📉', topic: 'The economy where you live.',
    followUps: [
      'How does it affect your day?',
      'What is harder or easier than five years ago?',
      'What would you do first if you were in charge?',
    ] },
  { id: 'money-lottery', category: 'Money', emoji: '🎟️', topic: 'Winning the lottery.',
    followUps: [
      'What do you do on the first day?',
      'Who do you tell?',
      'What could go wrong?',
    ] },
  { id: 'money-lend-friends', category: 'Money', emoji: '🤝', topic: 'Lending money to a friend.',
    followUps: [
      'When would you do it?',
      'How do you ask for it back?',
      'How can it change a friendship?',
    ] },
  { id: 'money-second-hand', category: 'Money', emoji: '👕', topic: 'Buying second-hand.',
    followUps: [
      'What would you buy used?',
      'What would you never buy used?',
      'Why is it becoming more popular?',
    ] },
  { id: 'money-split-bill', category: 'Money', emoji: '🧾', topic: 'Who pays the bill?',
    followUps: [
      'How do you do it with friends?',
      'What about on a first date?',
      'What is the most awkward bill you remember?',
    ] },
  { id: 'money-tiny-business', category: 'Money', emoji: '🏪', topic: 'A small business you would open tomorrow.',
    followUps: [
      'What do you sell?',
      'Who are your first customers?',
      'What do you do if it fails?',
    ] },
  { id: 'money-tips-bargain', category: 'Money', emoji: '💬', topic: 'Tipping and asking for a discount.',
    followUps: [
      'When do you leave a tip?',
      'How do you feel about asking for a lower price?',
      'How does it work in other countries?',
    ] },

];

/** Filter the topic bank by one or more categories. `null` or an empty set
 *  returns the full bank — the "All selected" state. */
export function filterRandomTopics(
  categories: RandomTopicCategory | ReadonlySet<RandomTopicCategory> | null,
): RandomTopic[] {
  if (!categories) return RANDOM_TOPICS;
  if (typeof categories === 'string') {
    return RANDOM_TOPICS.filter(t => t.category === categories);
  }
  if (categories.size === 0) return RANDOM_TOPICS;
  return RANDOM_TOPICS.filter(t => categories.has(t.category));
}

/** Count of topics per category, in declaration order. Useful for chip labels. */
export function randomTopicCounts(): Record<RandomTopicCategory, number> {
  const counts = {} as Record<RandomTopicCategory, number>;
  RANDOM_TOPIC_CATEGORIES.forEach(c => { counts[c] = 0; });
  for (const t of RANDOM_TOPICS) counts[t.category] += 1;
  return counts;
}
