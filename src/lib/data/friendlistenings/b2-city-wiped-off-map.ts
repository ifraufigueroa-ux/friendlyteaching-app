// Friendlistenings® — B2 · The city that was wiped off the map
//
// A ~2:30 interview. Historian Dr. Irina Voloshina is asked which city
// — Dresden, Chernobyl's Pripyat, or Palmyra — best teaches the
// strangeness of "a place that stops existing". She chooses Pripyat
// and explains why. B2 — nominalisation, hedged quantification,
// passive voice, modal perfects.

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB2CityWipedOffMap: FLLesson = {
  id:           'b2-city-wiped-off-map',
  title:        'The city that was wiped off the map',
  subtitle:     'A historian on Pripyat, Dresden and what disappearance means',
  level:        'B2',
  topic:        'History · memory · ruined cities',
  scenario:     'Irina Voloshina spent a decade studying cities that were destroyed, abandoned or erased. Asked which teaches us most about disappearance, she doesn\'t pick the most famous one. She picks Pripyat — a city that was evacuated in three hours in 1986.',
  estimatedMin: 40,
  tags:         ['history', 'memory', 'nominalisation', 'critical-thinking'],
  createdAt:    '2026-12-19',

  cover: { accent: '#5A6A7B', emoji: '🧱' },

  references: [
    { citation: 'Alexievich, S. (2005). Voices from Chernobyl: The Oral History of a Nuclear Disaster. Picador.', note: 'Primary oral-history source Irina leans on.' },
    { citation: 'Taylor, F. (2004). Dresden: Tuesday, 13 February 1945. Bloomsbury.', note: 'Standard reference for the Dresden case Irina briefly contrasts with Pripyat.' },
  ],

  audio: {
    durationSec: 150,
    speakers: [
      { id: 'host',  displayName: 'Host',  accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'flq6f7yk4E4fJM5XTYuZ', name: 'Michael', note: 'ElevenLabs · American male narrator — thoughtful interviewer.' } },
      { id: 'irina', displayName: 'Irina', accent: 'UK', gender: 'f',
        suggestedVoice: { voiceId: 'ThT5KcBeYPX3keUQqHPh', name: 'Dorothy', note: 'ElevenLabs · British female, deliberate — historian explaining a specific case.' } },
    ],
    script: [
      { speakerId: 'host',  approxStartSec:   0, text: 'Irina, you\'ve spent a decade studying cities that disappeared. If you had to pick ONE place to teach what it really means for a city to stop existing — Dresden, Palmyra, Pripyat — which would you pick, and why?' },
      { speakerId: 'irina', approxStartSec:  14, text: 'Pripyat. And I want to be careful here, because the reasonable choice is Dresden, and the dramatic choice is Palmyra. Pripyat is neither. It\'s the stranger of the three, and it teaches something the other two don\'t.' },
      { speakerId: 'host',  approxStartSec:  29, text: 'Walk me through it.' },
      { speakerId: 'irina', approxStartSec:  31, text: 'Pripyat was built in 1970 to serve the Chernobyl power plant. By 1986 it had fifty thousand residents, a Ferris wheel scheduled to open on May Day, and a very ordinary life. On the morning of April 27, 1986, buses arrived, residents were told they would be back in three days, and the city was evacuated in three hours. Nobody ever came back. Granted, that evacuation was recorded extensively. But what historians like to look at is the day AFTER.' },
      { speakerId: 'host',  approxStartSec:  67, text: 'Why the day after?' },
      { speakerId: 'irina', approxStartSec:  70, text: 'Because that\'s when the city revealed what it had been. The apartments still had food in the fridge, laundry on the line, bicycles against the stairs. A fully functioning city, with no one in it. Dresden was bombed; the destruction told us what had happened. Palmyra was dismantled; the dismantling told us who did it. Pripyat was simply LEFT, and the leaving tells us what a city was — which is not architecture or ruins. A city is the millions of small ongoing decisions by half a million people to keep being somewhere together. Take the people out, and you see that infrastructure is just scaffolding.' },
      { speakerId: 'host',  approxStartSec: 108, text: 'That\'s a strong claim.' },
      { speakerId: 'irina', approxStartSec: 111, text: 'It is, and I can defend it. Pripyat today is physically intact. The same buildings, the same streets, the same Ferris wheel. By any architectural measure, the city still exists. By any lived measure, it stopped existing on April 27, 1986. The disappearance was not of buildings. It was of the choosing. That\'s what Dresden rebuilt. That\'s what Palmyra is trying to. Pripyat teaches us the distinction because it keeps the one and lost the other.' },
    ],
  },

  steps: [
    {
      kind: 'lead-in', title: 'Before we start', hookEmoji: '🧱',
      intro: 'A city can be destroyed by war, dismantled by hand, or simply abandoned. Today historian Irina Voloshina argues that the third kind — Pripyat, evacuated in three hours in 1986 — teaches the strangest and most important lesson about what a city actually is.',
      openQuestions: [
        { id: 'li1', prompt: 'When you think of a city that "stopped existing", what\'s the first image that comes to mind? Dresden? Chernobyl? A ghost town near you?' },
        { id: 'li2', prompt: 'Irina says Pripyat\'s buildings are intact — but the city stopped existing. Do you agree that "a city" is more than its architecture?' },
        { id: 'li3', prompt: 'If every person left your city overnight and never came back, what would be the first thing to stop working?' },
      ],
    },
    {
      kind: 'vocab', title: 'Key vocabulary', intro: '10 B2 items.',
      items: [
        { id: 'v1', word: 'to be wiped off the map',        pos: 'phrase',  translation: 'Ser borrado/a del mapa.',       example: 'The city that was wiped off the map.',               definition: 'to cease to exist as a functioning place' },
        { id: 'v2', word: 'to disappear',                    pos: 'verb',   translation: 'Desaparecer.',                   example: 'Cities that disappeared.',                            definition: 'to stop existing or being present' },
        { id: 'v3', word: 'to be evacuated',                 pos: 'phrase', translation: 'Ser evacuado/a.',                example: 'The city was evacuated in three hours.',             definition: 'to be ordered to leave a place because of emergency' },
        { id: 'v4', word: 'to be bombed',                    pos: 'phrase', translation: 'Ser bombardeado/a.',             example: 'Dresden was bombed.',                                 definition: 'to be destroyed by bombs in war' },
        { id: 'v5', word: 'to be dismantled',                pos: 'phrase', translation: 'Ser desmantelado/a.',            example: 'Palmyra was dismantled.',                              definition: 'to be taken apart piece by piece' },
        { id: 'v6', word: 'ongoing decisions',               pos: 'phrase', translation: 'Decisiones continuas.',          example: 'Millions of small ongoing decisions.',                definition: 'B2 phrase: choices that continue over time, not single events' },
        { id: 'v7', word: 'infrastructure',                  pos: 'noun',   translation: 'Infraestructura.',               example: 'Infrastructure is just scaffolding.',                  definition: 'the basic physical systems that serve a place (roads, utilities, buildings)' },
        { id: 'v8', word: 'scaffolding (metaphor)',          pos: 'noun',   translation: 'Andamiaje (metáfora).',          example: 'Infrastructure is just scaffolding.',                  definition: 'B2 metaphor: a support structure that doesn\'t count as the real thing' },
        { id: 'v9', word: 'by any X measure',                pos: 'phrase', translation: 'Según cualquier medida de X.',   example: 'By any architectural measure, the city still exists.', definition: 'B2 analytical phrase: according to any way of measuring X' },
        { id: 'v10', word: 'the distinction',                pos: 'noun',   translation: 'La distinción.',                 example: 'Pripyat teaches us the distinction.',                 definition: 'a meaningful difference between two concepts' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: 'If a city is "evacuated", its residents are…',
          options: [
            { id: 'a', text: 'told to leave because of danger' },
            { id: 'b', text: 'arrested and taken to another city' },
            { id: 'c', text: 'given a prize for their work there' }
          ],
          correct: 'a', explain: 'In Pripyat "buses arrived" and the city was empty in three hours.' },
        { kind: 'mcq', id: 'vq2', prompt: '"Scaffolding" as Irina uses it is…',
          options: [
            { id: 'a', text: 'a metal structure around a building' },
            { id: 'b', text: 'a support that isn\'t the real thing' },
            { id: 'c', text: 'a type of staircase in old flats' }
          ],
          correct: 'b', explain: 'Irina uses it as an image: buildings support a city, but the people are the city.' },
        { kind: 'mcq', id: 'vq3', prompt: 'When Irina says "by any architectural measure", she means…',
          options: [
            { id: 'a', text: 'if you use one specific ruler' },
            { id: 'b', text: 'if you look only at the buildings' },
            { id: 'c', text: 'if an architect agrees with you' }
          ],
          correct: 'b', explain: 'She contrasts it with "By any lived measure". The buildings exist, but the life does not.' },
      ],
    },
    {
      kind: 'prediction', title: 'What will you hear?', intro: 'Guess.',
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'Which city will Irina pick?',
          options: [
            { id: 'a', text: 'Pripyat — because it was simply left, not destroyed or dismantled' },
            { id: 'b', text: 'Dresden' },
            { id: 'c', text: 'Palmyra' }
          ],
          correct: 'a', explain: 'Listen for "It\'s the stranger of the three". The other two are the obvious choices.' },
        { kind: 'mcq', id: 'p2', prompt: 'What will her main claim be about what a city really is?',
          options: [
            { id: 'a', text: 'a city is the ongoing decisions by its people — infrastructure is just scaffolding' },
            { id: 'b', text: 'a city is its roads' },
            { id: 'c', text: 'a city is its monuments' }
          ],
          correct: 'a', explain: 'The buildings are still there, but she says that the city stopped existing. So a city is its people.' },
      ],
    },
    {
      kind: 'gist', title: 'Listen for the big picture', intro: 'First listen.',
      listenFor: ['Why Pripyat over Dresden/Palmyra', 'The "day after" argument', 'The infrastructure-is-scaffolding claim'],
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'Why does Irina pick Pripyat?',
          options: [
            { id: 'a', text: 'Because some of her family used to live there' },
            { id: 'b', text: 'Because it was left empty but not destroyed' },
            { id: 'c', text: 'Because it is the most famous of the three' }
          ],
          correct: 'b', explain: 'Irina says "Pripyat was simply LEFT, and the leaving tells us what a city was."' },
        { kind: 'mcq', id: 'g2', prompt: 'What does the "day after" the evacuation show historians?',
          options: [
            { id: 'a', text: 'the money that people had left behind' },
            { id: 'b', text: 'the buildings that had fallen down' },
            { id: 'c', text: 'a complete city with nobody in it' }
          ],
          correct: 'c', explain: 'Irina mentions "food in the fridge, laundry on the line, bicycles against the stairs".' },
        { kind: 'true-false', id: 'g3', prompt: 'Irina argues that a city is its architecture.',
          correct: 'F', explain: 'She says the opposite — a city is "millions of small ongoing decisions by half a million people".' },
        { kind: 'mcq', id: 'g4', prompt: 'What is Irina\'s closing distinction?',
          options: [
            { id: 'a', text: 'Pripyat kept its buildings but lost its people\'s choice' },
            { id: 'b', text: 'Pripyat kept its people but lost all of its buildings' },
            { id: 'c', text: 'Pripyat lost its buildings and all of its people too' }
          ],
          correct: 'a', explain: 'Irina says "The disappearance was not of buildings. It was of the choosing."' },
      ],
      allowTranscript: false,
    },
    {
      kind: 'detail', title: 'Listen for the details', intro: 'Second listen.', allowTranscript: true,
      questions: [
        { kind: 'gap-fill', id: 'd1', sentence: 'Pripyat had ___ thousand residents in 1986.',
          answers: ['fifty'], alts: [['50']], hint: 'A round number.' },
        { kind: 'mcq', id: 'd2', prompt: 'How long were residents told the evacuation would last?',
          options: [
            { id: 'a', text: 'three days' },
            { id: 'b', text: 'three weeks' },
            { id: 'c', text: 'forever' }
          ],
          correct: 'a', explain: 'Residents "were told they would be back in three days", but "Nobody ever came back."' },
        { kind: 'gap-fill', id: 'd3', sentence: 'The city was evacuated in ___ hours.',
          answers: ['three'], alts: [['3']], hint: 'Exact span.' },
        { kind: 'true-false', id: 'd4', prompt: 'Pripyat\'s buildings are physically INTACT today.',
          correct: 'T', explain: 'Verbatim.' },
        { kind: 'mcq', id: 'd5', prompt: 'When Irina says "the disappearance was not of buildings. It was of the choosing", she is making…',
          options: [
            { id: 'a', text: 'a legal argument about who owns the city' },
            { id: 'b', text: 'a joke about the people who left the city' },
            { id: 'c', text: 'a distinction between buildings and life' }
          ],
          correct: 'c', explain: 'The streets are still there. What ended was the daily decision to live there together.' },
        { kind: 'gap-fill', id: 'd6', sentence: 'The Ferris wheel in Pripyat had been scheduled to open on ___ Day.',
          answers: ['May'], hint: 'A spring holiday mentioned by Irina.' },
      ],
    },
    {
      kind: 'language-awareness', title: 'Notice these expressions', intro: '5 B2 moves.',
      chunks: [
        { id: 'c1', chunk: 'X was bombed; Y was dismantled; Z was LEFT', category: 'grammar-pattern', gloss: 'X fue bombardeado; Y fue desmantelado; Z fue simplemente abandonado.', example: 'Dresden was bombed; Palmyra was dismantled; Pripyat was simply left.', notice: 'B2 passive-voice triplet. Each verb carries different implicit agency.' },
        { id: 'c2', chunk: 'that\'s what tells us', category: 'collocation', gloss: 'Eso es lo que nos dice.', example: 'The dismantling told us who did it. The leaving tells us what a city was.', notice: 'B2 analytical move. Each event type REVEALS a different kind of truth.' },
        { id: 'c3', chunk: 'by any X measure, Y still exists', category: 'grammar-pattern', gloss: 'Según cualquier medida de X, Y todavía existe.', example: 'By any architectural measure, the city still exists.', notice: 'B2 scope-and-contrast framing. Lets you concede one measure and reject another.' },
        { id: 'c4', chunk: 'the disappearance was not of X. It was of Y.', category: 'grammar-pattern', gloss: 'La desaparición no fue de X. Fue de Y.', example: 'The disappearance was not of buildings. It was of the choosing.', notice: 'B2 negation + reframe. Rejects the obvious object of a noun and names the real one.' },
        { id: 'c5', chunk: 'X teaches us the distinction because Y', category: 'grammar-pattern', gloss: 'X nos enseña la distinción porque Y.', example: 'Pripyat teaches us the distinction because it keeps the one and lost the other.', notice: 'B2 analytical closer. Explains WHY a case is instructive.' },
      ],
    },
    {
      kind: 'controlled-practice', title: 'Guided practice', intro: '7 drills.',
      activities: [
        { kind: 'mcq', id: 'cp1', prompt: 'Which sentence uses the passive-voice triplet correctly?',
          options: [
            { id: 'a', text: 'Hiroshima was bombed Angkor and Carthage was dismantled.' },
            { id: 'b', text: 'Bombed abandoned dismantled were Hiroshima and Angkor.' },
            { id: 'c', text: 'Hiroshima was bombed; Angkor was abandoned.' }
          ],
          correct: 'c', explain: 'Each city needs its own passive verb: was + past participle. The semicolon separates them.' },
        { kind: 'gap-fill', id: 'cp2', sentence: 'The abandoned village tells us what it ___ to be a village.',
          answers: ['used'], hint: 'A verb form for something that was true in the past and is not true now. "To" follows it.' },
        { kind: 'mcq', id: 'cp3', prompt: 'Which sentence uses the "by any X measure" framing correctly?',
          options: [
            { id: 'a', text: 'By any measure economic, the policy worked. By any human measure not.' },
            { id: 'b', text: 'Measure by any economic, the policy worked, but by human it did not.' },
            { id: 'c', text: 'By any economic measure, it worked. By any human measure, it did not.' }
          ],
          correct: 'c', explain: 'The adjective goes between "any" and "measure". Repeating the structure makes the contrast clear.' },
        { kind: 'gap-fill', id: 'cp4', sentence: 'The disappearance was not ___ language. It was of the speakers.',
          answers: ['of'], hint: 'Negation-plus-reframe pattern.' },
        { kind: 'mcq', id: 'cp5', prompt: 'Which sentence uses "X teaches us the distinction because Y" correctly?',
          options: [
            { id: 'a', text: 'Teaches distinction because Finland rebuilt its roads without trust.' },
            { id: 'b', text: 'Finland distinction teaches rebuilt because its roads without trust.' },
            { id: 'c', text: 'Finland teaches us the distinction because it rebuilt roads, not trust.' }
          ],
          correct: 'c', explain: 'It needs a subject, "teaches us", an object and then a full clause after "because".' },
        { kind: 'gap-fill', id: 'cp6', sentence: 'The city was ___ in three hours and never repopulated.',
          answers: ['evacuated'], hint: 'B2 passive crisis verb.' },
        { kind: 'mcq', id: 'cp7', prompt: 'Which word fits the gap? "Infrastructure, she says, is just ___ — the real city is the ongoing choices of its people."',
          options: [
            { id: 'a', text: 'weather' },
            { id: 'b', text: 'scaffolding' },
            { id: 'c', text: 'traffic' }
          ],
          correct: 'b', explain: 'Irina says "infrastructure is just scaffolding": it supports the city, but it isn\'t the city.' },
      ],
    },
    {
      kind: 'production', title: 'Now you',
      intro: '2 minutes speaking or 140 words writing.',
      mode: 'speaking',
      prompt: 'Pick a place you know that has quietly "stopped being itself" — a town whose factory closed, a neighbourhood whose character changed, a childhood street you don\'t recognise. Describe what physically stayed and what, in Irina\'s sense, left. Use at least one passive-voice triplet (X was A; Y was B; Z was C), one "by any X measure" framing, and one "the disappearance was not of X. It was of Y." reframe.',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minSeconds: 120,
    },
  ],
};
