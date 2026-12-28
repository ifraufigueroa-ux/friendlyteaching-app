// Friendlistenings® — A1 · We stopped watching the news
//
// A ~1:00 monologue. Carla tells us that her family turned off the news
// for one month. Simple, concrete, present + past of "to be".
// CEFR: A1 — present simple, past of "to be", "there is / there are",
// simple past (small set: went, had, did, said).

import type { FLLesson } from '@/types/friendlistenings';

export const lessonA1StoppedWatchingNews: FLLesson = {
  id:           'a1-stopped-watching-news',
  title:        'We stopped watching the news',
  subtitle:     'A mother tells us about a quiet experiment at home',
  level:        'A1',
  topic:        'Family · media · wellbeing',
  scenario:     'Carla and her family turned off the news for one month. She tells us what was different — and what they missed.',
  estimatedMin: 25,
  tags:         ['media', 'family', 'reflection', 'past-of-to-be'],
  createdAt:    '2026-12-18',

  cover: { accent: '#C77D5A', emoji: '📺' },

  audio: {
    speed: 0.71,
    durationSec: 49,
    speakers: [
      { id: 'carla', displayName: 'Carla', accent: 'US', gender: 'f',
        suggestedVoice: { voiceId: 'EXAVITQu4vr4xnSDxMaL', name: 'Sarah', note: 'ElevenLabs · warm soft US female — thinks out loud, A1 clear pace.' } },
    ],
    script: [
      { speakerId: 'carla', approxStartSec:  0, text: 'Last month, we did something different. We stopped watching the news. All news. No TV. No phone news. No radio news.' },
      { speakerId: 'carla', approxStartSec: 14, text: 'My husband was not sure. He said, "What if something big happens?" I said, "Our friends will tell us. Our mom will call."' },
      { speakerId: 'carla', approxStartSec: 27, text: 'The first week was hard. I was nervous. My hand wanted the phone.' },
      { speakerId: 'carla', approxStartSec: 36, text: 'But the second week, something changed. We talked more. We cooked more. My son read a book. A real book.' },
      { speakerId: 'carla', approxStartSec: 48, text: 'After one month, we talked. The news is back now. But only one hour. Only one time a day. The silence was good for us.' },
    ],
  },

  steps: [
    {
      kind: 'lead-in', title: 'Before we start', hookEmoji: '📺',
      intro: 'Today, Carla tells us about a small experiment in her family. For one month, they stopped watching the news. All the news. She tells us what happened.',
      openQuestions: [
        { id: 'li1', prompt: 'Do you watch the news every day? Where — on TV, on the phone, or on the radio?' },
        { id: 'li2', prompt: 'Is the news in your country happy or sad, in general?' },
        { id: 'li3', prompt: 'Can you stop watching the news for one month? What is the hard part for you?' },
      ],
    },
    {
      kind: 'vocab', title: 'Key vocabulary', intro: '8 simple words.',
      items: [
        { id: 'v1', word: 'the news',  pos: 'noun', translation: 'Las noticias.', example: 'We stopped watching the news.', definition: 'information about what happens in the world' },
        { id: 'v2', word: 'to stop (doing)', pos: 'verb', translation: 'Parar / dejar de (hacer algo).', example: 'We stopped watching.', definition: 'to not do something anymore' },
        { id: 'v3', word: 'different', pos: 'adjective', translation: 'Diferente.', example: 'We did something different.', soundsLike: 'DIFF-rent', definition: 'not the same' },
        { id: 'v4', word: 'sure',      pos: 'adjective', translation: 'Seguro/a (de algo).', example: 'My husband was not sure.', definition: 'with no doubt' },
        { id: 'v5', word: 'something big', pos: 'phrase', translation: 'Algo grande / importante.', example: 'What if something big happens?', definition: 'an important event' },
        { id: 'v6', word: 'hard',      pos: 'adjective', translation: 'Difícil.', example: 'The first week was hard.', definition: 'not easy' },
        { id: 'v7', word: 'silence',   pos: 'noun', translation: 'Silencio.', example: 'The silence was good for us.', soundsLike: 'SY-lence', definition: 'no sound' },
        { id: 'v8', word: 'only one hour', pos: 'phrase', translation: 'Solo una hora.', example: 'Only one hour. Only one time a day.', definition: 'not more — just one hour' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: '"To stop watching" means…',
          options: [
            { id: 'a', text: 'to watch quickly' },
            { id: 'b', text: 'to not watch anymore' },
            { id: 'c', text: 'to watch more' }
          ],
          correct: 'b', explain: 'Stop + verb-ing = not do it anymore.' },
        { kind: 'mcq', id: 'vq2', prompt: '"Different" is the opposite of…',
          options: [
            { id: 'a', text: 'happy' },
            { id: 'b', text: 'the same' },
            { id: 'c', text: 'new' }
          ],
          correct: 'b', explain: 'Different things are not the same.' },
        { kind: 'mcq', id: 'vq3', prompt: 'If you are "not sure", you…',
          options: [
            { id: 'a', text: 'know the answer' },
            { id: 'b', text: 'are very tired' },
            { id: 'c', text: 'think "maybe"' }
          ],
          correct: 'c', explain: 'Her husband is not sure. He asks "What if something big happens?"' },
      ],
    },
    {
      kind: 'prediction', title: 'What will you hear?', intro: 'Guess.',
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'How does the first week probably feel for Carla?',
          options: [
            { id: 'a', text: 'hard' },
            { id: 'b', text: 'easy' },
            { id: 'c', text: 'boring' }
          ],
          correct: 'a', explain: 'Stopping a habit is hard at first.' },
        { kind: 'mcq', id: 'p2', prompt: 'After one month, what does Carla probably decide?',
          options: [
            { id: 'a', text: 'back to the same, many hours of news' },
            { id: 'b', text: 'some news, but less' },
            { id: 'c', text: 'no news forever' }
          ],
          correct: 'b', explain: 'A middle way is the most common answer.' },
      ],
    },
    {
      kind: 'gist', title: 'Listen for the big picture',
      intro: 'One listen. Just the main idea.', listenFor: ['How long with no news', 'What was hard', 'What they decided after'],
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'How long did Carla\'s family stop the news?',
          options: [
            { id: 'a', text: 'one year' },
            { id: 'b', text: 'one week' },
            { id: 'c', text: 'one month' }
          ],
          correct: 'c', explain: 'Carla says "After one month, we talked. The news is back now."' },
        { kind: 'mcq', id: 'g2', prompt: 'What was hard for Carla?',
          options: [
            { id: 'a', text: 'no phone' },
            { id: 'b', text: 'the rain' },
            { id: 'c', text: 'the food' }
          ],
          correct: 'a', explain: 'Carla says "The first week was hard. I was nervous. My hand wanted the phone."' },
        { kind: 'true-false', id: 'g3', prompt: 'Now, Carla\'s family watches the news many hours every day.',
          correct: 'F', explain: '"Only one hour. Only one time a day."' },
      ],
      allowTranscript: false,
    },
    {
      kind: 'detail', title: 'Listen for the details', intro: 'Second listen.', allowTranscript: true,
      questions: [
        { kind: 'gap-fill', id: 'd1', sentence: 'Carla\'s husband was ___ sure about the plan.',
          answers: ['not'], hint: 'He had doubts.' },
        { kind: 'mcq', id: 'd2', prompt: 'In the second week, Carla\'s son…',
          options: [
            { id: 'a', text: 'went to the park' },
            { id: 'b', text: 'read a book' },
            { id: 'c', text: 'bought a TV' }
          ],
          correct: 'b', explain: '"My son read a book. A real book."' },
        { kind: 'true-false', id: 'd3', prompt: 'Now Carla watches the news one hour, one time a day.',
          correct: 'T', explain: 'Verbatim from the story.' },
        { kind: 'gap-fill', id: 'd4', sentence: 'The ___ was good for us.',
          answers: ['silence'], hint: 'When there is no sound.' },
        { kind: 'mcq', id: 'd5', prompt: 'What was the first week like?',
          options: [
            { id: 'a', text: 'hard for Carla' },
            { id: 'b', text: 'boring for Carla' },
            { id: 'c', text: 'easy for Carla' }
          ],
          correct: 'a', explain: '"The first week was hard. I was nervous. My hand wanted the phone."' },
        { kind: 'true-false', id: 'd6', prompt: 'In the second week, they talked more and cooked more.',
          correct: 'T', explain: '"We talked more. We cooked more."' },
      ],
    },
    {
      kind: 'language-awareness', title: 'Notice these expressions', intro: '5 A1 pieces.',
      chunks: [
        { id: 'c1', chunk: 'to stop + verb-ing', category: 'grammar-pattern', gloss: 'Dejar de + verbo.', example: 'We stopped watching the news.', notice: '"Stop" + verb-ING means to not do it anymore. NOT "stop to watch".' },
        { id: 'c2', chunk: 'to be (not) sure', category: 'collocation', gloss: '(No) estar seguro/a.', example: 'My husband was not sure.', notice: '"To be sure" / "to be not sure" — not "I no sure".' },
        { id: 'c3', chunk: 'to be good for (someone)', category: 'collocation', gloss: 'Ser bueno/a para (alguien).', example: 'The silence was good for us.', notice: '"To be good for" + person. "Water is good FOR you."' },
        { id: 'c4', chunk: 'what if + present', category: 'grammar-pattern', gloss: '¿Y si + verbo? — preguntar por una posibilidad.', example: 'What if something big happens?', notice: 'Simple A1 way to ask about a possible future thing.' },
        { id: 'c5', chunk: 'to talk more / to cook more', category: 'collocation', gloss: 'Hablar más / cocinar más.', example: 'We talked more. We cooked more.', notice: '"More" goes AFTER the verb in A1: "I sleep more", not "I more sleep".' },
      ],
    },
    {
      kind: 'controlled-practice', title: 'Guided practice', intro: 'A1 drills.',
      activities: [
        { kind: 'gap-fill', id: 'cp1', sentence: 'My dad stopped ___ coffee last year.',
          answers: ['drinking'], alts: [['having']], hint: 'Verb + -ing after "stop".' },
        { kind: 'mcq', id: 'cp2', prompt: 'Which is correct?',
          options: [
            { id: 'a', text: 'I stopped smoking.' },
            { id: 'b', text: 'I stopped to smoke.' },
            { id: 'c', text: 'I stopped smoke.' }
          ],
          correct: 'a', explain: '"Stop" + verb-ING = not do it anymore.' },
        { kind: 'gap-fill', id: 'cp3', sentence: 'Sleep is ___ for your brain.',
          answers: ['good'], hint: 'The word that goes with "for you".' },
        { kind: 'gap-fill', id: 'cp4', sentence: '___ if it rains tomorrow? We can go inside.',
          answers: ['What'], hint: 'Asking about a possible future.' },
        { kind: 'mcq', id: 'cp5', prompt: 'Before, you ran one day a week. Now you run four days. Which is correct?',
          options: [
            { id: 'a', text: 'More I run now.' },
            { id: 'b', text: 'I more run now.' },
            { id: 'c', text: 'I run more now.' }
          ],
          correct: 'c', explain: 'Verb + "more". "I RUN MORE."' },
        { kind: 'gap-fill', id: 'cp6', sentence: 'My sister is not ___ about her new job. Maybe yes, maybe no.',
          answers: ['sure'], hint: 'With doubt.' },
      ],
    },
    {
      kind: 'production', title: 'Now you',
      intro: 'Write about 40 words.',
      mode: 'writing',
      prompt: 'Write about one thing you want to stop for one week — the phone, sugar, coffee, something else. Why is it hard? Use "to stop + -ing".',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minWords: 40,
    },
  ],
};
