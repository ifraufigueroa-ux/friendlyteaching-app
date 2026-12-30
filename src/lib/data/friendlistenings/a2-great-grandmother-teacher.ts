// Friendlistenings® — A2 · My great-grandmother was a teacher
//
// A ~1:30 monologue. Mariana tells us about her great-grandmother, who
// taught in a small country school in the 1950s. Past simple + used to,
// simple comparisons (bigger / smaller), "every day" / "always".

import type { FLLesson } from '@/types/friendlistenings';

export const lessonA2GreatGrandmotherTeacher: FLLesson = {
  id:           'a2-great-grandmother-teacher',
  title:        'My great-grandmother was a teacher',
  subtitle:     "A woman remembers her great-grandmother's country school",
  level:        'A2',
  topic:        'Family history · education · past vs present',
  scenario:     'Mariana found an old black-and-white photo of her great-grandmother\'s classroom in 1952. She tells us what she learned about that school and about her great-grandmother.',
  estimatedMin: 30,
  tags:         ['family', 'history', 'education', 'past-simple', 'used-to'],
  createdAt:    '2026-12-18',

  cover: { accent: '#A67B5B', emoji: '👵' },

  audio: {
    durationSec: 66,
    speakers: [
      { id: 'mariana', displayName: 'Mariana', accent: 'US', gender: 'f',
        suggestedVoice: { voiceId: '21m00Tcm4TlvDq8ikWAM', name: 'Rachel', note: 'ElevenLabs · calm reflective US female — reads as a woman talking warmly about family memory.' } },
    ],
    script: [
      { speakerId: 'mariana', approxStartSec:  0, text: 'Last weekend, I found an old photo. Black and white. My great-grandmother, Rosa, in a classroom. Twenty-eight kids. One small window.' },
      { speakerId: 'mariana', approxStartSec: 14, text: 'The photo is from 1952. Rosa was a teacher in a small country school. She started when she was nineteen.' },
      { speakerId: 'mariana', approxStartSec: 25, text: 'She used to walk to the school every morning. One hour. In the summer. In the winter too, with snow on the road.' },
      { speakerId: 'mariana', approxStartSec: 37, text: 'There were no computers. No calculators. No printer. Only one board, chalk, and books. Old books. The kids shared the books.' },
      { speakerId: 'mariana', approxStartSec: 50, text: 'In her class, she had six-year-olds and twelve-year-olds together. One teacher for all of them.' },
      { speakerId: 'mariana', approxStartSec: 61, text: 'I asked my grandmother about Rosa. She said, "Your great-grandmother never got angry. She always asked them one question: what did you learn today?"' },
      { speakerId: 'mariana', approxStartSec: 77, text: 'I am a teacher too. In a city. With a projector and thirty laptops. But sometimes, I ask that same question. What did you learn today?' },
    ],
  },

  steps: [
    {
      kind: 'lead-in', title: 'Before we start', hookEmoji: '👵',
      slideIntro: "Mariana found an old black and white photo. The woman in the classroom is Rosa, her great-grandmother.",
      intro: "Mariana found an old black and white photo. The woman in the classroom is Rosa, her great-grandmother. Rosa was a teacher in a small country school. Mariana tells us what a normal day was like there.",
      openQuestions: [
        { id: 'li1', prompt: 'Did your grandparents go to school? For how many years?' },
        { id: 'li2', prompt: 'What is different between school now and school 70 years ago?' },
        { id: 'li3', prompt: 'Who is one teacher you remember well? What was special about them?' },
      ],
    },
    {
      kind: 'vocab', title: 'Key vocabulary', intro: 'Eight words and phrases from the story. Read them before you listen.',
      items: [
        { id: 'v1', word: 'a classroom',     pos: 'noun', translation: 'Un aula.', example: "Our classroom is on the second floor.", definition: 'the room where a teacher teaches' },
        { id: 'v2', word: 'a country school',pos: 'noun', translation: 'Una escuela rural.', example: "I went to a country school.", definition: 'a school in the countryside, not in a city' },
        { id: 'v3', word: 'to start (a job)', pos: 'verb', translation: 'Empezar (un trabajo).', example: "I started my new job in May.", definition: 'to do the first day of something' },
        { id: 'v4', word: 'snow', pos: 'noun', translation: 'Nieve.', example: "There is snow on the mountain.", definition: 'small white pieces of ice that fall from the sky' },
        { id: 'v5', word: 'a board / chalk', pos: 'noun', translation: 'Un pizarrón / tiza.', example: "The teacher writes on the board.", definition: 'the big black / green surface a teacher writes on' },
        { id: 'v6', word: 'to share',        pos: 'verb', translation: 'Compartir.', example: "I share a room with my brother.", definition: 'to use something together' },
        { id: 'v7', word: 'to get angry',    pos: 'phrase', translation: 'Enojarse.', example: "My dad got angry about the noise.", definition: 'to become not calm, in a bad way' },
        { id: 'v8', word: 'a projector',     pos: 'noun', translation: 'Un proyector.', example: "The projector in this room is new.", definition: 'a machine that puts an image on the wall' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: 'A "country school" is in…',
          options: [{ id: 'a', text: 'the countryside' },
{ id: 'b', text: 'another country' },
{ id: 'c', text: 'a big city' }
          ],
          correct: 'a', explain: 'Country = the area outside cities.' },
        { kind: 'mcq', id: 'vq2', prompt: 'If two kids "share" a book, they…',
          options: [{ id: 'a', text: 'buy more books' },
{ id: 'b', text: 'have one book each' },
{ id: 'c', text: 'use one book together' }
          ],
          correct: 'c', explain: "To share = to use something together with another person." },
        { kind: 'mcq', id: 'vq3', prompt: 'If someone "got angry", they…',
          options: [{ id: 'a', text: 'felt calm and happy' },
{ id: 'b', text: 'felt bad and not calm' },
{ id: 'c', text: 'started to laugh a lot' }
          ],
          correct: 'b', explain: "\"Got\" shows a change: first calm, then angry." },
      ],
    },
    {
      kind: 'prediction', title: 'What will you hear?', intro: "Mariana is going to tell us about Rosa's school. What was it like? Make a guess.",
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'How many kids were probably in Rosa\'s classroom?',
          options: [{ id: 'a', text: '5' },
{ id: 'b', text: '28' },
{ id: 'c', text: '100' }
          ],
          correct: 'b', explain: 'It was a small country school with one teacher, but the class was big.' },
        { kind: 'mcq', id: 'p2', prompt: 'What did Rosa probably NOT have in her classroom?',
          options: [{ id: 'a', text: 'a board' },
{ id: 'b', text: 'books' },
{ id: 'c', text: 'a computer' }
          ],
          correct: 'c', explain: 'The photo is from 1952. Schools did not have computers then.' },
      ],
    },
    {
      kind: 'gist', title: 'Listen for the big picture', intro: 'One listen.',
      listenFor: ['Rosa\'s age when she started', 'What she used to do every morning', 'The question she always asked'],
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'How old was Rosa when she started teaching?',
          options: [{ id: 'a', text: '19' },
{ id: 'b', text: '29' },
{ id: 'c', text: '15' }
          ],
          correct: 'a', explain: '"She started when she was nineteen."' },
        { kind: 'mcq', id: 'g2', prompt: 'Rosa used to walk to the school for…',
          options: [{ id: 'a', text: '10 minutes' },
{ id: 'b', text: '1 hour' },
{ id: 'c', text: '3 hours' }
          ],
          correct: 'b', explain: '"One hour. In the summer. In the winter too."' },
        { kind: 'mcq', id: 'g3', prompt: 'The one question Rosa always asked the kids was…',
          options: [{ id: 'a', text: 'What did you learn today?' },
{ id: 'b', text: 'Who is your best friend?' },
{ id: 'c', text: 'What did you eat today?' }
          ],
          correct: 'a', explain: 'Her grandmother says that Rosa "always asked them one question: what did you learn today?"' },
        { kind: 'true-false', id: 'g4', prompt: 'Mariana, Rosa\'s great-granddaughter, is also a teacher.',
          correct: 'T', explain: '"I am a teacher too."' },
      ],
      allowTranscript: false,
    },
    {
      kind: 'detail', title: 'Listen for the details', intro: 'Second listen.', allowTranscript: true,
      questions: [
        { kind: 'gap-fill', id: 'd1', sentence: 'The photo is from ___.',
          answers: ['1952'], hint: 'A year in the 1950s.' },
        { kind: 'mcq', id: 'd2', prompt: 'Rosa walked to the school…',
          options: [{ id: 'a', text: 'only in the summer' },
{ id: 'b', text: 'in summer and winter' },
{ id: 'c', text: 'only on sunny days' }
          ],
          correct: 'b', explain: '"In the summer. In the winter too, with snow on the road."' },
        { kind: 'gap-fill', id: 'd3', sentence: 'In her class, there were kids from ___ to twelve years old.',
          answers: ['six'], alts: [['6']], hint: 'The youngest age.' },
        { kind: 'true-false', id: 'd4', prompt: 'Mariana teaches in a city, with a projector and 30 laptops.',
          correct: 'T', explain: 'Verbatim.' },
        { kind: 'mcq', id: 'd5', prompt: 'Rosa\'s first job as a teacher was at what age?',
          options: [{ id: 'a', text: 'twenty-nine' },
            { id: 'b', text: 'twelve' },
            { id: 'c', text: 'nineteen' }
          ],
          correct: 'c', explain: '"She started when she was nineteen."' },
        { kind: 'gap-fill', id: 'd6', sentence: 'In Rosa\'s class there was one small ___.',
          answers: ['window'], hint: 'An opening in the wall that lets light in.' },
      ],
    },
    {
      kind: 'language-awareness', title: 'Notice these expressions', intro: 'Five expressions from the conversation that you can reuse.',
      chunks: [
        { id: 'c2', chunk: 'to share (something)', category: 'collocation', gloss: 'Compartir (algo).', example: 'The kids shared the books.', notice: 'A2 everyday verb. Can be followed by "with": "I share the car WITH my brother".' },
        { id: 'c3', chunk: 'never / always', category: 'collocation', gloss: 'Nunca / siempre — con el verbo principal.', example: 'She never got angry. She always asked them one question.', notice: 'Adverbs of frequency: put "never" and "always" BEFORE the main verb (BUT after "to be").' },
        { id: 'c5', chunk: 'I am a teacher too', category: 'collocation', gloss: 'Yo también soy profesor/a.', example: 'I am a teacher too.', notice: '"Too" goes AT THE END of the sentence. A2-friendly way to say "me too, this is the same for me".' },
        {
          id:       'c11',
          chunk:    'to get angry',
          category: 'collocation',
          gloss:    'Enojarse',
          example:  'She never got angry.',
          notice:   'Use get + angry / tired / nervous for a change in how you feel: "I got tired after the walk."',
        },
        {
          id:       'c12',
          chunk:    'that same (question / day / place)',
          category: 'collocation',
          gloss:    'Esa misma (pregunta / día / lugar)',
          example:  'I ask that same question.',
          notice:   'It connects two moments: the question from the past and the question today.',
        },
      ],
    },
    {
      kind: 'controlled-practice', title: 'Guided practice', intro: 'Use the expressions from Step 6 in short tasks.',
      activities: [
        { kind: 'mcq', id: 'cp2', prompt: 'Which is correct?',
          options: [{ id: 'a', text: 'I used to play football when I was 10.' },
{ id: 'b', text: 'I use to play football when I was 10.' },
{ id: 'c', text: 'I was used play football when I was 10.' }
          ],
          correct: 'a', explain: '"Used to + base verb" for past habits.' },
        { kind: 'mcq', id: 'cp4', prompt: 'You are late to work every day. Which sentence is correct?',
          options: [{ id: 'a', text: 'I always am late to work.' },
{ id: 'b', text: 'Always I am late to work.' },
{ id: 'c', text: 'I am always late to work.' }
          ],
          correct: 'c', explain: 'With "to be", "always" goes AFTER.' },
        { kind: 'gap-fill', id: 'cp5', sentence: 'My brother ___ gets angry when he is hungry.',
          answers: ['always'], alts: [['never', 'sometimes']], hint: 'A frequency word that fits.' },
        { kind: 'mcq', id: 'cp6', prompt: 'Which sentence uses "too" correctly?',
          options: [{ id: 'a', text: 'I love this song too.' },
{ id: 'b', text: 'I too love this song.' },
{ id: 'c', text: 'Too I love this song.' }
          ],
          correct: 'a', explain: '"Too" at the end of the sentence.' },
        {
          kind:     'gap-fill',
          id:       'cp8',
          sentence: 'My father never ___ angry with us.',
          answers:  ['got'], alts: [['gets', 'get']],
          hint:     'The verb we use when a feeling starts.',
        },
        {
          kind:     'gap-fill',
          id:       'cp9',
          sentence: 'My brother and I ___ a bedroom when we were small.',
          answers:  ['shared'], alts: [['share']],
          hint:     'One room for two people.',
        },
        {
          kind: 'mcq',
          id: 'cp10',
          prompt: 'You go to a café today. Your grandmother went there in 1960. What do you say?',
          options: [
            { id: 'a', text: '"She came to a café the same."' },
            { id: 'b', text: '"She came to that same café."' },
            { id: 'c', text: '"She came to café that same."' }
          ],
          correct: 'b',
          explain: 'The order is that + same + noun.',
        },
      ],
    },
    {
      kind: 'production', title: 'Now you',
      intro: 'Write about 70 words.',
      mode: 'writing',
      prompt: 'Think of one of your grandparents or great-grandparents. What was their job? What did they always do? What did they never do? What do you do today that is the same? Use at least 3 of: "never / always", "share", "get angry", "that same…", "too".',
      targetChunks: ['c2', 'c3', 'c5', 'c11', 'c12'],
      minWords: 70,
    },
  ],
};
