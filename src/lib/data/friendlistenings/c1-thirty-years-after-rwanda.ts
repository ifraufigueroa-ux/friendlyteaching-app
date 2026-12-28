// Friendlistenings® — C1 · Thirty years after the Rwandan genocide
//
// A ~3:00 academic interview. Dr Francine Umutesi, a political
// scientist who has worked on post-genocide reconciliation in Rwanda
// and Bosnia-Herzegovina, is asked by host David Kaufman what the
// Rwandan model has actually produced thirty years on — and where it
// has stopped producing.
//
// CEFR: C1 — inversion, cleft, reduced relative clauses, full
// nominalisation, hedged academic register, modal perfects.

import type { FLLesson } from '@/types/friendlistenings';

export const lessonC1ThirtyYearsAfterRwanda: FLLesson = {
  id:           'c1-thirty-years-after-rwanda',
  title:        'Thirty years after the Rwandan genocide',
  subtitle:     'A political scientist on what the reconciliation model has actually produced',
  level:        'C1',
  topic:        'Reconciliation · post-conflict politics · comparative justice',
  scenario:     'Dr Francine Umutesi has worked for two decades on post-genocide reconciliation in Rwanda and comparative cases in Bosnia-Herzegovina. Asked by host David Kaufman what thirty years of the Rwandan model has actually produced, she refuses both the "miracle of reconciliation" narrative and the "authoritarian containment" dismissal.',
  estimatedMin: 48,
  tags:         ['reconciliation', 'political-science', 'comparative-justice', 'inversion', 'cleft', 'critical-thinking'],
  createdAt:    '2026-12-18',

  cover: { accent: '#6B4A5A', emoji: '🕊' },

  references: [
    { citation: 'Clark, P. (2010). The Gacaca Courts, Post-Genocide Justice and Reconciliation in Rwanda. Cambridge University Press.', url: 'https://doi.org/10.1017/CBO9780511761584', note: 'Foundational empirical study of the Gacaca community courts. Francine draws on and amends this framing.' },
    { citation: 'Straus, S. (2019). The Order of Genocide: Race, Power and War in Rwanda. Cornell University Press.', note: 'Explanatory framework for why the genocide was executed with such speed.' },
    { citation: 'International Commission of Jurists (2023). Rule of Law in Rwanda: Thirty-Year Review.', note: 'Independent assessment Francine cites on the political-space critique.' },
    { citation: 'Ingelaere, B. (2016). Inside Rwanda\'s Gacaca Courts: Seeking Justice after Genocide. University of Wisconsin Press.', note: 'The ethnography Francine refers to for lived-experience data.' },
    { citation: 'African Union Commission (2024). Thirty Years After: Comparative Lessons from Rwanda for Conflict Societies.', note: 'The policy framing David references at the start.' },
  ],

  audio: {
    durationSec: 180,
    speakers: [
      { id: 'david',    displayName: 'David',    accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'flq6f7yk4E4fJM5XTYuZ', name: 'Michael', note: 'ElevenLabs · American male narrator — host who\'s read the comparative literature and wants Francine to push past the headline.' } },
      { id: 'francine', displayName: 'Francine', accent: 'UK', gender: 'f',
        suggestedVoice: { voiceId: 'XB0fDUnXU5powFXDhCwa', name: 'Charlotte', note: 'ElevenLabs · British female, precise — political scientist with field-work weight, careful about every claim.' } },
    ],
    script: [
      { speakerId: 'david',    approxStartSec:   0, text: 'Francine, thirty years on, the Rwandan reconciliation model is repeatedly cited as the one that worked. Policymakers from Sri Lanka to Colombia visit Kigali to learn from it. Is the model as transferable as the delegations assume?' },
      { speakerId: 'francine', approxStartSec:  16, text: 'The honest answer is that the model has produced three distinct outcomes that are usually collapsed into one, and you can\'t transfer the composite — you have to disaggregate it. One: the Gacaca courts processed over a million cases between 2005 and 2012, which no formal justice system on earth could have handled. Two: the public commitment to a shared Rwandan identity over Hutu and Tutsi ethnic categories has materially reshaped the discourse of daily life. Three: the political space in which disagreement with the governing framework is possible has narrowed severely. Delegations tend to come for the first two and quietly ignore the third, which is precisely what makes the composite unreproducible.' },
      { speakerId: 'david',    approxStartSec:  59, text: 'That\'s a strong charge about the political space. Is that a judgement about this government specifically, or about the trade-off at the heart of the model?' },
      { speakerId: 'francine', approxStartSec:  67, text: 'It\'s about the trade-off, and here I want to be careful. Rarely has a reconciliation model succeeded at scale without closing some political space; the question is how much, and for how long, and whether the closure can be re-opened once the first generation has passed. Granted, the Rwandan state would say — and has said — that political pluralism in the immediate aftermath of genocide would have been catastrophic. The literature supports that claim, by and large, for the first decade. What\'s under-examined is whether the closure that was defensible in 2004 is still defensible in 2024.' },
      { speakerId: 'david',    approxStartSec: 109, text: 'What about the second outcome — the reshaping of ethnic discourse? That\'s the one that\'s most often cited as proof of success.' },
      { speakerId: 'francine', approxStartSec: 120, text: 'And it\'s real. Not until I did fieldwork in rural prefectures did I appreciate how far the "I am Rwandan" framing had penetrated below the elite layer. It isn\'t only an elite project. But — and the ethnographic work is clear on this — the private lexicon has not fully caught up with the public one. Which means that if you measure it by public speech, reconciliation looks nearly complete; if you measure it by what people say in kitchens, there is still work the next generation will have to do, and it will not be easy work.' },
      { speakerId: 'david',    approxStartSec: 154, text: 'If you were advising a country at the start of a post-conflict transition today, what would you lift from Rwanda — and what would you leave?' },
      { speakerId: 'francine', approxStartSec: 161, text: 'I would lift the courage to prioritise scale over doctrinal purity in the first decade. I would lift the commitment to deliberate unifying language. What I would leave is the assumption that political closure, having been necessary, can be indefinitely postponed. That is the piece the comparative literature is finally ready to ask about.' },
    ],
  },

  steps: [
    {
      kind: 'lead-in', title: 'Before we start', hookEmoji: '🕊',
      intro: 'The Rwandan reconciliation model is one of the most discussed cases in comparative post-conflict politics. It is also, in the policy world, the most under-analysed. Today, Francine Umutesi separates the three distinct outcomes that are usually bundled together, and names the trade-off most delegations quietly refuse to see. Sources at the bottom of this card.',
      openQuestions: [
        { id: 'li1', prompt: 'What do you already associate with "Rwanda" and "reconciliation"? How much of that is fact, and how much is narrative that circulates in policy slideshows?' },
        { id: 'li2', prompt: 'Is political closure defensible AFTER a genocide? For how long? Who should decide when it can be re-opened?' },
        { id: 'li3', prompt: 'If the private language and the public language of a reconciliation don\'t match, which one is "the truth"?' },
      ],
    },
    {
      kind: 'vocab', title: 'Key vocabulary', intro: '12 C1 items.',
      items: [
        { id: 'v1', word: 'reconciliation (model)',     pos: 'noun', translation: 'Un modelo de reconciliación.', example: 'The Rwandan reconciliation model.', definition: 'a national framework for rebuilding social and political life after mass violence' },
        { id: 'v2', word: 'to disaggregate (a composite)', pos: 'verb', translation: 'Desagregar (un compuesto).', example: 'You have to disaggregate it.', definition: 'to separate a bundled whole into its distinct component parts' },
        { id: 'v3', word: 'the Gacaca courts',           pos: 'noun', translation: 'Los tribunales Gacaca (justicia comunitaria).', example: 'The Gacaca courts processed over a million cases.', definition: 'the community-based tribunals Rwanda used to process genocide cases' },
        { id: 'v4', word: 'political space',             pos: 'noun', translation: 'Espacio político.', example: 'The political space in which disagreement is possible has narrowed severely.', definition: 'the practical range of opinions and parties that can function without being suppressed' },
        { id: 'v5', word: 'unreproducible / transferable', pos: 'adjective', translation: 'No reproducible / transferible.', example: 'That\'s what makes the composite unreproducible.', definition: 'C1 terms for whether a policy outcome can be replicated elsewhere' },
        { id: 'v6', word: 'a trade-off at the heart of',  pos: 'phrase', translation: 'Una disyuntiva en el corazón de.', example: 'A trade-off at the heart of the model.', definition: 'a structural compromise that cannot be avoided without changing the model itself' },
        { id: 'v7', word: 'under-examined',               pos: 'adjective', translation: 'Poco examinado/a.', example: 'What\'s under-examined is whether the closure that was defensible in 2004 is still defensible in 2024.', definition: 'C1 academic register — "not sufficiently investigated"' },
        { id: 'v8', word: 'public / private lexicon',     pos: 'noun', translation: 'Léxico público / privado.', example: 'The private lexicon has not fully caught up with the public one.', definition: 'C1 sociolinguistic framing — the words used in public spaces vs. the words used at home' },
        { id: 'v9', word: 'rural prefectures',            pos: 'noun', translation: 'Prefecturas rurales.', example: 'Not until I did fieldwork in rural prefectures did I appreciate how far the framing had penetrated.', definition: 'administrative divisions outside the main cities' },
        { id: 'v10', word: 'doctrinal purity',            pos: 'noun', translation: 'Pureza doctrinal.', example: 'I would lift the courage to prioritise scale over doctrinal purity.', definition: 'strict adherence to a legal or ideological framework at the cost of practical reach' },
        { id: 'v11', word: 'indefinitely postponed',      pos: 'phrase', translation: 'Postergado indefinidamente.', example: 'The assumption that political closure can be indefinitely postponed.', definition: 'C1 phrase — delayed without a specified end point' },
        { id: 'v12', word: 'the piece the literature is finally ready to ask about', pos: 'phrase', translation: 'La pieza sobre la cual la literatura por fin está lista para preguntar.', example: 'That is the piece the comparative literature is finally ready to ask about.', definition: 'C1 academic framing of a question the field has been avoiding until now' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: 'To "disaggregate a composite" is to…',
          options: [
            { id: 'a', text: 'separate a whole into its parts' },
            { id: 'b', text: 'combine many parts into a whole' },
            { id: 'c', text: 'ignore the parts of the whole' }
          ],
          correct: 'a', explain: 'Francine says three outcomes "are usually collapsed into one", so she separates them.' },
        { kind: 'mcq', id: 'vq2', prompt: '"Political space" refers to…',
          options: [
            { id: 'a', text: 'the distance between two parties on a map' },
            { id: 'b', text: 'the freedom to disagree and to organise' },
            { id: 'c', text: 'the building where the government meets' }
          ],
          correct: 'b', explain: 'Francine describes it as the space "in which disagreement with the governing framework is possible".' },
        { kind: 'mcq', id: 'vq3', prompt: '"Under-examined" means…',
          options: [
            { id: 'a', text: 'sufficiently investigated' },
            { id: 'b', text: 'not sufficiently investigated' },
            { id: 'c', text: 'examined by juniors only' }
          ],
          correct: 'b', explain: '"Under-" means "not enough", as in "underpaid" or "underfunded".' },
        { kind: 'mcq', id: 'vq4', prompt: 'If a decision has been "indefinitely postponed", it has been…',
          options: [
            { id: 'a', text: 'carried out as planned' },
            { id: 'b', text: 'delayed with no end date' },
            { id: 'c', text: 'delayed by two weeks' }
          ],
          correct: 'b', explain: '"Indefinitely" means without a limit. Francine says political closure cannot last like that.' },
      ],
    },
    {
      kind: 'prediction', title: 'What will you hear?', intro: 'Guess.',
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'Francine will argue that the Rwandan model has produced…',
          options: [
            { id: 'a', text: 'a single success' },
            { id: 'b', text: 'three distinct outcomes that are usually collapsed into one' },
            { id: 'c', text: 'only failures' }
          ],
          correct: 'b', explain: 'She wants to separate results that visitors usually mix together.' },
        { kind: 'mcq', id: 'p2', prompt: 'What will Francine be most careful NOT to dismiss?',
          options: [
            { id: 'a', text: 'the Gacaca scale achievement' },
            { id: 'b', text: 'the reality of the political closure trade-off' },
            { id: 'c', text: 'both of the above' }
          ],
          correct: 'c', explain: 'She recognises the scale of the courts and also the political cost, without choosing one side.' },
      ],
    },
    {
      kind: 'gist', title: 'Listen for the big picture', intro: 'First listen.',
      listenFor: ['The three distinct outcomes', 'The trade-off Francine refuses to hide', 'Her final advice to a country at the start of transition'],
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'Which THREE outcomes does Francine disaggregate?',
          options: [
            { id: 'a', text: 'economic growth, more tourism and more foreign trade' },
            { id: 'b', text: 'UN support, press coverage and larger flows of aid' },
            { id: 'c', text: 'mass trials, a shared identity and less political space' }
          ],
          correct: 'c', explain: 'She counts them: the Gacaca courts, the "shared Rwandan identity" and a political space that "has narrowed severely".' },
        { kind: 'mcq', id: 'g2', prompt: 'Francine says delegations visit Kigali to learn from…',
          options: [
            { id: 'a', text: 'the first two outcomes, but not the third' },
            { id: 'b', text: 'the third outcome, more than the others' },
            { id: 'c', text: 'none of the three, because they disagree' }
          ],
          correct: 'a', explain: 'That\'s why the composite is "unreproducible".' },
        { kind: 'true-false', id: 'g3', prompt: 'Francine says the political closure that was defensible in 2004 is automatically defensible in 2024.',
          correct: 'F', explain: 'She says the opposite — "what\'s under-examined is whether…".' },
        { kind: 'mcq', id: 'g4', prompt: 'Her final advice to a new post-conflict country is to LIFT from Rwanda…',
          options: [
            { id: 'a', text: 'the courage to choose scale, and unifying language' },
            { id: 'b', text: 'the exact mechanism of the local Gacaca courts' },
            { id: 'c', text: 'the whole model, without changing any part of it' }
          ],
          correct: 'a', explain: 'She would "lift the courage to prioritise scale" and "the commitment to deliberate unifying language".' },
      ],
      allowTranscript: false,
    },
    {
      kind: 'detail', title: 'Listen for the details', intro: 'Second listen.', allowTranscript: true,
      questions: [
        { kind: 'gap-fill', id: 'd1', sentence: 'The Gacaca courts processed over ___ cases between 2005 and 2012.',
          answers: ['a million'], alts: [['one million', '1 million']], hint: 'A round large number.' },
        { kind: 'mcq', id: 'd2', prompt: 'Why does Francine say the Rwandan composite is "unreproducible"?',
          options: [
            { id: 'a', text: 'Because visitors ignore the political cost of it' },
            { id: 'b', text: 'Because Rwanda refuses to share its documents' },
            { id: 'c', text: 'Because it only worked in Rwanda by coincidence' }
          ],
          correct: 'a', explain: 'Delegations "come for the first two and quietly ignore the third", which is part of how it worked.' },
        { kind: 'gap-fill', id: 'd3', sentence: 'Francine says the ___ lexicon has not fully caught up with the public one.',
          answers: ['private'], hint: 'What happens in kitchens, not stadiums.' },
        { kind: 'true-false', id: 'd4', prompt: 'Francine would LEAVE the assumption that political closure, having been necessary, can be indefinitely postponed.',
          correct: 'T', explain: 'Verbatim.' },
        { kind: 'mcq', id: 'd5', prompt: 'When Francine says "Not until I did fieldwork in rural prefectures did I appreciate how far the framing had penetrated below the elite layer", she is using…',
          options: [
            { id: 'a', text: 'inversion after "not until"' },
            { id: 'b', text: 'a question in the simple past' },
            { id: 'c', text: 'reported speech without "that"' }
          ],
          correct: 'a', explain: 'The auxiliary comes before the subject in the main clause: "did I appreciate". It stresses the moment of discovery.' },
        { kind: 'mcq', id: 'd6', prompt: 'When Francine says "Rarely has a reconciliation model succeeded at scale without closing some political space", she is using…',
          options: [
            { id: 'a', text: 'inversion after "rarely"' },
            { id: 'b', text: 'a conditional without "if"' },
            { id: 'c', text: 'a quote from a book' }
          ],
          correct: 'a', explain: 'Classic C1 inversion for analytical authority.' },
      ],
    },
    {
      kind: 'language-awareness', title: 'Notice these expressions', intro: '6 C1 moves.',
      chunks: [
        { id: 'c1', chunk: 'you can\'t transfer the composite — you have to disaggregate it', category: 'collocation', gloss: 'No se puede transferir el compuesto — hay que desagregarlo.', example: 'You can\'t transfer the composite — you have to disaggregate it.', notice: 'C1 analytical move. "Composite" + "disaggregate" are high-register verbs for separating bundled outcomes into their components. Essential for serious comparative analysis.' },
        { id: 'c2', chunk: 'Rarely has X succeeded without Y', category: 'grammar-pattern', gloss: 'Rara vez ha triunfado X sin Y.', example: 'Rarely has a reconciliation model succeeded at scale without closing some political space.', notice: 'C1 inversion with a negative qualifier — "the trade-off is structural, not optional". Powerful for making a conditional point without sounding deterministic.' },
        { id: 'c3', chunk: 'Not until X did I appreciate Y', category: 'grammar-pattern', gloss: 'No fue hasta X que aprecié Y.', example: 'Not until I did fieldwork in rural prefectures did I appreciate how far the framing had penetrated.', notice: 'C1 inversion for a delayed realisation. Anchored in your own evidence — elegant way to make an empirical point without boasting.' },
        { id: 'c4', chunk: 'what\'s under-examined is whether X is still Y', category: 'collocation', gloss: 'Lo que está poco examinado es si X todavía es Y.', example: 'What\'s under-examined is whether the closure that was defensible in 2004 is still defensible in 2024.', notice: 'C1 academic register. Opens a question that the field has been avoiding, without accusing anyone.' },
        { id: 'c5', chunk: 'I would lift X — I would leave Y', category: 'grammar-pattern', gloss: 'Yo adoptaría X — yo dejaría Y.', example: 'I would lift the courage to prioritise scale… What I would leave is the assumption…', notice: 'C1 parallel-structure advice. Signals both selective learning and selective refusal from a model.' },
        { id: 'c6', chunk: 'that is the piece the literature is finally ready to ask about', category: 'register', gloss: 'Esa es la pieza sobre la cual la literatura por fin está lista para preguntar.', example: 'That is the piece the comparative literature is finally ready to ask about.', notice: 'C1 academic framing. Compact way to signal both intellectual community and the arrival of a question that has been maturing.' },
      ],
    },
    {
      kind: 'controlled-practice', title: 'Guided practice', intro: '8 drills.',
      activities: [
        { kind: 'mcq', id: 'cp1', prompt: 'Which sentence uses C1 inversion correctly?',
          options: [
            { id: 'a', text: 'Not until the reform passed we saw a measurable effect.' },
            { id: 'b', text: 'Not until did the reform pass we saw a measurable effect.' },
            { id: 'c', text: 'Not until the reform passed did we see a measurable effect.' }
          ],
          correct: 'c', explain: 'Auxiliary + subject + base verb after "not until".' },
        { kind: 'gap-fill', id: 'cp2', sentence: '___ has an intervention succeeded at scale without displacing some other outcome.',
          answers: ['Rarely'], hint: 'C1 negative adverbial for inversion.' },
        { kind: 'mcq', id: 'cp3', prompt: 'Which sentence uses "disaggregate" correctly?',
          options: [
            { id: 'a', text: 'We need to disaggregate the headline figure into a bowl.' },
            { id: 'b', text: 'We need to disaggregate the headline figure by shouting.' },
            { id: 'c', text: 'We need to disaggregate the headline figure by cohort before comparing.' }
          ],
          correct: 'c', explain: 'You disaggregate data by a category, for example by cohort, by age or by region.' },
        { kind: 'gap-fill', id: 'cp4', sentence: 'What\'s ___-examined is whether the exception that was defensible in 1998 is still defensible in 2026.',
          answers: ['under'], hint: 'C1 academic hedge.' },
        { kind: 'mcq', id: 'cp5', prompt: 'Which phrase fits? "You can\'t transfer the model wholesale — you have to ___ it first."',
          options: [{ id: 'a', text: 'disaggregate' },
{ id: 'b', text: 'duplicate' },
{ id: 'c', text: 'disregard' }
          ],
          correct: 'a', explain: '"First" is the clue: before you copy a model, you separate it into parts.' },
        { kind: 'gap-fill', id: 'cp6', sentence: 'I would ___ the courage to prioritise reach over doctrinal purity, and I would ___ the assumption that this is only a first-decade problem.',
          answers: ['lift', 'leave'], alts: [['take', 'borrow'], ['reject', 'drop']], hint: 'C1 parallel selective-learning structure.' },
        { kind: 'mcq', id: 'cp7', prompt: '"Political space has narrowed severely" means that…',
          options: [
            { id: 'a', text: 'there is much less room to disagree in public' },
            { id: 'b', text: 'the parliament building is smaller than before' },
            { id: 'c', text: 'politicians have become more polite in public' }
          ],
          correct: 'a', explain: '"Narrowed" describes the range of opinions that people can express safely.' },
        { kind: 'mcq', id: 'cp8', prompt: 'Which sentence uses "the piece the literature is finally ready to ask about" correctly?',
          options: [
            { id: 'a', text: 'That is the piece the literature is about asking finally, after many years of silence.' },
            { id: 'b', text: 'That is the piece the literature is finally ready to ask about: what happens next?' },
            { id: 'c', text: 'That is the piece the literature forgot to ask about: when the first generation passes.' }
          ],
          correct: 'b', explain: '"Ask about" stays at the end, and the colon introduces a real question.' },
      ],
    },
    {
      kind: 'production', title: 'Now you',
      intro: '2 minutes speaking or 170 words writing.',
      mode: 'speaking',
      prompt: 'Pick a country or an institution whose "model" has been held up internationally as a success (Singapore\'s civil service, Finland\'s education, New Zealand\'s pandemic response, Rwanda\'s reconciliation, etc.). Disaggregate the composite into three distinct outcomes, and name honestly which of those a visiting delegation would want to quietly ignore. Use: one C1 inversion ("Rarely has X succeeded without Y"), one "not until I did X did I appreciate Y" sentence drawn from your own experience, and one "what\'s under-examined is whether X is still Y" question. Close with your own "lift / leave" advice to a country at the start of transition.',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5', 'c6'],
      minSeconds: 120,
    },
  ],
};
