// Friendlistenings® — C1 · Who gets to call themselves a refugee
//
// A ~3:00 interview. Dr Leila Nasrallah, a migration law scholar, is
// pushed by host Paloma Reyes on why the category "refugee" has quietly
// expanded, contracted and splintered since 2015 — Syria, Ukraine,
// climate displacement, the recent LGBTQ cases from East Africa — and
// why the question "who qualifies" is never a neutral one.
//
// CEFR: C1 — inversion, cleft, nominalisation full, reduced relative
// clauses, modal perfects, hedged academic register.

import type { FLLesson } from '@/types/friendlistenings';

export const lessonC1WhoGetsToCallRefugee: FLLesson = {
  id:           'c1-who-gets-to-call-refugee',
  title:        'Who gets to call themselves a refugee',
  subtitle:     'A migration-law scholar on a word that keeps moving',
  level:        'C1',
  topic:        'Migration law · international politics · the 1951 Convention',
  scenario:     'Dr Leila Nasrallah teaches migration law and has sat on three UNHCR technical panels. She is pushed by host Paloma Reyes on why the category "refugee", legally defined in 1951, has quietly shifted across Syria, Ukraine, climate displacement and the LGBTQ cases from East Africa — and whose interests are protected, and whose exposed, every time the category moves.',
  estimatedMin: 48,
  tags:         ['migration', 'international-law', 'political-ethics', 'inversion', 'cleft', 'nominalisation', 'critical-thinking'],
  createdAt:    '2026-12-18',

  cover: { accent: '#4A6B7D', emoji: '🚸' },

  references: [
    { citation: '1951 Convention Relating to the Status of Refugees. UNHCR.', url: 'https://www.unhcr.org/1951-refugee-convention', note: 'The founding document Leila keeps returning to.' },
    { citation: 'Hathaway, J. C. (2021). The Rights of Refugees under International Law (2nd ed.). Cambridge University Press.', note: 'Primary doctrinal text for the "persecution-based protection" frame.' },
    { citation: 'McAdam, J. (2012). Climate Change, Forced Migration, and International Law. Oxford University Press.', url: 'https://doi.org/10.1093/acprof:oso/9780199587087.001.0001', note: 'The authoritative text on why the 1951 Convention does not cover climate displacement — Leila cites this as "the limit written into the original text".' },
    { citation: 'UNHCR Global Trends Report (2024).', url: 'https://www.unhcr.org/global-trends', note: 'Comparative data on recognition rates by nationality that Leila references.' },
    { citation: 'Türk, V. (2024). Thirty Years after Rwanda: Rethinking International Protection. Speech to the UN General Assembly.', note: 'Policy framing Leila responds to.' },
  ],

  audio: {
    durationSec: 180,
    speakers: [
      { id: 'paloma', displayName: 'Paloma', accent: 'US', gender: 'f',
        suggestedVoice: { voiceId: 'cgSgspJ2msm6clMCkdW9', name: 'Jessica', note: 'ElevenLabs · expressive US female — host who has read the law and asks the uncomfortable follow-up.' } },
      { id: 'leila',  displayName: 'Leila',  accent: 'UK', gender: 'f',
        suggestedVoice: { voiceId: 'pFZP5JQG7iQjIQuC4Bku', name: 'Lily', note: 'ElevenLabs · warm UK female — reads as a legal academic with field experience, measured and deliberate.' } },
    ],
    script: [
      { speakerId: 'paloma', approxStartSec:   0, text: 'Leila, "refugee" as a legal category was defined in 1951. Since 2015, the category has quietly stretched to cover Syrians, Ukrainians, Venezuelans, LGBTQ claimants from East Africa, and been strenuously refused to climate-displaced populations in the Pacific. What\'s actually moving — the law, the politics, or the word?' },
      { speakerId: 'leila',  approxStartSec:  18, text: 'All three, but at different speeds. The law has moved the least. The 1951 Convention still requires a well-founded fear of persecution on five specific grounds — race, religion, nationality, political opinion, membership of a particular social group. What has shifted is the politics of recognition, which is to say: the willingness of states to acknowledge that a given situation meets a test that was already on the books. Rarely have we seen a doctrinal expansion; what we\'ve seen is a selective reading, and the selection is political.' },
      { speakerId: 'paloma', approxStartSec:  54, text: 'Walk me through a concrete case.' },
      { speakerId: 'leila',  approxStartSec:  58, text: 'Take Ukraine, 2022. The EU activated the Temporary Protection Directive within seven days — a mechanism that had existed, unused, for twenty-one years. The legal basis was there. The political will had never been. Insofar as speed is a signal, that case told us the Directive was always politically contingent, not legally contingent. The Syrian recognition in 2015 was slower and partial; the Venezuelan case has been even more selective across destination countries. What determines the outcome isn\'t the harm — the harm, in all three, meets the test. It\'s how legible the harm is to the receiving country\'s political coalition.' },
      { speakerId: 'paloma', approxStartSec: 102, text: 'What about climate displacement, which has been refused consistently?' },
      { speakerId: 'leila',  approxStartSec: 109, text: 'That\'s where I\'d push back on your framing. The refusal isn\'t arbitrary. It\'s structural. The 1951 Convention was drafted around individualised persecution. A rising sea level does not persecute. It displaces, systematically and indiscriminately, which — paradoxically — is not what the Convention protects against. That\'s not a scandal; that\'s the limit written into the original text. What\'s scandalous, if you want to use that word, is that there is no parallel instrument for climate displacement sixty years later. The gap is political, not textual.' },
      { speakerId: 'paloma', approxStartSec: 148, text: 'And the East African LGBTQ cases?' },
      { speakerId: 'leila',  approxStartSec: 152, text: 'Those are the clearest doctrinal expansion of the last decade. "Membership of a particular social group" has been read, in UK, Canadian and German tribunals, to cover sexual orientation and gender identity. The legal argument is now settled in those jurisdictions. What\'s unsettled is whether the political coalition in the destination country will honour the courts\' reading next year. That\'s where I would watch, and that\'s where most of the uncertainty will play out.' },
    ],
  },

  steps: [
    {
      kind: 'lead-in', title: 'Before we start', hookEmoji: '🚸',
      intro: 'The 1951 Refugee Convention wrote a category that has been under pressure for seventy years and under acute pressure for the last decade. Today Leila Nasrallah separates what has legally expanded from what has politically selected, and names the gap that still has no instrument. Sources below.',
      openQuestions: [
        { id: 'li1', prompt: 'In your country, which displaced populations have been recognised as "refugees" in the last five years? Which have been refused?' },
        { id: 'li2', prompt: 'If a category is legally the same but politically applied differently to different nationalities, is it the same category? Or has the word changed?' },
        { id: 'li3', prompt: 'Should there be a parallel international instrument for climate displacement, or does creating one weaken the 1951 Convention?' },
      ],
    },
    {
      kind: 'vocab', title: 'Key vocabulary', intro: '12 C1 items.',
      items: [
        { id: 'v1', word: 'the 1951 Convention',       pos: 'noun', translation: 'La Convención de 1951 (sobre el Estatuto de los Refugiados).', example: 'The 1951 Convention still requires a well-founded fear of persecution.', definition: 'the founding international treaty that defines refugee status' },
        { id: 'v2', word: 'persecution',               pos: 'noun', translation: 'Persecución.', example: 'A well-founded fear of persecution.', definition: 'systematic hostile treatment targeting an individual or group' },
        { id: 'v3', word: 'doctrinal expansion',        pos: 'noun', translation: 'Expansión doctrinal.', example: 'Rarely have we seen a doctrinal expansion.', definition: 'a formal broadening of legal interpretation' },
        { id: 'v4', word: 'selective reading',          pos: 'noun', translation: 'Lectura selectiva.', example: 'What we\'ve seen is a selective reading, and the selection is political.', definition: 'applying a legal category unevenly across similar cases' },
        { id: 'v5', word: 'politically contingent',     pos: 'phrase', translation: 'Políticamente contingente.', example: 'The Directive was always politically contingent, not legally contingent.', definition: 'dependent on political conditions, not legal ones' },
        { id: 'v6', word: 'legible (to a coalition)',   pos: 'adjective', translation: 'Legible (para una coalición).', example: 'How legible the harm is to the receiving country\'s political coalition.', definition: 'C1 metaphorical use — understandable and acceptable to a specific political audience' },
        { id: 'v7', word: 'indiscriminately',           pos: 'adverb', translation: 'Sin distinción.', example: 'A rising sea level does not persecute. It displaces indiscriminately.', definition: 'affecting people without distinguishing between them — the opposite of targeted persecution' },
        { id: 'v8', word: 'the limit written into the text', pos: 'phrase', translation: 'El límite inscrito en el texto.', example: 'That\'s the limit written into the original text.', definition: 'C1 framing for a boundary that is intentional, not accidental' },
        { id: 'v9', word: 'a parallel instrument',      pos: 'noun', translation: 'Un instrumento paralelo.', example: 'There is no parallel instrument for climate displacement sixty years later.', definition: 'a separate legal mechanism for a case not covered by the original' },
        { id: 'v10', word: 'to play out',               pos: 'phrasal-verb', translation: 'Desarrollarse / terminar.', example: 'That\'s where most of the uncertainty will play out.', definition: 'C1 phrasal verb — to unfold over time' },
        { id: 'v11', word: 'to honour (a reading)',     pos: 'verb', translation: 'Honrar (una interpretación).', example: 'Whether the political coalition will honour the courts\' reading.', definition: 'to respect in practice what has been formally decided' },
        { id: 'v12', word: 'paradoxically',             pos: 'adverb', translation: 'Paradójicamente.', example: 'Paradoxically, that is not what the Convention protects against.', definition: 'C1 hedge — signalling an unexpected consequence' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: '"Politically contingent" means…',
          options: [
            { id: 'a', text: 'completely free from politics' },
            { id: 'b', text: 'based only on legal rules' },
            { id: 'c', text: 'dependent on political will' }
          ],
          correct: 'c', explain: 'Leila contrasts it with "legally contingent": the law was there, but "The political will had never been."' },
        { kind: 'mcq', id: 'vq2', prompt: 'When Leila says a harm is "legible to a political coalition", she means it…',
          options: [
            { id: 'a', text: 'is printed in large and clear letters' },
            { id: 'b', text: 'makes sense to that political audience' },
            { id: 'c', text: 'is translated into several languages' }
          ],
          correct: 'b', explain: 'C1 metaphor — a C1 learner should recognise this use.' },
        { kind: 'mcq', id: 'vq3', prompt: 'A "selective reading" of a law is one that…',
          options: [
            { id: 'a', text: 'applies it in some cases but not in others' },
            { id: 'b', text: 'applies it carefully and always equally' },
            { id: 'c', text: 'ignores what the text says completely' }
          ],
          correct: 'a', explain: 'Leila says "what we\'ve seen is a selective reading, and the selection is political".' },
        { kind: 'mcq', id: 'vq4', prompt: '"Paradoxically" signals that…',
          options: [
            { id: 'a', text: 'what comes next is surprising but true' },
            { id: 'b', text: 'what comes next is exactly as expected' },
            { id: 'c', text: 'the speaker is not sure of what comes next' }
          ],
          correct: 'a', explain: 'You would expect the Convention to protect people who are displaced, but this case is outside it.' },
      ],
    },
    {
      kind: 'prediction', title: 'What will you hear?', intro: 'Guess.',
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'Leila will argue that most "expansion" of the refugee category since 2015 is actually…',
          options: [
            { id: 'a', text: 'unimportant' },
            { id: 'b', text: 'selective political recognition of what the law already required' },
            { id: 'c', text: 'doctrinal change — the law was rewritten' }
          ],
          correct: 'b', explain: 'She separates the law, which moved very little, from the political will to apply it.' },
        { kind: 'mcq', id: 'p2', prompt: 'Her position on climate displacement will probably be…',
          options: [
            { id: 'a', text: 'the refusal is STRUCTURAL — the 1951 text was written around individualised persecution and there is still no parallel instrument' },
            { id: 'b', text: 'climate displacement is not real' },
            { id: 'c', text: 'the refusal is arbitrary and should be reversed under existing law' }
          ],
          correct: 'a', explain: 'She says the limit is "written into the original text", so the refusal is not arbitrary.' },
      ],
    },
    {
      kind: 'gist', title: 'Listen for the big picture', intro: 'First listen.',
      listenFor: ['Leila\'s central reframe about what has moved', 'The Ukraine Temporary Protection Directive case', 'Her position on climate displacement'],
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'What has actually moved most since 2015, according to Leila?',
          options: [
            { id: 'a', text: 'the number of refugees in the whole world' },
            { id: 'b', text: 'the law, since the Convention was amended' },
            { id: 'c', text: 'the willingness of states to recognise people' }
          ],
          correct: 'c', explain: 'Leila says "The law has moved the least" and "What has shifted is the politics of recognition".' },
        { kind: 'mcq', id: 'g2', prompt: 'The Ukraine case shows that the Temporary Protection Directive was…',
          options: [
            { id: 'a', text: 'as slow as the recognition of Syrians in 2015' },
            { id: 'b', text: 'always a question of political will, not of law' },
            { id: 'c', text: 'a completely new mechanism created in 2022' }
          ],
          correct: 'b', explain: 'The mechanism "had existed, unused, for twenty-one years", so only the will was missing.' },
        { kind: 'true-false', id: 'g3', prompt: 'Leila says the refusal of climate displacement claims under the 1951 Convention is a structural feature of the original text, not an arbitrary political decision.',
          correct: 'T', explain: 'Verbatim reframe.' },
        { kind: 'mcq', id: 'g4', prompt: 'Where does Leila say the biggest uncertainty on the East African LGBTQ cases now lies?',
          options: [
            { id: 'a', text: 'in the internal guidance of the UN agency' },
            { id: 'b', text: 'in whether politicians will respect the courts' },
            { id: 'c', text: 'in the courts, where the argument is still open' }
          ],
          correct: 'b', explain: 'Leila says the legal argument is settled, but not "whether the political coalition… will honour the courts\' reading".' },
      ],
      allowTranscript: false,
    },
    {
      kind: 'detail', title: 'Listen for the details', intro: 'Second listen.', allowTranscript: true,
      questions: [
        { kind: 'gap-fill', id: 'd1', sentence: 'The EU activated the Temporary Protection Directive for Ukraine within ___ days in 2022.',
          answers: ['seven'], alts: [['7']], hint: 'A single-digit number.' },
        { kind: 'mcq', id: 'd2', prompt: 'Leila says the Directive existed, unused, for how long before Ukraine?',
          options: [{ id: 'a', text: '70 years' },
{ id: 'b', text: '21 years' },
{ id: 'c', text: '5 years' }
          ],
          correct: 'b', explain: 'Leila says the mechanism "had existed, unused, for twenty-one years".' },
        { kind: 'gap-fill', id: 'd3', sentence: 'The 1951 Convention lists ___ specific grounds: race, religion, nationality, political opinion, membership of a particular social group.',
          answers: ['five'], alts: [['5']], hint: 'A single-digit number.' },
        { kind: 'true-false', id: 'd4', prompt: 'Leila says a rising sea level persecutes.',
          correct: 'F', explain: 'The opposite — "it does not persecute. It displaces indiscriminately".' },
        { kind: 'mcq', id: 'd5', prompt: 'In which jurisdictions does Leila say "membership of a particular social group" has been read to cover sexual orientation and gender identity?',
          options: [
            { id: 'a', text: 'UK, Canadian and German tribunals' },
            { id: 'b', text: 'only the EU court' },
            { id: 'c', text: 'all member states uniformly' }
          ],
          correct: 'a', explain: 'Leila names "UK, Canadian and German tribunals".' },
        { kind: 'mcq', id: 'd6', prompt: 'When Leila says "Rarely have we seen a doctrinal expansion", she is using…',
          options: [
            { id: 'a', text: 'reported speech, to quote a judge' },
            { id: 'b', text: 'inversion after a negative adverb' },
            { id: 'c', text: 'the simple past, for a finished event' }
          ],
          correct: 'b', explain: 'After "Rarely" the auxiliary comes first: "have we seen". It stresses how unusual this is.' },
      ],
    },
    {
      kind: 'language-awareness', title: 'Notice these expressions', intro: '6 C1 moves.',
      chunks: [
        { id: 'c1', chunk: 'Rarely have we seen X; what we\'ve seen is Y', category: 'grammar-pattern', gloss: 'Rara vez hemos visto X; lo que hemos visto es Y.', example: 'Rarely have we seen a doctrinal expansion; what we\'ve seen is a selective reading.', notice: 'C1 inversion combined with an immediate reframe. Signals both scope and correction in one move.' },
        { id: 'c2', chunk: 'what has moved isn\'t X; it\'s Y (it-cleft)', category: 'grammar-pattern', gloss: 'Lo que ha cambiado no es X; es Y.', example: 'What has shifted is the politics of recognition. What determines the outcome isn\'t the harm — it\'s how legible the harm is.', notice: 'C1 analytical cleft. Separates surface movement from actual mechanism.' },
        { id: 'c3', chunk: 'insofar as X is a signal, Y', category: 'grammar-pattern', gloss: 'En la medida en que X sea una señal, Y.', example: 'Insofar as speed is a signal, that case told us the Directive was always politically contingent.', notice: 'C1 scope subordinator used to draw inferences from evidence without over-claiming certainty.' },
        { id: 'c4', chunk: 'that\'s the limit written into the original text', category: 'collocation', gloss: 'Ese es el límite inscrito en el texto original.', example: 'That\'s not a scandal; that\'s the limit written into the original text.', notice: 'C1 analytical reframe — distinguishes intentional design from arbitrary failure. High analytical density.' },
        { id: 'c5', chunk: 'paradoxically', category: 'discourse-marker', gloss: 'Paradójicamente.', example: 'A rising sea level displaces indiscriminately, which — paradoxically — is not what the Convention protects against.', notice: 'C1 hedge signalling an unexpected but documentable outcome. Use sparingly, with a clear example immediately after.' },
        { id: 'c6', chunk: 'where I would watch is (X)', category: 'collocation', gloss: 'Donde yo prestaría atención es a (X).', example: 'That\'s where I would watch, and that\'s where most of the uncertainty will play out.', notice: 'C1 forecasting move. Lets you offer a hedged prediction without pretending to certainty.' },
      ],
    },
    {
      kind: 'controlled-practice', title: 'Guided practice', intro: '9 drills.',
      activities: [
        { kind: 'mcq', id: 'cp1', prompt: 'Which sentence uses C1 inversion correctly?',
          options: [
            { id: 'a', text: 'Rarely we have observed a trend this consistent across decades.' },
            { id: 'b', text: 'Rarely have we observed a trend this consistent across decades.' },
            { id: 'c', text: 'Rarely do we observed a trend across decades.' }
          ],
          correct: 'b', explain: 'Auxiliary + subject + past participle.' },
        { kind: 'gap-fill', id: 'cp2', sentence: '___ determines the outcome isn\'t the headline figure; it\'s the cohort breakdown.',
          answers: ['What'], hint: 'C1 cleft starter.' },
        { kind: 'mcq', id: 'cp3', prompt: 'Which sentence uses "insofar as X is a signal, Y" correctly?',
          options: [
            { id: 'a', text: 'Insofar as speed is a signal, the will was there from the start.' },
            { id: 'b', text: 'Insofar as speed, signal told us the case was political from the start.' },
            { id: 'c', text: 'Insofar as speed. Signal is the case that told us it was political.' }
          ],
          correct: 'a', explain: '"Insofar as" needs a full clause (subject + verb), then a comma and the main claim.' },
        { kind: 'gap-fill', id: 'cp4', sentence: 'That\'s not a scandal; that\'s the ___ written into the original text.',
          answers: ['limit'], hint: 'C1 analytical noun.' },
        { kind: 'mcq', id: 'cp5', prompt: '"Paradoxically" signals that the next statement will be…',
          options: [
            { id: 'a', text: 'false, and easy to contradict' },
            { id: 'b', text: 'logical, and fully expected' },
            { id: 'c', text: 'unexpected, but still true' }
          ],
          correct: 'c', explain: 'A paradox looks impossible at first, but it can be explained.' },
        { kind: 'gap-fill', id: 'cp6', sentence: 'That\'s where I would ___ — the political coalition\'s willingness to honour the courts\' reading next year.',
          answers: ['watch'], hint: 'C1 forecasting phrasal.' },
        { kind: 'mcq', id: 'cp7', prompt: 'Which word fits the gap? "The harm meets the test. What determines the outcome isn\'t the harm; it\'s how ___ the harm is to the coalition in power."',
          options: [{ id: 'a', text: 'legible' },
{ id: 'b', text: 'wet' },
{ id: 'c', text: 'quick' }
          ],
          correct: 'a', explain: '"Legible" means that the audience can read and understand it. Leila uses it for harm.' },
        { kind: 'gap-fill', id: 'cp8', sentence: 'The flood displaces people ___ — it doesn\'t pick winners or losers, which is precisely why the Convention does not cover it.',
          answers: ['indiscriminately'], hint: 'Without distinction.' },
        { kind: 'mcq', id: 'cp9', prompt: 'Which sentence uses the full "Rarely have we seen X; what we\'ve seen is Y" structure correctly?',
          options: [
            { id: 'a', text: 'Rarely do we see a change; what we have seen is a political reclassification.' },
            { id: 'b', text: 'Rarely we have seen a change; what we see political.' },
            { id: 'c', text: 'Rarely have we seen a technical change; what we\'ve seen is a political reclassification.' }
          ],
          correct: 'c', explain: 'Classic C1 scope + reframe combo.' },
      ],
    },
    {
      kind: 'production', title: 'Now you',
      intro: '2 minutes speaking or 170 words writing.',
      mode: 'speaking',
      prompt: 'Pick a legal or administrative category you know (asylum status, disability, "key worker", student visa, "small business"). Argue what has moved in your country over the last five years — the law, the politics of recognition, or the word itself. Use: one C1 inversion, one it-cleft ("what has moved isn\'t X; it\'s Y"), one scope subordinator ("insofar as"), and the "limit written into the original text" framing where relevant. Close with the question: whose interests does the current reading protect, and whose does it expose?',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5', 'c6'],
      minSeconds: 120,
    },
  ],
};
