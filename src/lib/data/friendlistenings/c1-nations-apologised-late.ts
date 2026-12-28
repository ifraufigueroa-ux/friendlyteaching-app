// Friendlistenings® — C1 · The nations that apologised late
//
// A ~3:00 interview. Dr Ingrid Lövgren, a historian who studies state
// apologies, is pushed by host Marcus on what makes a late state apology
// (Germany to Namibia in 2021, the UK to the Chagossians in 2024,
// Japan's various partial apologies) actually count — and what makes
// one read, in the historical record, as a public-relations exercise.
//
// CEFR: C1 — inversion (rarely, not until, no sooner), it-clefts,
// reduced relative clauses, nominalisation (full), academic hedging,
// integrated idioms, modal perfects.

import type { FLLesson } from '@/types/friendlistenings';

export const lessonC1NationsApologisedLate: FLLesson = {
  id:           'c1-nations-apologised-late',
  title:        'The nations that apologised late',
  subtitle:     'A historian on what makes a state apology real',
  level:        'C1',
  topic:        'History · reconciliation · diplomacy · political ethics',
  scenario:     'Dr Ingrid Lövgren, whose book on state apologies tracks fifty cases over sixty years, is pushed by Sunday-morning host Marcus Odhiambo to explain the gap between apologies that have moved the historical record and apologies that have, in her words, "re-sealed the archive".',
  estimatedMin: 48,
  tags:         ['history', 'political-ethics', 'inversion', 'cleft', 'nominalisation', 'critical-thinking'],
  createdAt:    '2026-12-18',

  cover: { accent: '#4A3E6B', emoji: '🙇' },

  references: [
    { citation: 'Barkan, E. (2000). The Guilt of Nations: Restitution and Negotiating Historical Injustices. Norton.', note: 'Foundational framing text Ingrid cites.' },
    { citation: 'Lind, J. (2008). Sorry States: Apologies in International Politics. Cornell University Press.', url: 'https://doi.org/10.7591/9780801461613', note: 'Quantitative anchor for the "what makes an apology effective" question.' },
    { citation: 'German-Namibian Reconciliation Agreement (2021).', note: 'The Namibia case Ingrid treats as the clearest "moved the record" example.' },
    { citation: 'UK-Mauritius Chagos Archipelago Agreement (2024).', note: 'The UK-Chagos case is still being contested at the time of publication — Ingrid flags this.' },
    { citation: 'Celermajer, D. (2009). The Sins of the Nation and the Ritual of Apologies. Cambridge University Press.', note: 'Ritual / performance framing; Ingrid pushes back on part of it.' },
  ],

  audio: {
    durationSec: 180,
    speakers: [
      { id: 'marcus', displayName: 'Marcus', accent: 'UK', gender: 'm',
        suggestedVoice: { voiceId: 'flq6f7yk4E4fJM5XTYuZ', name: 'Michael', note: 'ElevenLabs · American male narrator-register — Sunday historian-interviewer, careful and specific.' } },
      { id: 'ingrid',displayName: 'Ingrid',accent: 'UK', gender: 'f',
        suggestedVoice: { voiceId: 'ThT5KcBeYPX3keUQqHPh', name: 'Dorothy', note: 'ElevenLabs · British female, deliberate — reads as a Nordic historian with a long argument she has refined for years.' } },
    ],
    script: [
      { speakerId: 'marcus', approxStartSec:   0, text: 'Ingrid, your book tracks fifty state apologies over six decades. Germany to Namibia in 2021. The UK to the Chagossians in 2024. Japan\'s partial apologies across thirty years. You draw a hard line between what you call "moved the record" apologies and "re-sealed the archive" apologies. What\'s the difference, in practice?' },
      { speakerId: 'ingrid', approxStartSec:  20, text: 'The distinction isn\'t about sincerity, which is impossible to assess from outside. It\'s about what the apology obliges the state to do next. Rarely have I seen an effective apology that didn\'t carry three components: an admission that names the harm specifically, not in abstractions; a financial or reparative instrument that cannot be quietly withdrawn by the next government; and an archival release — the records go from classified to accessible. It isn\'t the words that make an apology count. It\'s whether those three things ship with it.' },
      { speakerId: 'marcus', approxStartSec:  54, text: 'The German-Namibian agreement — does that pass your three-part test?' },
      { speakerId: 'ingrid', approxStartSec:  59, text: 'Partially. The admission was explicit — the term "genocide" appears in the text, which it took the Federal Republic over a century to say officially. The financial instrument is substantial, though it has been criticised, with some justification, for routing through aid frameworks rather than reparations law. The archival piece is where I\'d press. Not until last year did the Federal Archive begin a serious review of the colonial-era records. Insofar as that review completes within the decade, the apology will have moved the record. If it stalls, we will be in a different conversation.' },
      { speakerId: 'marcus', approxStartSec:  95, text: 'And the UK-Chagos case?' },
      { speakerId: 'ingrid', approxStartSec:  99, text: 'Early days. What\'s notable is that it is being contested in domestic British politics as we speak, which, in a strange way, is a good sign. An apology nobody wants to walk back is often an apology that didn\'t cost anything. The one that gets argued about, repeatedly, within the country that made it — that\'s the one that has drawn blood.' },
      { speakerId: 'marcus', approxStartSec: 122, text: 'Not everyone will like that framing.' },
      { speakerId: 'ingrid', approxStartSec: 126, text: 'Granted. Although my argument would be: an apology that provokes no domestic cost is almost certainly re-sealing the archive — it\'s a gesture addressed to an international audience, not a reckoning with a national one. That\'s the pattern across the fifty cases. No sooner has the ceremony ended than the file goes quiet again.' },
      { speakerId: 'marcus', approxStartSec: 152, text: 'What would you tell a country considering making an apology now?' },
      { speakerId: 'ingrid', approxStartSec: 157, text: 'Ask yourself which cabinet minister is prepared to resign if the apology fails to produce reparative action within a defined window. If no one is prepared, don\'t make the apology. Not yet. An apology that nobody is personally staking a career on is, historically, an apology the archive quietly absorbs.' },
    ],
  },

  steps: [
    {
      kind: 'lead-in', title: 'Before we start', hookEmoji: '🙇',
      intro: 'In the last twenty-five years, state apologies for historical harm have become a diplomatic genre of their own. Some of them have genuinely moved the historical record. Others have, in Ingrid Lövgren\'s phrase, "re-sealed the archive" — the ceremony ended, the files went quiet again. Today she names the three things that distinguish one kind from the other. Sources at the bottom of this card.',
      openQuestions: [
        { id: 'li1', prompt: 'Has your country ever offered — or received — a state apology? Did anything change afterwards?' },
        { id: 'li2', prompt: 'Is sincerity assessable from outside, or is Ingrid right that only consequences are?' },
        { id: 'li3', prompt: 'Ingrid closes with a hard test: a minister prepared to resign if the apology fails to produce reparative action. Is that a reasonable bar, or an impossible one?' },
      ],
    },
    {
      kind: 'vocab', title: 'Key vocabulary', intro: '12 C1 items.',
      items: [
        { id: 'v1', word: 'a reparative instrument',  pos: 'noun', translation: 'Un instrumento reparativo.', example: 'A financial or reparative instrument that cannot be quietly withdrawn.', definition: 'a formal mechanism (law, treaty, fund) that compensates for historical harm' },
        { id: 'v2', word: 'archival release',          pos: 'noun', translation: 'Apertura de los archivos.', example: 'An archival release — the records go from classified to accessible.', definition: 'the formal declassification of government records' },
        { id: 'v3', word: 'to move the record',        pos: 'phrase', translation: 'Mover (hacer avanzar) el registro histórico.', example: '"Moved the record" apologies.', definition: 'to cause the historical record to be re-opened, revised or extended' },
        { id: 'v4', word: 'to re-seal the archive',    pos: 'phrase', translation: 'Re-sellar el archivo.', example: '"Re-sealed the archive" apologies.', definition: 'to close the record again after a ceremonial reopening — a public performance that prevents further scrutiny' },
        { id: 'v5', word: 'a reckoning (with)',        pos: 'noun', translation: 'Un ajuste de cuentas (con).', example: 'A reckoning with a national audience.', definition: 'a hard honest accounting for past actions' },
        { id: 'v6', word: 'to be contested in domestic politics', pos: 'phrase', translation: 'Ser contestado en la política interna.', example: 'It is being contested in domestic British politics.', definition: 'to provoke debate at home — a sign the apology has real cost' },
        { id: 'v7', word: 'to draw blood',              pos: 'idiom', translation: 'Herir / causar un costo real.', example: 'The one that has drawn blood.', definition: 'to impose a real political or personal cost; figurative use' },
        { id: 'v8', word: 'to stake (one\'s) career on', pos: 'phrase', translation: 'Jugarse la carrera por.', example: 'Nobody is personally staking a career on it.', definition: 'to tie your professional future to the outcome of a specific commitment' },
        { id: 'v9', word: 'with some justification',    pos: 'phrase', translation: 'Con alguna razón / con razón parcial.', example: 'Criticised, with some justification, for routing through aid frameworks.', definition: 'C1 hedged concession — the criticism has merit but is not the whole story' },
        { id: 'v10', word: 'a gesture addressed to',    pos: 'phrase', translation: 'Un gesto dirigido a.', example: 'A gesture addressed to an international audience, not a reckoning with a national one.', definition: 'C1 framing for performative actions aimed at the wrong audience' },
        { id: 'v11', word: 'to ship with (something)',  pos: 'verb', translation: 'Enviar / incluir junto con (algo).', example: 'Whether those three things ship with it.', definition: 'C1 tech-adjacent usage — to be included at the point of delivery' },
        { id: 'v12', word: 'to quietly absorb (something)', pos: 'phrase', translation: 'Absorber silenciosamente (algo).', example: 'An apology the archive quietly absorbs.', definition: 'C1 collocation — to neutralise something by incorporating it without visible change' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: 'To "draw blood" in a political sense means to…',
          options: [
            { id: 'a', text: 'injure somebody during a protest' },
            { id: 'b', text: 'have a real cost for someone' },
            { id: 'c', text: 'take information from a survey' }
          ],
          correct: 'b', explain: 'Ingrid uses it for the apology "that gets argued about, repeatedly, within the country that made it".' },
        { kind: 'mcq', id: 'vq2', prompt: 'A "reckoning with X" is…',
          options: [
            { id: 'a', text: 'a hard honest accounting for X' },
            { id: 'b', text: 'a mathematical calculation' },
            { id: 'c', text: 'a diplomatic meeting' }
          ],
          correct: 'a', explain: 'Ingrid contrasts it with "a gesture": a reckoning means facing what you did.' },
        { kind: 'mcq', id: 'vq3', prompt: 'If a critique comes "with some justification", it is…',
          options: [
            { id: 'a', text: 'completely right' },
            { id: 'b', text: 'partly valid' },
            { id: 'c', text: 'completely wrong' }
          ],
          correct: 'b', explain: '"Some" limits it. There are good reasons for the criticism, but it is not the whole story.' },
        { kind: 'mcq', id: 'vq4', prompt: 'If something is "quietly absorbed" by a system, it…',
          options: [
            { id: 'a', text: 'is incorporated with celebration' },
            { id: 'b', text: 'is neutralised without visible change' },
            { id: 'c', text: 'is loudly rejected' }
          ],
          correct: 'b', explain: 'The point is that the system does not change.' },
      ],
    },
    {
      kind: 'prediction', title: 'What will you hear?', intro: 'Guess.',
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'Ingrid\'s test for an effective state apology will probably rest on…',
          options: [
            { id: 'a', text: 'length of the ceremony' },
            { id: 'b', text: 'sincerity of the speaker' },
            { id: 'c', text: 'three specific components: specific admission, binding reparative instrument, archival release' }
          ],
          correct: 'c', explain: 'She says that sincerity "is impossible to assess from outside", so she needs things you can check.' },
        { kind: 'mcq', id: 'p2', prompt: 'Her closing recommendation to a government considering an apology will be…',
          options: [
            { id: 'a', text: '"ask which minister is prepared to resign if it fails to produce reparative action"' },
            { id: 'b', text: '"delay it indefinitely"' },
            { id: 'c', text: '"outsource it to an NGO"' }
          ],
          correct: 'a', explain: 'Her test is about real cost: somebody has to risk something if the apology leads to nothing.' },
      ],
    },
    {
      kind: 'gist', title: 'Listen for the big picture', intro: 'First listen.',
      listenFor: ['The three components Ingrid names', 'Her reading of the German-Namibian case', 'Her closing test for a government'],
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'Ingrid\'s three components of an effective apology are:',
          options: [
            { id: 'a', text: 'a legal case, a vote in the UN and wide media coverage' },
            { id: 'b', text: 'a specific admission, real reparation and open archives' },
            { id: 'c', text: 'a formal speech, a royal visit and the removal of statues' }
          ],
          correct: 'b', explain: 'She asks for "an admission that names the harm specifically", a reparative instrument and "an archival release".' },
        { kind: 'mcq', id: 'g2', prompt: 'How does Ingrid read the German-Namibian apology?',
          options: [
            { id: 'a', text: 'it fails all three parts of her test' },
            { id: 'b', text: 'it is completely effective in every way' },
            { id: 'c', text: 'it passes in part, with doubts remaining' }
          ],
          correct: 'c', explain: 'She answers "Partially": the admission is explicit, but "The archival piece is where I\'d press."' },
        { kind: 'true-false', id: 'g3', prompt: 'Ingrid says the UK-Chagos case being contested in domestic British politics is a bad sign.',
          correct: 'F', explain: 'She says the opposite — it\'s a GOOD sign.' },
        { kind: 'mcq', id: 'g4', prompt: 'Ingrid\'s closing test for a country considering an apology is:',
          options: [
            { id: 'a', text: 'Would a minister resign if it failed?' },
            { id: 'b', text: 'Would the UN vote in favour of it?' },
            { id: 'c', text: 'Would the victims forgive the country?' }
          ],
          correct: 'a', explain: 'She says "If no one is prepared, don\'t make the apology. Not yet."' },
      ],
      allowTranscript: false,
    },
    {
      kind: 'detail', title: 'Listen for the details', intro: 'Second listen.', allowTranscript: true,
      questions: [
        { kind: 'gap-fill', id: 'd1', sentence: 'Ingrid\'s book tracks ___ state apologies over six decades.',
          answers: ['fifty'], alts: [['50']], hint: 'Exact number.' },
        { kind: 'mcq', id: 'd2', prompt: 'The word that took the Federal Republic over a century to say officially was…',
          options: [{ id: 'a', text: '"genocide"' },
{ id: 'b', text: '"apology"' },
{ id: 'c', text: '"colony"' }
          ],
          correct: 'a', explain: 'She says "the term \'genocide\' appears in the text, which it took the Federal Republic over a century to say officially".' },
        { kind: 'mcq', id: 'd3', prompt: 'Ingrid says the German financial instrument has been criticised for…',
          options: [
            { id: 'a', text: 'using aid instead of reparations law' },
            { id: 'b', text: 'being far too large for the budget' },
            { id: 'c', text: 'not existing outside of the text' }
          ],
          correct: 'a', explain: 'She says it was criticised "for routing through aid frameworks rather than reparations law".' },
        { kind: 'true-false', id: 'd4', prompt: 'Ingrid says an apology that provokes NO domestic cost is almost certainly re-sealing the archive.',
          correct: 'T', explain: 'Verbatim.' },
        { kind: 'mcq', id: 'd5', prompt: 'When Ingrid says "Rarely have I seen an effective apology that didn\'t carry three components", she is using…',
          options: [
            { id: 'a', text: 'inversion after a negative adverb' },
            { id: 'b', text: 'a passive in the present perfect' },
            { id: 'c', text: 'a conditional with "if" left out' }
          ],
          correct: 'a', explain: 'After "Rarely" the auxiliary goes before the subject: "have I seen". The effect is emphasis.' },
        { kind: 'mcq', id: 'd6', prompt: 'When she says "No sooner has the ceremony ended than the file goes quiet again", she is using…',
          options: [
            { id: 'a', text: 'inversion, to show one thing follows fast' },
            { id: 'b', text: 'the simple present, to describe a routine' },
            { id: 'c', text: 'reported speech, to repeat another\'s words' }
          ],
          correct: 'a', explain: '"No sooner has X than Y" means that Y happens immediately after X.' },
      ],
    },
    {
      kind: 'language-awareness', title: 'Notice these expressions', intro: '6 C1 moves.',
      chunks: [
        { id: 'c1', chunk: 'Rarely have I seen X that didn\'t Y', category: 'grammar-pattern', gloss: 'Rara vez he visto X que no Y. — inversión C1.', example: 'Rarely have I seen an effective apology that didn\'t carry three components.', notice: 'C1 inversion with "rarely". Carries high analytical authority — "I\'ve seen a lot of these and this pattern holds".' },
        { id: 'c2', chunk: 'No sooner had/has X than Y', category: 'grammar-pattern', gloss: 'Apenas había/ha X cuando Y. — inversión C1.', example: 'No sooner has the ceremony ended than the file goes quiet again.', notice: 'Classic C1 inversion for sequence. Structure: "No sooner + aux + subject + past participle + than + clause".' },
        { id: 'c3', chunk: 'it isn\'t X that makes Y count. it\'s Z (it-cleft)', category: 'grammar-pattern', gloss: 'No es X lo que hace que Y cuente, es Z.', example: 'It isn\'t the words that make an apology count. It\'s whether those three things ship with it.', notice: 'C1 it-cleft used to overturn an assumption. Structure: "It is/isn\'t + X + that/who + verb". Combines well with a follow-up clean reframe.' },
        { id: 'c4', chunk: 'Not until X did Y', category: 'grammar-pattern', gloss: 'Hasta que X no, no Y. — inversión condicional C1.', example: 'Not until last year did the Federal Archive begin a serious review.', notice: 'C1 conditional inversion. Structure: "Not until + clause + aux + subject + base verb". Signals a long-delayed action that finally happened.' },
        { id: 'c5', chunk: 'with some justification', category: 'discourse-marker', gloss: 'Con alguna razón.', example: 'Criticised, with some justification, for routing through aid frameworks.', notice: 'C1 hedged concession — concedes the critique has merit without accepting it in full. More precise than "arguably".' },
        { id: 'c6', chunk: 'a gesture addressed to X, not a reckoning with Y', category: 'collocation', gloss: 'Un gesto dirigido a X, no un ajuste de cuentas con Y.', example: 'A gesture addressed to an international audience, not a reckoning with a national one.', notice: 'C1 critical-thinking structure. Separates the audience the action was performed for from the audience it should have been aimed at. High analytical density.' },
      ],
    },
    {
      kind: 'controlled-practice', title: 'Guided practice', intro: '9 drills.',
      activities: [
        { kind: 'mcq', id: 'cp1', prompt: 'Which sentence uses C1 inversion correctly?',
          options: [
            { id: 'a', text: 'Rarely I have seen a dataset this clean.' },
            { id: 'b', text: 'Rarely have I seen a dataset this clean.' },
            { id: 'c', text: 'Rarely do I saw a dataset this clean.' }
          ],
          correct: 'b', explain: 'Inversion with negative adverbial: auxiliary before subject.' },
        { kind: 'gap-fill', id: 'cp2', sentence: 'No sooner ___ the agreement been signed than the opposition announced it would challenge it.',
          answers: ['had'], hint: 'Past perfect auxiliary in inversion.' },
        { kind: 'mcq', id: 'cp3', prompt: 'Which it-cleft is correctly formed to overturn an assumption?',
          options: [
            { id: 'a', text: 'It isn\'t the salary that matters — it\'s the equity.' },
            { id: 'b', text: 'It isn\'t salary matter — it\'s the equity structure.' },
            { id: 'c', text: 'The salary doesn\'t matter the equity does, in fact.' }
          ],
          correct: 'a', explain: 'The structure is "It isn\'t X that…", followed by "it\'s Y". X is the assumption you correct.' },
        { kind: 'gap-fill', id: 'cp4', sentence: 'Not until the archives were opened ___ historians fully understand the scale of the policy.',
          answers: ['did'], hint: 'Inverted past auxiliary.' },
        { kind: 'mcq', id: 'cp5', prompt: '"With some justification" signals that…',
          options: [
            { id: 'a', text: 'the criticism is fully correct' },
            { id: 'b', text: 'the criticism is right in part' },
            { id: 'c', text: 'the criticism is irrelevant' }
          ],
          correct: 'b', explain: 'It recognises that the critics have a point without accepting everything they say.' },
        { kind: 'gap-fill', id: 'cp6', sentence: 'The programme was a gesture ___ to voters in swing districts, not a reckoning with the underlying failure.',
          answers: ['addressed'], hint: 'The past participle of a verb that means "direct words to an audience". "To" follows it.' },
        { kind: 'mcq', id: 'cp7', prompt: 'Which sentence uses the "it isn\'t X that Y — it\'s Z" structure correctly?',
          options: [
            { id: 'a', text: 'The title isn\'t the decisions that earn the respect of a team.' },
            { id: 'b', text: 'It isn\'t the title that earns respect — it\'s your decisions.' },
            { id: 'c', text: 'It isn\'t title earn respect, it\'s decisions that you make with.' }
          ],
          correct: 'b', explain: 'Both halves need a full form: "It isn\'t X that earns…" and then "it\'s Y".' },
        { kind: 'gap-fill', id: 'cp8', sentence: 'Rarely ___ we seen a review process complete within the original deadline.',
          answers: ['have'], hint: 'Present-perfect inversion.' },
        { kind: 'mcq', id: 'cp9', prompt: 'Which sentence pair uses "not until X did Y" correctly?',
          options: [
            { id: 'a', text: 'Not until 2018 did the committee acknowledge the mistake.' },
            { id: 'b', text: 'Not until 2018 the committee acknowledged the mistake.' },
            { id: 'c', text: 'Not until did 2018 committee acknowledge the mistake.' }
          ],
          correct: 'a', explain: 'Auxiliary + subject + base verb after "not until".' },
      ],
    },
    {
      kind: 'production', title: 'Now you',
      intro: '2 minutes speaking or 170 words writing.',
      mode: 'speaking',
      prompt: 'Think of an apology — personal, institutional or political — that you consider effective, and one you consider performative. Apply Ingrid\'s three-part test: specific admission, binding reparative instrument, archival release (or its equivalent). What was missing? Use at least one C1 inversion ("rarely have I seen" / "not until X did Y" / "no sooner had X than Y"), one it-cleft ("it isn\'t X that matters — it\'s Y"), and close with the "staking a career on it" test rewritten for your own context.',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5', 'c6'],
      minSeconds: 120,
    },
  ],
};
