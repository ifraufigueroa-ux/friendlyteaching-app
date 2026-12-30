// Friendlistenings® — A2 · The exam I failed
//
// A ~1:30 monologue. Carola, 28, tells us about failing her driving
// test three times — and why the third time was actually the best
// thing that happened. A2 — past simple, couldn't, could.

import type { FLLesson } from '@/types/friendlistenings';

export const lessonA2ExamIFailed: FLLesson = {
  id:           'a2-exam-i-failed',
  title:        'The exam I failed',
  subtitle:     "A woman remembers learning to drive",
  level:        'A2',
  topic:        'Failure · learning · driving tests',
  scenario:     'Carola failed her driving test three times. She tells us what she thought on the third failure — and why it was actually a good thing for her.',
  estimatedMin: 30,
  tags:         ['reflection', 'failure', 'past-simple', 'firsts'],
  createdAt:    '2026-12-19',

  cover: { accent: '#7C9B6B', emoji: '📝' },

  audio: {
    speed: 0.78,
    durationSec: 70,
    speakers: [
      { id: 'carola', displayName: 'Carola', accent: 'US', gender: 'f',
        suggestedVoice: { voiceId: '21m00Tcm4TlvDq8ikWAM', name: 'Rachel', note: 'ElevenLabs · calm reflective US female — late-twenties looking back, honest about embarrassment.' } },
    ],
    script: [
      { speakerId: 'carola', approxStartSec:  0, text: 'When I was twenty-four, I wanted my driver\'s license. I studied for two months. I was ready.' },
      { speakerId: 'carola', approxStartSec: 12, text: 'On the first exam, I was so nervous. I couldn\'t find the handbrake. The examiner said: "Come back in a month."' },
      { speakerId: 'carola', approxStartSec: 25, text: 'On the second exam, I did almost everything well. But I forgot to look in the mirror. The examiner said: "Come back in a month."' },
      { speakerId: 'carola', approxStartSec: 38, text: 'On the third exam, I was very calm. Too calm, maybe. I made a strange mistake at the end — I parked at the wrong side of the street.' },
      { speakerId: 'carola', approxStartSec: 52, text: 'When I got out of the car, I cried a little. Not from sadness. From something different. I thought: "Maybe I am not ready to drive. And that is okay."' },
      { speakerId: 'carola', approxStartSec: 70, text: 'I took the test again one year later. I passed. But now, when my friends tell me they failed an exam, I don\'t say "don\'t worry". I say: "Good. Now you know you can survive it."' },
    ],
  },

  steps: [
    {
      kind: 'lead-in', title: 'Before we start', hookEmoji: '📝',
      slideIntro: "Carola studied hard for her driving test, and she felt ready. Then she got in the car with the examiner.",
      intro: "Carola studied hard for her driving test, and she felt ready. Then she got in the car with the examiner. She tells us what happened that day, and what came after.",
      openQuestions: [
        { id: 'li1', prompt: 'Have you ever failed an important exam? Which one?' },
        { id: 'li2', prompt: 'When a friend fails an exam, what do you usually say to them?' },
        { id: 'li3', prompt: 'Is failing sometimes good for us? Why?' },
      ],
    },
    {
      kind: 'vocab', title: 'Key vocabulary', intro: '8 A2 items.',
      items: [
        { id: 'v1', word: 'a driver\'s license',  pos: 'noun',      translation: 'Una licencia de conducir.',             example: "You need a driver's license to rent a car.",     definition: 'the official paper that allows you to drive' },
        { id: 'v2', word: 'ready',                pos: 'adjective', translation: 'Listo/a, preparado/a.',                 example: "The food is ready.",                        definition: 'prepared to do something' },
        { id: 'v3', word: 'an examiner',          pos: 'noun',      translation: 'Un examinador.',                        example: "The examiner has a list of questions.", definition: 'the person who gives you an exam' },
        { id: 'v4', word: 'a mirror',             pos: 'noun',      translation: 'Un espejo.',                            example: "There is a mirror in the bathroom.",     definition: 'a piece of glass where you see yourself' },
        { id: 'v5', word: 'to park',              pos: 'verb',      translation: 'Estacionar.',                           example: "You can park behind the school.", definition: 'to stop a car and leave it in a place' },
        { id: 'v6', word: 'to cry',               pos: 'verb',      translation: 'Llorar.',                               example: "I cried at the end of the film.",                   definition: 'to have water come out of your eyes' },
        { id: 'v7', word: 'to pass (an exam)',    pos: 'verb',      translation: 'Aprobar (un examen).',                   example: "My brother passed his maths exam.",                           definition: 'to succeed in an exam' },
        { id: 'v8', word: 'to survive',           pos: 'verb',      translation: 'Sobrevivir.',                           example: "The plant survived the winter.",    definition: 'to continue to exist after something hard' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: 'If you are "ready" for a test, you are…',
          options: [
            { id: 'a', text: 'prepared to do it' },
            { id: 'b', text: 'afraid to start' },
            { id: 'c', text: 'late for it' }
          ],
          correct: 'a', explain: "Ready = prepared. You did the work before." },
        { kind: 'mcq', id: 'vq2', prompt: 'To "pass" an exam means to…',
          options: [
            { id: 'a', text: 'succeed in it, with a good score' },
            { id: 'b', text: 'walk around it' },
            { id: 'c', text: 'give it to another student' }
          ],
          correct: 'a', explain: "\"Pass\" is the opposite of \"fail\"." },
        { kind: 'mcq', id: 'vq3', prompt: '"To survive" something means to…',
          options: [
            { id: 'a', text: 'avoid it completely' },
            { id: 'b', text: 'continue after it' },
            { id: 'c', text: 'do it a second time' }
          ],
          correct: 'b', explain: "To survive = to continue after something difficult." },
      ],
    },
    {
      kind: 'prediction', title: 'What will you hear?', intro: "Carola is in the car with the examiner. Guess how her story goes.",
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'How many times does Carola fail the driving test?',
          options: [
            { id: 'a', text: 'one' },
            { id: 'b', text: 'three' },
            { id: 'c', text: 'she does not fail' }
          ],
          correct: 'b', explain: 'The title says "the exam I failed", and she will use three examples.' },
        { kind: 'mcq', id: 'p2', prompt: 'At the end, what will Carola probably learn?',
          options: [
            { id: 'a', text: 'to say "don\'t worry" to friends' },
            { id: 'b', text: 'that failing is survivable and that\'s useful to know' },
            { id: 'c', text: 'that she should not drive' }
          ],
          correct: 'b', explain: 'The title is about failing, and she tells the story calmly. She learned something from it.' },
      ],
    },
    {
      kind: 'gist', title: 'Listen for the big picture', intro: 'One listen.',
      listenFor: ['How many times she failed', 'What she thought on the third fail', 'What she tells friends now'],
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'On the first exam, Carola couldn\'t…',
          options: [
            { id: 'a', text: 'open the door' },
            { id: 'b', text: 'start the car' },
            { id: 'c', text: 'find the handbrake' }
          ],
          correct: 'c', explain: 'Carola says "I was so nervous. I couldn\'t find the handbrake."' },
        { kind: 'mcq', id: 'g2', prompt: 'On the third exam, what did she think when she got out of the car?',
          options: [
            { id: 'a', text: '"The examiner is not fair with me."' },
            { id: 'b', text: '"I will never drive a car again."' },
            { id: 'c', text: '"Maybe I am not ready to drive."' }
          ],
          correct: 'c', explain: 'Then she adds "And that is okay."' },
        { kind: 'true-false', id: 'g3', prompt: 'Carola passed the test on her fourth try, one year later.',
          correct: 'T', explain: 'Verbatim.' },
        { kind: 'mcq', id: 'g4', prompt: 'What does Carola now say to friends who fail an exam?',
          options: [
            { id: 'a', text: '"Good. Now you know you can survive it."' },
            { id: 'b', text: '"Don\'t worry about it, it\'s not a problem."' },
            { id: 'c', text: '"Study more and try harder the next time."' }
          ],
          correct: 'a', explain: 'She says "I don\'t say \'don\'t worry\'." She wants them to feel strong.' },
      ],
      allowTranscript: false,
    },
    {
      kind: 'detail', title: 'Listen for the details', intro: 'Second listen.', allowTranscript: true,
      questions: [
        { kind: 'gap-fill', id: 'd1', sentence: 'Carola studied for ___ months before the first exam.',
          answers: ['two'], alts: [['2']], hint: 'A small number.' },
        { kind: 'mcq', id: 'd2', prompt: 'On the second exam, what did she forget to do?',
          options: [
            { id: 'a', text: 'look in the mirror' },
            { id: 'b', text: 'use the handbrake' },
            { id: 'c', text: 'sign the form' }
          ],
          correct: 'a', explain: '"I forgot to look in the mirror."' },
        { kind: 'gap-fill', id: 'd3', sentence: 'On the third exam, Carola parked at the ___ side of the street.',
          answers: ['wrong'], hint: 'The opposite of "right".' },
        { kind: 'true-false', id: 'd4', prompt: 'Carola now says "don\'t worry" to friends who fail an exam.',
          correct: 'F', explain: 'She says the opposite.' },
        { kind: 'mcq', id: 'd5', prompt: 'How old was Carola when she wanted her driver\'s licence?',
          options: [
            { id: 'a', text: 'fourteen' },
            { id: 'b', text: 'thirty-four' },
            { id: 'c', text: 'twenty-four' }
          ],
          correct: 'c', explain: '"When I was twenty-four, I wanted my driver\'s license."' },
        { kind: 'gap-fill', id: 'd6', sentence: 'Carola passed the test ___ year later.',
          answers: ['one'], alts: [['1']], hint: 'A small number.' },
      ],
    },
    {
      kind: 'language-awareness', title: 'Notice these expressions', intro: 'Five expressions from the conversation that you can reuse.',
      chunks: [
        { id: 'c1', chunk: 'to be ready (to + verb)', category: 'collocation', gloss: 'Estar listo/a (para + verbo).', example: 'I was ready. / I was not ready to drive.', notice: '"Ready" + "to + verb" — one of the most useful A2 phrases.' },
        {
          id:       'c2',
          chunk:    'to forget to (do something)',
          category: 'collocation',
          gloss:    'Olvidarse de + verbo.',
          example:  'I forgot to look in the mirror.',
          notice:   '"Forget" + "to + verb" = failed to do it. Different from "forget" + verb-ing.',
        },
        { id: 'c3', chunk: 'and that is okay', category: 'discourse-marker', gloss: 'Y está bien eso. — frase de aceptación.', example: 'Maybe I am not ready to drive. And that is okay.', notice: 'A2 reflective closer — accepts a difficult reality without drama.' },
        { id: 'c4', chunk: 'one year later / a month later', category: 'collocation', gloss: 'Un año después / un mes después.', example: 'I took the test again one year later.', notice: '"(Number) + time word + later" — classic A2 time connector.' },
        { id: 'c5', chunk: 'you know you can + verb', category: 'collocation', gloss: 'Sabes que puedes + verbo.', example: 'Now you know you can survive it.', notice: 'A2 confidence-building phrase. Use with "survive", "do it", "get through".' },
      ],
    },
    {
      kind: 'controlled-practice', title: 'Guided practice', intro: 'Use the expressions from Step 6 in short tasks.',
      activities: [
        { kind: 'gap-fill', id: 'cp1', sentence: 'My little sister is ___ to go to school.',
          answers: ['ready'], hint: 'A2 "prepared" adjective.' },
        { kind: 'mcq', id: 'cp2', prompt: 'Which is correct?',
          options: [
            { id: 'a', text: 'I forgot call my mom.' },
            { id: 'b', text: 'I forgot to call my mom.' },
            { id: 'c', text: 'I forgot calling my mom.' }
          ],
          correct: 'b', explain: '"Forget + to + base verb" = failed to do it.' },
        { kind: 'gap-fill', id: 'cp3', sentence: 'My aunt moved to Spain, and two years ___, she was fluent in Spanish.',
          answers: ['later'], hint: 'A2 time connector.' },
        { kind: 'mcq', id: 'cp4', prompt: 'Which sentence is a good A2 "acceptance closer"?',
          options: [
            { id: 'a', text: 'I am not fast. Because of running.' },
            { id: 'b', text: 'I am not fast. That\'s terrible.' },
            { id: 'c', text: 'I am not fast. And that is okay.' }
          ],
          correct: 'c', explain: 'First you say the difficult thing, then "And that is okay" shows that you accept it.' },
        { kind: 'gap-fill', id: 'cp5', sentence: 'It\'s a hard class, but you know you ___ pass it if you study.',
          answers: ['can'], hint: 'The modal that fits.' },
        { kind: 'mcq', id: 'cp6', prompt: 'Which sentence uses "ready" correctly?',
          options: [
            { id: 'a', text: 'She ready was to start the race.' },
            { id: 'b', text: 'She was ready for start the race.' },
            { id: 'c', text: 'She was ready to start the race.' }
          ],
          correct: 'c', explain: '"Was ready" + "to + base verb".' },
      ],
    },
    {
      kind: 'production', title: 'Now you',
      intro: 'Write about 70 words.',
      mode: 'writing',
      prompt: 'Think of one exam or test you failed — in school, a license, a job interview. What did you feel? Did you try again? What would you say now to a friend in the same situation? Use "I was not ready to…" and "I forgot to…".',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minWords: 70,
    },
  ],
};
