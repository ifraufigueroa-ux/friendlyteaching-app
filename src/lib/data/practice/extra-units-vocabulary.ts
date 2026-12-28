// FriendlyTeaching.cl — Daily Practice: vocabulary units
//
// First wave of vocabulary units for Daily Practice. Two themed units
// per CEFR level (A0 → C1) covering practical daily-use clusters.
// A0–A2 units carry bilingual quick lessons so beginners can confirm
// meaning in Spanish; B1+ stay English-only (ZPD logic).
//
// Exercise mix per unit:
//   · multiple-choice (word → definition or sentence context)
//   · match-pairs (word ↔ gloss)
//   · fill-blank (word in context)
// Avoid introducing any word in a drill that the quick lesson has
// not surfaced first (lesson 2026-11-25: b1-phrasal-verbs incident).

import type { PracticeUnit } from '@/types/practice';

export const EXTRA_UNITS_VOCABULARY: PracticeUnit[] = [

  // ╔══════════════════════ A0 ══════════════════════╗

  {
    id: 'a0-vocabulary-body-parts',
    level: 'A0',
    skill: 'vocabulary',
    title: 'Vocabulary · body parts',
    description: 'Head, arm, leg — the 15 words you need to describe yourself.',
    icon: '🧍',
    quickLesson: {
      summary: 'Fifteen core body-part words. Pair each with "my" or "your" to say who owns them. These show up in doctor visits, selfies, and emergencies.',
      summaryEs: 'Quince palabras básicas del cuerpo. Combínalas con "my" o "your" para decir a quién pertenecen. Aparecen en visitas al doctor, selfies y emergencias.',
      sections: [
        {
          heading: 'Head & face',
          headingEs: 'Cabeza y cara',
          body: 'head, hair, eye, ear, nose, mouth, tooth (plural: teeth).',
          bodyEs: 'head (cabeza), hair (pelo), eye (ojo), ear (oreja/oído), nose (nariz), mouth (boca), tooth (diente, plural: teeth).',
          examples: [
            'My **hair** is black.',
            'She has blue **eyes**.',
            'I brush my **teeth** every morning.',
          ],
          examplesEs: [
            'My **hair** is black. (Mi pelo es negro.)',
            'She has blue **eyes**. (Ella tiene ojos azules.)',
            'I brush my **teeth** every morning. (Me cepillo los dientes cada mañana.)',
          ],
        },
        {
          heading: 'Arms & legs',
          headingEs: 'Brazos y piernas',
          body: 'arm, hand, finger, leg, foot (plural: feet), knee. "Finger" is only a hand finger; a toe is a foot finger.',
          bodyEs: 'arm (brazo), hand (mano), finger (dedo de la mano), leg (pierna), foot (pie, plural: feet), knee (rodilla). "Finger" solo es dedo de la mano; un dedo del pie es "toe".',
          examples: [
            'I hurt my **knee** playing football.',
            'He broke his **arm**.',
            'Wash your **hands** before you eat.',
          ],
          examplesEs: [
            'I hurt my **knee** playing football. (Me lastimé la rodilla jugando fútbol.)',
            'He broke his **arm**. (Él se quebró el brazo.)',
            'Wash your **hands** before you eat. (Lávate las manos antes de comer.)',
          ],
          tip: 'Some plurals are irregular: tooth → teeth, foot → feet. Memorise these two.',
          tipEs: 'Algunos plurales son irregulares: tooth → teeth, foot → feet. Memorízalos.',
        },
      ],
    },
    exercises: [
      { id: 'a0-vbp-01', type: 'multiple-choice', prompt: 'You see with your…', options: ['ears', 'eyes', 'nose', 'mouth'], correctIndex: 1 },
      { id: 'a0-vbp-02', type: 'multiple-choice', prompt: 'You smell with your…', options: ['hair', 'teeth', 'knee', 'nose'], correctIndex: 3 },
      { id: 'a0-vbp-03', type: 'fill-blank', prompt: 'Complete.', sentence: 'I have two ___ on my head. (plural — body parts used to listen)', answers: ['ears'] },
      { id: 'a0-vbp-04', type: 'fill-blank', prompt: 'Complete (irregular plural).', sentence: 'I brush my ___ twice a day. (body parts in your mouth)', answers: ['teeth'] },
      { id: 'a0-vbp-05', type: 'multiple-choice', prompt: 'You walk with your…', options: ['legs', 'arms', 'hands', 'teeth'], correctIndex: 0 },
      { id: 'a0-vbp-06', type: 'match-pairs', prompt: 'Match body part with function.', pairs: [
        { left: 'eyes',   right: 'to see' },
        { left: 'ears',   right: 'to hear' },
        { left: 'mouth',  right: 'to speak' },
        { left: 'hands',  right: 'to hold' },
      ] },
      { id: 'a0-vbp-07', type: 'multiple-choice', prompt: 'The part between your hand and your shoulder is your…', options: ['leg', 'finger', 'arm', 'foot'], correctIndex: 2 },
      { id: 'a0-vbp-08', type: 'fill-blank', prompt: 'Complete.', sentence: 'I hurt my ___ playing football. (joint in the middle of the leg)', answers: ['knee'] },
      { id: 'a0-vbp-09', type: 'multiple-choice', prompt: 'A hand has five…', options: ['feet', 'fingers', 'ears', 'teeth'], correctIndex: 1 },
      { id: 'a0-vbp-10', type: 'fill-blank', prompt: 'Complete.', sentence: 'She has long black ___. (on her head)', answers: ['hair'] },
    ],
  },

  {
    id: 'a0-vocabulary-food-drink',
    level: 'A0',
    skill: 'vocabulary',
    title: 'Vocabulary · food & drink',
    description: 'Bread, rice, water — the staples you order every day.',
    icon: '🍞',
    quickLesson: {
      summary: 'Fifteen food words you will use at every meal. Learn the article rules: "a sandwich" (countable), "some bread" (uncountable).',
      summaryEs: 'Quince palabras de comida que usarás en cada comida. Aprende los artículos: "a sandwich" (contable), "some bread" (incontable).',
      sections: [
        {
          heading: 'Breakfast & snacks',
          headingEs: 'Desayuno y snacks',
          body: 'bread, butter, cheese, egg (eggs), milk, coffee, tea, juice, water. Milk and water are uncountable → "some milk", not "a milk".',
          bodyEs: 'bread (pan), butter (mantequilla), cheese (queso), egg (huevo, plural: eggs), milk (leche), coffee (café), tea (té), juice (jugo), water (agua). Milk y water son incontables → "some milk", no "a milk".',
          examples: [
            'I have **bread** and **butter** for breakfast.',
            'Can I have **some water**, please?',
            'She drinks **coffee** every morning.',
          ],
          examplesEs: [
            'I have **bread** and **butter** for breakfast. (Desayuno pan y mantequilla.)',
            'Can I have **some water**, please? (¿Me da agua, por favor?)',
            'She drinks **coffee** every morning. (Ella toma café cada mañana.)',
          ],
        },
        {
          heading: 'Lunch & dinner',
          headingEs: 'Almuerzo y cena',
          body: 'rice, chicken, fish, meat, salad, soup, fruit, vegetables, dairy. Examples of each: an apple is a fruit; a carrot is a vegetable; cheese and milk are dairy. Fruit is usually uncountable in English — "I eat fruit", not "fruits".',
          bodyEs: 'rice (arroz), chicken (pollo), fish (pescado), meat (carne), salad (ensalada), soup (sopa), fruit (fruta), vegetables (verduras), dairy (lácteos). Ejemplos: an apple es una fruit; a carrot es un vegetable; cheese y milk son dairy. Fruit normalmente es incontable en inglés — "I eat fruit", no "fruits".',
          examples: [
            'I eat **rice** with **chicken** for lunch.',
            'She orders a **salad** and a **soup**.',
            'Eat more **fruit** and **vegetables**.',
          ],
          examplesEs: [
            'I eat **rice** with **chicken** for lunch. (Como arroz con pollo al almuerzo.)',
            'She orders a **salad** and a **soup**. (Ella pide ensalada y sopa.)',
            'Eat more **fruit** and **vegetables**. (Come más fruta y verduras.)',
          ],
          tip: 'For uncountables, use "some" or "a glass/cup/piece of …": a glass of water, a piece of bread.',
          tipEs: 'Con incontables, usa "some" o "a glass/cup/piece of …": a glass of water, a piece of bread.',
        },
      ],
    },
    exercises: [
      { id: 'a0-vfd-01', type: 'multiple-choice', prompt: 'A drink made from oranges is…', options: ['milk', 'tea', 'orange juice', 'coffee'], correctIndex: 2 },
      { id: 'a0-vfd-02', type: 'fill-blank', prompt: 'Complete (the clearest, no-sugar drink).', sentence: 'Can I have a glass of ___, please?', answers: ['water'] },
      { id: 'a0-vfd-03', type: 'multiple-choice', prompt: 'White, yellow outside, from a hen:', options: ['bread', 'egg', 'fish', 'meat'], correctIndex: 1 },
      { id: 'a0-vfd-04', type: 'fill-blank', prompt: 'Complete.', sentence: 'I eat ___ and butter for breakfast.', answers: ['bread'], alts: [['toast']] },
      { id: 'a0-vfd-05', type: 'match-pairs', prompt: 'Match food with category.', pairs: [
        { left: 'chicken',   right: 'meat' },
        { left: 'apple',     right: 'fruit' },
        { left: 'carrot',    right: 'vegetable' },
        { left: 'cheese',    right: 'dairy' },
      ] },
      { id: 'a0-vfd-06', type: 'multiple-choice', prompt: 'A hot drink with leaves:', options: ['coffee', 'juice', 'water', 'tea'], correctIndex: 3 },
      { id: 'a0-vfd-07', type: 'fill-blank', prompt: 'Complete.', sentence: 'For lunch I have ___ (grain) with chicken.', answers: ['rice'] },
      { id: 'a0-vfd-08', type: 'multiple-choice', prompt: 'Which is uncountable? You can\'t say "a ___".', options: ['milk', 'apple', 'sandwich', 'banana'], correctIndex: 0 },
      { id: 'a0-vfd-09', type: 'fill-blank', prompt: 'Complete.', sentence: 'Eat more fruit and ___ for your health.', answers: ['vegetables'], alts: [['veggies']] },
      { id: 'a0-vfd-10', type: 'multiple-choice', prompt: 'Which comes from the sea or a river?', options: ['chicken', 'fish', 'bread', 'cheese'], correctIndex: 1 },
    ],
  },

  // ╔══════════════════════ A1 ══════════════════════╗

  {
    id: 'a1-vocabulary-house-rooms',
    level: 'A1',
    skill: 'vocabulary',
    title: 'Vocabulary · house & rooms',
    description: 'Kitchen, bedroom, bathroom — and the things inside.',
    icon: '🏠',
    quickLesson: {
      summary: 'Core rooms plus the one or two objects that define each one. You will describe your flat, ask for directions inside a house, and understand real-estate ads.',
      summaryEs: 'Las habitaciones principales más los uno o dos objetos que definen cada una. Describirás tu depto, pedirás indicaciones dentro de una casa y entenderás avisos inmobiliarios.',
      sections: [
        {
          heading: 'Rooms',
          headingEs: 'Habitaciones',
          body: 'kitchen, bedroom, bathroom, living room, dining room, garage, garden. "Living room" is where you watch TV; "dining room" is where you eat.',
          bodyEs: 'kitchen (cocina), bedroom (dormitorio), bathroom (baño), living room (sala), dining room (comedor), garage (garaje), garden (jardín). "Living room" es donde ves TV; "dining room" es donde comes.',
          examples: [
            'I sleep in my **bedroom**.',
            'We eat in the **dining room**.',
            'The car is in the **garage**.',
          ],
          examplesEs: [
            'I sleep in my **bedroom**. (Duermo en mi dormitorio.)',
            'We eat in the **dining room**. (Comemos en el comedor.)',
            'The car is in the **garage**. (El auto está en el garaje.)',
          ],
        },
        {
          heading: 'Furniture',
          headingEs: 'Muebles',
          body: 'sofa, chair, table, bed, desk, wardrobe, shelf (plural: shelves), fridge, oven, sink, mirror.',
          bodyEs: 'sofa (sillón/sofá), chair (silla), table (mesa), bed (cama), desk (escritorio), wardrobe (clóset/armario), shelf (estante, plural: shelves), fridge (refrigerador), oven (horno), sink (lavaplatos/lavamanos), mirror (espejo).',
          examples: [
            'The **fridge** is in the **kitchen**.',
            'My clothes are in the **wardrobe**.',
            'I study at my **desk**.',
          ],
          examplesEs: [
            'The **fridge** is in the **kitchen**. (El refrigerador está en la cocina.)',
            'My clothes are in the **wardrobe**. (Mi ropa está en el clóset.)',
            'I study at my **desk**. (Estudio en mi escritorio.)',
          ],
          tip: '"Sofa" and "couch" mean the same thing. US uses "couch" more; UK uses "sofa".',
          tipEs: '"Sofa" y "couch" significan lo mismo. EE.UU. usa "couch" más; UK usa "sofa".',
        },
      ],
    },
    exercises: [
      { id: 'a1-vhr-01', type: 'multiple-choice', prompt: 'You cook food in the…', options: ['bathroom', 'bedroom', 'kitchen', 'garden'], correctIndex: 2 },
      { id: 'a1-vhr-02', type: 'multiple-choice', prompt: 'You sleep in the…', options: ['garage', 'kitchen', 'living room', 'bedroom'], correctIndex: 3 },
      { id: 'a1-vhr-03', type: 'fill-blank', prompt: 'Complete (the room at home where you park a car).', sentence: 'The car is in the ___.', answers: ['garage'] },
      { id: 'a1-vhr-04', type: 'multiple-choice', prompt: 'You wash your hands in the…', options: ['dining room', 'bathroom', 'kitchen', 'wardrobe'], correctIndex: 1 },
      { id: 'a1-vhr-05', type: 'match-pairs', prompt: 'Match room with activity.', pairs: [
        { left: 'bedroom',      right: 'sleep' },
        { left: 'kitchen',      right: 'cook' },
        { left: 'bathroom',     right: 'shower' },
        { left: 'living room',  right: 'watch TV' },
      ] },
      { id: 'a1-vhr-06', type: 'multiple-choice', prompt: 'You keep food cold in the…', options: ['fridge', 'wardrobe', 'oven', 'shelf'], correctIndex: 0 },
      { id: 'a1-vhr-07', type: 'fill-blank', prompt: 'Complete.', sentence: 'My clothes are in the ___. (furniture for hanging clothes)', answers: ['wardrobe'], alts: [['closet']] },
      { id: 'a1-vhr-08', type: 'multiple-choice', prompt: 'You see yourself in a…', options: ['sink', 'oven', 'mirror', 'bed'], correctIndex: 2 },
      { id: 'a1-vhr-09', type: 'fill-blank', prompt: 'Complete (one horizontal board on a wall or inside a bookcase).', sentence: 'Books stand on a ___.', answers: ['shelf'], alts: [['bookshelf']] },
      { id: 'a1-vhr-10', type: 'multiple-choice', prompt: 'A sofa is in the…', options: ['kitchen', 'bathroom', 'garage', 'living room'], correctIndex: 3 },
    ],
  },

  {
    id: 'a1-vocabulary-clothes',
    level: 'A1',
    skill: 'vocabulary',
    title: 'Vocabulary · clothes',
    description: 'Shirt, jeans, shoes — and the verbs wear / put on / take off.',
    icon: '👕',
    quickLesson: {
      summary: 'Core clothing words and the three verbs you use with them: wear (the state of having clothes on), put on (the action of dressing), take off (the action of undressing).',
      summaryEs: 'Palabras básicas de ropa y los tres verbos que las acompañan: wear (tener puesto), put on (ponerse), take off (sacarse).',
      sections: [
        {
          heading: 'Everyday clothes',
          headingEs: 'Ropa de cada día',
          body: 'shirt, t-shirt, jeans, trousers (UK) / pants (US), dress, skirt, jacket, coat, jumper (UK) / sweater (US). Note: jeans, trousers, pants are always PLURAL in English.',
          bodyEs: 'shirt (camisa), t-shirt (polera), jeans (jeans), trousers (UK) / pants (US) (pantalones), dress (vestido), skirt (falda), jacket (chaqueta), coat (abrigo), jumper (UK) / sweater (US) (chaleco/suéter). Ojo: jeans, trousers, pants son SIEMPRE plural en inglés.',
          examples: [
            'I\'m wearing **jeans** and a **t-shirt**.',
            'She has a red **dress** on.',
            'It\'s cold — put on your **jacket**.',
          ],
          examplesEs: [
            'I\'m wearing **jeans** and a **t-shirt**. (Llevo jeans y polera.)',
            'She has a red **dress** on. (Ella lleva un vestido rojo.)',
            'It\'s cold — put on your **jacket**. (Hace frío — ponte la chaqueta.)',
          ],
        },
        {
          heading: 'Footwear & accessories',
          headingEs: 'Calzado y accesorios',
          body: 'shoes, boots, trainers (UK) / sneakers (US), socks, hat, scarf, gloves, belt, watch, glasses. Shoes, socks, gloves, glasses are plural.',
          bodyEs: 'shoes (zapatos), boots (botas), trainers (UK) / sneakers (US) (zapatillas), socks (calcetines), hat (gorro/sombrero), scarf (bufanda), gloves (guantes), belt (cinturón), watch (reloj), glasses (lentes). Shoes, socks, gloves y glasses son plural.',
          examples: [
            'He always **wears** a **watch**.',
            'I **take off** my **shoes** at home.',
            'She **put on** her **glasses** to read.',
          ],
          examplesEs: [
            'He always **wears** a **watch**. (Él siempre lleva reloj.)',
            'I **take off** my **shoes** at home. (Me saco los zapatos en casa.)',
            'She **put on** her **glasses** to read. (Ella se puso los lentes para leer.)',
          ],
          tip: 'For plural-only clothes (jeans, trousers, glasses), count with "a pair of": "a pair of jeans", "two pairs of trousers".',
          tipEs: 'Para ropa siempre plural (jeans, trousers, glasses), cuenta con "a pair of": "a pair of jeans", "two pairs of trousers".',
        },
      ],
    },
    exercises: [
      { id: 'a1-vc-01', type: 'multiple-choice', prompt: 'You wear ___ on your feet.', options: ['gloves', 'a scarf', 'a hat', 'shoes'], correctIndex: 3 },
      { id: 'a1-vc-02', type: 'fill-blank', prompt: 'Complete (phrasal verb: cover your body with it).', sentence: 'It\'s cold — put ___ your coat.', answers: ['on'] },
      { id: 'a1-vc-03', type: 'multiple-choice', prompt: 'You put ___ around your neck when it\'s cold.', options: ['a scarf', 'gloves', 'a hat', 'socks'], correctIndex: 0 },
      { id: 'a1-vc-04', type: 'fill-blank', prompt: 'Complete.', sentence: 'My new ___ are blue and ripped. (US word for trousers made of denim)', answers: ['jeans'] },
      { id: 'a1-vc-05', type: 'match-pairs', prompt: 'Match clothes with body part.', pairs: [
        { left: 'shoes',     right: 'feet' },
        { left: 'gloves',    right: 'hands' },
        { left: 'hat',       right: 'head' },
        { left: 'belt',      right: 'waist' },
      ] },
      { id: 'a1-vc-06', type: 'multiple-choice', prompt: 'A woman wears a ___ to a wedding.', options: ['jumper', 'dress', 'belt', 'sock'], correctIndex: 1 },
      { id: 'a1-vc-07', type: 'fill-blank', prompt: 'Complete.', sentence: 'I ___ ___ my shoes when I arrive home. (= remove)', answers: ['take', 'off'] },
      { id: 'a1-vc-08', type: 'multiple-choice', prompt: '"I\'m wearing a t-shirt" means:', options: ['I\'m putting it on now.', 'I\'m making it.', 'I will wear it soon.', 'I have it on now.'], correctIndex: 3 },
      { id: 'a1-vc-09', type: 'fill-blank', prompt: 'Complete.', sentence: 'In the UK, "sneakers" are called ___.', answers: ['trainers'] },
      { id: 'a1-vc-10', type: 'multiple-choice', prompt: 'You wear ___ to see better.', options: ['boots', 'socks', 'glasses', 'scarves'], correctIndex: 2 },
    ],
  },

  // ╔══════════════════════ A2 ══════════════════════╗

  {
    id: 'a2-vocabulary-jobs',
    level: 'A2',
    skill: 'vocabulary',
    title: 'Vocabulary · jobs & workplaces',
    description: 'Doctor, teacher, engineer — and where each one works.',
    icon: '💼',
    quickLesson: {
      summary: 'Common jobs and the places where each one works. Watch the article: "I\'m a doctor" (we always use a/an before a job in English, unlike Spanish).',
      summaryEs: 'Trabajos comunes y los lugares donde se trabajan. Ojo con el artículo: "I\'m a doctor" (en inglés siempre usamos a/an antes del trabajo, a diferencia del español).',
      sections: [
        {
          heading: 'Jobs',
          headingEs: 'Trabajos',
          body: 'doctor, nurse, teacher, student, engineer, lawyer, accountant, chef, waiter / waitress, driver, builder, farmer. In English we add "a" before the job: "He is a lawyer", NOT "He is lawyer".',
          bodyEs: 'doctor (doctor), nurse (enfermera/o), teacher (profe), student (estudiante), engineer (ingeniero/a), lawyer (abogado/a), accountant (contador/a), chef (chef), waiter / waitress (mesero/mesera), driver (conductor/a), builder (albañil), farmer (agricultor/a). En inglés agregamos "a" antes del trabajo: "He is a lawyer", NO "He is lawyer".',
          examples: [
            'My sister is **a nurse**.',
            'He works as **an engineer**.',
            'She wants to be **a lawyer**.',
          ],
          examplesEs: [
            'My sister is **a nurse**. (Mi hermana es enfermera.)',
            'He works as **an engineer**. (Él trabaja como ingeniero.)',
            'She wants to be **a lawyer**. (Ella quiere ser abogada.)',
          ],
        },
        {
          heading: 'Workplaces',
          headingEs: 'Lugares de trabajo',
          body: 'hospital, school, university, office, restaurant, shop / store, factory, farm, bank, hotel. Use "in a + place" or "at a + place": "I work in an office" / "She works at a hospital".',
          bodyEs: 'hospital, school (escuela/colegio), university (universidad), office (oficina), restaurant (restaurante), shop / store (tienda), factory (fábrica), farm (campo/granja), bank (banco), hotel (hotel). Usa "in a + lugar" o "at a + lugar": "I work in an office" / "She works at a hospital".',
          examples: [
            'Doctors and nurses work in a **hospital**.',
            'Chefs work in a **restaurant**.',
            'Accountants usually work in an **office**.',
          ],
          examplesEs: [
            'Doctors and nurses work in a **hospital**. (Los doctores y enfermeras trabajan en un hospital.)',
            'Chefs work in a **restaurant**. (Los chefs trabajan en un restaurante.)',
            'Accountants usually work in an **office**. (Los contadores suelen trabajar en una oficina.)',
          ],
          tip: 'The verb is "to work AS" + job, "to work IN/AT" + place: "I work as a chef in a hotel".',
          tipEs: 'El verbo es "to work AS" + trabajo, "to work IN/AT" + lugar: "I work as a chef in a hotel".',
        },
      ],
    },
    exercises: [
      { id: 'a2-vj-01', type: 'multiple-choice', prompt: 'A person who helps sick people with medicine is a…', options: ['teacher', 'doctor', 'engineer', 'chef'], correctIndex: 1 },
      { id: 'a2-vj-02', type: 'multiple-choice', prompt: 'A ___ cooks professionally in a restaurant.', options: ['chef', 'farmer', 'waiter', 'driver'], correctIndex: 0 },
      { id: 'a2-vj-03', type: 'fill-blank', prompt: 'Complete.', sentence: 'My brother is ___ engineer. (article)', answers: ['an'] },
      { id: 'a2-vj-04', type: 'fill-blank', prompt: 'Complete.', sentence: 'She works ___ a teacher. (preposition)', answers: ['as'] },
      { id: 'a2-vj-05', type: 'match-pairs', prompt: 'Match job with workplace.', pairs: [
        { left: 'doctor',     right: 'hospital' },
        { left: 'chef',       right: 'restaurant' },
        { left: 'accountant', right: 'office' },
        { left: 'farmer',     right: 'farm' },
      ] },
      { id: 'a2-vj-06', type: 'multiple-choice', prompt: 'A ___ brings food to your table in a restaurant.', options: ['chef', 'nurse', 'waiter', 'lawyer'], correctIndex: 2 },
      { id: 'a2-vj-07', type: 'fill-blank', prompt: 'Complete.', sentence: 'Lawyers and accountants usually work in an ___.', answers: ['office'] },
      { id: 'a2-vj-08', type: 'multiple-choice', prompt: 'Which sentence is CORRECT?', options: ['He is doctor.', 'He doctor is.', 'He is the doctor.', 'He is a doctor.'], correctIndex: 3 },
      { id: 'a2-vj-09', type: 'fill-blank', prompt: 'Complete.', sentence: 'Products are made in a ___.', answers: ['factory'] },
      { id: 'a2-vj-10', type: 'multiple-choice', prompt: 'Who defends people in court?', options: ['lawyer', 'engineer', 'accountant', 'waiter'], correctIndex: 0 },
    ],
  },

  {
    id: 'a2-vocabulary-travel-transport',
    level: 'A2',
    skill: 'vocabulary',
    title: 'Vocabulary · travel & transport',
    description: 'Flight, ticket, luggage — survive a trip abroad.',
    icon: '✈️',
    quickLesson: {
      summary: 'Travel words you will see at the airport, the bus station, and the hotel. Learn the key prepositions: "on a plane / bus / train", "in a car / taxi".',
      summaryEs: 'Palabras de viaje que verás en el aeropuerto, el terminal y el hotel. Aprende las preposiciones clave: "on a plane / bus / train", "in a car / taxi".',
      sections: [
        {
          heading: 'Means of transport',
          headingEs: 'Medios de transporte',
          body: 'plane, train, bus, taxi, car, bike, subway (US) / underground (UK), ship. Use "by" + transport for how you travel: "by plane", "by car". No article here. A taxi driver is the person who drives the taxi — same word for a bus driver, a truck driver.',
          bodyEs: 'plane (avión), train (tren), bus (bus), taxi (taxi), car (auto), bike (bicicleta), subway (US) / underground (UK) (metro), ship (barco). Usa "by" + transporte para decir cómo viajas: "by plane", "by car". Sin artículo. A taxi driver es la persona que maneja el taxi — mismo patrón: bus driver, truck driver.',
          examples: [
            'We\'re travelling **by train** tomorrow.',
            'She takes the **bus** to work.',
            'They prefer to fly **by plane**.',
          ],
          examplesEs: [
            'We\'re travelling **by train** tomorrow. (Viajamos en tren mañana.)',
            'She takes the **bus** to work. (Ella toma el bus al trabajo.)',
            'They prefer to fly **by plane**. (Prefieren volar en avión.)',
          ],
        },
        {
          heading: 'At the airport / station',
          headingEs: 'En el aeropuerto / estación',
          body: 'ticket, passport, luggage / baggage (uncountable!), suitcase, boarding pass, gate, platform, flight, delay, check-in, security. Luggage never takes a plural -s.',
          bodyEs: 'ticket (boleto/tiquete), passport (pasaporte), luggage / baggage (equipaje, incontable), suitcase (maleta), boarding pass (tarjeta de embarque), gate (puerta de embarque), platform (andén), flight (vuelo), delay (atraso), check-in (check-in), security (seguridad). Luggage nunca va con -s.',
          examples: [
            'Show your **passport** and **boarding pass**.',
            'The **flight** has a 30-minute **delay**.',
            'My **luggage** is heavy.',
          ],
          examplesEs: [
            'Show your **passport** and **boarding pass**. (Muestra tu pasaporte y tarjeta de embarque.)',
            'The **flight** has a 30-minute **delay**. (El vuelo tiene 30 minutos de atraso.)',
            'My **luggage** is heavy. (Mi equipaje es pesado.)',
          ],
          tip: 'For hotel vocabulary: book / reserve a room, check in, check out, single room, double room, breakfast included.',
          tipEs: 'Para el hotel: book / reserve a room (reservar), check in (registrarse), check out (dejar la habitación), single room (habitación simple), double room (doble), breakfast included (desayuno incluido).',
        },
      ],
    },
    exercises: [
      { id: 'a2-vt-01', type: 'multiple-choice', prompt: 'You need a ___ to enter another country.', options: ['ticket', 'passport', 'suitcase', 'gate'], correctIndex: 1 },
      { id: 'a2-vt-02', type: 'multiple-choice', prompt: 'The thing with wheels you carry your clothes in is a…', options: ['suitcase', 'boarding pass', 'platform', 'gate'], correctIndex: 0 },
      { id: 'a2-vt-03', type: 'fill-blank', prompt: 'Complete.', sentence: 'We\'re travelling ___ plane to Spain.', answers: ['by'] },
      { id: 'a2-vt-04', type: 'fill-blank', prompt: 'Complete with the place at a train station (the raised area next to the track).', sentence: 'The train leaves from ___ 7.', answers: ['platform'] },
      { id: 'a2-vt-05', type: 'match-pairs', prompt: 'Match word with place.', pairs: [
        { left: 'gate',          right: 'airport' },
        { left: 'platform',      right: 'train station' },
        { left: 'check-in',      right: 'hotel' },
        { left: 'driver',        right: 'taxi' },
      ] },
      { id: 'a2-vt-06', type: 'multiple-choice', prompt: 'A 2-hour ___ means your flight is late.', options: ['check-in', 'gate', 'ticket', 'delay'], correctIndex: 3 },
      { id: 'a2-vt-07', type: 'fill-blank', prompt: 'Complete.', sentence: 'In the UK, the metro is called the ___.', answers: ['underground'], alts: [['tube']] },
      { id: 'a2-vt-08', type: 'multiple-choice', prompt: 'Which is uncountable (no -s)?', options: ['suitcase', 'ticket', 'luggage', 'passport'], correctIndex: 2 },
      { id: 'a2-vt-09', type: 'fill-blank', prompt: 'Complete.', sentence: 'When you arrive at a hotel, you ___ ___.', answers: ['check', 'in'] },
      { id: 'a2-vt-10', type: 'multiple-choice', prompt: 'A ___ room has only one bed.', options: ['single', 'double', 'triple', 'family'], correctIndex: 0 },
    ],
  },

  // ╔══════════════════════ B1 ══════════════════════╗

  {
    id: 'b1-vocabulary-weather-climate',
    level: 'B1',
    skill: 'vocabulary',
    title: 'Vocabulary · weather & climate',
    description: 'Drizzle, humidity, heatwave — talk about the weather like a native.',
    icon: '🌦️',
    quickLesson: {
      summary: 'English people genuinely talk about the weather every day. Beyond "hot" and "cold", there are a dozen precise words that make you sound fluent.',
      sections: [
        {
          heading: 'Precipitation',
          body: 'drizzle (very light rain), shower (short rain), downpour (very heavy rain), storm, thunderstorm, hail, sleet (rain + snow), blizzard (heavy snow + wind).',
          examples: [
            'It\'s **drizzling** — take a light jacket.',
            'A heavy **downpour** flooded the street.',
            'We had a **thunderstorm** with lightning last night.',
          ],
        },
        {
          heading: 'Temperature & conditions',
          body: 'mild, chilly (= slightly cold), freezing, boiling, muggy (hot + humid), humid, dry, overcast (cloudy), foggy, misty, breezy, windy, heatwave (several very hot days in a row). "Bright sunshine" is strong direct sun; a "breeze" is a short, light wind.',
          examples: [
            'It\'s **chilly** this morning — put on a sweater.',
            'The summer **heatwave** lasted a week.',
            'It feels **muggy** before a storm.',
            'We walked in **bright sunshine** all afternoon.',
            'A cool **breeze** came off the lake at sunset.',
          ],
          tip: 'Collocations to remember: heavy rain, light rain, strong wind, thick fog, scattered showers, bright sunshine.',
        },
      ],
    },
    exercises: [
      { id: 'b1-vwc-01', type: 'multiple-choice', prompt: 'Very light rain is called…', options: ['drizzle', 'hail', 'downpour', 'sleet'], correctIndex: 0 },
      { id: 'b1-vwc-02', type: 'multiple-choice', prompt: 'Several very hot days in a row is a…', options: ['storm', 'blizzard', 'heatwave', 'drizzle'], correctIndex: 2 },
      { id: 'b1-vwc-03', type: 'fill-blank', prompt: 'Complete.', sentence: 'The sky is grey and full of clouds — it\'s ___.', answers: ['overcast'] },
      { id: 'b1-vwc-04', type: 'fill-blank', prompt: 'Complete (hot + wet).', sentence: 'Before a storm the air often feels ___.', answers: ['muggy'], alts: [['humid']] },
      { id: 'b1-vwc-05', type: 'multiple-choice', prompt: 'Which best describes "chilly"?', options: ['Very hot', 'Slightly cold', 'Freezing cold', 'Raining'], correctIndex: 1 },
      { id: 'b1-vwc-06', type: 'match-pairs', prompt: 'Match weather with collocation.', pairs: [
        { left: 'heavy',   right: 'rain' },
        { left: 'strong',  right: 'wind' },
        { left: 'thick',   right: 'fog' },
        { left: 'bright',  right: 'sunshine' },
      ] },
      { id: 'b1-vwc-07', type: 'multiple-choice', prompt: 'Small balls of ice that fall from the sky:', options: ['sleet', 'drizzle', 'mist', 'hail'], correctIndex: 3 },
      { id: 'b1-vwc-08', type: 'fill-blank', prompt: 'Complete.', sentence: 'The climbers were trapped in a ___ (heavy snow + strong wind).', answers: ['blizzard'] },
      { id: 'b1-vwc-09', type: 'multiple-choice', prompt: 'Which is a MILD day?', options: ['18 °C', '10 °C', '−5 °C', '35 °C'], correctIndex: 0 },
      { id: 'b1-vwc-10', type: 'fill-blank', prompt: 'Complete.', sentence: 'A short, light wind is a ___.', answers: ['breeze'] },
    ],
  },

  {
    id: 'b1-vocabulary-technology',
    level: 'B1',
    skill: 'vocabulary',
    title: 'Vocabulary · technology',
    description: 'Download, upload, update, back up — the verbs every day runs on.',
    icon: '💻',
    quickLesson: {
      summary: 'Tech vocabulary dominates everyday conversations. These twelve verbs + nouns cover 90% of what you need to talk about phones, apps, and the internet.',
      sections: [
        {
          heading: 'Core verbs',
          body: 'download, upload, install, uninstall, update, back up, log in, log out, sign up (= register), scroll, swipe, tap, click.',
          examples: [
            '**Download** the app from the store.',
            'I need to **update** my phone tonight.',
            '**Back up** your files before you reset.',
          ],
        },
        {
          heading: 'Core nouns',
          body: 'app, device, screen, password, account, notification, software, hardware, cloud, Wi-Fi, charger, battery, settings.',
          examples: [
            'My **battery** is dead — where\'s the **charger**?',
            'Turn on your **notifications**.',
            'The files are in the **cloud**.',
          ],
          tip: '"Set up" (verb, two words) = configure for the first time. "Setup" (noun, one word) = the configuration itself. "Set-up time was 10 minutes."',
        },
      ],
    },
    exercises: [
      { id: 'b1-vtc-01', type: 'multiple-choice', prompt: 'To copy a file to your device from the internet is to ___ it.', options: ['download', 'upload', 'update', 'install'], correctIndex: 0 },
      { id: 'b1-vtc-02', type: 'multiple-choice', prompt: 'The opposite of "install" is…', options: ['update', 'download', 'uninstall', 'disconnect'], correctIndex: 2 },
      { id: 'b1-vtc-03', type: 'fill-blank', prompt: 'Complete.', sentence: 'I need to ___ ___ my files before I reset the phone.', answers: ['back', 'up'] },
      { id: 'b1-vtc-04', type: 'fill-blank', prompt: 'Complete.', sentence: 'My phone is at 2%. Where is the ___?', answers: ['charger'] },
      { id: 'b1-vtc-05', type: 'multiple-choice', prompt: 'To create a new account on a service is to ___.', options: ['log in', 'download', 'log out', 'sign up'], correctIndex: 3 },
      { id: 'b1-vtc-06', type: 'match-pairs', prompt: 'Match verb with description.', pairs: [
        { left: 'scroll',  right: 'move up/down on a page' },
        { left: 'swipe',   right: 'slide your finger across' },
        { left: 'tap',     right: 'touch once' },
        { left: 'click',   right: 'press a mouse button' },
      ] },
      { id: 'b1-vtc-07', type: 'multiple-choice', prompt: 'Files stored on remote servers are "in the ___".', options: ['device', 'cloud', 'app', 'screen'], correctIndex: 1 },
      { id: 'b1-vtc-08', type: 'fill-blank', prompt: 'Complete.', sentence: 'Please turn on your ___ so I can message you. (wireless internet)', answers: ['Wi-Fi'], alts: [['wifi', 'WiFi']] },
      { id: 'b1-vtc-09', type: 'multiple-choice', prompt: 'Software updates go to the ___; new chargers are ___.', options: ['software / hardware', 'cloud / backup', 'hardware / software', 'notifications / settings'], correctIndex: 0 },
      { id: 'b1-vtc-10', type: 'fill-blank', prompt: 'Complete.', sentence: 'I missed the message because my ___ were off.', answers: ['notifications'] },
    ],
  },

  // ╔══════════════════════ B2 ══════════════════════╗

  {
    id: 'b2-vocabulary-work-careers',
    level: 'B2',
    skill: 'vocabulary',
    title: 'Vocabulary · work & careers',
    description: 'Deadline, workload, promotion — the words that run every office.',
    icon: '📈',
    quickLesson: {
      summary: 'Professional vocabulary that appears in emails, meetings, and job interviews. Learn the collocations more than the words themselves — "meet a deadline" is one unit.',
      sections: [
        {
          heading: 'Jobs & career progression',
          body: 'full-time, part-time, permanent, temporary, freelance, self-employed, employee, employer, colleague, boss, supervisor, promotion, raise, resignation, redundancy. The adjective form is **redundant** — "she was made redundant" means she lost her job because the company no longer needed her role.',
          examples: [
            'She got a **promotion** and a **raise**.',
            'He\'s a **freelance** designer.',
            'My **colleague** is on a **temporary** contract.',
            'Two hundred staff were made **redundant** when the plant closed.',
          ],
        },
        {
          heading: 'Daily work vocab',
          body: 'deadline, workload, meeting, agenda, minutes (= notes of a meeting), report, invoice, overtime, commute, benefits, salary.',
          examples: [
            'I have a tight **deadline** on Friday.',
            'His **workload** is unmanageable.',
            'We need to **meet** this **deadline**.',
          ],
          tip: 'Verb collocations to memorise: meet / miss a deadline; have / attend a meeting; do overtime; take on / cut back a workload; file / submit a report.',
        },
      ],
    },
    exercises: [
      { id: 'b2-vwk-01', type: 'multiple-choice', prompt: 'A date by which you must finish work is a…', options: ['deadline', 'agenda', 'workload', 'promotion'], correctIndex: 0 },
      { id: 'b2-vwk-02', type: 'multiple-choice', prompt: 'A pay rise that reflects better performance is a…', options: ['redundancy', 'resignation', 'promotion', 'commute'], correctIndex: 2 },
      { id: 'b2-vwk-03', type: 'fill-blank', prompt: 'Complete.', sentence: 'She was made ___ when the company downsized. (lost her job)', answers: ['redundant'] },
      { id: 'b2-vwk-04', type: 'fill-blank', prompt: 'Complete.', sentence: 'He had to ___ three deadlines last week. (collocation = achieve)', answers: ['meet'] },
      { id: 'b2-vwk-05', type: 'multiple-choice', prompt: 'Someone who works for themselves is…', options: ['part-time', 'promoted', 'temporary', 'self-employed'], correctIndex: 3 },
      { id: 'b2-vwk-06', type: 'match-pairs', prompt: 'Match verb with noun (collocation).', pairs: [
        { left: 'meet',      right: 'a deadline' },
        { left: 'attend',    right: 'a meeting' },
        { left: 'submit',    right: 'a report' },
        { left: 'do',        right: 'overtime' },
      ] },
      { id: 'b2-vwk-07', type: 'multiple-choice', prompt: 'The daily trip from home to work is your…', options: ['raise', 'commute', 'invoice', 'agenda'], correctIndex: 1 },
      { id: 'b2-vwk-08', type: 'fill-blank', prompt: 'Complete.', sentence: 'Extra pay beyond your salary (health, pension) are ___.', answers: ['benefits'] },
      { id: 'b2-vwk-09', type: 'multiple-choice', prompt: '"The minutes of the meeting" means:', options: ['A record of what was discussed.', 'How long the meeting lasted.', 'The agenda.', 'The breaks.'], correctIndex: 0 },
      { id: 'b2-vwk-10', type: 'fill-blank', prompt: 'Complete.', sentence: 'When you quit by choice, you submit a letter of ___.', answers: ['resignation'] },
    ],
  },

  {
    id: 'b2-vocabulary-environment',
    level: 'B2',
    skill: 'vocabulary',
    title: 'Vocabulary · environment',
    description: 'Emissions, sustainable, renewable — the climate conversation.',
    icon: '🌱',
    quickLesson: {
      summary: 'Vocabulary around climate, sustainability, and conservation. These words show up in every news article and every B2 exam text.',
      sections: [
        {
          heading: 'Climate & impact',
          body: 'climate change, global warming, greenhouse gas, emissions, carbon footprint, pollution, deforestation, biodiversity, endangered, extinction, melting ice caps, drought, flood.',
          examples: [
            'The **emissions** from cars increase **global warming**.',
            'Many species are **endangered** because of **deforestation**.',
            'Reducing your **carbon footprint** means driving less.',
          ],
        },
        {
          heading: 'Solutions',
          body: 'sustainable, renewable, recycle, reuse, reduce, conserve, preserve, solar power, wind power, biodegradable, eco-friendly.',
          examples: [
            '**Solar power** is a **renewable** source of energy.',
            'We need to **reduce**, **reuse**, and **recycle**.',
            'This packaging is **biodegradable**.',
          ],
          tip: 'Collocations: tackle / combat climate change; cut / reduce emissions; raise awareness; impose a ban; pass legislation.',
        },
      ],
    },
    exercises: [
      { id: 'b2-vev-01', type: 'multiple-choice', prompt: 'Species at risk of disappearing are…', options: ['endangered', 'sustainable', 'biodegradable', 'renewable'], correctIndex: 0 },
      { id: 'b2-vev-02', type: 'multiple-choice', prompt: 'Cutting down large areas of forest is called…', options: ['pollution', 'extinction', 'deforestation', 'drought'], correctIndex: 2 },
      { id: 'b2-vev-03', type: 'fill-blank', prompt: 'Complete.', sentence: 'Solar and wind power are examples of ___ energy.', answers: ['renewable'] },
      { id: 'b2-vev-04', type: 'fill-blank', prompt: 'Complete.', sentence: 'Governments need to ___ carbon emissions. (collocation: cut)', answers: ['reduce'], alts: [['cut', 'lower']] },
      { id: 'b2-vev-05', type: 'multiple-choice', prompt: 'A prolonged period without rain is a…', options: ['flood', 'storm', 'breeze', 'drought'], correctIndex: 3 },
      { id: 'b2-vev-06', type: 'match-pairs', prompt: 'Match the pair.', pairs: [
        { left: 'greenhouse',   right: 'gas' },
        { left: 'carbon',       right: 'footprint' },
        { left: 'global',       right: 'warming' },
        { left: 'melting',      right: 'ice caps' },
      ] },
      { id: 'b2-vev-07', type: 'multiple-choice', prompt: 'Something that breaks down naturally in the environment is…', options: ['renewable', 'biodegradable', 'sustainable', 'endangered'], correctIndex: 1 },
      { id: 'b2-vev-08', type: 'fill-blank', prompt: 'Complete (collocation).', sentence: 'The campaign aims to raise ___ about plastic waste.', answers: ['awareness'] },
      { id: 'b2-vev-09', type: 'multiple-choice', prompt: '"Sustainable" is closest in meaning to…', options: ['Long-lasting without damage', 'Cheap', 'Growing fast', 'Expensive'], correctIndex: 0 },
      { id: 'b2-vev-10', type: 'fill-blank', prompt: 'Complete.', sentence: 'If a species disappears forever, it goes ___.', answers: ['extinct'] },
    ],
  },

  // ╔══════════════════════ C1 ══════════════════════╗

  {
    id: 'c1-vocabulary-idioms',
    level: 'C1',
    skill: 'vocabulary',
    title: 'Vocabulary · idioms',
    description: 'Hit the nail on the head, break the ice, pull someone\'s leg.',
    icon: '💡',
    quickLesson: {
      summary: 'Idioms are fixed expressions whose meaning cannot be guessed from the words. At C1, deploying one correctly signals native-level control; using one wrongly is instantly noticed.',
      sections: [
        {
          heading: 'Everyday workplace idioms',
          body: 'hit the nail on the head (= say exactly the right thing), the ball is in your court (= it\'s your decision now), back to the drawing board (= start over), cut corners (= skip steps to save time), think outside the box (= creatively), on the same page (= in agreement), go the extra mile (= do more than expected).',
          examples: [
            'Your analysis **hit the nail on the head**.',
            'We\'ve sent the proposal — **the ball is in their court** now.',
            'The prototype failed; we\'re **back to the drawing board**.',
          ],
          tip: 'Idioms are fixed — you cannot change the words. "Hit the hammer on the head" ✗.',
        },
        {
          heading: 'Social & emotional idioms',
          body: 'break the ice (= start a conversation in a tense setting), pull someone\'s leg (= tease playfully), bite the bullet (= face something unpleasant head-on), feel under the weather (= feel unwell), get cold feet (= lose nerve), spill the beans (= reveal a secret), let the cat out of the bag (= reveal accidentally).',
          examples: [
            'He told a joke to **break the ice**.',
            'I\'m not really angry — I\'m just **pulling your leg**.',
            'I **felt under the weather** so I took a sick day.',
          ],
        },
      ],
    },
    exercises: [
      { id: 'c1-vid-01', type: 'multiple-choice', prompt: '"You hit the nail on the head" means:', options: ['You hurt yourself.', 'You broke something.', 'You said exactly the right thing.', 'You missed the target.'], correctIndex: 2 },
      { id: 'c1-vid-02', type: 'multiple-choice', prompt: 'To "cut corners" means to…', options: ['Save time by skipping proper steps.', 'Turn precisely.', 'Give up.', 'Follow the rules closely.'], correctIndex: 0 },
      { id: 'c1-vid-03', type: 'fill-blank', prompt: 'Complete.', sentence: 'I\'m not really angry — I\'m just ___ your leg.', answers: ['pulling'] },
      { id: 'c1-vid-04', type: 'fill-blank', prompt: 'Complete.', sentence: 'The ball is in your ___ now — your decision.', answers: ['court'] },
      { id: 'c1-vid-05', type: 'multiple-choice', prompt: 'To "feel under the weather" means to feel…', options: ['Angry', 'Lucky', 'Confused', 'Unwell'], correctIndex: 3 },
      { id: 'c1-vid-06', type: 'match-pairs', prompt: 'Match idiom with meaning.', pairs: [
        { left: 'break the ice',          right: 'start a conversation' },
        { left: 'bite the bullet',        right: 'face something unpleasant' },
        { left: 'get cold feet',          right: 'lose nerve' },
        { left: 'spill the beans',        right: 'reveal a secret' },
      ] },
      { id: 'c1-vid-07', type: 'multiple-choice', prompt: 'To "think outside the box" means to think…', options: ['In isolation', 'Negatively', 'Creatively', 'Slowly'], correctIndex: 2 },
      { id: 'c1-vid-08', type: 'fill-blank', prompt: 'Complete.', sentence: 'The prototype failed. We\'re back to the ___ board.', answers: ['drawing'] },
      { id: 'c1-vid-09', type: 'multiple-choice', prompt: 'If two people are "on the same page", they…', options: ['Are reading together', 'Agree with each other', 'Are in the same class', 'Live in the same city'], correctIndex: 1 },
      { id: 'c1-vid-10', type: 'fill-blank', prompt: 'Complete.', sentence: 'To go beyond what is expected is to go the extra ___.', answers: ['mile'] },
    ],
  },

  {
    id: 'c1-vocabulary-academic',
    level: 'C1',
    skill: 'vocabulary',
    title: 'Vocabulary · academic register',
    description: 'Analyse, significant, factor — the formal vocabulary of essays and reports.',
    icon: '🎓',
    quickLesson: {
      summary: 'Academic English avoids everyday verbs ("get", "make") in favour of precise ones ("obtain", "produce"). Mastering the "academic word list" is what moves a B2 essay to a C1 one.',
      sections: [
        {
          heading: 'Reporting & analysis verbs',
          body: 'analyse, examine, investigate, demonstrate, illustrate, indicate, highlight, emphasise, summarise, interpret, assess, evaluate. Use these instead of "show", "look at", "say".',
          examples: [
            'The data **illustrates** a clear pattern.',
            'This study **examines** the impact of…',
            'The results **demonstrate** a significant correlation.',
          ],
          tip: 'Pair each with the right preposition: investigate INTO, focus ON, impact ON, correlation BETWEEN.',
        },
        {
          heading: 'High-value academic nouns',
          body: 'factor, aspect, implication, rationale, framework, perspective, phenomenon (plural: phenomena), hypothesis, methodology, data (plural), criterion (plural: criteria), consensus.',
          examples: [
            'Several **factors** contribute to this **phenomenon**.',
            'The research adopts a qualitative **framework**.',
            'From a historical **perspective**…',
          ],
        },
        {
          heading: 'Adjectives to precise claims',
          body: 'significant (NOT "big"), substantial, considerable, negligible, prevalent, inherent, apparent, evident, ambiguous, controversial, feasible.',
          examples: [
            'The increase was **significant** but not **substantial**.',
            'The flaw is **inherent** in the design.',
            '"Negligible" means too small to matter.',
          ],
          tip: 'Beware of false friends: "actually" = in fact (NOT "currently" like Spanish "actualmente"). Use "currently" or "at present" for that.',
        },
      ],
    },
    exercises: [
      { id: 'c1-vac-01', type: 'multiple-choice', prompt: 'A formal synonym for "show" in academic writing is…', options: ['get', 'tell', 'demonstrate', 'make'], correctIndex: 2 },
      { id: 'c1-vac-02', type: 'multiple-choice', prompt: '"Significant" in academic English means:', options: ['Important and measurable', 'Small', 'Big', 'Expensive'], correctIndex: 0 },
      { id: 'c1-vac-03', type: 'fill-blank', prompt: 'Complete.', sentence: 'Several ___ contribute to climate change: deforestation, emissions, industry.', answers: ['factors'] },
      { id: 'c1-vac-04', type: 'fill-blank', prompt: 'Complete (formal).', sentence: 'The results of the study ___ a strong correlation.', answers: ['indicate'], alts: [['demonstrate', 'show']] },
      { id: 'c1-vac-05', type: 'multiple-choice', prompt: '"Negligible" means:', options: ['Enormous', 'Average', 'Certain', 'Too small to matter'], correctIndex: 3 },
      { id: 'c1-vac-06', type: 'match-pairs', prompt: 'Match everyday word with academic synonym.', pairs: [
        { left: 'show',      right: 'demonstrate' },
        { left: 'look at',   right: 'examine' },
        { left: 'big',       right: 'substantial' },
        { left: 'point out', right: 'highlight' },
      ] },
      { id: 'c1-vac-07', type: 'multiple-choice', prompt: 'The plural of "phenomenon" is…', options: ['phenomenons', 'phenomena', 'phenomens', 'phenomenas'], correctIndex: 1 },
      { id: 'c1-vac-08', type: 'fill-blank', prompt: 'Complete.', sentence: 'The researcher adopts a theoretical ___ based on Vygotsky. (= set of principles)', answers: ['framework'] },
      { id: 'c1-vac-09', type: 'multiple-choice', prompt: '"The problem is inherent in the design" means the problem is…', options: ['Part of the design itself', 'Easy to fix', 'Caused by the user', 'New'], correctIndex: 0 },
      { id: 'c1-vac-10', type: 'fill-blank', prompt: 'Complete (irregular plural from Greek).', sentence: 'The study was evaluated against three ___. (standards used to judge academic work)', answers: ['criteria'] },
    ],
  },

];
