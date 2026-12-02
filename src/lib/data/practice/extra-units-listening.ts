// FriendlyTeaching.cl — Daily Practice: listening (listen-choose) units
//
// Fills the listening gap in the catalogue. Before this file, only one
// listen-choose unit existed (b1-listening-short-dialogues). Students
// at every other level had no structured listening practice.
//
// Shape: listen-choose exercises. The audioScript is what the TTS
// reads aloud; the student picks the best reply or the correct answer
// from 3-4 options.
//
// A0–A2 units include Spanish quick-lesson translations for the EN/ES
// toggle. B1+ remain English-only (ZPD).

import type { PracticeUnit } from '@/types/practice';

export const EXTRA_UNITS_LISTENING: PracticeUnit[] = [

  // ╔══════════════════════ A0 ══════════════════════╗

  {
    id: 'a0-listening-numbers-directions',
    level: 'A0',
    skill: 'listening',
    title: 'Listening · numbers & directions',
    description: 'Catch a number, an address, or a short direction.',
    icon: '🎧',
    quickLesson: {
      summary: 'Short listening tasks around the two things you hear most as a traveller: numbers (prices, phone, address) and directions (left, right, straight).',
      summaryEs: 'Tareas cortas de listening sobre las dos cosas que más escucharás como viajero: números (precios, teléfono, dirección) y direcciones (izquierda, derecha, recto).',
      sections: [
        {
          heading: 'Numbers you will hear',
          headingEs: 'Números que escucharás',
          body: 'Prices ("ten dollars"), room numbers ("room 212"), bus numbers ("the 42"), phone numbers (one digit at a time). Remember thirteen vs thirty.',
          bodyEs: 'Precios ("ten dollars"), número de habitación ("room 212"), números de bus ("the 42"), números de teléfono (dígito por dígito). Acuérdate de thirteen vs thirty.',
          examples: [
            '"That\'s 12 dollars." → 12, not 20.',
            '"Your room is 405." → four-oh-five.',
            '"Take bus number 7." → seven.',
          ],
          examplesEs: [
            '"That\'s 12 dollars." → son 12, no 20.',
            '"Your room is 405." → se dice "four-oh-five".',
            '"Take bus number 7." → el bus siete.',
          ],
        },
        {
          heading: 'Direction words',
          headingEs: 'Palabras de dirección',
          body: 'left, right, straight, turn, next to, opposite, first/second, corner, block.',
          bodyEs: 'left (izquierda), right (derecha), straight (recto), turn (gira), next to (al lado de), opposite (frente a), first/second (primera/segunda), corner (esquina), block (cuadra).',
          examples: [
            '"Go straight and turn left at the corner."',
            '"The bank is opposite the hotel."',
            '"Take the second street on the right."',
          ],
          examplesEs: [
            '"Go straight and turn left at the corner." (Sigue recto y gira a la izquierda en la esquina.)',
            '"The bank is opposite the hotel." (El banco está frente al hotel.)',
            '"Take the second street on the right." (Toma la segunda calle a la derecha.)',
          ],
          tip: 'Listen for the LAST direction word in a sentence — that is usually the key one.',
          tipEs: 'Escucha la ÚLTIMA palabra de dirección en la oración — suele ser la clave.',
        },
      ],
    },
    exercises: [
      { id: 'a0-lnd-01', type: 'listen-choose', prompt: 'Pick what you heard.', audioScript: 'That will be fifteen dollars, please.',  options: ['50 dollars', '15 dollars', '55 dollars', '5 dollars'],  correctIndex: 1 },
      { id: 'a0-lnd-02', type: 'listen-choose', prompt: 'Pick what you heard.', audioScript: 'Your room is 307, on the third floor.', options: ['703', '370', '307', '730'],                            correctIndex: 2 },
      { id: 'a0-lnd-03', type: 'listen-choose', prompt: 'Pick the right direction.', audioScript: 'Go straight and turn left at the corner.', options: ['Turn left', 'Turn right', 'Go back', 'Stop'],   correctIndex: 0 },
      { id: 'a0-lnd-04', type: 'listen-choose', prompt: 'Pick what you heard.', audioScript: 'Take bus number forty-two.',               options: ['Bus 14', 'Bus 24', 'Bus 40', 'Bus 42'],              correctIndex: 3 },
      { id: 'a0-lnd-05', type: 'listen-choose', prompt: 'Where is the bank?', audioScript: 'The bank is opposite the hotel.',            options: ['Inside the hotel', 'In front of the hotel', 'Next to the hotel', 'Behind the hotel'], correctIndex: 1 },
      { id: 'a0-lnd-06', type: 'listen-choose', prompt: 'Pick the phone number.', audioScript: 'My number is two three four, five six seven eight.', options: ['234-5678', '234-7865', '324-5678', '432-8765'], correctIndex: 0 },
      { id: 'a0-lnd-07', type: 'listen-choose', prompt: 'What time is it?', audioScript: 'It\'s half past six.',                         options: ['6:00', '5:30', '7:30', '6:30'],                       correctIndex: 3 },
      { id: 'a0-lnd-08', type: 'listen-choose', prompt: 'Pick the natural reply.', audioScript: 'How much is a coffee?',                options: ['Yes, please.', 'I\'m fine.', 'Two dollars.', 'Thursday.'], correctIndex: 2 },
      { id: 'a0-lnd-09', type: 'listen-choose', prompt: 'Pick the correct direction.', audioScript: 'Take the second street on the right.', options: ['Second on the right', 'First on the right', 'Second on the left', 'Straight ahead'], correctIndex: 0 },
      { id: 'a0-lnd-10', type: 'listen-choose', prompt: 'Pick what you heard.', audioScript: 'The meeting is at twelve thirty.',          options: ['12:13', '12:30', '2:30', '12:03'],                    correctIndex: 1 },
    ],
  },

  {
    id: 'a0-listening-shopping',
    level: 'A0',
    skill: 'listening',
    title: 'Listening · at the shop',
    description: 'A cashier, a question, a quick reply.',
    icon: '🛒',
    quickLesson: {
      summary: 'Micro-dialogues from supermarkets, cafés, and bakeries. You hear one sentence and pick the correct answer, price, or next move.',
      summaryEs: 'Micro-diálogos de supermercados, cafés y panaderías. Escuchas una oración y eliges la respuesta, el precio o el siguiente paso.',
      sections: [
        {
          heading: 'Standard shop phrases',
          headingEs: 'Frases estándar de tienda',
          body: '"Can I help you?" / "How much is it?" / "Anything else?" / "Would you like a bag?" / "Cash or card?"',
          bodyEs: '"Can I help you?" (¿Puedo ayudarte?) / "How much is it?" (¿Cuánto es?) / "Anything else?" (¿Algo más?) / "Would you like a bag?" (¿Quiere bolsa?) / "Cash or card?" (¿Efectivo o tarjeta?)',
          examples: [
            '"Can I help you?" → "Yes, I\'d like a coffee, please."',
            '"Anything else?" → "No, that\'s all, thanks."',
            '"Cash or card?" → "Card, please."',
          ],
          examplesEs: [
            '"Can I help you?" → "Yes, I\'d like a coffee, please." (Quisiera un café, por favor.)',
            '"Anything else?" → "No, that\'s all, thanks." (No, eso es todo, gracias.)',
            '"Cash or card?" → "Card, please." (Tarjeta, por favor.)',
          ],
          tip: 'If you don\'t understand, say "Could you repeat that, please?" — not "Repeat, please" (too direct).',
          tipEs: 'Si no entiendes, di "Could you repeat that, please?" — no "Repeat, please" (muy directo).',
        },
      ],
    },
    exercises: [
      { id: 'a0-ls-01', type: 'listen-choose', prompt: 'Pick the natural reply.', audioScript: 'Can I help you?',                   options: ["Yes, I'd like a coffee, please.", "I am fine.", "Monday.", "Over there."],       correctIndex: 0 },
      { id: 'a0-ls-02', type: 'listen-choose', prompt: 'Pick the natural reply.', audioScript: 'How much is the sandwich?',        options: ['Yes, please.', 'No, thanks.', 'In the morning.', 'Five dollars.'],              correctIndex: 3 },
      { id: 'a0-ls-03', type: 'listen-choose', prompt: 'Pick the natural reply.', audioScript: 'Anything else?',                   options: ["Over there.", "No, that's all, thanks.", "A doctor.", "Yesterday."],              correctIndex: 1 },
      { id: 'a0-ls-04', type: 'listen-choose', prompt: 'Pick the natural reply.', audioScript: 'Cash or card?',                    options: ["Card, please.", "I'm Spanish.", "At six.", "Twice a week."],                    correctIndex: 0 },
      { id: 'a0-ls-05', type: 'listen-choose', prompt: 'Pick the natural reply.', audioScript: 'Would you like a bag?',            options: ['Blue.', 'I\'m tired.', 'Yes, please.', 'In Madrid.'],                              correctIndex: 2 },
      { id: 'a0-ls-06', type: 'listen-choose', prompt: 'What are they ordering?', audioScript: 'I\'d like two coffees and a slice of cake, please.', options: ['One coffee, one cake', 'One coffee only', 'Two coffees, two cakes', 'Two coffees, one cake'], correctIndex: 3 },
      { id: 'a0-ls-07', type: 'listen-choose', prompt: 'Pick what the shop sells.', audioScript: 'We have bread, cheese, and milk.', options: ['A bakery', 'A pharmacy', 'A clothes shop', 'A library'],                        correctIndex: 0 },
      { id: 'a0-ls-08', type: 'listen-choose', prompt: 'Pick the natural reply.', audioScript: 'Sorry, we don\'t have any more.',  options: ["Thank you very much.", "Oh, OK, no problem.", "In London.", "Three apples."],   correctIndex: 1 },
      { id: 'a0-ls-09', type: 'listen-choose', prompt: 'Pick what you heard.', audioScript: 'That will be seven euros fifty.',      options: ['€5.70', '€17.50', '€7.50', '€7.05'],                                              correctIndex: 2 },
      { id: 'a0-ls-10', type: 'listen-choose', prompt: 'Pick the natural reply.', audioScript: 'Thank you, have a nice day!',      options: ['Yes, please.', 'Six dollars.', 'Not yet.', 'You too!'],                            correctIndex: 3 },
    ],
  },

  // ╔══════════════════════ A1 ══════════════════════╗

  {
    id: 'a1-listening-everyday-qa',
    level: 'A1',
    skill: 'listening',
    title: 'Listening · everyday Q&A',
    description: 'Small-talk questions and the most natural answers.',
    icon: '💬',
    quickLesson: {
      summary: 'Hear a one-line question or statement, pick the most natural reply. Trains fast comprehension under light pressure.',
      summaryEs: 'Escucha una pregunta o frase y elige la respuesta más natural. Entrena la comprensión rápida bajo presión ligera.',
      sections: [
        {
          heading: 'Match the question word',
          headingEs: 'Empareja la palabra pregunta',
          body: 'What → thing. Where → place. When → time. Who → person. How + adjective → quantity/quality. Why → reason. Match the question word to the kind of answer.',
          bodyEs: 'What → cosa. Where → lugar. When → tiempo. Who → persona. How + adjetivo → cantidad/calidad. Why → razón. Empareja la palabra pregunta con el tipo de respuesta.',
          examples: [
            '"Where do you live?" → "In Santiago."',
            '"How old are you?" → "Twenty-five."',
            '"Why are you late?" → "The bus didn\'t come."',
          ],
          examplesEs: [
            '"Where do you live?" (¿Dónde vives?) → "In Santiago."',
            '"How old are you?" (¿Qué edad tienes?) → "Twenty-five."',
            '"Why are you late?" (¿Por qué llegas tarde?) → "The bus didn\'t come."',
          ],
          tip: 'If the question word is "when", any answer with a time word (o\'clock, morning, Tuesday, 2026) is right.',
          tipEs: 'Si la pregunta es "when", cualquier respuesta con palabra de tiempo (o\'clock, morning, Tuesday, 2026) es correcta.',
        },
      ],
    },
    exercises: [
      { id: 'a1-leq-01', type: 'listen-choose', prompt: 'Pick the natural reply.', audioScript: 'What do you do for a living?',     options: ['I live in Lima.', 'I\'m a teacher.', 'I\'m fine.', 'I don\'t know.'],         correctIndex: 1 },
      { id: 'a1-leq-02', type: 'listen-choose', prompt: 'Pick the natural reply.', audioScript: 'Where are you from?',              options: ['I\'m tired.', 'Two years ago.', 'By bus.', 'I\'m from Chile.'],                correctIndex: 3 },
      { id: 'a1-leq-03', type: 'listen-choose', prompt: 'Pick the natural reply.', audioScript: 'Who is that man in the photo?',    options: ['Yes, he is.', 'Over there.', 'It\'s my uncle.', 'In 2020.'],                   correctIndex: 2 },
      { id: 'a1-leq-04', type: 'listen-choose', prompt: 'Pick the natural reply.', audioScript: 'How many brothers do you have?',   options: ["Two.", "In the kitchen.", "Yesterday.", "By bus."],                           correctIndex: 0 },
      { id: 'a1-leq-05', type: 'listen-choose', prompt: 'Pick the natural reply.', audioScript: 'When is your birthday?',           options: ["In my room.", "In July.", "Pizza.", "Three."],                                correctIndex: 1 },
      { id: 'a1-leq-06', type: 'listen-choose', prompt: 'Pick the natural reply.', audioScript: 'Why didn\'t you come to the party?', options: ['Yes, I did.', 'In my house.', 'At nine.', 'I was sick.'],                 correctIndex: 3 },
      { id: 'a1-leq-07', type: 'listen-choose', prompt: 'Pick the natural reply.', audioScript: 'Can you speak French?',            options: ['I don\'t speak.', 'Very well.', 'A little.', 'Last year.'],                   correctIndex: 2 },
      { id: 'a1-leq-08', type: 'listen-choose', prompt: 'Pick the natural reply.', audioScript: 'Have you ever been to Japan?',     options: ["Never.", "Pizza.", "At six.", "By bus."],                                     correctIndex: 0 },
      { id: 'a1-leq-09', type: 'listen-choose', prompt: 'Pick the natural reply.', audioScript: 'What\'s your favourite food?',     options: ['Yes, please.', 'A teacher.', 'Sushi.', 'In London.'],                         correctIndex: 2 },
      { id: 'a1-leq-10', type: 'listen-choose', prompt: 'Pick the natural reply.', audioScript: 'How often do you exercise?',       options: ['In the park.', 'Yes, I do.', 'By car.', 'Three times a week.'],              correctIndex: 3 },
    ],
  },

  {
    id: 'a1-listening-time-schedule',
    level: 'A1',
    skill: 'listening',
    title: 'Listening · time & schedule',
    description: 'Catch opening hours, meeting times, dates.',
    icon: '⏰',
    quickLesson: {
      summary: 'A specific class of listening task: extract the time from a short announcement. Trains you to lock onto numbers quickly.',
      summaryEs: 'Una clase específica de listening: extraer la hora de un anuncio corto. Entrena a enfocarte rápido en los números.',
      sections: [
        {
          heading: 'Reading times aloud',
          headingEs: 'Leer horas en voz alta',
          body: '"7:15" = "seven fifteen" OR "quarter past seven". "7:30" = "seven thirty" OR "half past seven". "7:45" = "seven forty-five" OR "quarter to eight".',
          bodyEs: '"7:15" = "seven fifteen" O "quarter past seven". "7:30" = "seven thirty" O "half past seven". "7:45" = "seven forty-five" O "quarter to eight".',
          examples: [
            '"The class starts at a quarter past nine." → 9:15',
            '"The shop closes at half past eight." → 8:30',
            '"The train leaves at ten to seven." → 6:50',
          ],
          examplesEs: [
            '"The class starts at a quarter past nine." → 9:15',
            '"The shop closes at half past eight." → 8:30',
            '"The train leaves at ten to seven." → 6:50 (¡diez PARA las siete!)',
          ],
          tip: '"Quarter TO" means BEFORE: "quarter to 8" = 7:45, not 8:15. Spanish logic: "faltan 15 para las 8".',
          tipEs: '"Quarter TO" significa ANTES: "quarter to 8" = 7:45. Piensa: "faltan 15 para las 8".',
        },
      ],
    },
    exercises: [
      { id: 'a1-lts-01', type: 'listen-choose', prompt: 'What time is the meeting?', audioScript: 'The meeting starts at a quarter past three.', options: ['3:15', '3:00', '3:45', '2:45'],      correctIndex: 0 },
      { id: 'a1-lts-02', type: 'listen-choose', prompt: 'What time is the train?',   audioScript: 'The train leaves at ten to seven.',          options: ['7:50', '7:10', '6:10', '6:50'],      correctIndex: 3 },
      { id: 'a1-lts-03', type: 'listen-choose', prompt: 'What day is the exam?',     audioScript: 'The exam is on Thursday the fifteenth.',     options: ['Tuesday the 5th', 'Thursday the 15th', 'Thursday the 50th', 'Tuesday the 15th'], correctIndex: 1 },
      { id: 'a1-lts-04', type: 'listen-choose', prompt: 'What time does the shop close?', audioScript: 'We close at half past eight.',          options: ['8:00', '8:15', '8:45', '8:30'],      correctIndex: 3 },
      { id: 'a1-lts-05', type: 'listen-choose', prompt: 'Pick the correct date.',    audioScript: 'The appointment is on the third of May.',   options: ['May 3rd', 'March 3rd', 'May 13th', 'May 30th'], correctIndex: 0 },
      { id: 'a1-lts-06', type: 'listen-choose', prompt: 'What day is the market?',   audioScript: 'The market is on Saturdays and Sundays.',   options: ['Weekdays only', 'Every day', 'Weekends only', 'Mondays only'], correctIndex: 2 },
      { id: 'a1-lts-07', type: 'listen-choose', prompt: 'How long is the course?',   audioScript: 'The course lasts six weeks.',               options: ['6 days', '6 weeks', '6 months', '6 years'], correctIndex: 1 },
      { id: 'a1-lts-08', type: 'listen-choose', prompt: 'What time is lunch?',        audioScript: 'Lunch is served from twelve to two.',       options: ['12:00 to 2:00', '2:00 to 12:00', '12:00 only', '2:00 only'], correctIndex: 0 },
      { id: 'a1-lts-09', type: 'listen-choose', prompt: 'When does the film start?',  audioScript: 'The film starts at seven thirty tomorrow night.', options: ['7:00 tonight', '3:30 tonight', '7:13 tomorrow', '7:30 tomorrow'], correctIndex: 3 },
      { id: 'a1-lts-10', type: 'listen-choose', prompt: 'What time is the flight?',   audioScript: 'The flight departs at a quarter to eleven in the morning.', options: ['11:45 a.m.', '11:15 a.m.', '10:45 a.m.', '10:15 a.m.'], correctIndex: 2 },
    ],
  },

  // ╔══════════════════════ A2 ══════════════════════╗

  {
    id: 'a2-listening-restaurant',
    level: 'A2',
    skill: 'listening',
    title: 'Listening · at the restaurant',
    description: 'A waiter asks, a customer orders — follow the dialogue.',
    icon: '🍽️',
    quickLesson: {
      summary: 'Restaurant dialogue listens come up in every A2 test. Learn the standard phrases and you can pick the correct answer even if you miss a word.',
      summaryEs: 'Los diálogos de restaurante aparecen en todos los tests de A2. Aprende las frases estándar y podrás elegir la respuesta correcta aunque te pierdas una palabra.',
      sections: [
        {
          heading: 'What the waiter says',
          headingEs: 'Lo que dice el mesero',
          body: '"Are you ready to order?" / "Would you like a starter?" / "How would you like your steak?" / "Anything to drink?" / "Would you like dessert?" / "Can I bring you the bill?"',
          bodyEs: '"Are you ready to order?" (¿Listos para ordenar?) / "Would you like a starter?" (¿Desean entrada?) / "How would you like your steak?" (¿Cómo quiere el bistec?) / "Anything to drink?" (¿Algo para beber?) / "Would you like dessert?" (¿Postre?) / "Can I bring you the bill?" (¿Les traigo la cuenta?)',
          examples: [
            '"How would you like your steak?" → "Medium, please."',
            '"Anything to drink?" → "Just water, thanks."',
          ],
          examplesEs: [
            '"How would you like your steak?" → "Medium, please." (Al punto, por favor.)',
            '"Anything to drink?" → "Just water, thanks." (Solo agua, gracias.)',
          ],
        },
        {
          heading: 'What the customer says',
          headingEs: 'Lo que dice el cliente',
          body: '"Could we see the menu?" / "I\'ll have the …" / "Is this vegetarian?" / "Could I have the bill, please?" / "Is service included?"',
          bodyEs: '"Could we see the menu?" (¿Nos trae la carta?) / "I\'ll have the …" (Voy a pedir el…) / "Is this vegetarian?" (¿Esto es vegetariano?) / "Could I have the bill, please?" (¿Me trae la cuenta?) / "Is service included?" (¿Está incluido el servicio?)',
          examples: [
            '"I\'ll have the chicken salad, please."',
            '"Is this dish spicy?"',
          ],
          examplesEs: [
            '"I\'ll have the chicken salad, please." (Voy a pedir la ensalada de pollo.)',
            '"Is this dish spicy?" (¿Este plato es picante?)',
          ],
          tip: 'Steak levels: rare (red inside), medium-rare, medium, medium-well, well-done.',
          tipEs: 'Grados del bistec: rare (rojo), medium-rare, medium (al punto), medium-well, well-done (bien cocido).',
        },
      ],
    },
    exercises: [
      { id: 'a2-lrs-01', type: 'listen-choose', prompt: 'Pick the natural reply.', audioScript: 'Are you ready to order?',          options: ['Three times.', 'On Saturdays.', 'Yes, I\'ll have the pasta.', 'By the window.'], correctIndex: 2 },
      { id: 'a2-lrs-02', type: 'listen-choose', prompt: 'Pick the natural reply.', audioScript: 'How would you like your steak?',    options: ['Red one, please.', 'Medium, please.', 'Yes, I would.', 'A big one.'],          correctIndex: 1 },
      { id: 'a2-lrs-03', type: 'listen-choose', prompt: 'What does the customer want?', audioScript: 'I\'ll have the chicken salad and a sparkling water.', options: ['Chicken soup and water', 'Chicken salad and still water', 'Chicken and juice', 'Chicken salad and sparkling water'], correctIndex: 3 },
      { id: 'a2-lrs-04', type: 'listen-choose', prompt: 'Pick the natural reply.', audioScript: 'Would you like dessert?',           options: ["No, thanks, I'm full.", "In the kitchen.", "Yes, I live here.", "On Mondays."],   correctIndex: 0 },
      { id: 'a2-lrs-05', type: 'listen-choose', prompt: 'What is the customer asking about?', audioScript: 'Excuse me, is this dish vegetarian?', options: ['Price', 'Portion size', 'Spice level', 'Ingredients'],                correctIndex: 3 },
      { id: 'a2-lrs-06', type: 'listen-choose', prompt: 'Pick the natural reply.', audioScript: 'Would you like still or sparkling water?', options: ['At the bar.', 'In the morning.', 'Still, please.', 'Fifteen dollars.'],     correctIndex: 2 },
      { id: 'a2-lrs-07', type: 'listen-choose', prompt: 'What does the customer want?', audioScript: 'Could we have the bill, please? And is service included?', options: ['The menu and the specials', 'A different table', 'A reservation for later', 'The bill, and a question about service'], correctIndex: 3 },
      { id: 'a2-lrs-08', type: 'listen-choose', prompt: 'Pick the natural reply.', audioScript: 'Would you like a starter?',          options: ['In 2020.', 'Yes, the soup, please.', 'Blue.', 'At the airport.'],               correctIndex: 1 },
      { id: 'a2-lrs-09', type: 'listen-choose', prompt: 'What is the problem?', audioScript: 'Excuse me, I ordered the fish but I got the chicken.', options: ['Wrong dish delivered', 'Food is cold', 'No fork', 'Bill is wrong'],         correctIndex: 0 },
      { id: 'a2-lrs-10', type: 'listen-choose', prompt: 'Pick the natural reply.', audioScript: 'Would you like a table by the window?', options: ['On the fifth floor.', 'Last Tuesday.', 'That would be lovely, thanks.', 'Twice a week.'], correctIndex: 2 },
    ],
  },

  {
    id: 'a2-listening-weather-plans',
    level: 'A2',
    skill: 'listening',
    title: 'Listening · weather & plans',
    description: 'Forecasts, invitations, cancellations.',
    icon: '☔',
    quickLesson: {
      summary: 'Daily listens: a forecast, a friend proposing plans, someone cancelling. Train yourself to catch the KEY detail — time, weather, decision.',
      summaryEs: 'Escuchas diarios: pronóstico, un amigo proponiendo planes, alguien cancelando. Entrénate a captar el detalle CLAVE — hora, clima, decisión.',
      sections: [
        {
          heading: 'Forecast words',
          headingEs: 'Palabras del pronóstico',
          body: 'sunny, cloudy, rainy, windy, snowy, chance of showers, high of X degrees, humid.',
          bodyEs: 'sunny (soleado), cloudy (nublado), rainy (lluvioso), windy (ventoso), snowy (con nieve), chance of showers (chance de chubascos), high of X degrees (máxima de X grados), humid (húmedo).',
          examples: [
            '"A 70% chance of rain this afternoon."',
            '"High of 28 with scattered showers."',
          ],
          examplesEs: [
            '"A 70% chance of rain this afternoon." (70% de probabilidad de lluvia esta tarde.)',
            '"High of 28 with scattered showers." (Máxima de 28 con chubascos dispersos.)',
          ],
        },
        {
          heading: 'Plans — accept or cancel',
          headingEs: 'Planes — aceptar o cancelar',
          body: '"Shall we…?", "How about…?", "Do you fancy…?" (UK). To accept: "Sure", "Sounds good". To cancel: "I\'m afraid I can\'t", "Something\'s come up".',
          bodyEs: '"Shall we…?", "How about…?", "Do you fancy…?" (UK). Para aceptar: "Sure", "Sounds good". Para cancelar: "I\'m afraid I can\'t", "Something\'s come up" (surgió algo).',
          examples: [
            '"How about dinner tomorrow?" → "Sounds good."',
            '"I\'m afraid I can\'t make it on Friday." = cancellation.',
          ],
          examplesEs: [
            '"How about dinner tomorrow?" → "Sounds good." (Suena bien.)',
            '"I\'m afraid I can\'t make it on Friday." = una cancelación.',
          ],
          tip: 'If you hear "I\'m afraid …", a NO is coming. English softens refusals this way.',
          tipEs: 'Si escuchas "I\'m afraid…", viene un NO. El inglés suaviza los rechazos así.',
        },
      ],
    },
    exercises: [
      { id: 'a2-lwp-01', type: 'listen-choose', prompt: 'What is the forecast?', audioScript: 'Expect sunny skies all day with a high of twenty-six.', options: ['Snowy, max 26°', 'Rainy, max 26°', 'Sunny, max 6°', 'Sunny, max 26°'], correctIndex: 3 },
      { id: 'a2-lwp-02', type: 'listen-choose', prompt: 'What does the person say?', audioScript: 'There\'s a 70% chance of rain this afternoon.', options: ['It will definitely rain', 'Rain is unlikely', 'Rain is very likely', 'No rain today'], correctIndex: 2 },
      { id: 'a2-lwp-03', type: 'listen-choose', prompt: 'Pick the natural reply.', audioScript: 'How about dinner tomorrow night?', options: ["Sounds good.", "In the morning.", "Three brothers.", "By car."], correctIndex: 0 },
      { id: 'a2-lwp-04', type: 'listen-choose', prompt: 'What does the person mean?', audioScript: 'I\'m afraid I can\'t make it on Friday — something\'s come up.', options: ['They accept the plan', 'They are cancelling', 'They are asking a question', 'They are late'], correctIndex: 1 },
      { id: 'a2-lwp-05', type: 'listen-choose', prompt: 'Pick the natural reply.', audioScript: 'Shall we go to the beach on Saturday?', options: ['Last week.', 'A doctor.', 'That would be great.', 'Yes, I work.'], correctIndex: 2 },
      { id: 'a2-lwp-06', type: 'listen-choose', prompt: 'What is the weather like?', audioScript: 'It\'s pouring rain and the wind is really strong.', options: ['Heavy rain and wind', 'Dry and sunny', 'Light drizzle', 'Snowy and calm'], correctIndex: 0 },
      { id: 'a2-lwp-07', type: 'listen-choose', prompt: 'Pick the natural reply.', audioScript: 'Do you fancy a coffee?', options: ['Three dogs.', 'Yesterday.', 'In the kitchen.', 'Sure, why not.'], correctIndex: 3 },
      { id: 'a2-lwp-08', type: 'listen-choose', prompt: 'What is the person doing?', audioScript: 'I was going to come but I\'m not feeling well.', options: ['Confirming plans', 'Cancelling', 'Changing time', 'Inviting someone'], correctIndex: 1 },
      { id: 'a2-lwp-09', type: 'listen-choose', prompt: 'Pick what you heard.', audioScript: 'Tomorrow will be cloudy with a chance of thunderstorms.', options: ['Sunny, no rain', 'Cold and snowy', 'Hot and dry', 'Cloudy, possible storms'], correctIndex: 3 },
      { id: 'a2-lwp-10', type: 'listen-choose', prompt: 'Pick the natural reply.', audioScript: 'The picnic is cancelled because of the rain.', options: ['Two teaspoons.', 'I\'m 27.', 'Oh, that\'s a shame.', 'In Chile.'], correctIndex: 2 },
    ],
  },

  // ╔══════════════════════ B1 ══════════════════════╗

  {
    id: 'b1-listening-travel-conversations',
    level: 'B1',
    skill: 'listening',
    title: 'Listening · travel conversations',
    description: 'At the airport, at the hotel, at the station.',
    icon: '🧳',
    quickLesson: {
      summary: 'Longer dialogues around real travel scenarios. Listen for key details: flight numbers, gates, delays, check-in times, and complaints.',
      sections: [
        {
          heading: 'What a traveller hears',
          body: 'Flight announcements, gate changes, delay reasons, boarding calls. Watch for the keywords "delayed", "cancelled", "boarding now", "final call", "gate change".',
          examples: [
            '"Flight BA 342 to London is now boarding at gate 14."',
            '"Flight AV 211 has been delayed by two hours due to weather."',
          ],
          tip: '"Final call" means you have about 5 minutes left. Run.',
        },
        {
          heading: 'At the hotel',
          body: 'check in, check out, double room, single room, extra bed, late check-out, Wi-Fi password, luggage storage.',
          examples: [
            '"I\'d like to request a late check-out, please."',
            '"Could you store my luggage until 6 p.m.?"',
          ],
        },
      ],
    },
    exercises: [
      { id: 'b1-ltc-01', type: 'listen-choose', prompt: 'What is the problem?', audioScript: 'Flight AV 211 to Madrid has been delayed by two hours due to bad weather.', options: ['Flight cancelled', 'Flight on time', 'Gate changed', 'Flight delayed'], correctIndex: 3 },
      { id: 'b1-ltc-02', type: 'listen-choose', prompt: 'What does the passenger need?', audioScript: 'Excuse me, what\'s the gate for the Rome flight?', options: ['The boarding pass', 'The flight time', 'The gate number', 'A new ticket'], correctIndex: 2 },
      { id: 'b1-ltc-03', type: 'listen-choose', prompt: 'What is happening?', audioScript: 'This is the final call for passengers on flight LA 780 to Buenos Aires.', options: ['Last chance to board', 'Boarding starting', 'Flight cancelled', 'Gate change'], correctIndex: 0 },
      { id: 'b1-ltc-04', type: 'listen-choose', prompt: 'What does the guest want?', audioScript: 'I\'d like to request a late check-out tomorrow — is that possible?', options: ['An early check-out', 'An extra night', 'Later than normal check-out', 'A different room'], correctIndex: 2 },
      { id: 'b1-ltc-05', type: 'listen-choose', prompt: 'What is the receptionist offering?', audioScript: 'We can store your luggage at the front desk until six p.m., free of charge.', options: ['Room upgrade', 'Luggage storage', 'Taxi service', 'Breakfast'], correctIndex: 1 },
      { id: 'b1-ltc-06', type: 'listen-choose', prompt: 'Pick the natural reply.', audioScript: 'Could I see your passport, please?', options: ["Here you are.", "In my pocket.", "About four years.", "By bus."], correctIndex: 0 },
      { id: 'b1-ltc-07', type: 'listen-choose', prompt: 'What happened?', audioScript: 'I\'m afraid your bag didn\'t make the connection — it will arrive tomorrow.', options: ['Bag arrived early', 'Bag is in the hotel', 'Bag is lost forever', 'Bag is delayed'], correctIndex: 3 },
      { id: 'b1-ltc-08', type: 'listen-choose', prompt: 'Pick the natural reply.', audioScript: 'Would you like a room with a view?', options: ['By credit card.', 'Three nights.', 'Yes, if possible.', 'In 2020.'], correctIndex: 2 },
      { id: 'b1-ltc-09', type: 'listen-choose', prompt: 'What does the announcement say?', audioScript: 'Due to strong winds, all flights to the islands are temporarily grounded.', options: ['Flights are cheap', 'Flights are suspended', 'Flights are faster', 'Flights are early'], correctIndex: 1 },
      { id: 'b1-ltc-10', type: 'listen-choose', prompt: 'What is the request?', audioScript: 'Could we have breakfast delivered to the room at seven thirty?', options: ['Taxi booking', 'Dinner reservation', 'Early check-out', 'Room service breakfast'], correctIndex: 3 },
    ],
  },

  {
    id: 'b1-listening-workplace-basics',
    level: 'B1',
    skill: 'listening',
    title: 'Listening · workplace basics',
    description: 'Short office exchanges — meetings, requests, deadlines.',
    icon: '🗂️',
    quickLesson: {
      summary: 'Workplace listens: a colleague asks for help, a boss gives an instruction, a meeting changes time. Catch the action word and the WHO.',
      sections: [
        {
          heading: 'Standard office phrases',
          body: '"Could you help me with…?", "I need this by Friday", "Let\'s push the meeting to Monday", "The deadline has moved", "Can you give me a hand with…?"',
          examples: [
            '"Let\'s push the meeting to three." → the meeting moves to 3 pm.',
            '"The deadline has moved to next Wednesday." → new date is next Wednesday.',
          ],
          tip: 'Verb "push" in work English usually = move LATER. "Bring forward" = move EARLIER.',
        },
      ],
    },
    exercises: [
      { id: 'b1-lwb-01', type: 'listen-choose', prompt: 'What is happening?', audioScript: 'Let\'s push the meeting from 10 to 2 p.m.', options: ['Meeting is now earlier', 'Meeting shorter', 'Meeting cancelled', 'Meeting is now later'], correctIndex: 3 },
      { id: 'b1-lwb-02', type: 'listen-choose', prompt: 'What does the boss need?', audioScript: 'Could you send me the report by end of day Friday?', options: ['Report before Friday', 'Report on Monday', 'Report by Friday evening', 'Report immediately'], correctIndex: 2 },
      { id: 'b1-lwb-03', type: 'listen-choose', prompt: 'Pick the natural reply.', audioScript: 'Can you give me a hand with this presentation?', options: ["Of course, what do you need?", "In the morning.", "By bus.", "Three years."], correctIndex: 0 },
      { id: 'b1-lwb-04', type: 'listen-choose', prompt: 'What is the colleague saying?', audioScript: 'I\'m running behind — can we reschedule for next week?', options: ['They are early', 'They want to delay', 'They are leaving', 'They quit'], correctIndex: 1 },
      { id: 'b1-lwb-05', type: 'listen-choose', prompt: 'What does the email say?', audioScript: 'Please note the deadline has been brought forward to Wednesday.', options: ['Deadline is earlier', 'Deadline is later', 'Deadline cancelled', 'Deadline is Friday'], correctIndex: 0 },
      { id: 'b1-lwb-06', type: 'listen-choose', prompt: 'Pick the natural reply.', audioScript: 'Do you have a minute to go over the figures?', options: ['Blue.', 'Yesterday.', 'Sure, now?', 'In 1990.'], correctIndex: 2 },
      { id: 'b1-lwb-07', type: 'listen-choose', prompt: 'What is the announcement?', audioScript: 'The team meeting is cancelled; we\'ll do it via email instead.', options: ['Meeting moved', 'Meeting in person only', 'Meeting is longer', 'Meeting cancelled, use email'], correctIndex: 3 },
      { id: 'b1-lwb-08', type: 'listen-choose', prompt: 'What is the issue?', audioScript: 'The printer\'s out of ink again — can someone call IT?', options: ['The printer needs ink and IT help', 'The printer is broken', 'The computer needs IT', 'The internet is down'], correctIndex: 0 },
      { id: 'b1-lwb-09', type: 'listen-choose', prompt: 'Pick the natural reply.', audioScript: 'Would you mind covering for me on Friday?', options: ['By car.', 'In the kitchen.', 'Three days ago.', 'Not at all, no problem.'], correctIndex: 3 },
      { id: 'b1-lwb-10', type: 'listen-choose', prompt: 'What does the message mean?', audioScript: 'The client wants to touch base before the launch.', options: ['They want to cancel', 'They want a meeting', 'They are angry', 'They quit'], correctIndex: 1 },
    ],
  },

  // ╔══════════════════════ B2 ══════════════════════╗

  {
    id: 'b2-listening-interviews',
    level: 'B2',
    skill: 'listening',
    title: 'Listening · job interviews',
    description: 'Catch strengths, weaknesses, and the right follow-up.',
    icon: '💼',
    quickLesson: {
      summary: 'Interview listens train your ear for nuanced speech — hedging ("I guess", "to be honest"), self-promotion, and polite deflection.',
      sections: [
        {
          heading: 'Interviewer phrases',
          body: '"Tell me about yourself", "What are your strengths / weaknesses?", "Why do you want this role?", "Walk me through your CV", "Describe a time when…", "Where do you see yourself in five years?"',
          examples: [
            '"Walk me through your CV." → tell me chronologically.',
            '"Describe a time when you handled a conflict." → tell a specific past story.',
          ],
        },
        {
          heading: 'Candidate phrases (and what they mean)',
          body: 'Confident: "I thrive under pressure", "I take ownership", "I\'m proactive". Hedging: "I\'d say I\'m detail-oriented", "I guess my biggest weakness is…". Deflecting: "I\'d rather not go into that", "That\'s a great question…"',
          examples: [
            '"I\'d say I\'m quite detail-oriented." = modest claim to being careful.',
            '"That\'s a great question…" = usually buying time to think.',
          ],
          tip: 'When candidates say "I guess" or "I\'d say" before a trait, they are hedging — not committing fully. Natives read the lack of commitment.',
        },
      ],
    },
    exercises: [
      { id: 'b2-lij-01', type: 'listen-choose', prompt: 'What is the interviewer asking?', audioScript: 'Could you walk me through your most recent role?', options: ['List hobbies', 'Describe the last job in detail', 'Give a short answer', 'Explain their education'], correctIndex: 1 },
      { id: 'b2-lij-02', type: 'listen-choose', prompt: 'What does the candidate mean?', audioScript: 'I\'d say I\'m quite detail-oriented, though I can sometimes focus too much on small things.', options: ['They are messy', 'They are lazy', 'They are careful but admit a downside', 'They are rude'], correctIndex: 2 },
      { id: 'b2-lij-03', type: 'listen-choose', prompt: 'Pick the natural reply.', audioScript: 'Why did you leave your last position?', options: ["I was looking for a new challenge.", "Yes, I did.", "At six.", "In 2010."], correctIndex: 0 },
      { id: 'b2-lij-04', type: 'listen-choose', prompt: 'What is the candidate doing?', audioScript: 'That\'s a great question — I\'d need a moment to think about that.', options: ['Answering confidently', 'Refusing to answer', 'Changing the topic', 'Buying time'], correctIndex: 3 },
      { id: 'b2-lij-05', type: 'listen-choose', prompt: 'What is the interviewer asking?', audioScript: 'Where do you see yourself in five years\' time?', options: ['Your past jobs', 'Your future career goals', 'Your current role', 'Your salary'], correctIndex: 1 },
      { id: 'b2-lij-06', type: 'listen-choose', prompt: 'Pick the natural reply.', audioScript: 'Do you have any questions for us?', options: ["Yes, could you describe the team I\'d be joining?", "In the morning.", "Three brothers.", "By bus."], correctIndex: 0 },
      { id: 'b2-lij-07', type: 'listen-choose', prompt: 'What is the candidate signalling?', audioScript: 'I thrive in fast-paced environments and love ownership of my work.', options: ['They want slow work', 'They are confident and proactive', 'They are tired', 'They want to quit'], correctIndex: 1 },
      { id: 'b2-lij-08', type: 'listen-choose', prompt: 'What is the interviewer saying?', audioScript: 'We\'ll be in touch by the end of next week.', options: ['Decision is immediate', 'You got the job', 'You will hear back within a week', 'You did not get the job'], correctIndex: 2 },
      { id: 'b2-lij-09', type: 'listen-choose', prompt: 'What is the candidate asking?', audioScript: 'Could you tell me more about the company culture?', options: ['Asking about work atmosphere', 'Asking about salary', 'Asking about hours', 'Asking about location'], correctIndex: 0 },
      { id: 'b2-lij-10', type: 'listen-choose', prompt: 'Pick the natural reply.', audioScript: 'What would you say is your greatest weakness?', options: ['At home.', 'Yes, I would.', 'Pizza.', 'I sometimes take on too much and need to learn to delegate.'], correctIndex: 3 },
    ],
  },

  {
    id: 'b2-listening-news-snippets',
    level: 'B2',
    skill: 'listening',
    title: 'Listening · news snippets',
    description: 'Short radio-style reports with one key fact.',
    icon: '📰',
    quickLesson: {
      summary: 'News bulletins compress a lot of information into a few sentences. Train yourself to catch the single most important fact — who, what, when, where.',
      sections: [
        {
          heading: 'News markers to listen for',
          body: '"Breaking news", "According to officials", "In a statement today", "Reports say", "Analysts believe", "It is understood that". These phrases introduce the main claim.',
          examples: [
            '"According to officials, the number of cases has doubled."',
            '"In a statement today, the government announced…"',
          ],
          tip: 'If you miss a word, lock onto NUMBERS and NAMES. Those carry the headline information.',
        },
      ],
    },
    exercises: [
      { id: 'b2-lns-01', type: 'listen-choose', prompt: 'What is the main fact?', audioScript: 'According to officials, the number of visitors has doubled compared to last year.', options: ['Visitors doubled', 'Visitors are the same', 'Visitors halved', 'No visitors'], correctIndex: 0 },
      { id: 'b2-lns-02', type: 'listen-choose', prompt: 'What happened?', audioScript: 'A new law banning single-use plastics was passed by parliament yesterday.', options: ['Law was rejected', 'Law was postponed', 'Law is debated', 'Law was passed'], correctIndex: 3 },
      { id: 'b2-lns-03', type: 'listen-choose', prompt: 'What is the news?', audioScript: 'Scientists have discovered a new species of fish in the Pacific Ocean.', options: ['A fish went extinct', 'A new fish species was found', 'Fishing was banned', 'The ocean is warming'], correctIndex: 1 },
      { id: 'b2-lns-04', type: 'listen-choose', prompt: 'When did it happen?', audioScript: 'The earthquake struck the north of the country at 3 a.m. local time.', options: ['Morning rush hour', 'During the day', 'Early morning', 'Late at night'], correctIndex: 2 },
      { id: 'b2-lns-05', type: 'listen-choose', prompt: 'What is the economic fact?', audioScript: 'Unemployment fell to four percent, the lowest in a decade.', options: ['Unemployment rose', 'Unemployment hit a 10-year low', 'Unemployment is at 14%', 'No change'], correctIndex: 1 },
      { id: 'b2-lns-06', type: 'listen-choose', prompt: 'What is the weather news?', audioScript: 'A severe heatwave is expected to grip the south-east over the weekend.', options: ['Cold snap coming', 'Snow coming', 'Floods coming', 'Heatwave coming'], correctIndex: 3 },
      { id: 'b2-lns-07', type: 'listen-choose', prompt: 'What was the result?', audioScript: 'The vote narrowly passed with 51% in favour.', options: ['Narrowly passed', 'Clear majority', 'Rejected', 'Tied'], correctIndex: 0 },
      { id: 'b2-lns-08', type: 'listen-choose', prompt: 'What was announced?', audioScript: 'The company says it will cut 500 jobs over the next six months.', options: ['Company is hiring', 'Company cutting jobs', 'Company closing', 'Company moving'], correctIndex: 1 },
      { id: 'b2-lns-09', type: 'listen-choose', prompt: 'What is the sports result?', audioScript: 'In extra time, the home team scored to win three-two.', options: ['Home team lost', 'Score was 2-3', 'Home team won 3-2 in extra time', 'Game was cancelled'], correctIndex: 2 },
      { id: 'b2-lns-10', type: 'listen-choose', prompt: 'What is the environment news?', audioScript: 'Experts warn that current emissions targets are unlikely to be met.', options: ['Targets probably will not be met', 'Targets are too easy', 'Targets are being hit', 'No comment on targets'], correctIndex: 0 },
    ],
  },

  // ╔══════════════════════ C1 ══════════════════════╗

  {
    id: 'c1-listening-inference',
    level: 'C1',
    skill: 'listening',
    title: 'Listening · inference & attitude',
    description: 'What the speaker MEANS, not what they say.',
    icon: '🧠',
    quickLesson: {
      summary: 'At C1, listening tests go beyond literal comprehension. You need to infer attitude, sarcasm, hedging, and implied disagreement — none of which is in the actual words.',
      sections: [
        {
          heading: 'Reading the subtext',
          body: 'Native English leans heavily on tone and understatement. "That\'s interesting" with a fall-rise tone often means "I disagree". "I\'ll think about it" usually means "no".',
          examples: [
            '"That\'s one way of looking at it." → polite disagreement.',
            '"It\'s not bad." (said casually) → it\'s actually quite good.',
            '"I take your point, but…" → disagreement coming.',
          ],
          tip: 'Watch for "but", "however", "that said" — anything that follows changes the direction of the statement entirely.',
        },
      ],
    },
    exercises: [
      { id: 'c1-lin-01', type: 'listen-choose', prompt: 'What does the speaker mean?', audioScript: 'I take your point, but I think we need to look at the data again.', options: ['They agree', 'They disagree', 'They have no opinion', 'They are confused'], correctIndex: 1 },
      { id: 'c1-lin-02', type: 'listen-choose', prompt: 'What is the speaker\'s attitude?', audioScript: 'Oh, brilliant — another three-hour meeting.', options: ['Sarcasm', 'Enthusiasm', 'Surprise', 'Confusion'], correctIndex: 0 },
      { id: 'c1-lin-03', type: 'listen-choose', prompt: 'What does the answer imply?', audioScript: 'Could you work this weekend? — I\'ll think about it.', options: ['Clear yes', 'Clear no', 'Immediate agreement', 'Likely no'], correctIndex: 3 },
      { id: 'c1-lin-04', type: 'listen-choose', prompt: 'How does the speaker feel?', audioScript: 'It wasn\'t exactly the worst day of my life.', options: ['Terrible day', 'Very happy', 'A fine day', 'Angry'], correctIndex: 2 },
      { id: 'c1-lin-05', type: 'listen-choose', prompt: 'What is implied?', audioScript: 'That\'s one way of looking at it, I suppose.', options: ['Polite disagreement', 'Strong agreement', 'Confusion', 'Excitement'], correctIndex: 0 },
      { id: 'c1-lin-06', type: 'listen-choose', prompt: 'What does the speaker mean?', audioScript: 'The food was, well, memorable.', options: ['The food was great', 'The food was cheap', 'The food was fine', 'The food was awful'], correctIndex: 3 },
      { id: 'c1-lin-07', type: 'listen-choose', prompt: 'What is the speaker\'s stance?', audioScript: 'In principle I agree, but I have reservations about the timeline.', options: ['Full agreement', 'Full disagreement', 'Conditional agreement', 'No opinion'], correctIndex: 2 },
      { id: 'c1-lin-08', type: 'listen-choose', prompt: 'What is the speaker doing?', audioScript: 'With all due respect, I don\'t think that\'s quite right.', options: ['Agreeing', 'Apologising', 'Complimenting', 'Politely disagreeing'], correctIndex: 3 },
      { id: 'c1-lin-09', type: 'listen-choose', prompt: 'What is the tone?', audioScript: 'Fine. Whatever you think is best.', options: ['Resigned / mildly annoyed', 'Genuinely happy', 'Enthusiastic', 'Curious'], correctIndex: 0 },
      { id: 'c1-lin-10', type: 'listen-choose', prompt: 'What is implied?', audioScript: 'I hadn\'t really considered it from that angle.', options: ['Immediate acceptance', 'Thoughtful reconsidering', 'Rejection', 'Boredom'], correctIndex: 1 },
    ],
  },

];
