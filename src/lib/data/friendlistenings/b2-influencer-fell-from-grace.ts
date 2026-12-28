// Friendlistenings® — B2 · The influencer who fell from grace
//
// A ~2:30 interview. Media-ethics scholar Dr. Aysha Patel is pushed
// on whether the recent "cancellation" of a mid-tier influencer was
// justice, public hygiene, or something stranger. B2 — hedged
// quantification, concede-and-pivot, nominalisation.

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB2InfluencerFell: FLLesson = {
  id:           'b2-influencer-fell-from-grace',
  title:        'The influencer who fell from grace',
  subtitle:     'A media-ethics scholar on what "cancellation" actually did',
  level:        'B2',
  topic:        'Media · accountability · platform economics',
  scenario:     'A 2.3-million-follower influencer was dropped by every sponsor in 48 hours after a video resurfaced. Dr. Patel refuses the easy "cancel culture" frame and names the three questions nobody asks about public accountability online.',
  estimatedMin: 40,
  tags:         ['media', 'accountability', 'platforms', 'nominalisation', 'bounded-concession'],
  createdAt:    '2026-12-19',

  cover: { accent: '#C07A54', emoji: '⬇️' },

  references: [
    { citation: 'Clark, M. (2020). DRAG THEM: A brief etymology of so-called "cancel culture". Communication and the Public, 5(3-4), 88–92.', url: 'https://doi.org/10.1177/2057047320961562', note: 'Reference text for the framing.' },
  ],

  audio: {
    durationSec: 128,
    speakers: [
      { id: 'host', displayName: 'Host', accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'cjVigY5qzO86Huf0OWal', name: 'Eric', note: 'ElevenLabs · mature US male — radio interviewer.' } },
      { id: 'aysha', displayName: 'Aysha', accent: 'UK', gender: 'f',
        suggestedVoice: { voiceId: 'XB0fDUnXU5powFXDhCwa', name: 'Charlotte', note: 'ElevenLabs · British female, precise — media-ethics academic.' } },
    ],
    script: [
      { speakerId: 'host',  approxStartSec:   0, text: 'Aysha, a 2.3-million-follower influencer lost every sponsor in forty-eight hours this week. The press called it a cancellation, justice, mob rule — pick your word. What was it, actually?' },
      { speakerId: 'aysha', approxStartSec:  14, text: 'None of those labels does the work. "Cancellation" is a shorthand that collapses three very different things into one event. If we want to say anything useful, we have to separate them.' },
      { speakerId: 'host',  approxStartSec:  28, text: 'Separate what from what?' },
      { speakerId: 'aysha', approxStartSec:  30, text: 'First: the social sanction — public criticism, lost audience, reputation damage. That one is as old as reputation itself. Second: the commercial cut-off — sponsors leaving within hours. That\'s a modern mechanism, driven by brand-safety contracts and reputational insurance. Third: the possibility of re-entry — can this person ever come back, in what form, after how long? And that\'s where the real action is, and almost nobody is asking.' },
      { speakerId: 'host',  approxStartSec:  61, text: 'Why do people confuse those three?' },
      { speakerId: 'aysha', approxStartSec:  64, text: 'Because they feel like one event from the outside. All three happen to the same person in the same news cycle. But each is driven by different actors, with different incentives, on different timescales. Granted, if your job is to lose your sponsors, the distinction feels academic. But if your job is to design a platform, a brand policy, or a public conversation, collapsing the three is how you make bad rules.' },
      { speakerId: 'host',  approxStartSec:  88, text: 'What about the proportionality question? Was the response calibrated to what he did?' },
      { speakerId: 'aysha', approxStartSec:  95, text: 'By our reading, the social sanction looked roughly proportionate to the behaviour the video showed. The commercial cut-off was not calibrated to proportionality at all — it was calibrated to fear of being named on a trending timeline. Those are different arithmetics. And on re-entry — this is the part the industry never designs for — there is no process. There is just time, and the memory of whoever happens to be watching eighteen months later.' },
      { speakerId: 'host',  approxStartSec: 125, text: 'That sounds like it needs to be fixed.' },
      { speakerId: 'aysha', approxStartSec: 128, text: 'It does. And I\'d rather that argument happen now, in clear language, than during the next event.' },
    ],
  },

  steps: [
    {
      kind: 'lead-in', title: 'Before we start', hookEmoji: '⬇️',
      intro: 'Every few weeks, a public figure loses their sponsors in forty-eight hours. We call it "cancellation". Today Dr. Aysha Patel argues the word collapses three different things into one, and that the real question — can someone come back? — is the one nobody is designing for.',
      openQuestions: [
        { id: 'li1', prompt: 'When a public figure loses sponsors suddenly, is the right word "justice", "cancellation", or something more specific?' },
        { id: 'li2', prompt: 'Aysha says re-entry has "no process — just time". Should there be a process? What would it look like?' },
        { id: 'li3', prompt: 'Is losing a sponsor the same thing as losing an audience? Why do we keep treating them as the same event?' },
      ],
    },
    {
      kind: 'vocab', title: 'Key vocabulary', intro: '10 B2 items.',
      items: [
        { id: 'v1', word: 'a cancellation (= public exit)',  pos: 'noun',   translation: 'Una cancelación (expulsión pública).', example: 'The press called it a cancellation.',               definition: 'B2 media term for a rapid public loss of audience and sponsors' },
        { id: 'v2', word: 'a social sanction',                pos: 'noun',   translation: 'Una sanción social.',           example: 'The social sanction — public criticism, lost audience.', definition: 'informal community-level punishment via criticism and distance' },
        { id: 'v3', word: 'a commercial cut-off',             pos: 'noun',   translation: 'Un corte comercial.',           example: 'The commercial cut-off — sponsors leaving within hours.', definition: 'formal loss of contracts and revenue' },
        { id: 'v4', word: 'brand-safety',                     pos: 'noun',   translation: 'Seguridad de marca.',           example: 'Driven by brand-safety contracts.',                   definition: 'the industry-wide practice of distancing brands from controversial figures' },
        { id: 'v5', word: 'the possibility of re-entry',      pos: 'phrase', translation: 'La posibilidad de reincorporarse.', example: 'The possibility of re-entry.',                     definition: 'the question of whether (and how) a person can rejoin public life' },
        { id: 'v6', word: 'proportionate / calibrated to X',  pos: 'phrase', translation: 'Proporcional / calibrado a X.', example: 'Calibrated to proportionality.',                       definition: 'B2 critical phrase: matching the response to the severity' },
        { id: 'v7', word: 'a trending timeline',              pos: 'noun',   translation: 'Un timeline en tendencia.',     example: 'Fear of being named on a trending timeline.',         definition: 'a social platform feed that currently has mass public attention' },
        { id: 'v8', word: 'a different arithmetic',           pos: 'phrase', translation: 'Una matemática distinta.',      example: 'Those are different arithmetics.',                     definition: 'B2 metaphor: a process with different values and inputs' },
        { id: 'v9', word: 'no process — just time',           pos: 'phrase', translation: 'No hay proceso — solo tiempo.', example: 'There is no process. There is just time.',             definition: 'B2 rhetorical framing: the absence of a designed mechanism' },
        { id: 'v10', word: 'in clear language',               pos: 'phrase', translation: 'En lenguaje claro.',            example: 'I\'d rather that argument happen now, in clear language.', definition: 'B2 register move: calmly, before an emotional moment' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: '"Brand safety" refers to…',
          options: [
            { id: 'a', text: 'making products that are safe to use' },
            { id: 'b', text: 'keeping brands away from scandals' },
            { id: 'c', text: 'protecting the logo of a company' }
          ],
          correct: 'b', explain: 'Aysha says sponsors leave within hours because of "brand-safety contracts".' },
        { kind: 'mcq', id: 'vq2', prompt: '"Calibrated to proportionality" means…',
          options: [
            { id: 'a', text: 'as serious as what happened' },
            { id: 'b', text: 'checked by a team of lawyers' },
            { id: 'c', text: 'measured in exact numbers' }
          ],
          correct: 'a', explain: 'Aysha says the social sanction "looked roughly proportionate to the behaviour the video showed".' },
        { kind: 'mcq', id: 'vq3', prompt: '"No process — just time" means there is…',
          options: [
            { id: 'a', text: 'no plan, so it depends on who remembers' },
            { id: 'b', text: 'no consequence for the person at all' },
            { id: 'c', text: 'a legal process that takes a long time' }
          ],
          correct: 'a', explain: 'Aysha says there is only time, "and the memory of whoever happens to be watching eighteen months later".' },
      ],
    },
    {
      kind: 'prediction', title: 'What will you hear?', intro: 'Guess.',
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'Will Aysha accept "cancellation" as the right word?',
          options: [
            { id: 'a', text: 'she will refuse to engage' },
            { id: 'b', text: 'yes' },
            { id: 'c', text: 'no — she will split the event into three different things' }
          ],
          correct: 'c', explain: 'She says that one word "collapses three very different things into one event".' },
        { kind: 'mcq', id: 'p2', prompt: 'Which of the three will she call the unexamined one?',
          options: [
            { id: 'a', text: 'the possibility of re-entry' },
            { id: 'b', text: 'the social sanction' },
            { id: 'c', text: 'the commercial cut-off' }
          ],
          correct: 'a', explain: 'Listen for "almost nobody is asking". It is about what happens much later.' },
      ],
    },
    {
      kind: 'gist', title: 'Listen for the big picture', intro: 'First listen.',
      listenFor: ['The three different things', 'The proportionality distinction', 'The re-entry gap'],
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'What are Aysha\'s three things?',
          options: [
            { id: 'a', text: 'the audience, the sponsors and the platform where it happened' },
            { id: 'b', text: 'public criticism, the loss of sponsors and a possible return' },
            { id: 'c', text: 'the question of guilt, the trial and the final punishment' }
          ],
          correct: 'b', explain: 'She separates the social sanction, the commercial cut-off and "the possibility of re-entry".' },
        { kind: 'mcq', id: 'g2', prompt: 'According to Aysha, the commercial cut-off was calibrated to…',
          options: [
            { id: 'a', text: 'the legal risk of keeping the contract' },
            { id: 'b', text: 'a feeling of moral responsibility' },
            { id: 'c', text: 'the fear of being named online' }
          ],
          correct: 'c', explain: 'Aysha says "it was calibrated to fear of being named on a trending timeline".' },
        { kind: 'true-false', id: 'g3', prompt: 'Aysha says the industry has a well-designed process for re-entry.',
          correct: 'F', explain: 'She says there is no process — just time.' },
        { kind: 'mcq', id: 'g4', prompt: 'Why does Aysha prefer this conversation NOW?',
          options: [
            { id: 'a', text: 'to earn money while people are interested' },
            { id: 'b', text: 'to agree on rules before it happens again' },
            { id: 'c', text: 'to give the influencer a chance to answer' }
          ],
          correct: 'b', explain: 'Aysha wants the argument now, "in clear language", rather than "during the next event".' },
      ],
      allowTranscript: false,
    },
    {
      kind: 'detail', title: 'Listen for the details', intro: 'Second listen.', allowTranscript: true,
      questions: [
        { kind: 'gap-fill', id: 'd1', sentence: 'The influencer had ___ million followers.',
          answers: ['2.3'], alts: [['two point three']], hint: 'A specific number.' },
        { kind: 'mcq', id: 'd2', prompt: 'How long did sponsors take to disappear?',
          options: [
            { id: 'a', text: 'forty-eight days' },
            { id: 'b', text: 'forty-eight hours' },
            { id: 'c', text: 'a week' }
          ],
          correct: 'b', explain: 'The host says the influencer "lost every sponsor in forty-eight hours this week".' },
        { kind: 'gap-fill', id: 'd3', sentence: 'Aysha says re-entry is driven by "the memory of whoever happens to be watching ___ months later".',
          answers: ['eighteen'], alts: [['18']], hint: 'A specific time window.' },
        { kind: 'true-false', id: 'd4', prompt: 'Aysha says the social sanction looked roughly PROPORTIONATE to the behaviour the video showed.',
          correct: 'T', explain: 'Verbatim.' },
        { kind: 'mcq', id: 'd5', prompt: 'When Aysha says "collapsing the three is how you make bad rules", she is addressing…',
          options: [
            { id: 'a', text: 'people who design platforms and policies' },
            { id: 'b', text: 'lawyers who work for the influencers' },
            { id: 'c', text: 'individual users who follow influencers' }
          ],
          correct: 'a', explain: 'She says "if your job is to design a platform, a brand policy, or a public conversation".' },
        { kind: 'gap-fill', id: 'd6', sentence: 'The influencer lost every sponsor in ___ hours.',
          answers: ['forty-eight'], alts: [['48']], hint: 'The exact timeframe the host opens with.' },
      ],
    },
    {
      kind: 'language-awareness', title: 'Notice these expressions', intro: 'Five expressions from the conversation that you can reuse.',
      chunks: [
        { id: 'c1', chunk: 'none of those labels does the work', category: 'discourse-marker', gloss: 'Ninguna de esas etiquetas cumple la función.', example: 'None of those labels does the work.', notice: 'B2 debate move. Rejects multiple framings in one short line before offering a better one.' },
        { id: 'c2', chunk: 'collapses X into Y', category: 'collocation', gloss: 'Agrupa / fusiona X en Y.', example: 'A shorthand that collapses three very different things into one event.', notice: 'B2 analytical verb. "Collapse X into Y" = oversimplify by merging categories.' },
        {
          id:       'c3',
          chunk:    'granted, X. But if your job is Y',
          category: 'discourse-marker',
          gloss:    'Reconozco X. Pero si tu trabajo es Y.',
          example:  'Granted, if your job is to lose your sponsors, the distinction feels academic. But if your job is to design a platform…',
          notice:   'B2 bounded concession + professional reframe.',
        },
        { id: 'c4', chunk: 'calibrated to X, not to Y', category: 'collocation', gloss: 'Calibrado a X, no a Y.', example: 'Calibrated to fear of being named, not to proportionality.', notice: 'B2 distinction. Names what a mechanism was tuned for versus what it should have been tuned for.' },
        { id: 'c5', chunk: 'that argument should happen in clear language before the next event', category: 'collocation', gloss: 'Esa discusión debería darse en lenguaje claro antes del próximo evento.', example: 'I\'d rather that argument happen now, in clear language, than during the next event.', notice: 'B2 closer. Separates the right conversation from the right moment to have it.' },
      ],
    },
    {
      kind: 'controlled-practice', title: 'Guided practice', intro: 'Use the expressions from Step 6 in short tasks.',
      activities: [
        { kind: 'mcq', id: 'cp1', prompt: 'Which sentence uses "none of those labels does the work" correctly?',
          options: [
            { id: 'a', text: 'The label does work none, because the situation has more layers.' },
            { id: 'b', text: 'None of those labels does the work, as there are more layers.' },
            { id: 'c', text: 'None label works does it, because the situation has more layers.' }
          ],
          correct: 'b', explain: '"None of those" + plural noun + singular verb. "Does the work" means "explains it well".' },
        { kind: 'gap-fill', id: 'cp2', sentence: 'The press ___ three very different events into one story.',
          answers: ['collapses'], alts: [['collapsed']], hint: 'B2 analytical verb.' },
        { kind: 'mcq', id: 'cp3', prompt: 'Which sentence uses the bounded-concession + reframe correctly?',
          options: [
            { id: 'a', text: 'Granted feels the same event, but if you design rules separate them.' },
            { id: 'b', text: 'Rules design separate granted, but it feels like the same event to you.' },
            { id: 'c', text: 'Granted, it feels like one event. But to design rules, separate them.' }
          ],
          correct: 'c', explain: 'It accepts how things feel, and then "But" explains why that is not enough.' },
        { kind: 'gap-fill', id: 'cp4', sentence: 'The policy was ___ to speed, not to accuracy.',
          answers: ['calibrated'], hint: 'B2 critical phrase.' },
        { kind: 'mcq', id: 'cp5', prompt: 'Which sentence uses the "in clear language" closer correctly?',
          options: [
            { id: 'a', text: 'I\'d rather we settle this in clear language now.' },
            { id: 'b', text: 'Clear language settle rather we do this now.' },
            { id: 'c', text: 'Settle now clear language I\'d rather we do this.' }
          ],
          correct: 'a', explain: '"I\'d rather we" + verb expresses a preference about what a group should do.' },
        { kind: 'gap-fill', id: 'cp6', sentence: 'By ___ reading, the sanction was proportionate; the commercial cut-off was not.',
          answers: ['our'], alts: [['my', 'their']], hint: 'B2 hedged attribution.' },
        { kind: 'mcq', id: 'cp7', prompt: 'Which sentence uses "no process — just time" correctly?',
          options: [
            { id: 'a', text: 'Re-entry time process no, and somebody is watching later.' },
            { id: 'b', text: 'Time just no process re-entry, and whoever is watching.' },
            { id: 'c', text: 'There is no process for re-entry — just time.' }
          ],
          correct: 'c', explain: 'The dash introduces the only thing that exists in place of a process.' },
      ],
    },
    {
      kind: 'production', title: 'Now you',
      intro: '2 minutes speaking or 140 words writing.',
      mode: 'speaking',
      prompt: 'Pick a public figure in your country who lost reputation/sponsors/audience recently. Separate the THREE different things that happened to them (social sanction, commercial cut-off, re-entry question). Argue which of the three was calibrated to proportionality and which was not. Use at least one "none of those labels does the work", one "calibrated to X, not Y", and one closer "in clear language, before the next event".',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minSeconds: 120,
    },
  ],
};
