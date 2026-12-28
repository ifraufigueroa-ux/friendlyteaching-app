// Friendlistenings® — B2+ · The river that turned green
//
// A podcast interview about the Los Bronces / Mapocho contamination crisis
// (Chile, Nov-Dec 2026), with short mentions of earlier Anglo American cases:
// the 2015 fines at the same mine, Minas-Rio (Brazil, 2018) and Kabwe (Zambia).
// Wes and Gwen are fictional; the facts are not.
//
// FACT CHECK · status as of 2026-12-28. The Chilean case is still open: charges
// are charges, not findings, and the company disputes them. Kabwe was decided
// in the company's favour on 2026-12-18. Keep the attribution ("is alleged to",
// "the company says") if you edit, and re-check the status before reusing.
//
// Language focus: reporting claims without stating them as facts — passive
// reporting verbs, blame patterns, should have + participle, "not so much X as Y".

import type { FLLesson } from '@/types/friendlistenings';

export const lessonB2PlusRiverTurnedGreen: FLLesson = {
  id:           'b2plus-river-turned-green',
  title:        'The river that turned green',
  subtitle:     'A water scientist on Los Bronces, and what came before it',
  level:        'B2+',
  topic:        'Mining · river contamination · corporate responsibility',
  scenario:     'Wes, a podcast host, asks Gwen, a water scientist, about the Los Bronces spills into the Mapocho basin, who is being blamed, and the earlier cases involving Anglo American in Chile, Brazil and Zambia.',
  estimatedMin: 55,
  tags:         ['environment', 'mining', 'chile', 'news', 'reporting-verbs', 'phrasal-verbs', 'past-modals'],
  createdAt:    '2026-12-28',

  cover: {
    accent: '#3F7D58',
    emoji:  '🏞️',
  },

  references: [
    {
      citation: 'La Tercera (17 December 2026). Los Bronces: SMA formula cargos contra Anglo American.',
      url:      'https://www.latercera.com/nacional/noticia/los-bronces-sma-formula-cargos-contra-anglo-american-que-arriesga-millonarias-multas-y-la-revocacion-de-su-permiso-ambiental/',
      note:     'The three charges, the maximum fine, and the company\'s reply that its information was complete and on time.',
    },
    {
      citation: 'Latin America Reports (22 December 2026). River contamination from Chile copper mine sparks environmental crisis.',
      url:      'https://latinamericareports.com/river-contamination-from-chile-copper-mine-sparks-environmental-crisis/15870/',
      note:     'The electrical failure, the green river, the manganese readings, the closed irrigation intakes and the snowmelt explanation.',
    },
    {
      citation: 'BioBioChile (26 December 2026). SMA extiende paralización de Los Bronces hasta el 15 de enero.',
      url:      'https://www.biobiochile.cl/noticias/nacional/region-metropolitana/2026/12/26/sma-extiende-paralizacion-de-los-bronces-hasta-el-15-de-enero-la-empresa-no-ha-dado-las-garantias.shtml',
      note:     'The extended shutdown. Check for newer reports: the case is still moving.',
    },
    {
      citation: 'BioBioChile Investiga (23 December 2026). 21 años sin resolver el drenaje ácido de Anglo American en Los Bronces.',
      url:      'https://www.biobiochile.cl/especial/bbcl-investiga/noticias/articulos/2026/12/23/ni-las-sanciones-la-apuraron-21-anos-sin-resolver-el-drenaje-acido-de-anglo-american-en-los-bronces.shtml',
      note:     'Acid drainage at the waste dump: first seen in 2005, fined in 2015, permanent solution approved in November 2026.',
    },
    {
      citation: 'Mongabay (18 April 2018). Anglo American iron ore pipeline suffers second rupture in Brazil.',
      url:      'https://news.mongabay.com/2018/04/anglo-american-iron-ore-pipeline-suffers-second-rupture-in-brazil/',
      note:     'The two Minas-Rio leaks, seventeen days apart, and the fines.',
    },
    {
      citation: 'MiningMX (21 December 2026). Anglo wins appeal in Zambia lead poisoning case.',
      url:      'http://www.miningmx.com/2026-12-21-anglo-wins-appeal-in-zambia-lead-poisoning-case/',
      note:     'The Kabwe ruling and the company\'s position that it only held a minority interest.',
    },
  ],

  audio: {
    durationSec: 195,
    speakers: [
      {
        id: 'wes', displayName: 'Wes', accent: 'US', gender: 'm',
        suggestedVoice: { voiceId: 'iP95p4xoKVk53GoZ742B', name: 'Chris', note: 'ElevenLabs · casual conversational US male — curious podcast host. Same voice as Ben in the two-price park lesson.' },
      },
      {
        id: 'gwen', displayName: 'Gwen', accent: 'UK', gender: 'f',
        suggestedVoice: { voiceId: 'ThT5KcBeYPX3keUQqHPh', name: 'Dorothy', note: 'ElevenLabs · British female, deliberate and mature — careful scientist who separates facts from claims. Same voice as Camila in the two-price park lesson.' },
      },
    ],
    script: [
      { speakerId: 'wes',  approxStartSec:   0, text: 'A month or so ago, I\'d never heard of the San Francisco stream. Now it\'s all over the news. Gwen, you study rivers for a living. What actually happened up there?' },
      { speakerId: 'gwen', approxStartSec:   9, text: 'Los Bronces is a huge copper mine in the Andes above Santiago, run by Anglo American. On the twenty-fifth of November, an electrical failure stopped the pumps, and acidic water full of metals spilled over into that stream, which feeds the Mapocho River. And it kept happening. Before Christmas, there had been at least three major discharges.' },
      { speakerId: 'wes',  approxStartSec:  35, text: 'And on the nineteenth of December, the river turned green.' },
      { speakerId: 'gwen', approxStartSec:  38, text: 'It did. Nineteen irrigation intakes were shut off, so farmers lost their supply, and most of the treatment plants that use the Mapocho had to close. In one reading, manganese was more than ninety times over the limit for irrigation water. To be fair, the authorities insist that the tap water is safe to drink.' },
      { speakerId: 'wes',  approxStartSec:  64, text: 'So who\'s responsible? The company blames the weather.' },
      { speakerId: 'gwen', approxStartSec:  67, text: 'It puts the spills down to exceptional snowmelt. The regulator doesn\'t buy that. It says the mine\'s permit had anticipated years like this one, so the company should have been prepared. Anglo American is also alleged to have handed over incomplete information, and to have done it late. The company denies that.' },
      { speakerId: 'wes',  approxStartSec:  89, text: 'And where do things stand now?' },
      { speakerId: 'gwen', approxStartSec:  91, text: 'The regulator has brought three charges, with fines of up to about fourteen million dollars. The mine has been shut down until at least the middle of January. The chief executive flew in and apologised, and a minister answered that Chile needed solutions, not apologies.' },
      { speakerId: 'wes',  approxStartSec: 112, text: 'Is this the first time the company has been in this position?' },
      { speakerId: 'gwen', approxStartSec: 115, text: 'No. Just to mention the main ones: in twenty fifteen, it was fined over acid water draining from a waste dump at this very mine. In twenty eighteen, its iron ore pipeline in Brazil burst twice in seventeen days, and the fines ran into the millions. And then there\'s Kabwe, in Zambia, where children have been poisoned by lead from an old mine.' },
      { speakerId: 'wes',  approxStartSec: 143, text: 'But the company says Kabwe wasn\'t its fault.' },
      { speakerId: 'gwen', approxStartSec: 146, text: 'Right, and that one\'s different. It says it only ever had a minority stake in that mine, and this month a South African appeal court sided with the company, by three votes to two. So we can\'t just lump all these cases together.' },
      { speakerId: 'wes',  approxStartSec: 164, text: 'Do you see a pattern, though?' },
      { speakerId: 'gwen', approxStartSec: 166, text: 'At Los Bronces, I do. It\'s not so much the accident that worries me as the history. Acid water first showed up at that dump in two thousand and five. The permanent solution was only approved this November. That\'s twenty-one years.' },
      { speakerId: 'wes',  approxStartSec: 182, text: 'So what would you want to see before the mine opens again?' },
      { speakerId: 'gwen', approxStartSec: 185, text: 'Proof, measured by somebody independent. It\'s one thing to say the river is recovering. It\'s another to let people check for themselves.' },
    ],
  },

  steps: [
    {
      kind:      'lead-in',
      title:     'Before we start',
      intro:     'In late 2026, spills from a copper mine reached the river that runs through Santiago. This lesson was written while the case was still open, so listen carefully for what is a fact, what is an accusation, and what is the company\'s own explanation.',
      hookEmoji: '🏞️',
      openQuestions: [
        { id: 'li1', prompt: 'What have you heard about Los Bronces and the Mapocho? How sure are you that each thing you heard is true?' },
        { id: 'li2', prompt: 'When something goes badly wrong at a large company, who should answer for it: the engineers, the managers, or the people at the very top?' },
        { id: 'li3', prompt: 'Chile depends on copper. How much environmental risk is acceptable in exchange for jobs and tax income?', hint: 'Try to give the strongest argument for the side you disagree with, too.' },
      ],
    },

    {
      kind:  'vocab',
      title: 'Key vocabulary',
      intro: 'Eight expressions from the interview. Most of them are useful for any story about blame and responsibility, not only for mining.',
      items: [
        { id: 'v1', word: 'a discharge',             pos: 'noun',         translation: 'Una descarga o vertido de líquido, a menudo contaminado.', example: 'There had been at least three major discharges.', definition: 'liquid or gas that is released from a place, often waste' },
        { id: 'v2', word: 'to shut (sth) off',       pos: 'phrasal-verb', translation: 'Cortar, cerrar (agua, gas, electricidad).', example: 'Nineteen irrigation intakes were shut off.', definition: 'to stop the supply of water, gas or power' },
        { id: 'v3', word: 'to put (sth) down to',    pos: 'phrasal-verb', translation: 'Atribuir algo a una causa.', example: 'It puts the spills down to exceptional snowmelt.', definition: 'to say that something happened because of a particular cause' },
        { id: 'v4', word: 'not to buy (sth)',        pos: 'idiom',        translation: 'No creerse una explicación, no tragársela.', example: 'The regulator doesn\'t buy that.', definition: 'to refuse to believe an explanation (informal)' },
        { id: 'v5', word: 'to hand (sth) over',      pos: 'phrasal-verb', translation: 'Entregar algo, sobre todo a una autoridad.', example: 'It handed over incomplete information.', definition: 'to give something to someone who has asked for it, often an authority' },
        { id: 'v6', word: 'to run into (the millions)', pos: 'phrasal-verb', translation: 'Llegar a, alcanzar (una cifra muy alta).', example: 'The fines ran into the millions.', definition: 'to reach a very large amount' },
        { id: 'v7', word: 'a minority stake',        pos: 'phrase',       translation: 'Una participación minoritaria en una empresa.', example: 'It only ever had a minority stake in that mine.', definition: 'a share of less than half of a company' },
        { id: 'v8', word: 'to lump (things) together', pos: 'phrasal-verb', translation: 'Meter todo en el mismo saco.', example: 'We can\'t just lump all these cases together.', definition: 'to treat different things as if they were the same' },
      ],
      quiz: [
        {
          kind: 'mcq', id: 'vq1',
          prompt: 'A manager puts the delay down to bad weather. What is the manager doing?',
          options: [
            { id: 'a', text: 'Complaining that the weather is getting worse' },
            { id: 'b', text: 'Predicting that the weather will cause a delay' },
            { id: 'c', text: 'Giving the weather as the reason for the delay' },
          ],
          correct: 'c',
          explain: 'To put A down to B means to name B as the cause of A. It tells you what the speaker believes, not what has been proved.',
        },
        {
          kind: 'mcq', id: 'vq2',
          prompt: '"The regulator doesn\'t buy that." What does the regulator think of the explanation?',
          options: [
            { id: 'a', text: 'It finds it hard to believe' },
            { id: 'b', text: 'It considers it too expensive' },
            { id: 'c', text: 'It has not had time to read it' },
          ],
          correct: 'a',
          explain: 'In informal English you "buy" a story when you accept it as true. Nothing is being paid for here.',
        },
        {
          kind: 'mcq', id: 'vq3',
          prompt: 'Which sentence shows someone lumping things together?',
          options: [
            { id: 'a', text: '"The first spill was small, but the second was serious."' },
            { id: 'b', text: '"Every mining company is the same, so why compare them?"' },
            { id: 'c', text: '"Let\'s look at each accident and its cause separately."' },
          ],
          correct: 'b',
          explain: 'Lumping together means ignoring the differences and treating everything as one group, which is usually a criticism.',
        },
        {
          kind: 'mcq', id: 'vq4',
          prompt: 'A company with a minority stake in a mine…',
          options: [
            { id: 'a', text: 'owns less than half of it' },
            { id: 'b', text: 'employs only a few of its workers' },
            { id: 'c', text: 'used to own all of it in the past' },
          ],
          correct: 'a',
          explain: 'A stake is a share of the ownership. The Kabwe argument is partly about how much responsibility a small share brings.',
        },
      ],
    },

    {
      kind:  'prediction',
      title: 'What will you hear?',
      intro: 'Wes is about to ask Gwen what happened, who is being blamed, and whether it has happened before. Make your guesses first.',
      questions: [
        {
          kind: 'mcq', id: 'p1',
          prompt: 'How will the company most likely explain the spills?',
          options: [
            { id: 'a', text: 'As the work of protesters' },
            { id: 'b', text: 'As a result of unusual weather' },
            { id: 'c', text: 'As a mistake by the regulator' },
          ],
          correct: 'b',
        },
        {
          kind: 'mcq', id: 'p2',
          prompt: 'What will the scientist probably say about the earlier cases?',
          options: [
            { id: 'a', text: 'That they are not all the same' },
            { id: 'b', text: 'That they were all invented' },
            { id: 'c', text: 'That they are no longer important' },
          ],
          correct: 'a',
        },
        {
          kind: 'mcq', id: 'p3',
          prompt: 'What will she want before the mine opens again?',
          options: [
            { id: 'a', text: 'A larger fine' },
            { id: 'b', text: 'A new company name' },
            { id: 'c', text: 'Independent evidence' },
          ],
          correct: 'c',
        },
      ],
    },

    {
      kind:      'gist',
      title:     'Listen for the gist',
      intro:     'Listen once without stopping. Don\'t worry about dates and numbers yet.',
      listenFor: [
        'What the company and the regulator disagree about',
        'Why Gwen mentions other countries',
        'What really worries her about Los Bronces',
      ],
      allowTranscript: false,
      questions: [
        {
          kind: 'mcq', id: 'g1',
          prompt: 'What is the main disagreement between the company and the regulator?',
          options: [
            { id: 'a', text: 'Whether any contaminated water left the mine' },
            { id: 'b', text: 'Whether the company could have seen this coming' },
            { id: 'c', text: 'Whether the mine belongs to Anglo American' },
          ],
          correct: 'b',
          explain: 'The company calls the snowmelt exceptional. The regulator says the permit had already anticipated years like this one.',
        },
        {
          kind: 'mcq', id: 'g2',
          prompt: 'Why does Gwen treat Kabwe differently from the other cases?',
          options: [
            { id: 'a', text: 'Because nobody there was seriously harmed' },
            { id: 'b', text: 'Because it happened long before the others' },
            { id: 'c', text: 'Because the company\'s role there is disputed' },
          ],
          correct: 'c',
          explain: 'The company says it only had a minority stake, and an appeal court has just ruled in its favour.',
        },
        {
          kind: 'true-false', id: 'g3',
          prompt: 'Gwen is more worried by the mine\'s long history than by a single accident.',
          correct: 'T',
          explain: 'She says: "It\'s not so much the accident that worries me as the history."',
        },
      ],
    },

    {
      kind:            'detail',
      title:           'Listen for detail',
      intro:           'Listen again and stop when you need to. The transcript is available, but try the questions first.',
      allowTranscript: true,
      questions: [
        {
          kind: 'mcq', id: 'd1',
          prompt: 'What set off the first spill on 25 November?',
          options: [
            { id: 'a', text: 'Pumps that lost power' },
            { id: 'b', text: 'A wall that collapsed' },
            { id: 'c', text: 'A truck that overturned' },
          ],
          correct: 'a',
          explain: 'Gwen says that "an electrical failure stopped the pumps", and the water spilled over into the stream.',
        },
        {
          kind: 'gap-fill', id: 'd2',
          sentence: 'In one reading, manganese was more than ___ times over the limit for ___ water.',
          answers:  ['ninety', 'irrigation'],
          alts:     [['90'], []],
          hint:     'A number, then the kind of water that farmers use on their crops.',
        },
        {
          kind: 'mcq', id: 'd3',
          prompt: 'What do the authorities say about tap water?',
          options: [
            { id: 'a', text: 'It should be boiled first' },
            { id: 'b', text: 'It can still be drunk safely' },
            { id: 'c', text: 'It will soon be rationed' },
          ],
          correct: 'b',
          explain: 'She adds this "to be fair": the authorities insist that the tap water is safe to drink.',
        },
        {
          kind: 'true-false', id: 'd4',
          prompt: 'The company accepts that the information it gave was late and incomplete.',
          correct: 'F',
          explain: 'This is an allegation. Gwen says: "The company denies that."',
        },
        {
          kind: 'gap-fill', id: 'd5',
          sentence: 'The regulator has brought ___ charges, and the mine is shut down until at least the middle of ___.',
          answers:  ['three', 'January'],
          alts:     [['3'], []],
          hint:     'A number, then a month.',
        },
        {
          kind: 'mcq', id: 'd6',
          prompt: 'What happened to the pipeline in Brazil in 2018?',
          options: [
            { id: 'a', text: 'It was closed before it could leak' },
            { id: 'b', text: 'It leaked slowly for several years' },
            { id: 'c', text: 'It broke twice in under three weeks' },
          ],
          correct: 'c',
          explain: 'The pipeline "burst twice in seventeen days", and the company was fined.',
        },
        {
          kind: 'true-false', id: 'd7',
          prompt: 'All the judges in the South African appeal court agreed with the company.',
          correct: 'F',
          explain: 'The court sided with the company "by three votes to two", so two judges disagreed.',
        },
        {
          kind: 'mcq', id: 'd8',
          prompt: 'What does Gwen find most telling about the waste dump at Los Bronces?',
          options: [
            { id: 'a', text: 'How long it took to get a permanent solution approved' },
            { id: 'b', text: 'How much money the company spent on cleaning it up' },
            { id: 'c', text: 'How many people had complained about it since 2015' },
          ],
          correct: 'a',
          explain: 'Acid water first appeared in 2005 and the permanent solution was approved in November 2026: twenty-one years.',
        },
      ],
    },

    {
      kind:  'language-awareness',
      title: 'Notice this language',
      intro: 'Gwen is careful. She never presents an accusation as a fact, and you can hear exactly how she does it. These five patterns are what careful speakers use when the truth is still being argued about.',
      chunks: [
        {
          id: 'c1', category: 'grammar-pattern',
          chunk:   'be alleged / said / believed to have + past participle',
          gloss:   'Se alega / se dice / se cree que ha hecho…',
          example: '"Anglo American is also alleged to have handed over incomplete information."',
          notice:  'The speaker reports a claim without taking responsibility for it. "It handed over incomplete information" is a statement of fact. "It is alleged to have handed over…" is somebody else\'s accusation. Use "to have + participle" because the action is in the past.',
        },
        {
          id: 'c2', category: 'collocation',
          chunk:   'blame (sth / sb) · put (sth) down to (a cause)',
          gloss:   'Culpar a… · atribuir algo a…',
          example: '"The company blames the weather." · "It puts the spills down to exceptional snowmelt."',
          notice:  'Look at the order. After "blame" comes the guilty party: blame the weather. After "put" comes the problem first, and then the cause: put the spills down to the snowmelt.',
        },
        {
          id: 'c3', category: 'grammar-pattern',
          chunk:   'should have + past participle',
          gloss:   'Debería haber… (y no lo hizo)',
          example: '"The company should have been prepared."',
          notice:  'A criticism of the past: it was the right thing to do, and it didn\'t happen. In fast speech "should have" sounds like "should\'ve". Never write "should of".',
        },
        {
          id: 'c4', category: 'grammar-pattern',
          chunk:   'It\'s not so much X that… as Y',
          gloss:   'No es tanto X lo que… como Y',
          example: '"It\'s not so much the accident that worries me as the history."',
          notice:  'You don\'t deny X. You say Y matters more. The second half begins with "as", not with "but" or "than".',
        },
        {
          id: 'c5', category: 'discourse-marker',
          chunk:   'It\'s one thing to X. It\'s another to Y.',
          gloss:   'Una cosa es X y otra muy distinta es Y.',
          example: '"It\'s one thing to say the river is recovering. It\'s another to let people check for themselves."',
          notice:  'The easy action goes first and the difficult one goes second. A strong way to close an argument, because your real point is the last thing people hear.',
        },
      ],
    },

    {
      kind:  'controlled-practice',
      title: 'Guided practice',
      intro: 'Use the patterns from the interview. Pay attention to the difference between a fact and a claim.',
      activities: [
        {
          kind: 'mcq', id: 'cp1',
          prompt: 'You are a journalist and nothing has been proved yet. Which sentence is safest to publish?',
          options: [
            { id: 'a', text: 'The factory polluted the lake and hid the evidence.' },
            { id: 'b', text: 'The factory must polluted the lake, people say.' },
            { id: 'c', text: 'The factory is alleged to have polluted the lake.' },
          ],
          correct: 'c',
          explain: 'The passive reporting verb shows that this is an accusation. The first option states it as a fact, and the second is not grammatical.',
        },
        {
          kind: 'gap-fill', id: 'cp2',
          sentence: 'The airline ___ the delays ___ to a computer problem, but passengers don\'t ___ it.',
          answers:  ['puts', 'down', 'buy'],
          alts:     [['put'], [], ['believe']],
          hint:     'First, a three-part expression for naming a cause. Then an informal verb for accepting a story as true.',
        },
        {
          kind: 'gap-fill', id: 'cp3',
          sentence: 'The storm was forecast a week earlier. They ___ ___ closed the road, but they didn\'t.',
          answers:  ['should', 'have'],
          alts:     [['could', 'ought to'], []],
          hint:     'You are criticising a past decision: it was the right thing to do and it did not happen.',
        },
        {
          kind: 'mcq', id: 'cp4',
          prompt: 'Complete the sentence: "It\'s not so much the price that bothers me…"',
          options: [
            { id: 'a', text: 'as the quality.' },
            { id: 'b', text: 'than the quality.' },
            { id: 'c', text: 'but the quality.' },
          ],
          correct: 'a',
          explain: 'The pattern is "not so much X as Y". It says that Y matters more, without denying X completely.',
        },
        {
          kind: 'gap-fill', id: 'cp5',
          sentence: 'It\'s one ___ to apologise. It\'s ___ to fix the problem.',
          answers:  ['thing', 'another'],
          hint:     'The contrast Gwen uses to finish the interview: something easy against something difficult.',
        },
        {
          kind: 'mcq', id: 'cp6',
          prompt: 'Which sentence uses "blame" correctly?',
          options: [
            { id: 'a', text: 'Residents blame to the mine the water.' },
            { id: 'b', text: 'Residents blame the mine for the water.' },
            { id: 'c', text: 'Residents blame of the water the mine.' },
          ],
          correct: 'b',
          explain: 'Blame somebody for something. You can also say "blame the water problem on the mine", with the problem first.',
        },
      ],
    },

    {
      kind:         'production',
      title:        'Now you',
      intro:        'You are a guest on Wes\'s podcast. Your job is to be clear and fair at the same time.',
      mode:         'speaking',
      prompt:       'Record 60-90 seconds about an environmental problem or an industrial accident you know about (it can be Los Bronces). Say: (1) what happened, (2) what someone is alleged to have done, (3) how the people responsible explain it, (4) what should have been done, and (5) what you would need to see before trusting them again. Use at least three of the patterns from Step 6 and three expressions from the vocabulary list.',
      targetChunks: ['c1', 'c2', 'c3', 'c4', 'c5'],
      minSeconds:   60,
    },
  ],
};
