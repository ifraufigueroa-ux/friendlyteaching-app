// Friendlistenings® — B2 · Who's to blame for inflation
//
// A ~2:30 radio interview. Economist Mateo Linares is pushed by host
// Anna Rueda on whether inflation 2023-2026 was really "caused" by
// supermarkets, the central bank, or both. B2 — nominalisation,
// hedged quantification, concede-and-pivot.

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB2WhosToBlameInflation: FLLesson = {
  id:           'b2-whos-to-blame-inflation',
  title:        'Who\'s to blame for inflation',
  subtitle:     'An economist on supermarkets, central banks, and the question nobody asks',
  level:        'B2',
  topic:        'Economics · public blame · policy literacy',
  scenario:     'Anna Rueda presses economist Mateo Linares to assign blame for the 2023–2026 inflation. He refuses the binary and names three mechanisms — one of which the public conversation almost never gets to.',
  estimatedMin: 40,
  tags:         ['economics', 'policy', 'nominalisation', 'critical-thinking'],
  createdAt:    '2026-12-19',

  cover: { accent: '#B06545', emoji: '📉' },

  references: [
    { citation: 'Weber, I., & Wasner, E. (2023). Sellers\' Inflation, Profits and Conflict. Review of Keynesian Economics, 11(2), 183–213.', url: 'https://doi.org/10.4337/roke.2023.02.05', note: 'The "sellers\' inflation" framing Mateo cites.' },
    { citation: 'Central Bank of Chile (2025). Monetary Policy Report — December 2025.', note: 'Comparative data Mateo references on transmission lags.' },
  ],

  audio: {
    durationSec: 120,
    speakers: [
      { id: 'anna',   displayName: 'Anna',   accent: 'US', gender: 'f',
        suggestedVoice: { voiceId: 'cgSgspJ2msm6clMCkdW9', name: 'Jessica', note: 'ElevenLabs · expressive US female — persistent host.' } },
      { id: 'mateo',  displayName: 'Mateo',  accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'cjVigY5qzO86Huf0OWal', name: 'Eric', note: 'ElevenLabs · mature US male — economist with field experience.' } },
    ],
    script: [
      { speakerId: 'anna',  approxStartSec:   0, text: 'Mateo, people are going to the supermarket and seeing the price of basic things increase for the third year in a row. They want to know: is this the supermarket\'s fault, or the central bank\'s?' },
      { speakerId: 'mateo', approxStartSec:  14, text: 'I\'d push back on that binary, because it\'s the one the public conversation gets stuck in. The answer involves three mechanisms, and only one of them is the central bank. The other two are rarely named in headlines.' },
      { speakerId: 'anna',  approxStartSec:  31, text: 'Name them.' },
      { speakerId: 'mateo', approxStartSec:  33, text: 'One: a genuine supply shock — energy, shipping, specific grains. That was 2022–2023, and it has largely passed. Two: a monetary overhang from the pandemic response. That one we\'re still working off, and it\'s the one where central bank policy actually matters. By and large, the rate rises have done what rate rises do, just more slowly than the headline suggests. Three — and this is the uncomfortable one — concentrated-market firms raised prices MORE than their input costs warranted, and held them there.' },
      { speakerId: 'anna',  approxStartSec:  67, text: 'That\'s the "sellers\' inflation" argument. Is it empirically supported?' },
      { speakerId: 'mateo', approxStartSec:  74, text: 'In specific sectors, yes. Grocery retail is three or four companies in most of the country. Margin data in 2024 was unusually high for a period supposedly dominated by cost pressure. That\'s not proof of malice; it\'s evidence of market power meeting opportunity. Granted, you can\'t generalise from grocery to everything. But where there\'s concentration and sticky brand loyalty, the pattern shows up.' },
      { speakerId: 'anna',  approxStartSec: 104, text: 'Why does the public conversation stop at "supermarket versus central bank"?' },
      { speakerId: 'mateo', approxStartSec: 110, text: 'Because binaries are easier to argue about than mechanisms. The central bank is a visible institution. The supermarket is a daily experience. The third mechanism — concentrated-market pricing — doesn\'t have a face. It\'s a structure. People don\'t march against structures. They march against faces. That doesn\'t make the structure less real. It makes the structure politically harder to touch.' },
    ],
  },

  steps: [
    {
      kind: 'lead-in', title: 'Before we start', hookEmoji: '📉',
      intro: 'When prices rise, the public conversation looks for one visible villain — usually the supermarket or the central bank. Today economist Mateo Linares refuses the binary and names a third mechanism the headlines almost never touch: concentrated-market pricing.',
      openQuestions: [
        { id: 'li1', prompt: 'In your country, who does the public blame for inflation? Does that match what the data probably shows?' },
        { id: 'li2', prompt: 'Is it reasonable for a company in a concentrated market to raise prices "because it can"? Or is that an abuse?' },
        { id: 'li3', prompt: 'Mateo says "people march against faces, not structures". Why do we find invisible mechanisms so much harder to criticise?' },
      ],
    },
    {
      kind: 'vocab', title: 'Key vocabulary', intro: '10 B2 items.',
      items: [
        { id: 'v1', word: 'inflation',                     pos: 'noun',   translation: 'Inflación.',                    example: 'Who\'s to blame for inflation.',                        definition: 'the general rise in prices over time' },
        { id: 'v2', word: 'a supply shock',                pos: 'noun',   translation: 'Un shock de oferta.',           example: 'A genuine supply shock — energy, shipping, grains.', definition: 'a sudden unexpected rise in production costs' },
        { id: 'v3', word: 'monetary overhang',             pos: 'noun',   translation: 'Exceso monetario / resaca monetaria.', example: 'A monetary overhang from the pandemic response.', definition: 'leftover excess money in the system from past stimulus' },
        { id: 'v4', word: 'to work (something) off',       pos: 'phrasal-verb', translation: 'Ir drenando / absorber.',   example: 'We\'re still working it off.',                          definition: 'to slowly reduce a stock or burden over time' },
        { id: 'v5', word: 'concentrated market',           pos: 'noun',   translation: 'Mercado concentrado.',         example: 'Grocery retail is three or four companies.',          definition: 'a market dominated by very few firms' },
        { id: 'v6', word: 'market power',                   pos: 'noun',  translation: 'Poder de mercado.',             example: 'Market power meeting opportunity.',                     definition: 'the ability of a firm to set prices above competitive levels' },
        { id: 'v7', word: 'sellers\' inflation',            pos: 'noun',  translation: 'Inflación de los vendedores.',  example: 'That\'s the sellers\' inflation argument.',               definition: 'B2 economics theory: price rises driven by firms\' pricing power, not just costs' },
        { id: 'v8', word: 'margin',                          pos: 'noun',  translation: 'Margen (de ganancia).',         example: 'Margin data in 2024 was unusually high.',              definition: 'the share of revenue that becomes profit' },
        { id: 'v9', word: 'empirically supported',           pos: 'phrase', translation: 'Respaldado empíricamente.',     example: 'Is it empirically supported?',                          definition: 'confirmed by data, not just theory' },
        { id: 'v10', word: 'to march against (something/someone)', pos: 'phrase', translation: 'Manifestarse contra.',   example: 'People don\'t march against structures.',               definition: 'to publicly protest against a specific target' },
      ],
      quiz: [
        { kind: 'mcq', id: 'vq1', prompt: '"Empirically supported" means…',
          options: [
            { id: 'a', text: 'written in a textbook' },
            { id: 'b', text: 'confirmed by real data' },
            { id: 'c', text: 'approved by an expert' }
          ],
          correct: 'b', explain: 'Mateo answers with "Margin data in 2024", which means evidence and not only theory.' },
        { kind: 'mcq', id: 'vq2', prompt: 'A "concentrated market" is one in which…',
          options: [
            { id: 'a', text: 'many small firms compete' },
            { id: 'b', text: 'very few firms dominate' },
            { id: 'c', text: 'the government runs everything' }
          ],
          correct: 'b', explain: 'Mateo gives an example: "Grocery retail is three or four companies in most of the country."' },
        { kind: 'mcq', id: 'vq3', prompt: '"To work off" a monetary overhang means to…',
          options: [
            { id: 'a', text: 'exercise until it goes away' },
            { id: 'b', text: 'ignore it completely' },
            { id: 'c', text: 'reduce it little by little' }
          ],
          correct: 'c', explain: 'Mateo says "That one we\'re still working off", so it is not finished yet.' },
      ],
    },
    {
      kind: 'prediction', title: 'What will you hear?', intro: 'Guess.',
      questions: [
        { kind: 'mcq', id: 'p1', prompt: 'Will Mateo accept the "supermarket vs. central bank" binary?',
          options: [
            { id: 'a', text: 'no — he will push back and name three mechanisms' },
            { id: 'b', text: 'yes, he will take sides' },
            { id: 'c', text: 'he will refuse to answer' }
          ],
          correct: 'a', explain: 'Listen for "I\'d push back on that binary". Then he counts three causes.' },
        { kind: 'mcq', id: 'p2', prompt: 'What will his "third mechanism" be?',
          options: [
            { id: 'a', text: 'concentrated-market firms raising prices more than costs warranted (sellers\' inflation)' },
            { id: 'b', text: 'labour unions' },
            { id: 'c', text: 'immigration' }
          ],
          correct: 'a', explain: 'The first two are a supply shock and extra money. The third one is about companies with few rivals.' },
      ],
    },
    {
      kind: 'gist', title: 'Listen for the big picture', intro: 'First listen.',
      listenFor: ['The three mechanisms', 'The "sellers\' inflation" definition', 'Why the public conversation stops at two villains'],
      questions: [
        { kind: 'mcq', id: 'g1', prompt: 'What are Mateo\'s three mechanisms?',
          options: [
            { id: 'a', text: 'a supply shock, extra money and companies with market power' },
            { id: 'b', text: 'a war in another country, labour unions and higher taxes' },
            { id: 'c', text: 'the price of raw materials, housing costs and interest rates' }
          ],
          correct: 'a', explain: 'He counts them: a supply shock, a monetary overhang and "concentrated-market firms" that raised prices.' },
        { kind: 'mcq', id: 'g2', prompt: 'In which sector does Mateo say "sellers\' inflation" is clearest?',
          options: [
            { id: 'a', text: 'air travel' },
            { id: 'b', text: 'grocery retail' },
            { id: 'c', text: 'construction' }
          ],
          correct: 'b', explain: 'Mateo says "In specific sectors, yes" and then gives grocery retail as his example.' },
        { kind: 'true-false', id: 'g3', prompt: 'Mateo says concentrated-market pricing doesn\'t have a face — it\'s a structure.',
          correct: 'T', explain: 'Verbatim.' },
        { kind: 'mcq', id: 'g4', prompt: 'Why does the public conversation stop at "supermarket vs. central bank"?',
          options: [
            { id: 'a', text: 'because two visible actors are easier to blame' },
            { id: 'b', text: 'because economists have refused to explain it' },
            { id: 'c', text: 'because people do not care about the reasons' }
          ],
          correct: 'a', explain: 'Mateo says "binaries are easier to argue about than mechanisms".' },
      ],
      allowTranscript: false,
    },
    {
      kind: 'detail', title: 'Listen for the details', intro: 'Second listen.', allowTranscript: true,
      questions: [
        { kind: 'gap-fill', id: 'd1', sentence: 'The supply shock was mainly ___ to ___.',
          answers: ['2022', '2023'], hint: 'A two-year window.' },
        { kind: 'mcq', id: 'd2', prompt: 'How many companies control grocery retail "in most of the country" according to Mateo?',
          options: [
            { id: 'a', text: 'two hundred' },
            { id: 'b', text: 'fifty' },
            { id: 'c', text: 'three or four' }
          ],
          correct: 'c', explain: 'Mateo says "Grocery retail is three or four companies in most of the country."' },
        { kind: 'true-false', id: 'd3', prompt: 'Mateo says margin data in 2024 was unusually high for a period supposedly dominated by cost pressure.',
          correct: 'T', explain: 'Verbatim.' },
        { kind: 'mcq', id: 'd4', prompt: 'Does Mateo claim it\'s PROOF OF MALICE?',
          options: [
            { id: 'a', text: 'Yes, he says that it is clearly proven' },
            { id: 'b', text: 'He says that nobody can ever know it' },
            { id: 'c', text: 'No, he says that it shows market power' }
          ],
          correct: 'c', explain: 'Mateo says "That\'s not proof of malice; it\'s evidence of market power meeting opportunity."' },
        { kind: 'mcq', id: 'd5', prompt: 'When Mateo says "people march against faces, not structures", he is using…',
          options: [
            { id: 'a', text: 'a joke about people who go to marches' },
            { id: 'b', text: 'a literal fact about recent protests' },
            { id: 'c', text: 'an image to explain how politics works' }
          ],
          correct: 'c', explain: '"Faces" are visible actors, like the central bank. "Structures" are how the market is organised.' },
        { kind: 'true-false', id: 'd6', prompt: 'Mateo says grocery retail in most of the country is concentrated in three or four companies.',
          correct: 'T', explain: '"Grocery retail is three or four companies in most of the country."' },
      ],
    },
    {
      kind: 'language-awareness', title: 'Notice these expressions', intro: 'Five expressions from the conversation that you can reuse.',
      chunks: [
        { id: 'c1', chunk: 'I\'d push back on that binary', category: 'discourse-marker', gloss: 'Rebatiría ese planteamiento binario.', example: 'I\'d push back on that binary.', notice: 'B2 debate move. Contests the framing of the question before answering.' },
        { id: 'c2', chunk: 'by and large, X; granted, Y', category: 'discourse-marker', gloss: 'En general, X; reconozco Y.', example: 'By and large, rate rises did what they do. Granted, you can\'t generalise.', notice: 'B2 hedged-generalisation + bounded-concession pair. Common analytical cadence.' },
        {
          id:       'c3',
          chunk:    'it\'s not proof of X; it\'s evidence of Y',
          category: 'discourse-marker',
          gloss:    'No es prueba de X; es evidencia de Y.',
          example:  'That\'s not proof of malice; it\'s evidence of market power meeting opportunity.',
          notice:   'B2 analytical distinction. Lets you report a pattern without making an accusation.',
        },
        {
          id:       'c4',
          chunk:    'that doesn\'t make it less X; it makes it harder to Y',
          category: 'discourse-marker',
          gloss:    'Eso no hace que sea menos X; lo hace más difícil de Y.',
          example:  'That doesn\'t make the structure less real. It makes the structure politically harder to touch.',
          notice:   'B2 calibration structure. Concedes implicit objection, then reframes consequence.',
        },
        { id: 'c5', chunk: 'people march against X, not Y', category: 'collocation', gloss: 'La gente se manifiesta contra X, no contra Y.', example: 'People march against faces. Not structures.', notice: 'B2 political-vocabulary framing. "March against" + visible target.' },
      ],
    },
    {
      kind: 'controlled-practice', title: 'Guided practice', intro: 'Use the expressions from Step 6 in short tasks.',
      activities: [
        { kind: 'mcq', id: 'cp1', prompt: 'Which sentence uses "push back on the framing" correctly?',
          options: [
            { id: 'a', text: 'I\'d push back the binary office, because there is a third option.' },
            { id: 'b', text: 'The binary is pushed back, and there is a third option in there.' },
            { id: 'c', text: 'I\'d push back on that binary, because there is a third option.' }
          ],
          correct: 'c', explain: 'You push back "on" an idea, and then you explain what is missing.' },
        { kind: 'gap-fill', id: 'cp2', sentence: '___ and large, the policy has worked, with some exceptions.',
          answers: ['By'], hint: 'B2 hedged generalisation.' },
        { kind: 'mcq', id: 'cp3', prompt: 'Which sentence uses "not proof of X; evidence of Y" correctly?',
          options: [
            { id: 'a', text: 'That\'s evidence not proof of fraud weak controls.' },
            { id: 'b', text: 'That\'s proof of fraud not evidence of weak controls.' },
            { id: 'c', text: 'That\'s not proof of fraud; it\'s evidence of weak controls.' }
          ],
          correct: 'c', explain: 'It rejects the strong claim and keeps a smaller one that the data can support.' },
        { kind: 'gap-fill', id: 'cp4', sentence: 'The central bank is still ___ off the excess liquidity from 2020.',
          answers: ['working'], hint: 'B2 phrasal verb.' },
        { kind: 'mcq', id: 'cp5', prompt: 'Which sentence uses the "doesn\'t make less X, makes harder to Y" calibration correctly?',
          options: [
            { id: 'a', text: 'That doesn\'t make it less serious. It makes it harder to solve.' },
            { id: 'b', text: 'That makes it less serious harder to solve for all of the people.' },
            { id: 'c', text: 'The problem is less harder to solve and it makes it serious.' }
          ],
          correct: 'a', explain: 'The first sentence blocks a wrong conclusion, and the second one gives the right one.' },
        { kind: 'gap-fill', id: 'cp6', sentence: 'People march against ___, not against structures.',
          answers: ['faces'], hint: 'Mateo\'s metaphor.' },
        { kind: 'mcq', id: 'cp7', prompt: 'Which sentence uses "empirically supported" correctly?',
          options: [
            { id: 'a', text: 'The idea is empirically supported by three studies.' },
            { id: 'b', text: 'The empirical is not supported by any of the studies.' },
            { id: 'c', text: 'The idea supports an empire, according to the studies.' }
          ],
          correct: 'a', explain: '"Empirically" is an adverb, so it goes before "supported". The evidence comes after "by".' },
      ],
    },
    {
      kind: 'production', title: 'Now you',
      intro: '2 minutes speaking or 140 words writing.',
      mode: 'speaking',
      prompt: 'Pick a public conversation in your country (inflation, housing, healthcare, education) that usually gets stuck in a BINARY of blame. Push back on the binary. Name a THIRD structural mechanism almost nobody points at. Use at least one "I\'d push back on that binary", one "not proof of X; evidence of Y", and one "doesn\'t make it less X; makes it harder to Y".',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minSeconds: 120,
    },
  ],
};
