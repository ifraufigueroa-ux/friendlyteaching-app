import type { Cue } from '../../src/lib/practice/narration';

const heading = (section: number) => ({ section, part: 'heading' as const });
const body = (section: number) => ({ section, part: 'body' as const });
const tip = (section: number) => ({ section, part: 'tip' as const });
const ex = (section: number, index: number) => ({ section, part: 'example' as const, index });

/** Full form, a breath, then the contraction the student repeats. */
const contrast = (section: number, index: number, full: string, short: string): Cue[] => [
  { id: `s${section}-e${index}-a`, at: ex(section, index), parts: [{ say: full, show: full }], then: 'breath' },
  { id: `s${section}-e${index}-b`, at: ex(section, index), parts: [{ say: short, show: short }], then: 'repeat' },
];

/** The first exchange is modelled; in the next ones the student answers first. */
const exchange = (section: number, index: number, q: string, yes: string, no: string, studentFirst: boolean): Cue[] => [
  { id: `s${section}-e${index}-q`, at: ex(section, index), parts: [{ say: q, show: q }], then: studentFirst ? 'think' : 'sentence' },
  { id: `s${section}-e${index}-y`, at: ex(section, index), parts: [{ say: yes, show: yes }], then: studentFirst ? 'sentence' : 'repeat', hide: studentFirst },
  { id: `s${section}-e${index}-n`, at: ex(section, index), parts: [{ say: no, show: no }], then: 'repeat', hide: studentFirst },
];

export const A1_VERB_TO_BE: Cue[] = [
  { id: 's0-h', at: heading(0), parts: [{ say: "Let's learn the verb “to be”." }, { say: 'First, positive forms.', show: 'Positive forms' }], then: 'sentence' },
  { id: 's0-b1', at: body(0), parts: [{ say: 'The verb “to be” has three forms in the present.', show: 'The verb "to be" has three forms in the present:' }], then: 'sentence' },
  { id: 's0-b2', at: body(0), parts: [{ say: 'Use “am” with I.', show: 'am (I)' }], then: 'sentence' },
  { id: 's0-b3', at: body(0), parts: [{ say: 'Use “is” with he, she, and it.', show: 'is (he/she/it)' }], then: 'sentence' },
  { id: 's0-b4', at: body(0), parts: [{ say: 'And use “are” with you, we, and they.', show: 'are (you/we/they)' }], then: 'absorb' },
  { id: 's0-b5', at: body(0), parts: [{ say: 'Use contractions in speech.', show: 'Use contractions in speech.' }], then: 'absorb' },
  ...contrast(0, 0, 'I am a student.', "I'm a student."),
  ...contrast(0, 1, 'She is happy.', "She's happy."),
  ...contrast(0, 2, 'They are from Spain.', "They're from Spain."),

  { id: 's1-h', at: heading(1), parts: [{ say: 'Now, negatives and questions.', show: 'Negatives and questions' }], then: 'sentence' },
  { id: 's1-b1', at: body(1), parts: [{ say: 'To make a negative, add “not” after the verb.', show: 'To make a negative, add "not" after the verb.' }], then: 'absorb' },
  { id: 's1-b2', at: body(1), parts: [{ say: 'To make a question, put the verb before the subject.', show: 'To make a question, put the verb BEFORE the subject.' }], then: 'absorb' },
  ...contrast(1, 0, 'I am not tired.', "I'm not tired."),
  ...contrast(1, 1, 'She is not here.', "She isn't here."),
  { id: 's1-e2', at: ex(1, 2), parts: [{ say: 'Are you ready?', show: 'Are you ready?' }], then: 'repeat' },
  { id: 's1-e3', at: ex(1, 3), parts: [{ say: 'Is she your teacher?', show: 'Is she your teacher?' }], then: 'repeat' },
  { id: 's1-t1', at: tip(1), parts: [
    { say: 'Spanish speakers often skip “to be”.', show: 'Spanish speakers often skip "to be"' },
    { say: 'They say “I tired”, instead of “I am tired”.', show: '"I tired" instead of "I am tired".' },
  ], then: 'sentence' },
  { id: 's1-t2', at: tip(1), parts: [{ say: 'Always keep the verb in English.', show: 'Always keep the verb in English.' }], then: 'absorb' },

  { id: 's2-h', at: heading(2), parts: [{ say: 'Finally, short answers.', show: 'Short answers' }], then: 'sentence' },
  { id: 's2-b1', at: body(2), parts: [{ say: "Don't say just “yes” or “no”.", show: 'Don\'t say just "Yes" or "No".' }], then: 'sentence' },
  { id: 's2-b2', at: body(2), parts: [
    { say: 'Repeat the verb.', show: 'Repeat the verb:' },
    { say: 'Yes, I am.', show: '"Yes, I am"' },
    { say: "No, she isn't.", show: '"No, she isn\'t".' },
  ], then: 'absorb' },
  { id: 's2-b3', at: body(2), parts: [
    { say: 'The verb stays in its full form in a positive short answer.', show: 'The verb stays in its FULL form in a positive short answer' },
    { say: "Not “yes, she's”.", show: '(not "Yes, she\'s").' },
  ], then: 'absorb' },
  ...exchange(2, 0, 'Is she your teacher?', 'Yes, she is.', "No, she isn't.", false),
  ...exchange(2, 1, 'Are you from Mexico?', 'Yes, I am.', "No, I'm not.", true),
  ...exchange(2, 2, 'Are they ready?', 'Yes, they are.', "No, they aren't.", true),

  { id: 'ready', at: { part: 'ready' }, parts: [{ say: "Great work! Now it's your turn." }], then: 'breath' },
];
