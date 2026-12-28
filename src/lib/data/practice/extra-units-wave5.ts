// FriendlyTeaching.cl — Daily Practice: extra units, wave 5
//
// Vocabulary wave. Before wave 5 the skill distribution was
// grammar 51, listening 7, reading 7, vocabulary 6 — vocabulary was
// the thinnest remaining skill after wave 4 filled reading. This
// wave adds ONE unit per CEFR level (7 total), each filling a
// thematic gap that the wave-1 vocabulary set didn't cover.
//
// Topics per level (chosen so each unit complements — never duplicates —
// the existing wave-1 unit at the same band):
//   A0  — family & people          (complements body-parts + food-drink)
//   A1  — money & shopping         (complements house-rooms + clothes)
//   A2  — health & feelings        (complements jobs + travel-transport)
//   B1  — relationships & feelings (complements weather + technology)
//   B2  — business language        (complements work-careers + environment)
//   B2+ — formal register          (fills the gap — no B2+ vocab existed)
//   C1  — nuance & hedging         (complements idioms + academic)
//
// Exercise mix per the plan:
//   · A0 / A1 — match-pairs + MC definition
//   · A2 / B1 — fill-blank (collocations) + MC synonyms
//   · B2 / B2+ / C1 — MC with register / nuance / fixed collocation
// 6-8 exercises per unit. Each unit ships with a quickLesson —
// bilingual on A0-A2, English-only from B1 up (ZPD / wave-1 convention).

import type { PracticeUnit } from '@/types/practice';

export const EXTRA_UNITS_WAVE_5: PracticeUnit[] = [

  // ╔══════════════════════ A0 ══════════════════════╗

  {
    id: 'a0-vocabulary-family-people',
    level: 'A0',
    skill: 'vocabulary',
    title: 'Vocabulary · family & people',
    description: 'Mother, brother, grandfather — the words you use every day.',
    icon: '👨‍👩‍👧',
    quickLesson: {
      summary: 'Twelve core family words. Use them with "my", "your", "his", "her" to show who the person belongs to.',
      summaryEs: 'Doce palabras básicas de familia. Úsalas con "my", "your", "his", "her" para mostrar a quién pertenece la persona.',
      sections: [
        {
          heading: 'Parents & children',
          headingEs: 'Padres e hijos',
          body: 'mother (mom), father (dad), son, daughter, parents, child (plural: children).',
          bodyEs: 'mother (mamá — informal: mom), father (papá — informal: dad), son (hijo), daughter (hija), parents (padres), child (hijo/hija — plural: children).',
          examples: [
            'My **mother** is a doctor.',
            'They have one **son** and one **daughter**.',
            'How many **children** do you have?',
          ],
          examplesEs: [
            'My **mother** is a doctor. (Mi mamá es doctora.)',
            'They have one **son** and one **daughter**. (Tienen un hijo y una hija.)',
            'How many **children** do you have? (¿Cuántos hijos tienes?)',
          ],
        },
        {
          heading: 'Brothers, sisters & grandparents',
          headingEs: 'Hermanos, hermanas y abuelos',
          body: 'brother, sister, grandfather (grandpa), grandmother (grandma), husband, wife, friend.',
          bodyEs: 'brother (hermano), sister (hermana), grandfather (abuelo — informal: grandpa), grandmother (abuela — informal: grandma), husband (esposo), wife (esposa), friend (amigo/a).',
          examples: [
            'My **sister** lives in Peru.',
            'His **grandfather** is 82.',
            'She is my best **friend**.',
          ],
          examplesEs: [
            'My **sister** lives in Peru. (Mi hermana vive en Perú.)',
            'His **grandfather** is 82. (Su abuelo tiene 82.)',
            'She is my best **friend**. (Ella es mi mejor amiga.)',
          ],
          tip: 'Wife ↔ husband are a fixed pair. Girlfriend / boyfriend = dating; wife / husband = married.',
          tipEs: 'Wife ↔ husband son pareja casada. Girlfriend / boyfriend son noviazgo.',
        },
      ],
    },
    exercises: [
      { id: 'a0-vfp-01', type: 'multiple-choice', prompt: 'Your father\'s father is your…', options: ['brother', 'uncle', 'grandfather', 'husband'], correctIndex: 2 },
      { id: 'a0-vfp-02', type: 'multiple-choice', prompt: 'Your parents\' daughter (not you) is your…', options: ['mother', 'friend', 'wife', 'sister'], correctIndex: 3 },
      { id: 'a0-vfp-03', type: 'match-pairs', prompt: 'Match the pair (masculine ↔ feminine).', pairs: [
        { left: 'father',      right: 'mother' },
        { left: 'son',         right: 'daughter' },
        { left: 'brother',     right: 'sister' },
        { left: 'husband',     right: 'wife' },
      ] },
      { id: 'a0-vfp-04', type: 'fill-blank', prompt: 'Complete.', sentence: 'My ___ is my mother\'s mother.', answers: ['grandmother'], alts: [['grandma']] },
      { id: 'a0-vfp-05', type: 'multiple-choice', prompt: 'A woman\'s male partner (married) is her…', options: ['brother', 'husband', 'son', 'father'], correctIndex: 1 },
      { id: 'a0-vfp-06', type: 'fill-blank', prompt: 'Complete (irregular plural).', sentence: 'They have two ___: a boy and a girl.', answers: ['children'] },
      // Audit 2026-11-30 — original match used descriptors ("old man",
      // "adult man", "young boy", "anyone close to you") that an A0
      // student hasn't been taught. Rewritten as a formal ↔ informal
      // family-name match — every word on both sides is in the quick
      // lesson above.
      { id: 'a0-vfp-07', type: 'match-pairs', prompt: 'Match the formal name with its informal one.', pairs: [
        { left: 'mother',      right: 'mom' },
        { left: 'father',      right: 'dad' },
        { left: 'grandfather', right: 'grandpa' },
        { left: 'grandmother', right: 'grandma' },
      ] },
      { id: 'a0-vfp-08', type: 'multiple-choice', prompt: 'You are her child. She is your…', options: ['mother', 'sister', 'friend', 'daughter'], correctIndex: 0 },
      { id: 'a0-vfp-09', type: 'fill-blank',      prompt: 'Complete.', sentence: 'Your mother and father together are your ___.', answers: ['parents'] },
      { id: 'a0-vfp-10', type: 'multiple-choice', prompt: 'Someone you share time with and like a lot — but not family — is a…', options: ['sister', 'wife', 'friend', 'parent'], correctIndex: 2 },
    ],
  },

  // ╔══════════════════════ A1 ══════════════════════╗

  {
    id: 'a1-vocabulary-money-shopping',
    level: 'A1',
    skill: 'vocabulary',
    title: 'Vocabulary · money & shopping',
    description: 'Buy, sell, price, cheap, expensive — the words you need at the till.',
    icon: '💵',
    quickLesson: {
      summary: 'Ten core words for prices and shopping. Learn them in pairs (cheap ↔ expensive, buy ↔ sell) so they stick.',
      summaryEs: 'Diez palabras básicas de precios y compras. Apréndelas en pares (cheap ↔ expensive, buy ↔ sell) para que se te queden.',
      sections: [
        {
          heading: 'Verbs — what you do',
          headingEs: 'Verbos — lo que haces',
          body: 'buy (bought), sell (sold), pay (paid), spend (spent), cost (cost).',
          bodyEs: 'buy (comprar — pasado: bought), sell (vender — pasado: sold), pay (pagar — pasado: paid), spend (gastar — pasado: spent), cost (costar — pasado: cost, igual).',
          examples: [
            'I **buy** bread every morning.',
            'How much does it **cost**?',
            'She **paid** with her card.',
          ],
          examplesEs: [
            'I **buy** bread every morning. (Compro pan cada mañana.)',
            'How much does it **cost**? (¿Cuánto cuesta?)',
            'She **paid** with her card. (Ella pagó con tarjeta.)',
          ],
        },
        {
          heading: 'Describing prices + saving',
          headingEs: 'Describir precios + ahorrar',
          body: 'cheap ↔ expensive, price, change (= the money you get back), cash (= paper money), receipt (= the paper ticket from the shop). The opposite of spend is **save** — to keep money instead of using it.',
          bodyEs: 'cheap ↔ expensive (barato ↔ caro), price (precio), change (el vuelto que recibes), cash (dinero en efectivo), receipt (la boleta o recibo). El opuesto de "spend" (gastar) es **save** — guardar el dinero en vez de usarlo.',
          examples: [
            'This t-shirt is too **expensive**.',
            'Here is your **change**: two dollars.',
            'Can I have the **receipt**, please?',
          ],
          examplesEs: [
            'This t-shirt is too **expensive**. (Esta polera es muy cara.)',
            'Here is your **change**: two dollars. (Aquí tienes tu vuelto: dos dólares.)',
            'Can I have the **receipt**, please? (¿Me da la boleta, por favor?)',
          ],
          tip: '"Pay" takes the thing OR the person: "I paid the bill" / "I paid the waiter". "Pay for" takes the item: "I paid for the coffee".',
          tipEs: '"Pay" acepta el objeto O la persona: "I paid the bill" / "I paid the waiter". "Pay for" acepta el producto: "I paid for the coffee".',
        },
      ],
    },
    exercises: [
      { id: 'a1-vms-01', type: 'multiple-choice', prompt: 'The opposite of "cheap" is…', options: ['expensive', 'small', 'free', 'new'], correctIndex: 0 },
      { id: 'a1-vms-02', type: 'match-pairs', prompt: 'Match the pair (present ↔ past).', pairs: [
        { left: 'buy',   right: 'bought' },
        { left: 'sell',  right: 'sold' },
        { left: 'pay',   right: 'paid' },
        { left: 'spend', right: 'spent' },
      ] },
      { id: 'a1-vms-03', type: 'fill-blank', prompt: 'Complete.', sentence: 'How much does this bag ___? (verb)', answers: ['cost'] },
      { id: 'a1-vms-04', type: 'multiple-choice', prompt: 'The paper you receive from the shop after you pay is a…', options: ['change', 'receipt', 'cash', 'card'], correctIndex: 1 },
      { id: 'a1-vms-05', type: 'fill-blank', prompt: 'Complete.', sentence: 'I paid ten dollars. The coffee was six. My ___ is four dollars.', answers: ['change'] },
      { id: 'a1-vms-06', type: 'match-pairs', prompt: 'Match the word with its opposite.', pairs: [
        { left: 'cheap',     right: 'expensive' },
        { left: 'buy',       right: 'sell' },
        { left: 'spend',     right: 'save' },
        { left: 'cash',      right: 'card' },
      ] },
      { id: 'a1-vms-07', type: 'multiple-choice', prompt: '"Do you take cash or card?" is a question about…', options: ['the product', 'the price', 'how you pay', 'where the shop is'], correctIndex: 2 },
      { id: 'a1-vms-08', type: 'fill-blank',      prompt: 'Complete.', sentence: 'This phone is too ___ — I don\'t have that much money.', answers: ['expensive'] },
      { id: 'a1-vms-09', type: 'fill-blank',      prompt: 'Complete.', sentence: 'The ___ of this book is twelve dollars.', answers: ['price'] },
      { id: 'a1-vms-10', type: 'multiple-choice', prompt: 'The opposite of "spend" is…', options: ['buy', 'pay', 'cost', 'save'], correctIndex: 3 },
    ],
  },

  // ╔══════════════════════ A2 ══════════════════════╗

  {
    id: 'a2-vocabulary-health-feelings',
    level: 'A2',
    skill: 'vocabulary',
    title: 'Vocabulary · health & feelings',
    description: 'Tired, sick, headache — how to say how you feel today.',
    icon: '🤒',
    quickLesson: {
      summary: 'Ten words for everyday health and feelings. Almost all of them pair with "I feel…" or "I have…". Learn the two frames first; then the words drop in.',
      summaryEs: 'Diez palabras para salud y sentimientos del día a día. Casi todas se usan con "I feel…" o "I have…". Primero aprendes los dos marcos; después las palabras entran solas.',
      sections: [
        {
          heading: 'How I feel',
          headingEs: 'Cómo me siento',
          body: '"I feel + adjective." Common adjectives: tired, hungry ↔ full, thirsty, cold ↔ hot, better ↔ worse. "Full" is the opposite of "hungry" — your stomach is satisfied after a meal.',
          bodyEs: '"I feel + adjetivo." Adjetivos comunes: tired (cansado/a), hungry ↔ full (con hambre ↔ lleno/a), thirsty (con sed), cold ↔ hot (con frío ↔ con calor), better ↔ worse (mejor ↔ peor). "Full" es lo opuesto de "hungry" — tu estómago está satisfecho después de comer.',
          examples: [
            'I feel **tired** today.',
            'After the walk I felt **thirsty**.',
            'She feels **better** now.',
          ],
          examplesEs: [
            'I feel **tired** today. (Me siento cansado/a hoy.)',
            'After the walk I felt **thirsty**. (Después del paseo sentí sed.)',
            'She feels **better** now. (Ella se siente mejor ahora.)',
          ],
        },
        {
          heading: 'What I have (small illnesses)',
          headingEs: 'Lo que tengo (molestias leves)',
          body: '"I have + a + noun." a cold, a headache, a fever, a stomachache, a sore throat.',
          bodyEs: '"I have + a + sustantivo." a cold (un resfriado), a headache (dolor de cabeza), a fever (fiebre), a stomachache (dolor de estómago), a sore throat (dolor de garganta).',
          examples: [
            'I think I have **a cold**.',
            'She has **a headache**.',
            'He has **a fever** of 39°C.',
          ],
          examplesEs: [
            'I think I have **a cold**. (Creo que tengo un resfriado.)',
            'She has **a headache**. (Ella tiene dolor de cabeza.)',
            'He has **a fever** of 39°C. (Él tiene fiebre de 39°C.)',
          ],
          tip: '"Sick" (feeling unwell) and "ill" (same, more British) are both OK. "I am sick" = right now. "I feel sick" can also mean "I want to throw up".',
          tipEs: '"Sick" (enfermo) e "ill" (igual, más británico) son ambos válidos. "I am sick" = ahora mismo. "I feel sick" también puede significar "tengo ganas de vomitar".',
        },
      ],
    },
    exercises: [
      { id: 'a2-vhf-01', type: 'fill-blank', prompt: 'Complete.', sentence: 'I didn\'t sleep last night. I feel very ___. (adjective — needs rest)', answers: ['tired'] },
      { id: 'a2-vhf-02', type: 'multiple-choice', prompt: '"I have a headache" means you have pain in your…', options: ['head', 'stomach', 'throat', 'leg'], correctIndex: 0 },
      { id: 'a2-vhf-03', type: 'fill-blank', prompt: 'Complete.', sentence: 'Please, a glass of water. I\'m very ___. (adjective)', answers: ['thirsty'] },
      { id: 'a2-vhf-04', type: 'multiple-choice', prompt: '"I\'m sick" and "I\'m ___" mean almost the same thing.', options: ['hungry', 'tired', 'thirsty', 'ill'], correctIndex: 3 },
      { id: 'a2-vhf-05', type: 'fill-blank', prompt: 'Complete (collocation).', sentence: 'My temperature is 39. I have a ___.', answers: ['fever'] },
      { id: 'a2-vhf-06', type: 'multiple-choice', prompt: 'The opposite of "I feel worse" is…', options: ['I feel well', 'I feel better', 'I feel sick', 'I feel bad'], correctIndex: 1 },
      { id: 'a2-vhf-07', type: 'fill-blank', prompt: 'Complete.', sentence: 'It hurts when I speak and I can\'t swallow easily. I have a sore ___. (the part of the body between mouth and lungs)', answers: ['throat'] },
      { id: 'a2-vhf-08', type: 'multiple-choice', prompt: 'You just ate a big lunch. You feel…', options: ['full', 'hungry', 'thirsty', 'tired'], correctIndex: 0 },
      { id: 'a2-vhf-09', type: 'fill-blank',      prompt: 'Complete (small illness in your belly area).', sentence: 'I ate too much pizza. Now I have a ___.', answers: ['stomachache'], alts: [['stomach ache']] },
      { id: 'a2-vhf-10', type: 'multiple-choice', prompt: '"I have a cold" means you probably…', options: ['need a warmer jacket', 'are hungry', 'have a runny nose and sneeze a lot', 'just finished exercise'], correctIndex: 2 },
    ],
  },

  // ╔══════════════════════ B1 ══════════════════════╗

  {
    id: 'b1-vocabulary-relationships-feelings',
    level: 'B1',
    skill: 'vocabulary',
    title: 'Vocabulary · relationships & feelings',
    description: 'Trust, argue, forgive — the language of people who care about each other.',
    icon: '🤝',
    quickLesson: {
      summary: 'Ten B1 words to talk about relationships beyond "friend" and "nice". Mix of verbs (trust, argue, forgive, support) and collocations (get along with, fall out with, close friend).',
      sections: [
        {
          heading: 'Core verbs',
          body: 'trust (= believe someone won\'t hurt you), argue (= disagree out loud), forgive (= decide to stop being angry), support (= help someone through a hard time), apologise (= say sorry and mean it).',
          examples: [
            'I **trust** her completely.',
            'They **argue** about money every week.',
            'It took him months to **forgive** me.',
            'My sister **supported** me when I lost my job.',
          ],
          tip: '"Argue" is NOT the same as "discuss". A discussion is calm; an argument is heated. If you want "we talked about it", say "we discussed it" — not "we argued".',
        },
        {
          heading: 'Collocations',
          body: 'get along (with someone) = have a friendly relationship. fall out (with someone) = have a fight that ends the friendship. a close friend = someone you share private things with. keep in touch = continue to contact each other. break up (with someone) = end a romantic relationship.',
          examples: [
            'I **get along** really well **with** my cousin.',
            'They **fell out** over a job and never spoke again.',
            'Ana is a **close friend** of mine.',
            'We **broke up** last year, but we **keep in touch**.',
          ],
          tip: '"Keep in touch" is the farewell line of a lifetime — use it when you don\'t want to lose contact but can\'t promise more.',
        },
      ],
    },
    exercises: [
      { id: 'b1-vrf-01', type: 'fill-blank', prompt: 'Complete (collocation: have a good relationship with).', sentence: 'I ___ ___ well with all my colleagues.', answers: ['get', 'along'], alts: [[], ['on']] },
      { id: 'b1-vrf-02', type: 'multiple-choice', prompt: '"To forgive someone" means…', options: ['to never see them again', 'to stop being angry with them', 'to pay them back', 'to lie about them'], correctIndex: 1 },
      { id: 'b1-vrf-03', type: 'fill-blank', prompt: 'Complete.', sentence: 'After the fight, they ___ out and never spoke again. (phrasal verb — end a friendship)', answers: ['fell'] },
      { id: 'b1-vrf-04', type: 'multiple-choice', prompt: 'A "close friend" is someone…', options: ['you share private things with', 'who lives on your street', 'you see once a year', 'you work with professionally'], correctIndex: 0 },
      { id: 'b1-vrf-05', type: 'fill-blank', prompt: 'Complete (collocation: continue to contact each other after leaving).', sentence: 'Don\'t forget to ___ in ___!', answers: ['keep', 'touch'] },
      { id: 'b1-vrf-06', type: 'multiple-choice', prompt: '"To argue" is DIFFERENT from "to discuss" because arguing is…', options: ['quieter', 'more formal', 'always written', 'heated / emotional'], correctIndex: 3 },
      { id: 'b1-vrf-07', type: 'fill-blank', prompt: 'Complete.', sentence: 'She was going through a hard time and her family really ___ her. (verb — stood by her side)', answers: ['supported'], alts: [['backed', 'helped']] },
      { id: 'b1-vrf-08', type: 'multiple-choice', prompt: 'If you "break up with" someone, you…', options: ['start dating them', 'end your romantic relationship', 'move in with them', 'become close friends'], correctIndex: 1 },
      { id: 'b1-vrf-09', type: 'fill-blank',      prompt: 'Complete.', sentence: 'After a long fight, she finally decided to ___ him. (verb — stop being angry)', answers: ['forgive'] },
      { id: 'b1-vrf-10', type: 'multiple-choice', prompt: '"To apologise" means to…', options: ['promise not to do it again', 'keep in touch over text', 'say sorry and mean it', 'never speak again'], correctIndex: 2 },
    ],
  },

  // ╔══════════════════════ B2 ══════════════════════╗

  {
    id: 'b2-vocabulary-business-language',
    level: 'B2',
    skill: 'vocabulary',
    title: 'Vocabulary · business language',
    description: 'Deadline, revenue, stakeholder — the vocabulary of meetings and emails.',
    icon: '💼',
    quickLesson: {
      summary: 'Twelve B2 words you\'ll see in any professional email or meeting. Half are nouns (deadline, revenue, stakeholder, pitch), half are collocations (meet a deadline, scale up, key metric, bottom line).',
      sections: [
        {
          heading: 'Core business nouns',
          body: 'a deadline = the date by which something has to be done. revenue = money a company earns. a stakeholder = anyone affected by a decision (employees, customers, investors). a pitch = a short, persuasive presentation. a quarter = a three-month period (Q1-Q4). a milestone = a key checkpoint.',
          examples: [
            'The **deadline** for the proposal is Friday.',
            '**Revenue** grew 18% this **quarter**.',
            'We need to align all **stakeholders** before we move forward.',
            'She\'s working on her investor **pitch**.',
          ],
          tip: 'Revenue ≠ profit. Revenue is what you earned; profit is what\'s left after costs.',
        },
        {
          heading: 'Collocations & phrasal verbs',
          body: 'meet a deadline (= deliver on time), miss a deadline (= be late), scale up (= grow a system / team / revenue), roll out (= launch in stages), the bottom line (= the most important point, usually financial), a key metric (= the number that matters most).',
          examples: [
            'We **met the deadline** with two hours to spare.',
            'The plan is to **scale up** to 500 users by December.',
            'They\'ll **roll out** the feature in three markets first.',
            'The **bottom line**: we need another engineer.',
          ],
          tip: '"Bottom line" has two uses. Literal (accounting): the last line of the income statement = profit. Figurative: the single most important point of your argument.',
        },
      ],
    },
    exercises: [
      { id: 'b2-vbl-01', type: 'multiple-choice', prompt: '"We hit all our deadlines last quarter" means the team…', options: ['missed every date', 'extended every date', 'cancelled the deadlines', 'delivered everything on time'], correctIndex: 3 },
      { id: 'b2-vbl-02', type: 'multiple-choice', prompt: 'A "stakeholder" is anyone who…', options: ['owns part of the physical building', 'is affected by a decision', 'leads the finance team', 'owns stock on the public market only'], correctIndex: 1 },
      { id: 'b2-vbl-03', type: 'fill-blank', prompt: 'Complete (collocation: grow the system to handle more users).', sentence: 'The infrastructure is built to ___ ___ to a million users.', answers: ['scale', 'up'] },
      { id: 'b2-vbl-04', type: 'multiple-choice', prompt: '"Revenue" and "profit" are DIFFERENT because…', options: ['they mean the same thing', 'profit is only for companies; revenue is only for people', 'revenue is what you earn; profit is what\'s left after costs', 'revenue is annual, profit is quarterly'], correctIndex: 2 },
      { id: 'b2-vbl-05', type: 'fill-blank', prompt: 'Complete.', sentence: 'She gave a great investor ___ at the demo day. (short persuasive presentation)', answers: ['pitch'] },
      { id: 'b2-vbl-06', type: 'multiple-choice', prompt: '"The bottom line is: we need more engineers." Here, "the bottom line" means…', options: ['the most important point', 'the last line in the budget spreadsheet', 'the lowest salary in the team', 'the newest hire\'s name'], correctIndex: 0 },
      { id: 'b2-vbl-07', type: 'multiple-choice', prompt: '"We\'ll roll it out in three markets first" means we\'ll launch it…', options: ['everywhere at once', 'only internally for employees', 'only in three markets forever', 'in stages, starting with three markets'], correctIndex: 3 },
      { id: 'b2-vbl-08', type: 'fill-blank',      prompt: 'Complete (the ONE number that matters most).', sentence: 'Our ___ ___ this quarter is active monthly users.', answers: ['key', 'metric'], alts: [['top', 'main', 'primary', 'north star'], []] },
      { id: 'b2-vbl-09', type: 'fill-blank',      prompt: 'Complete.', sentence: 'The year is divided into Q1, Q2, Q3 and Q4 — four three-month ___.', answers: ['quarters'] },
      { id: 'b2-vbl-10', type: 'multiple-choice', prompt: 'A "milestone" in a project is…', options: ['a small weekly meeting', 'the official company office', 'a key checkpoint along the way', 'the person in charge of money'], correctIndex: 2 },
    ],
  },

  // ╔══════════════════════ B2+ ══════════════════════╗

  {
    id: 'b2plus-vocabulary-formal-register',
    level: 'B2+',
    skill: 'vocabulary',
    title: 'Vocabulary · formal register & connotation',
    description: 'Assertive or pushy? Decisive or bossy? Register changes the message.',
    icon: '🎚️',
    quickLesson: {
      summary: 'At B2+, word choice is personality. The grammar is right either way; the connotation picks a side. This unit drills pairs where one word is neutral/positive (what the speaker thinks of themselves) and one is loaded/negative (what others say about them).',
      sections: [
        {
          heading: 'Connotation pairs — same action, different lens',
          body: 'assertive (positive) ↔ pushy (negative). decisive (positive) ↔ bossy / dictatorial (negative). determined (positive) ↔ stubborn (negative). frugal (positive) ↔ cheap (negative). careful (positive) ↔ paranoid (negative). confident (positive) ↔ arrogant (negative).',
          examples: [
            'She\'s very **assertive** in meetings. → her view, approving.',
            'She\'s really **pushy** in meetings. → someone else\'s view, critical.',
            'He\'s **determined** — he won\'t let this go. → respectful.',
            'He\'s **stubborn** — he won\'t let this go. → frustrated.',
          ],
          tip: 'Same facts; different word. When you choose one of the pair, you broadcast your opinion whether you want to or not.',
        },
        {
          heading: 'Formal / professional swaps',
          body: 'start → commence / initiate. buy → purchase / acquire. ask for → request. use → utilise / employ. need → require. help → assist. find out → discover / ascertain. a lot of → considerable / substantial.',
          examples: [
            'We **commenced** the audit on 1 September. (formal report)',
            'Please **request** approval before purchasing.',
            'The firm **acquired** the start-up for $42 million.',
            'The team **ascertained** the root cause by Tuesday.',
          ],
          tip: 'Formal register signals a context: reports, legal, academic. Over-use it in casual email and you sound like a robot.',
        },
      ],
    },
    exercises: [
      { id: 'b2p-vfr-01', type: 'multiple-choice', prompt: 'Your boss calls you "assertive". This is…', options: ['a criticism', 'a legal warning', 'always rude', 'neutral or positive — she approves'], correctIndex: 3 },
      { id: 'b2p-vfr-02', type: 'multiple-choice', prompt: 'A colleague calls you "pushy". This is…', options: ['a criticism — she disapproves', 'a compliment in business English', 'neutral or positive — she approves', 'always meant ironically'], correctIndex: 0 },
      { id: 'b2p-vfr-03', type: 'multiple-choice', prompt: 'The NEUTRAL / POSITIVE partner of "stubborn" is…', options: ['lazy', 'cheap', 'determined', 'pushy'], correctIndex: 2 },
      { id: 'b2p-vfr-04', type: 'multiple-choice', prompt: 'In a formal report, "to find out the cause" sounds better as "to ___ the cause".', options: ['get', 'ascertain', 'figure out', 'guess'], correctIndex: 1 },
      { id: 'b2p-vfr-05', type: 'multiple-choice', prompt: '"The company purchased the building." Which word is the MOST FORMAL swap?', options: ['bought', 'grabbed', 'picked up', 'acquired'], correctIndex: 3 },
      { id: 'b2p-vfr-06', type: 'multiple-choice', prompt: '"He is confident." vs "He is arrogant." The difference is…', options: ['one is grammar; the other is slang', 'they mean the same thing', 'connotation — the speaker approves of confidence and disapproves of arrogance', 'one is past; the other is present'], correctIndex: 2 },
      { id: 'b2p-vfr-07', type: 'multiple-choice', prompt: 'Which pair are BOTH formal swaps for "start"?', options: ['kick off / wrap up', 'open / close', 'drop / pick up', 'commence / initiate'], correctIndex: 3 },
      { id: 'b2p-vfr-08', type: 'multiple-choice', prompt: 'Saying "she\'s frugal" (instead of "she\'s cheap") shows the speaker…', options: ['is being sarcastic', 'respects her money habits', 'disapproves of her money habits', 'thinks she is lying'], correctIndex: 1 },
      { id: 'b2p-vfr-09', type: 'multiple-choice', prompt: 'The NEGATIVE partner of "decisive" is…', options: ['bossy', 'determined', 'assertive', 'frugal'], correctIndex: 0 },
      { id: 'b2p-vfr-10', type: 'multiple-choice', prompt: 'In a formal corporate email, "help the team" sounds more professional as "___ the team".', options: ['help out', 'back up', 'assist', 'give a hand to'], correctIndex: 2 },
    ],
  },

  // ╔══════════════════════ C1 ══════════════════════╗

  {
    id: 'c1-vocabulary-nuance-hedging',
    level: 'C1',
    skill: 'vocabulary',
    title: 'Vocabulary · nuance & hedging',
    description: 'Arguably, ostensibly, tends to — hedging claims at C1 precision.',
    icon: '🧭',
    quickLesson: {
      summary: 'At C1, confidence is a dial — not a switch. Hedging adverbs and verbs let you put a claim somewhere between "I\'m certain" and "I have no idea". Overclaiming sounds naive; underclaiming sounds timid. The game is the middle.',
      sections: [
        {
          heading: 'Hedging adverbs — degrees of certainty',
          body: 'notably (= worth highlighting) · arguably (= one defensible view) · ostensibly (= on the surface, possibly otherwise underneath) · reportedly (= second-hand information) · conceivably (= it\'s possible, no proof) · presumably (= a reasonable guess) · admittedly (= I accept this point against me).',
          examples: [
            'The policy has been **notably** effective in rural areas.',
            'She is **arguably** the best writer of her generation.',
            'The merger was, **ostensibly**, about efficiency — but the board wanted the brand.',
            'The company is, **reportedly**, closing its Berlin office.',
            '**Admittedly**, the data is six months old.',
          ],
          tip: '"Ostensibly" is the sharpest tool here — it signals "stated reason, probably not the real reason". Use it when you want to question a claim without flat-out contradicting it.',
        },
        {
          heading: 'Hedging verbs — softening a claim',
          body: 'tends to (= it usually does this, not always) · appears to (= the evidence points this way) · suggests (= the data hints at this) · seems (= visible impression) · may well (= quite likely) · would seem to (= more formal, same idea).',
          examples: [
            'Customers **tend to** leave within six months.',
            'The data **appears to** support the hypothesis.',
            'The report **suggests** a stronger trend in Q2.',
            'This **may well** be the quietest quarter we\'ve had.',
          ],
          tip: '"Tends to" is NOT the same as "always does". You can say "she tends to arrive late" even though she was on time last Tuesday.',
        },
      ],
    },
    exercises: [
      { id: 'c1-vnh-01', type: 'multiple-choice', prompt: '"The merger was, ostensibly, about efficiency." The word "ostensibly" tells you the speaker…', options: ['fully believes the stated reason', 'has no opinion on the merger', 'believes efficiency was not the real reason', 'is quoting a legal document'], correctIndex: 2 },
      { id: 'c1-vnh-02', type: 'multiple-choice', prompt: '"She\'s arguably the best in the field." This means…', options: ['I\'m certain she\'s the best', 'it is reasonable to argue she is, though others may disagree', 'she is not the best at all', 'she wants to be the best'], correctIndex: 1 },
      { id: 'c1-vnh-03', type: 'multiple-choice', prompt: '"The data appears to support the hypothesis" is more cautious than "The data proves it" because "appears to" signals…', options: ['the writer has no data', 'the data is wrong', 'the hypothesis is false', 'the visible evidence points that way, but is not conclusive'], correctIndex: 3 },
      { id: 'c1-vnh-04', type: 'multiple-choice', prompt: 'Which word adds "I accept this point against my own argument"?', options: ['notably', 'arguably', 'admittedly', 'reportedly'], correctIndex: 2 },
      { id: 'c1-vnh-05', type: 'multiple-choice', prompt: '"Customers tend to leave within six months." This is a true statement when…', options: ['most customers do, but not all', 'every single customer leaves within six months', 'customers never leave', 'exactly half the customers leave'], correctIndex: 0 },
      { id: 'c1-vnh-06', type: 'multiple-choice', prompt: 'A news report says "the CEO is reportedly resigning". This signals…', options: ['the writer confirmed it directly', 'second-hand information, not yet verified', 'a legal fact', 'something that definitely won\'t happen'], correctIndex: 1 },
      { id: 'c1-vnh-07', type: 'multiple-choice', prompt: '"The policy has been notably effective in rural areas." The word "notably" highlights that the rural result is…', options: ['disappointing', 'identical to urban areas', 'confidential', 'worth pointing out'], correctIndex: 3 },
      { id: 'c1-vnh-08', type: 'multiple-choice', prompt: 'Which sentence is the MOST hedged?', options: ['This may well be the quietest quarter we\'ve had.', 'This is the quietest quarter ever.', 'This quarter is quiet.', 'This quarter was quiet.'], correctIndex: 0 },
      { id: 'c1-vnh-09', type: 'multiple-choice', prompt: '"Presumably, they received the email by now." The word "presumably" signals…', options: ['confirmed fact — the writer checked', 'a strong denial', 'a reasonable guess with no confirmation', 'a legal statement'], correctIndex: 2 },
      { id: 'c1-vnh-10', type: 'multiple-choice', prompt: '"The data suggests a stronger trend in Q2." Compared to "proves", "suggests" is…', options: ['stronger — leaves no room for doubt', 'the same meaning', 'about the future, not the past', 'weaker — indicates possibility, not certainty'], correctIndex: 3 },
    ],
  },

];
