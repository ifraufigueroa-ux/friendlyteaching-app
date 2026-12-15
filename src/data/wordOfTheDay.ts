// FriendlyTeaching.cl — Word of the Day data
//
// Rotating daily vocabulary. `getWordOfTheDay(level)` returns a word
// deterministically for today, filtered to the student's zone of
// proximal development (ZPD): their own level + one notch above. An
// A0 student sees A0/A1 words, a B1 student sees B1/B2 words, and a
// C1 student sees C1/C2 words. When no level is passed (login page,
// pre-hydration, teacher accounts) the function falls back to the
// full pool so the rotation still works.

export interface WordEntry {
  word: string;
  ipa: string;           // IPA pronunciation
  type: string;          // noun, verb, adjective, etc.
  level: string;         // CEFR level — A0, A1, A2, B1, B1+, B2, B2+, C1, C2
  meaning: string;       // Spanish translation
  example: string;       // Example sentence
  tip?: string;          // Optional learning tip
}

const WORDS: WordEntry[] = [
  { word: 'Serendipity', ipa: '/ˌser.ənˈdɪp.ɪ.ti/', type: 'noun', level: 'C1', meaning: 'Un hallazgo afortunado e inesperado', example: 'Finding that café was pure serendipity.', tip: 'Viene de un cuento persa sobre tres príncipes de Serendip.' },
  { word: 'Overcome', ipa: '/ˌoʊ.vɚˈkʌm/', type: 'verb', level: 'B1', meaning: 'Superar, vencer', example: 'She overcame her fear of public speaking.', tip: 'Past: overcame. Past participle: overcome.' },
  { word: 'Cozy', ipa: '/ˈkoʊ.zi/', type: 'adjective', level: 'A2', meaning: 'Acogedor, cálido y cómodo', example: 'This room feels so cozy with the fireplace on.', tip: 'En inglés británico se escribe "cosy".' },
  { word: 'Barely', ipa: '/ˈber.li/', type: 'adverb', level: 'B1', meaning: 'Apenas, casi no', example: 'I could barely hear the music from outside.', tip: 'No confundir con "barley" (cebada).' },
  { word: 'Thrive', ipa: '/θraɪv/', type: 'verb', level: 'B2', meaning: 'Prosperar, florecer', example: 'Plants thrive in sunny environments.', tip: 'Sinónimos: flourish, prosper.' },
  { word: 'Wholesome', ipa: '/ˈhoʊl.səm/', type: 'adjective', level: 'B2', meaning: 'Sano, saludable, positivo', example: "That's such a wholesome story about the community.", tip: 'Muy usado en redes sociales para describir contenido positivo.' },
  { word: 'Awkward', ipa: '/ˈɑː.kwɚd/', type: 'adjective', level: 'B1', meaning: 'Incómodo, torpe', example: 'There was an awkward silence after his joke.', tip: 'La "w" es muda: /ˈɑːk.wərd/.' },
  { word: 'Reliable', ipa: '/rɪˈlaɪ.ə.bəl/', type: 'adjective', level: 'B1', meaning: 'Confiable, fiable', example: 'She is the most reliable person on the team.', tip: 'Del verbo "to rely on" (depender de).' },
  { word: 'Throughout', ipa: '/θruːˈaʊt/', type: 'preposition', level: 'B2', meaning: 'A lo largo de, durante todo', example: 'It rained throughout the entire weekend.', tip: 'Through + out = por completo, de principio a fin.' },
  { word: 'Wander', ipa: '/ˈwɑːn.dɚ/', type: 'verb', level: 'B1', meaning: 'Deambular, pasear sin rumbo', example: 'We wandered through the streets of the old town.', tip: 'No confundir con "wonder" (preguntarse/maravilla).' },
  { word: 'Subtle', ipa: '/ˈsʌt.əl/', type: 'adjective', level: 'B2', meaning: 'Sutil, delicado', example: 'There was a subtle difference between the two paintings.', tip: 'La "b" es muda: /ˈsʌt.əl/.' },
  { word: 'Gather', ipa: '/ˈɡæð.ɚ/', type: 'verb', level: 'A2', meaning: 'Reunir, recoger, juntar', example: 'We gathered around the table for dinner.', tip: 'También significa "deducir": I gather you agree.' },
  { word: 'Breathtaking', ipa: '/ˈbreθˌteɪ.kɪŋ/', type: 'adjective', level: 'B2', meaning: 'Impresionante, que quita el aliento', example: 'The view from the mountain was breathtaking.', tip: 'Literalmente: "que te quita la respiración".' },
  { word: 'Meanwhile', ipa: '/ˈmiːn.waɪl/', type: 'adverb', level: 'B1', meaning: 'Mientras tanto, entretanto', example: 'The kids played; meanwhile, I cooked dinner.', tip: 'Perfecto como conector temporal en escritura.' },
  { word: 'Struggle', ipa: '/ˈstrʌɡ.əl/', type: 'verb', level: 'B1', meaning: 'Luchar, esforzarse', example: 'Many students struggle with English pronunciation.', tip: 'También es sustantivo: "a daily struggle".' },
  { word: 'Cheer up', ipa: '/tʃɪr ʌp/', type: 'phrasal verb', level: 'A2', meaning: 'Animarse, alegrarse', example: 'Cheer up! Everything will be okay.', tip: 'Phrasal verb separable: "cheer someone up".' },
  { word: 'Accomplish', ipa: '/əˈkɑːm.plɪʃ/', type: 'verb', level: 'B2', meaning: 'Lograr, conseguir, cumplir', example: 'She accomplished all her goals this year.', tip: 'Sustantivo: accomplishment (logro).' },
  { word: 'Indeed', ipa: '/ɪnˈdiːd/', type: 'adverb', level: 'B1', meaning: 'De hecho, en efecto, ciertamente', example: 'This is indeed the best solution.', tip: 'Muy formal. Úsalo para enfatizar una afirmación.' },
  { word: 'Daunting', ipa: '/ˈdɑːn.tɪŋ/', type: 'adjective', level: 'B2', meaning: 'Intimidante, abrumador', example: 'Learning a new language can feel daunting at first.', tip: 'Sinónimos: intimidating, overwhelming.' },
  { word: 'Hang out', ipa: '/hæŋ aʊt/', type: 'phrasal verb', level: 'A2', meaning: 'Pasar el rato, juntarse', example: "Let's hang out at the park after class.", tip: 'Informal. Past: hung out.' },
  { word: 'Resilient', ipa: '/rɪˈzɪl.i.ənt/', type: 'adjective', level: 'C1', meaning: 'Resiliente, capaz de recuperarse', example: 'Children are often more resilient than adults.', tip: 'Sustantivo: resilience.' },
  { word: 'Broad', ipa: '/brɑːd/', type: 'adjective', level: 'B1', meaning: 'Amplio, ancho, extenso', example: 'She has a broad range of interests.', tip: 'Opuesto: narrow (estrecho).' },
  { word: 'Eager', ipa: '/ˈiː.ɡɚ/', type: 'adjective', level: 'B1', meaning: 'Ansioso, entusiasmado por hacer algo', example: 'The students were eager to start the project.', tip: '"Eager to" + verbo. No confundir con "anxious".' },
  { word: 'Nevertheless', ipa: '/ˌnev.ɚ.ðəˈles/', type: 'adverb', level: 'B2', meaning: 'Sin embargo, no obstante', example: 'It was raining; nevertheless, they went hiking.', tip: 'Más formal que "however". Excelente para essays.' },
  { word: 'Glimpse', ipa: '/ɡlɪmps/', type: 'noun', level: 'B2', meaning: 'Vistazo rápido, atisbo', example: 'I caught a glimpse of the sunset before it disappeared.', tip: '"Catch/get a glimpse of" es la colocación más común.' },
  { word: 'Lively', ipa: '/ˈlaɪv.li/', type: 'adjective', level: 'B1', meaning: 'Animado, lleno de vida', example: 'The market was lively with music and colors.', tip: 'Cuidado: "lively" es adjetivo, no adverbio.' },
  { word: 'Worn out', ipa: '/wɔːrn aʊt/', type: 'adjective', level: 'B1', meaning: 'Agotado, desgastado', example: "I'm completely worn out after today's workout.", tip: 'Para personas = exhausted. Para objetos = desgastado.' },
  { word: 'Fulfilling', ipa: '/fʊlˈfɪl.ɪŋ/', type: 'adjective', level: 'B2', meaning: 'Gratificante, satisfactorio', example: 'Teaching can be an incredibly fulfilling career.', tip: 'Del verbo "fulfill" (cumplir, satisfacer).' },
  { word: 'Look forward to', ipa: '/lʊk ˈfɔːr.wɚd tuː/', type: 'phrasal verb', level: 'A2', meaning: 'Esperar con ilusión', example: "I'm looking forward to the holidays!", tip: '¡Siempre seguido de sustantivo o gerundio (-ing)!' },
  { word: 'Stunning', ipa: '/ˈstʌn.ɪŋ/', type: 'adjective', level: 'B1', meaning: 'Impresionante, deslumbrante', example: 'She looked stunning in her new dress.', tip: 'Más coloquial que "breathtaking". Muy versátil.' },
  { word: 'Carry on', ipa: '/ˈkær.i ɑːn/', type: 'phrasal verb', level: 'A2', meaning: 'Continuar, seguir adelante', example: "Carry on with your work, I'll wait.", tip: 'En aviones: "carry-on" = equipaje de mano.' },

  // ── A0 (survival vocabulary that still teaches something new) ──
  { word: 'Hungry',   ipa: '/ˈhʌŋ.ɡri/',   type: 'adjective', level: 'A0', meaning: 'Que tiene hambre',             example: "I'm hungry. Let's eat.",                    tip: 'Siempre con "be": I AM hungry. Nunca "I have hungry".' },
  { word: 'Tired',    ipa: '/taɪrd/',       type: 'adjective', level: 'A0', meaning: 'Cansado, cansada',             example: 'She was tired after the long trip.',        tip: '"Tired of" = harto de algo. "Tired from" = cansado por.' },
  { word: 'Later',    ipa: '/ˈleɪ.tɚ/',     type: 'adverb',    level: 'A0', meaning: 'Más tarde',                    example: "I'll call you later.",                      tip: '"See you later" = Nos vemos luego. Super útil al despedirse.' },
  { word: 'Also',     ipa: '/ˈɑːl.soʊ/',    type: 'adverb',    level: 'A0', meaning: 'También',                      example: 'I like pizza. I also like pasta.',          tip: 'Va antes del verbo, o después del verbo "be".' },
  { word: 'Together', ipa: '/təˈɡeð.ɚ/',    type: 'adverb',    level: 'A0', meaning: 'Juntos, juntas',               example: "Let's study together tonight.",             tip: 'Pronuncia la "th" sonora (como zumbido), no como /t/.' },
  { word: 'Already',  ipa: '/ɔːlˈred.i/',   type: 'adverb',    level: 'A0', meaning: 'Ya',                           example: "I've already had lunch.",                   tip: 'Para preguntas y negativas suele usarse "yet", no "already".' },
  { word: 'Thirsty',  ipa: '/ˈθɝː.sti/',    type: 'adjective', level: 'A0', meaning: 'Que tiene sed',                example: "I'm thirsty. Can I have some water?",       tip: 'Como "hungry": siempre con "be". No "I have thirsty".' },
  { word: 'Busy',     ipa: '/ˈbɪz.i/',      type: 'adjective', level: 'A0', meaning: 'Ocupado, ocupada',             example: "I'm busy right now, call me later.",        tip: 'La "u" suena /ɪ/, no /u/. Rima con "dizzy".' },
  { word: 'Easy',     ipa: '/ˈiː.zi/',      type: 'adjective', level: 'A0', meaning: 'Fácil',                        example: 'This exercise is easy for me.',             tip: 'Para decir "fácil de hacer": "easy to" + verbo.' },
  { word: 'Enough',   ipa: '/ɪˈnʌf/',       type: 'adverb',    level: 'A0', meaning: 'Suficiente, bastante',         example: 'I have enough money for the ticket.',       tip: 'Va DESPUÉS del adjetivo: "good enough", no "enough good".' },

  // ── A1 (extension vocab — feelings, time, simple actions) ──
  { word: 'Borrow',    ipa: '/ˈbɔːr.oʊ/',      type: 'verb',         level: 'A1', meaning: 'Pedir prestado',          example: 'Can I borrow your pen?',                      tip: 'Borrow = recibir prestado. Lend = prestar. ¡No los confundas!' },
  { word: 'Choose',    ipa: '/tʃuːz/',          type: 'verb',         level: 'A1', meaning: 'Elegir, escoger',         example: 'You can choose any color.',                   tip: 'Pasado: chose. Participio: chosen. "Choice" es el sustantivo.' },
  { word: 'Lonely',    ipa: '/ˈloʊn.li/',       type: 'adjective',    level: 'A1', meaning: 'Solitario, que se siente solo', example: 'He feels lonely sometimes.',           tip: 'No es "alone": "lonely" implica tristeza; "alone" solo soledad física.' },
  { word: 'Suddenly',  ipa: '/ˈsʌd.ən.li/',     type: 'adverb',       level: 'A1', meaning: 'De repente, de golpe',    example: 'Suddenly, it started to rain.',               tip: 'Perfecto para contar historias y dar color a narraciones.' },
  { word: 'Afford',    ipa: '/əˈfɔːrd/',         type: 'verb',         level: 'A1', meaning: 'Poder permitirse (económicamente)', example: "I can't afford a new car right now.",  tip: 'Siempre con "can/can\'t". No decir "I afford": siempre "I can afford".' },
  { word: 'Save up',   ipa: '/seɪv ʌp/',         type: 'phrasal verb', level: 'A1', meaning: 'Ahorrar (dinero para algo)', example: "She's saving up for a trip to Europe.",    tip: 'Separable: "save money up". Siempre con un objetivo (for + sustantivo).' },
  { word: 'Enjoy',     ipa: '/ɪnˈdʒɔɪ/',         type: 'verb',         level: 'A1', meaning: 'Disfrutar',                 example: 'I enjoy listening to music.',             tip: 'Siempre seguido de -ing, nunca de infinitivo. "Enjoy to run" ✗.' },
  { word: 'Fix',       ipa: '/fɪks/',             type: 'verb',         level: 'A1', meaning: 'Arreglar, reparar',         example: 'Can you fix my phone?',                   tip: 'También "fix dinner" (US) = preparar cena; "fix a meeting" = fijar una reunión.' },
  { word: 'Notice',    ipa: '/ˈnoʊ.tɪs/',         type: 'verb',         level: 'A1', meaning: 'Notar, darse cuenta de',    example: 'Did you notice her new haircut?',         tip: 'También sustantivo: "give notice" = avisar con anticipación.' },
  { word: 'Hurry',     ipa: '/ˈhɝː.i/',           type: 'verb',         level: 'A1', meaning: 'Apurarse, apresurarse',     example: 'Hurry up! The bus is leaving.',           tip: 'La frase imperativa más común es "hurry up". "In a hurry" = con apuro.' },

  // ── B1+ (bridge between B1 and B2) ──
  { word: 'Figure out',  ipa: '/ˈfɪɡ.jɚ aʊt/', type: 'phrasal verb', level: 'B1+', meaning: 'Resolver, darse cuenta de, averiguar', example: "I can't figure out how to fix this.", tip: 'Separable: "figure it out". Muy común en conversación diaria.' },
  { word: 'Get along',   ipa: '/ɡɛt əˈlɔːŋ/',  type: 'phrasal verb', level: 'B1+', meaning: 'Llevarse bien con alguien',               example: 'I get along with my coworkers.',       tip: '"Get along with someone". "Get along without" = arreglárselas sin.' },
  { word: 'Rely on',     ipa: '/rɪˈlaɪ ɑːn/',  type: 'phrasal verb', level: 'B1+', meaning: 'Depender de, confiar en',                 example: 'You can rely on her to meet deadlines.', tip: 'Base del adjetivo "reliable". Más formal que "count on".' },
  { word: 'Mindful',     ipa: '/ˈmaɪnd.fəl/',  type: 'adjective',    level: 'B1+', meaning: 'Consciente, atento',                      example: 'Be mindful of the time.',             tip: '"Mindfulness" es el concepto de meditación/conciencia plena.' },
  { word: 'Point out',   ipa: '/pɔɪnt aʊt/',    type: 'phrasal verb', level: 'B1+', meaning: 'Señalar, destacar',                        example: 'She pointed out a mistake in my essay.',    tip: 'Separable: "point it out". Muy útil para feedback y escritura.' },
  { word: 'Deal with',   ipa: '/diːl wɪð/',     type: 'phrasal verb', level: 'B1+', meaning: 'Lidiar con, encargarse de',                 example: 'I need to deal with these emails today.',   tip: 'Inseparable: siempre "deal with it", nunca "deal it with".' },
  { word: 'Come up with', ipa: '/kʌm ʌp wɪð/', type: 'phrasal verb', level: 'B1+', meaning: 'Idear, ocurrírsele algo',                   example: 'She came up with a brilliant solution.',    tip: 'Tres partes, siempre juntas. Pasado: came up with.' },
  { word: 'Thoughtful',  ipa: '/ˈθɔːt.fəl/',    type: 'adjective',    level: 'B1+', meaning: 'Considerado, atento; pensativo',            example: 'That was a very thoughtful gift, thank you.', tip: 'De "thought" (pensamiento). Opuesto: thoughtless.' },

  // ── B2+ (near-advanced — precision + register) ──
  { word: 'Compelling',   ipa: '/kəmˈpel.ɪŋ/',    type: 'adjective', level: 'B2+', meaning: 'Convincente, cautivador, irresistible', example: 'She made a compelling argument for the change.', tip: 'Más fuerte que "convincing". Úsalo cuando algo literalmente te obliga a creerlo.' },
  { word: 'Nuance',       ipa: '/ˈnuː.ɑːns/',     type: 'noun',       level: 'B2+', meaning: 'Matiz, sutileza',                        example: "There's a subtle nuance between those two words.", tip: 'Palabra elegante y exacta para hablar de diferencias finas.' },
  { word: 'Overlook',     ipa: '/ˌoʊ.vɚˈlʊk/',   type: 'verb',       level: 'B2+', meaning: 'Pasar por alto; dar vistas a',           example: 'We overlooked an important detail in the contract.', tip: 'Dos sentidos: ignorar algo (negativo) o tener vistas a (hotel/casa).' },
  { word: 'Mitigate',     ipa: '/ˈmɪt.ɪ.ɡeɪt/',  type: 'verb',       level: 'B2+', meaning: 'Mitigar, reducir',                        example: 'We need to mitigate the risks before launching.', tip: 'Formal. Perfecto para contextos de trabajo y escritura académica.' },
  { word: 'Thorough',     ipa: '/ˈθɝː.oʊ/',       type: 'adjective', level: 'B2+', meaning: 'Minucioso, exhaustivo',                    example: 'She did a thorough review of the proposal.',       tip: 'Pronuncia /ˈθɝː.oʊ/, NO /θru/. Muy distinto de "through".' },
  { word: 'Convey',       ipa: '/kənˈveɪ/',       type: 'verb',       level: 'B2+', meaning: 'Transmitir (ideas, sentimientos)',         example: 'Words cannot convey how grateful I feel.',         tip: 'Alternativa elegante a "communicate" en contextos formales o emocionales.' },
  { word: 'Keen',         ipa: '/kiːn/',          type: 'adjective', level: 'B2+', meaning: 'Entusiasta; agudo (sentido, mente)',       example: "He's keen on learning Japanese.",                  tip: 'Muy británico. "Keen on" = entusiasmado con. "A keen eye" = ojo entrenado.' },
  { word: 'Blunt',        ipa: '/blʌnt/',         type: 'adjective', level: 'B2+', meaning: 'Directo, sin rodeos (también: romo)',       example: 'To be blunt, your plan has serious flaws.',        tip: '"To be blunt" como introducción suaviza la franqueza que sigue.' },

  // ── C1 refuerzo ──
  { word: 'Resourceful',  ipa: '/rɪˈsɔːrs.fəl/', type: 'adjective', level: 'C1',  meaning: 'Ingenioso, que encuentra soluciones',   example: 'She\'s incredibly resourceful under pressure.', tip: 'Elogio alto en entrevistas de trabajo. Sustantivo: resourcefulness.' },
  { word: 'Overarching',  ipa: '/ˌoʊ.vɚˈɑːr.tʃɪŋ/', type: 'adjective', level: 'C1', meaning: 'Dominante, general, que lo abarca todo', example: 'The overarching goal of the project is sustainability.', tip: 'Útil para introducir la idea principal de un argumento.' },
  { word: 'Incentivize',  ipa: '/ɪnˈsen.tɪ.vaɪz/', type: 'verb',    level: 'C1',  meaning: 'Incentivar, motivar con un incentivo',    example: 'The policy aims to incentivize electric vehicle adoption.', tip: 'Vocabulario corporativo/economía. Sustantivo: incentive.' },
  { word: 'Tangible',     ipa: '/ˈtæn.dʒə.bəl/',    type: 'adjective', level: 'C1',  meaning: 'Tangible, palpable, concreto',         example: 'We need tangible results, not just promises.',             tip: 'Opuesto: intangible. Muy común en business y project management.' },
  { word: 'Pragmatic',    ipa: '/præɡˈmæt.ɪk/',     type: 'adjective', level: 'C1',  meaning: 'Pragmático, práctico',                  example: 'We need a pragmatic approach to this problem.',             tip: 'Sustantivo: pragmatism. Alternativa más sofisticada a "practical".' },
  { word: 'Scrutinize',   ipa: '/ˈskruː.tə.naɪz/',  type: 'verb',       level: 'C1',  meaning: 'Escudriñar, examinar minuciosamente',   example: 'Investors will scrutinize every line of the report.',       tip: 'Sustantivo: scrutiny ("under scrutiny" = bajo observación).' },

  // ── C2 (stretch zone para C1) ──
  { word: 'Ubiquitous',     ipa: '/juːˈbɪk.wɪ.təs/',     type: 'adjective', level: 'C2', meaning: 'Omnipresente, que está en todas partes', example: 'Smartphones have become ubiquitous in modern life.', tip: 'Sinónimo formal de "everywhere". Ideal para academic writing.' },
  { word: 'Quintessential', ipa: '/ˌkwɪn.tɪˈsen.ʃəl/',   type: 'adjective', level: 'C2', meaning: 'Quintaesencial, el ejemplo perfecto de algo', example: "He's the quintessential English gentleman.", tip: 'Marca el "arquetipo" más puro de algo. Muy sofisticado.' },
  { word: 'Serendipitous',  ipa: '/ˌser.ənˈdɪp.ɪ.təs/', type: 'adjective', level: 'C2', meaning: 'Fortuito, afortunadamente casual',       example: 'Our serendipitous meeting changed everything.',   tip: 'Adjetivo derivado de "serendipity". Súper literario.' },
  { word: 'Ephemeral',      ipa: '/ɪˈfem.ɚ.əl/',         type: 'adjective', level: 'C2', meaning: 'Efímero, de muy corta duración',         example: 'Fame is often ephemeral.',                         tip: 'Del griego ephēmeros = "que dura un día". Opuesto: enduring, lasting.' },
  { word: 'Innocuous',      ipa: '/ɪˈnɑː.kju.əs/',       type: 'adjective', level: 'C2', meaning: 'Inocuo, inofensivo',                     example: 'His comment seemed innocuous but offended her.',   tip: 'Para algo que parece inofensivo pero no lo es tanto. Muy formal.' },
  { word: 'Idiosyncratic', ipa: '/ˌɪd.i.oʊ.sɪŋˈkræt.ɪk/', type: 'adjective', level: 'C2', meaning: 'Idiosincrático, peculiar',               example: 'His writing style is highly idiosyncratic.',       tip: 'Describe rasgos personales distintivos. Sustantivo: idiosyncrasy.' },
  { word: 'Esoteric',       ipa: '/ˌes.əˈter.ɪk/',        type: 'adjective', level: 'C2', meaning: 'Esotérico, especializado, oscuro',       example: 'The lecture was too esoteric for most students.',  tip: 'No místico — significa "para pocos iniciados". Opuesto: accessible.' },
  { word: 'Pernicious',     ipa: '/pɚˈnɪʃ.əs/',           type: 'adjective', level: 'C2', meaning: 'Pernicioso, dañino de forma gradual',   example: 'Social media can have a pernicious effect on teenagers.', tip: 'Más fuerte que "harmful" — implica daño sutil y acumulativo.' },

  // ── A0 wave 2 — pedir, agradecer, pagar ──
  { word: 'Help',    ipa: '/help/',       type: 'verb',         level: 'A0', meaning: 'Ayudar; ayuda',             example: 'Can you help me, please?',          tip: 'También sustantivo: "I need help". La forma más directa de pedir asistencia.' },
  { word: 'Please',  ipa: '/pliːz/',       type: 'adverb',       level: 'A0', meaning: 'Por favor',                  example: 'Can I have some water, please?',    tip: 'Al principio o al final de la pregunta. Clave para sonar cortés.' },
  { word: 'Sorry',   ipa: '/ˈsɑː.ri/',     type: 'adjective',    level: 'A0', meaning: 'Lo siento; disculpa',        example: "Sorry, I'm late.",                  tip: '"Sorry for" + sustantivo. "Sorry to" + verbo: "Sorry to bother you".' },
  { word: 'Buy',     ipa: '/baɪ/',          type: 'verb',         level: 'A0', meaning: 'Comprar',                    example: 'I want to buy a coffee.',           tip: 'Pasado irregular: bought /bɔːt/. No confundir con "by" (preposición).' },
  { word: 'Welcome', ipa: '/ˈwel.kəm/',    type: 'interjection', level: 'A0', meaning: 'Bienvenido; de nada',        example: "Welcome to Chile! — Thanks! — You're welcome.", tip: '"You\'re welcome" es la respuesta estándar a "thank you".' },

  // ── A1 wave 2 — memoria, acciones básicas ──
  { word: 'Remember', ipa: '/rɪˈmem.bɚ/',  type: 'verb', level: 'A1', meaning: 'Recordar',         example: 'I remember your birthday.',   tip: '"Remember + ing" = recuerdo haber hecho. "Remember + to" = acuérdate de hacer.' },
  { word: 'Forget',   ipa: '/fɚˈɡet/',     type: 'verb', level: 'A1', meaning: 'Olvidar',           example: "Don't forget your keys!",     tip: 'Pasado irregular: forgot / forgotten. Opuesto exacto de "remember".' },
  { word: 'Wait',     ipa: '/weɪt/',        type: 'verb', level: 'A1', meaning: 'Esperar',           example: 'Please wait a minute.',       tip: '"Wait for someone/something". No confundir con "hope" (desear).' },
  { word: 'Need',     ipa: '/niːd/',        type: 'verb', level: 'A1', meaning: 'Necesitar',         example: 'I need a pen.',               tip: '"Need + to" + verbo para expresar obligación suave: "I need to study".' },
  { word: 'Try',      ipa: '/traɪ/',        type: 'verb', level: 'A1', meaning: 'Intentar; probar', example: "Let's try this new café.",    tip: '"Try + ing" = probar una vez. "Try + to" = esforzarse. Matiz clave.' },

  // ── A2 wave 2 — descriptores y acciones diarias ──
  { word: 'Amazing',  ipa: '/əˈmeɪ.zɪŋ/',   type: 'adjective', level: 'A2', meaning: 'Increíble, asombroso',                   example: 'The concert was amazing!',           tip: 'Más coloquial que "wonderful". Super versátil para elogiar algo.' },
  { word: 'Boring',   ipa: '/ˈbɔːr.ɪŋ/',    type: 'adjective', level: 'A2', meaning: 'Aburrido (algo o alguien que aburre)',   example: 'This movie is so boring.',           tip: 'Cuidado: "I am boring" = soy aburrido. "I am bored" = estoy aburrido.' },
  { word: 'Careful',  ipa: '/ˈker.fəl/',    type: 'adjective', level: 'A2', meaning: 'Cuidadoso',                              example: 'Be careful with the hot plate!',     tip: '"Be careful of/with + sustantivo". Opuesto: careless.' },
  { word: 'Decide',   ipa: '/dɪˈsaɪd/',     type: 'verb',      level: 'A2', meaning: 'Decidir',                                example: 'We decided to stay home.',           tip: '"Decide + to" + verbo. Sustantivo: decision.' },
  { word: 'Finish',   ipa: '/ˈfɪn.ɪʃ/',     type: 'verb',      level: 'A2', meaning: 'Terminar',                               example: 'I finished my homework.',            tip: '"Finish + ing" (nunca + to). "I finished reading", no "finished to read".' },
  { word: 'Guess',    ipa: '/ɡes/',          type: 'verb',      level: 'A2', meaning: 'Adivinar; suponer',                     example: 'Guess what I bought!',               tip: '"I guess" = supongo. Muy usado para suavizar una opinión.' },
  { word: 'Healthy',  ipa: '/ˈhel.θi/',     type: 'adjective', level: 'A2', meaning: 'Saludable, sano',                        example: 'Eating vegetables is healthy.',      tip: '"Health" es el sustantivo. Opuesto: unhealthy.' },
  { word: 'Keep',     ipa: '/kiːp/',         type: 'verb',      level: 'A2', meaning: 'Mantener; guardar',                     example: 'Keep the change.',                   tip: 'Pasado irregular: kept. "Keep + ing" = seguir haciendo algo.' },
  { word: 'Prepare',  ipa: '/prɪˈper/',     type: 'verb',      level: 'A2', meaning: 'Preparar',                               example: "I'm preparing dinner.",              tip: '"Prepare for + sustantivo" = prepararse para. Sustantivo: preparation.' },

  // ── B1 wave 2 — logro y motivación ──
  { word: 'Achieve',   ipa: '/əˈtʃiːv/',      type: 'verb', level: 'B1', meaning: 'Lograr, conseguir',  example: 'She achieved her dream of becoming a doctor.', tip: 'Más formal que "get". Sustantivo: achievement.' },
  { word: 'Encourage', ipa: '/ɪnˈkɝː.ɪdʒ/',   type: 'verb', level: 'B1', meaning: 'Alentar, animar',    example: 'My parents encourage me to study abroad.',    tip: '"Encourage someone + to" + verbo. Opuesto: discourage.' },

  // ── B1+ wave 2 — phrasal verbs útiles y vocab de trabajo ──
  { word: 'Pick up',       ipa: '/pɪk ʌp/',          type: 'phrasal verb', level: 'B1+', meaning: 'Recoger; aprender (algo rápido)', example: 'I need to pick up my sister from school.',   tip: 'Separable: "pick it up". Otro uso: "pick up Spanish" = aprender sin estudiar formal.' },
  { word: 'Set up',        ipa: '/sɛt ʌp/',          type: 'phrasal verb', level: 'B1+', meaning: 'Instalar, organizar, montar',      example: 'Let me set up the camera first.',             tip: 'Separable: "set it up". También: "set up a meeting" = agendar una reunión.' },
  { word: 'Give up',       ipa: '/ɡɪv ʌp/',          type: 'phrasal verb', level: 'B1+', meaning: 'Rendirse, abandonar',               example: "Don't give up on your goals!",                tip: '"Give up + ing" para dejar un hábito: "give up smoking".' },
  { word: 'Reach out',     ipa: '/riːtʃ aʊt/',       type: 'phrasal verb', level: 'B1+', meaning: 'Contactar, acercarse',              example: 'Feel free to reach out if you have questions.', tip: 'Ultra común en emails profesionales. Reemplaza "contact" con tono más cálido.' },
  { word: 'Deadline',      ipa: '/ˈded.laɪn/',       type: 'noun',         level: 'B1+', meaning: 'Fecha límite, plazo',               example: 'The deadline is Friday at 5 pm.',             tip: '"Meet a deadline" = cumplir el plazo. "Miss a deadline" = pasarse.' },
  { word: 'Overwhelming',  ipa: '/ˌoʊ.vɚˈwel.mɪŋ/', type: 'adjective',    level: 'B1+', meaning: 'Abrumador',                          example: 'The amount of information was overwhelming.', tip: 'Del verbo "overwhelm". Muy usado para describir sensaciones intensas.' },
  { word: 'Appreciate',    ipa: '/əˈpriː.ʃi.eɪt/',   type: 'verb',         level: 'B1+', meaning: 'Apreciar, agradecer, valorar',      example: 'I really appreciate your help.',              tip: '"I would appreciate it if…" es una fórmula muy educada para pedir algo.' },

  // ── B2 wave 2 — precisión y matiz ──
  { word: 'Elaborate',   ipa: '/ɪˈlæb.ə.reɪt/',   type: 'verb',      level: 'B2', meaning: 'Elaborar, dar detalles',          example: 'Could you elaborate on that point?',          tip: 'Verbo /ɪˈlæb.ə.reɪt/ vs adjetivo /ɪˈlæb.ər.ət/ — mismo escrito, distinto acento.' },
  { word: 'Embrace',     ipa: '/ɪmˈbreɪs/',        type: 'verb',      level: 'B2', meaning: 'Abrazar (una idea), acoger',      example: 'We should embrace new technologies.',          tip: 'Formal: "embrace change" es colocación clave en contextos empresariales.' },
  { word: 'Reluctant',   ipa: '/rɪˈlʌk.tənt/',     type: 'adjective', level: 'B2', meaning: 'Reacio, poco dispuesto',           example: 'He was reluctant to answer the question.',     tip: '"Reluctant to" + verbo. Sustantivo: reluctance. Opuesto: eager.' },
  { word: 'Spontaneous', ipa: '/spɑːnˈteɪ.ni.əs/', type: 'adjective', level: 'B2', meaning: 'Espontáneo',                       example: 'We took a spontaneous trip to the coast.',     tip: 'Adverbio: spontaneously. Sustantivo: spontaneity.' },
  { word: 'Highlight',   ipa: '/ˈhaɪ.laɪt/',       type: 'verb',      level: 'B2', meaning: 'Destacar, resaltar',               example: 'The report highlights several key issues.',    tip: 'También sustantivo: "the highlight of the trip" = lo mejor del viaje.' },

  // ── B2+ wave 2 — vocab de trabajo y análisis ──
  { word: 'Shortcut',       ipa: '/ˈʃɔːrt.kʌt/',           type: 'noun',      level: 'B2+', meaning: 'Atajo',                                   example: 'This app is a great shortcut for learning vocabulary.', tip: 'Literal (camino corto) y figurado (truco rápido). Muy usado en tech y productividad.' },
  { word: 'Draft',          ipa: '/dræft/',                  type: 'noun',      level: 'B2+', meaning: 'Borrador; redactar',                     example: 'This is just the first draft of my essay.',             tip: 'También verbo: "to draft a document". En deportes: elegir jugador.' },
  { word: 'Insight',        ipa: '/ˈɪn.saɪt/',              type: 'noun',      level: 'B2+', meaning: 'Perspectiva profunda, visión clara',     example: 'Her book offers valuable insights into human behavior.', tip: '"Insights INTO" + tema. Adjetivo: insightful = perspicaz.' },
  { word: 'Underestimate',  ipa: '/ˌʌn.dɚˈes.tɪ.meɪt/',   type: 'verb',      level: 'B2+', meaning: 'Subestimar',                              example: "Don't underestimate how hard the exam is.",             tip: 'Opuesto: overestimate. Muy útil para advertir sobre algo.' },
  { word: 'Trigger',        ipa: '/ˈtrɪɡ.ɚ/',               type: 'verb',      level: 'B2+', meaning: 'Desencadenar, provocar',                  example: 'The news triggered a strong reaction.',                  tip: 'También sustantivo: "trigger warning" = aviso de contenido sensible.' },
  { word: 'Underlying',     ipa: '/ˌʌn.dɚˈlaɪ.ɪŋ/',       type: 'adjective', level: 'B2+', meaning: 'Subyacente, de fondo',                    example: 'We need to address the underlying causes of the problem.', tip: 'Formal y muy utilizado en análisis y academic English.' },
  { word: 'Framework',      ipa: '/ˈfreɪm.wɝːk/',          type: 'noun',      level: 'B2+', meaning: 'Marco (de trabajo), estructura',          example: 'This framework guides all our decisions.',               tip: 'Omnipresente en ambiente académico y empresarial.' },

  // ── C1 wave 2 — registro profesional avanzado ──
  { word: 'Discrepancy', ipa: '/dɪˈskrep.ən.si/', type: 'noun',      level: 'C1', meaning: 'Discrepancia, diferencia',                 example: "There's a discrepancy between the two reports.", tip: 'Más formal que "difference". Perfecto para contextos técnicos o legales.' },
  { word: 'Nurture',     ipa: '/ˈnɝː.tʃɚ/',       type: 'verb',      level: 'C1', meaning: 'Nutrir, cultivar, fomentar',               example: 'Good teachers nurture curiosity in their students.', tip: 'El clásico debate "nature vs nurture" = genética vs crianza.' },
  { word: 'Leverage',    ipa: '/ˈlev.ər.ɪdʒ/',    type: 'verb',      level: 'C1', meaning: 'Apalancar, aprovechar al máximo',          example: 'We can leverage our network to find new clients.',    tip: 'Jerga corporativa pura. También sustantivo: "gain leverage" = obtener ventaja.' },
  { word: 'Fluctuate',   ipa: '/ˈflʌk.tʃu.eɪt/',  type: 'verb',      level: 'C1', meaning: 'Fluctuar, variar',                         example: 'Prices fluctuate depending on the season.',           tip: 'Sustantivo: fluctuation. Clave en finanzas, clima y datos.' },
  { word: 'Streamline',  ipa: '/ˈstriːm.laɪn/',   type: 'verb',      level: 'C1', meaning: 'Agilizar, simplificar un proceso',         example: 'We need to streamline the approval process.',         tip: 'Alto valor en entrevistas de trabajo y propuestas empresariales.' },
  { word: 'Robust',      ipa: '/roʊˈbʌst/',       type: 'adjective', level: 'C1', meaning: 'Robusto, sólido',                          example: 'The system has a robust security layer.',             tip: 'Muy usado en tech. También "robust health" = salud fuerte.' },
  { word: 'Sustain',     ipa: '/səˈsteɪn/',       type: 'verb',      level: 'C1', meaning: 'Sostener, mantener en el tiempo',          example: 'This growth is not sustainable.',                     tip: 'Adjetivo clave derivado: sustainable. Sustantivo: sustainability.' },

  // ── C2 wave 2 — registro literario / académico ──
  { word: 'Juxtapose',    ipa: '/ˈdʒʌk.stə.poʊz/',  type: 'verb',      level: 'C2', meaning: 'Yuxtaponer, colocar lado a lado',         example: 'The artist juxtaposes modern and classical styles.',    tip: 'Alto registro académico. Sustantivo: juxtaposition.' },
  { word: 'Equivocal',    ipa: '/ɪˈkwɪv.ə.kəl/',    type: 'adjective', level: 'C2', meaning: 'Ambiguo, equívoco',                       example: 'His response was equivocal — neither yes nor no.',       tip: 'Opuesto: unequivocal = claro, sin ambigüedad. Ambos muy formales.' },
  { word: 'Lucid',        ipa: '/ˈluː.sɪd/',         type: 'adjective', level: 'C2', meaning: 'Lúcido, claro mentalmente',                example: 'She gave a lucid explanation of a complex topic.',       tip: '"Lucid dream" = sueño lúcido. Sustantivo: lucidity.' },
  { word: 'Perplexing',   ipa: '/pɚˈplek.sɪŋ/',      type: 'adjective', level: 'C2', meaning: 'Desconcertante',                           example: 'The data showed a perplexing pattern.',                  tip: 'Verbo: perplex. Más fuerte que "confusing".' },
  { word: 'Harrowing',    ipa: '/ˈher.oʊ.ɪŋ/',       type: 'adjective', level: 'C2', meaning: 'Angustiante, desgarrador',                 example: 'She shared a harrowing account of her escape.',          tip: 'Describe experiencias emocionalmente intensas. Más literario que "scary".' },
  { word: 'Dissonance',   ipa: '/ˈdɪs.ə.nəns/',      type: 'noun',      level: 'C2', meaning: 'Disonancia, desarmonía',                   example: "There's cognitive dissonance between what she says and does.", tip: '"Cognitive dissonance" es un término clave en psicología.' },
  { word: 'Trailblazing', ipa: '/ˈtreɪlˌbleɪ.zɪŋ/',  type: 'adjective', level: 'C2', meaning: 'Pionero, innovador',                       example: 'Her trailblazing research changed the field.',           tip: 'Sustantivo: trailblazer. Adjetivo ideal para destacar innovadores.' },
];

// ── ZPD (Zone of Proximal Development) mapping ──────────────────
//
// For each CEFR level, the eligible word pool is the student's own
// level (consolidation) plus one step above (stretch). Exactly as
// Vygotsky's ZPD — the zone the student can reach with support.

const ZPD: Record<string, readonly string[]> = {
  A0:    ['A0', 'A1'],
  A1:    ['A1', 'A2'],
  A2:    ['A2', 'B1'],
  B1:    ['B1', 'B1+', 'B2'],
  'B1+': ['B1+', 'B2'],
  B2:    ['B2', 'B2+', 'C1'],
  'B2+': ['B2+', 'C1'],
  C1:    ['C1', 'C2'],
  C2:    ['C1', 'C2'],
};

/** Returns the word of the day for a student at the given level.
 *  Filters the pool to the student's ZPD (their level + one notch up)
 *  so an A0 learner never gets "serendipity" and a C1 learner isn't
 *  stuck re-practising A2 words. Falls back to the full pool when no
 *  level is passed (login page, hydration-lag, teacher accounts). */
/** Case-insensitive lookup by exact word string. Used by the WOD
 *  history view (2026-12-15) so a past submission can re-surface its
 *  meaning, example and tip — the submission doc only stores the
 *  word string, not the full entry. Returns undefined for words that
 *  aren't in the catalogue any more. */
export function findWordEntry(word: string): WordEntry | undefined {
  const needle = word.trim().toLowerCase();
  return WORDS.find((w) => w.word.toLowerCase() === needle);
}

export function getWordOfTheDay(
  level?: string | null,
  /** Words the student has already submitted — case-insensitive. The
   *  rotator picks the first word in the deterministic daily sequence
   *  that isn't in this set, so students stop seeing "Accomplish" come
   *  back on day 15 when they already wrote a sentence for it on day 1.
   *  Teacher ask on 2026-12-15 — Guillermo saw "Accomplish" twice. */
  alreadySubmitted?: readonly string[],
): WordEntry {
  const allowed = level ? ZPD[level] : undefined;
  const pool =
    allowed && allowed.length > 0
      ? WORDS.filter(w => allowed.includes(w.level))
      : WORDS;
  // Safety net: if a level somehow has zero words in the pool, fall
  // back to the whole catalogue rather than crash on `pool[0]`.
  const base = pool.length > 0 ? pool : WORDS;
  // Day index from LOCAL midnight — the WOD listener and the
  // submission date both key off local YYYY-MM-DD (see
  // src/lib/utils/gamification.getTodayStr), so the displayed word
  // rolls over at the same moment the "done for today" flag clears.
  const now = new Date();
  const dayIndex = Math.floor(
    new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime() /
      (1000 * 60 * 60 * 24),
  );
  const startIdx = dayIndex % base.length;

  // Walk forward from today's deterministic slot until we find a word
  // the student hasn't submitted yet. If every word in the ZPD is used
  // up, fall back to the original slot (cycle restarts — better than
  // crashing or returning undefined).
  const seen = new Set((alreadySubmitted ?? []).map(w => w.toLowerCase()));
  if (seen.size === 0) return base[startIdx];
  for (let k = 0; k < base.length; k++) {
    const candidate = base[(startIdx + k) % base.length];
    if (!seen.has(candidate.word.toLowerCase())) return candidate;
  }
  return base[startIdx];
}
