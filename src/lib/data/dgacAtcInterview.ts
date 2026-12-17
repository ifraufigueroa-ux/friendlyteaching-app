// FriendlyTeaching.cl — DGAC · ATC Interview Simulator
//
// Pool of ~22 questions a student preparing for an Air Traffic
// Controller interview at Chile's DGAC (Dirección General de
// Aeronáutica Civil) should rehearse in English. Organised into four
// blocks the way a real interview flows:
//   1. Personal       — opens with introductions and warm-up
//   2. Experience     — studies, path, motivation
//   3. Technical      — what they actually need to know about ATC
//   4. Situational    — how they'd behave in specific scenarios
//
// Every question carries a "skeleton" — three lines (open / body /
// close) the student can use as scaffolding without reading a script
// off the screen. The skeleton tells them HOW to shape the answer,
// not WHAT to say. A short list of useful English chunks per question
// gives them vocabulary they can lift verbatim if they go blank.

export type AtcInterviewBlock =
  | 'Personal'
  | 'Experience'
  | 'Technical'
  | 'Situational';

export interface AtcInterviewSkeleton {
  open:  string;   // how to begin the answer
  body:  string;   // what to cover in the middle
  close: string;   // how to wrap up
}

export interface AtcInterviewQuestion {
  id:        string;
  block:     AtcInterviewBlock;
  question:  string;         // what the interviewer asks (EN)
  questionEs?: string;       // Spanish paraphrase, shown as a toggle for comprehension
  hint?:     string;         // one-line nudge
  skeleton:  AtcInterviewSkeleton;
  vocab:     string[];       // 2–4 native-sounding chunks the student can lift
  /** Marks questions that come from the official ETA-CTA interview
   *  battery (verbatim or near-verbatim). Students should rehearse
   *  these first — they are the ones the panel actually asks. */
  official?: boolean;
}

export interface AtcInterviewBlockMeta {
  label:       string;
  tagline:     string;
  emoji:       string;
  chipBg:      string;       // Tailwind bg for the active chip
  chipText:    string;
  accent:      string;       // hex, used for card accents
}

export const ATC_INTERVIEW_BLOCKS: AtcInterviewBlock[] = [
  'Personal', 'Experience', 'Technical', 'Situational',
];

export const ATC_INTERVIEW_BLOCK_META: Record<AtcInterviewBlock, AtcInterviewBlockMeta> = {
  'Personal':    { label: 'Personal',    tagline: 'Introductions, background, life outside work',     emoji: '👋',  chipBg: 'bg-sky-500',     chipText: 'text-white', accent: '#0EA5E9' },
  'Experience':  { label: 'Experience',  tagline: 'Studies, path to ATC, motivation',                 emoji: '🎓',  chipBg: 'bg-violet-500',  chipText: 'text-white', accent: '#8B5CF6' },
  'Technical':   { label: 'Technical',   tagline: 'What you need to know about DGAC and ATC',         emoji: '🗼',  chipBg: 'bg-emerald-500', chipText: 'text-white', accent: '#10B981' },
  'Situational': { label: 'Situational', tagline: 'How you\'d handle real scenarios on the job',       emoji: '⚡',  chipBg: 'bg-amber-500',   chipText: 'text-white', accent: '#F59E0B' },
};

// ─── Question bank ─────────────────────────────────────────────────

export const ATC_INTERVIEW_QUESTIONS: AtcInterviewQuestion[] = [

  // ─── 🏁 OFFICIAL ETA-CTA INTERVIEW BATTERY ────────────────────
  // These five questions mirror the actual DGAC/ETA admissions
  // oral word-for-word. They lead the pool so the student rehearses
  // them first every time. If the student gets these solid, they
  // are covered for the real interview — the rest of the pool is
  // supporting material.

  {
    id: 'official-1-intro-motivation',
    block: 'Personal',
    official: true,
    question: 'Tell me a little bit about yourself and why you want to become an air traffic controller.',
    questionEs: 'Cuéntame un poco sobre ti y por qué quieres ser controlador aéreo.',
    hint: 'Esta es la pregunta que abre el oral. Prepárala como un pitch de 1-2 minutos. Fluidez, seguridad y vocación son lo que miran.',
    skeleton: {
      open:  'Full name + where you\'re from + current studies / job. One line, warm.',
      body:  'Bridge directly to the second part: "And the reason I want to become an air traffic controller is…". Give 2 reasons — one personal (always been drawn to aviation, saw a controller work once, etc.) + one about the role itself (responsibility, precision, teamwork).',
      close: '"That\'s why I\'m here today." or "That\'s why I applied to the ETA."',
    },
    vocab: [
      'My name is… I\'m from… and I\'m currently studying / working as…',
      'Ever since I was a child, I\'ve been fascinated by…',
      'What draws me to ATC is the combination of…',
      'That\'s why I decided to apply to the ETA.',
    ],
  },
  {
    id: 'official-2-stress-decision',
    block: 'Situational',
    official: true,
    question: 'Air traffic control can be a very stressful job. Can you tell me about a time when you had to make a quick decision under pressure?',
    questionEs: 'El control aéreo puede ser un trabajo muy estresante. ¿Puedes contarme una vez que tuviste que tomar una decisión rápida bajo presión?',
    hint: 'STAR structure: Situation, Task, Action, Result. 60-90 seconds. Pick a REAL story — academic, work or personal. No need for it to be aviation-related.',
    skeleton: {
      open:  'Set the scene in ONE line: when, where, what was at stake.',
      body:  'What the decision was + what you did (name the specific technique that kept you calm: breathed, prioritised, listed options in 10 seconds). ONE specific detail, not a biography.',
      close: 'The outcome in one line + what it taught you about yourself under pressure. Connect it to ATC if you can.',
    },
    vocab: [
      'A good example would be when…',
      'What made it stressful was…',
      'I took a step back, prioritised…, and then…',
      'Looking back, that\'s when I learned I can stay focused when…',
      'That\'s one reason I think I can handle the pressure of ATC.',
    ],
  },
  {
    id: 'official-3-teamwork',
    block: 'Experience',
    official: true,
    question: 'Controllers always work as part of a team. What do you think is the most important quality for good teamwork, and how do you handle disagreements?',
    questionEs: 'Los controladores siempre trabajan en equipo. ¿Cuál crees que es la cualidad más importante para un buen trabajo en equipo, y cómo manejas los desacuerdos?',
    hint: 'La pregunta tiene DOS partes — no olvides la segunda. Busca empatía, escucha activa y madurez (resolver sin ego).',
    skeleton: {
      open:  'Name ONE quality, don\'t list five. "I think the most important quality is…" — pick communication, trust, or active listening.',
      body:  'One sentence on why that quality matters IN ATC specifically. Then pivot to the second part: "As for disagreements…" + name your move (listen first, name the common goal, propose a solution).',
      close: 'A line showing maturity: "At the end of the day, safety is more important than being right."',
    },
    vocab: [
      'I think the most important quality for teamwork is…',
      'Especially in ATC, where one misunderstanding can…',
      'When there\'s a disagreement, I try to listen first…',
      'In a job like this, the goal is more important than any ego.',
      'I\'m someone who looks for common ground rather than…',
    ],
  },
  {
    id: 'official-4-strengths-weaknesses',
    block: 'Personal',
    official: true,
    question: 'What is your greatest strength that will help you in this career, and what is one weakness you are currently working to improve?',
    questionEs: '¿Cuál es tu mayor fortaleza que te ayudará en esta carrera, y una debilidad que estás trabajando para mejorar?',
    hint: 'Dos partes — responde ambas. Para la debilidad: elige un defecto REAL pero manejable (ser muy autoexigente, impaciente contigo mismo). NUNCA digas "no tengo debilidades" ni des una fortaleza disfrazada ("trabajo demasiado").',
    skeleton: {
      open:  'Name your strength in ONE sentence + why it fits ATC (focus, calm under pressure, attention to detail, discipline).',
      body:  'Give a short concrete example of that strength in action (one line is enough). Then pivot: "As for a weakness I\'m working on…" + name it HONESTLY + what you DO about it.',
      close: '"I believe being honest about that is what helps me keep improving." or similar.',
    },
    vocab: [
      'My greatest strength is probably…',
      'For example, during my studies I had to…',
      'The weakness I\'m working on is… — I can be a bit too…',
      'What I do to control it is…',
      'I think being aware of it is already half the work.',
    ],
  },
  {
    id: 'official-5-five-years-course',
    block: 'Experience',
    official: true,
    question: 'The training program is demanding and requires a lot of study. How do you see yourself in five years, and how do you plan to stay focused during the course?',
    questionEs: 'El programa de formación es exigente y requiere mucho estudio. ¿Cómo te ves en cinco años, y cómo planeas mantenerte enfocado durante el curso?',
    hint: 'Dos partes otra vez. La visión a 5 años + un plan concreto para el curso (estudio diario, descanso, hábitos, apoyo). No exageres la ambición — un plan realista impresiona más.',
    skeleton: {
      open:  'The 5-year headline: "In five years, I see myself fully certified as…" + where you want to be posted or specialising.',
      body:  'Pivot: "To get there, I know the course is demanding, so…" + name 2 concrete habits (study routine, sleep hygiene, exercise, lean on classmates).',
      close: '"That\'s how I plan to stay focused all the way through." Keep it realistic, not heroic.',
    },
    vocab: [
      'In five years, I see myself fully certified as an air traffic controller.',
      'By then, I\'d like to have gained experience in…',
      'The course is demanding, so I plan to…',
      'I know I\'ll need a routine — something like…',
      'I\'m prepared for the fact that the first years are tough.',
    ],
  },

  // ─── Supporting pool (optional rehearsal material) ──────────────
  // The questions below are NOT official ETA questions. They
  // complement the five above by giving the student extra variations
  // that follow the same registers (personal, situational,
  // experience, technical). Useful for warm-up and for extending a
  // rehearsal session once the official five are solid.

  // ── 1 · Personal ────────────────────────────────────────────────
  {
    id: 'p-introduce',
    block: 'Personal',
    question: 'Please introduce yourself.',
    questionEs: 'Preséntate.',
    skeleton: {
      open:  'Full name, where you\'re from, age (optional).',
      body:  'One sentence on your current studies or job + one sentence on why you\'re here today.',
      close: '"Nice to meet you." / "Thank you for the opportunity."',
    },
    vocab: [
      'My name is… and I\'m from…',
      'I\'m currently studying / working as…',
      'I\'m here today because…',
      'It\'s a pleasure to meet you.',
    ],
    hint: 'Versión corta de la pregunta oficial #1. Úsala como warm-up. En el oral real se junta con "why you want to become an air traffic controller".',
  },
  {
    id: 'p-growing-up',
    block: 'Personal',
    question: 'Where did you grow up?',
    questionEs: '¿Dónde creciste?',
    skeleton: {
      open:  'Name the city/region + one sentence of context ("a small town in the south…").',
      body:  'One or two details that bring it to life (weather, what people do there, a place you loved).',
      close: 'Link it to who you are now ("That\'s where my interest in… started").',
    },
    vocab: [
      'I grew up in…',
      'It\'s a quiet / busy / coastal town in…',
      'Looking back, I think that\'s where I first became interested in…',
    ],
  },
  {
    id: 'p-childhood-memory',
    block: 'Personal',
    question: 'Tell me about a childhood memory that stands out for you.',
    questionEs: 'Cuéntame un recuerdo de la infancia que te marcó.',
    hint: 'Pick ONE memory, not a list. Specific beats general every time.',
    skeleton: {
      open:  '"One memory that really stands out is…" — name the memory in one sentence.',
      body:  'Set the scene: where, who with, what happened. 2–3 short sentences, past simple.',
      close: 'Why it still matters / what it taught you about yourself.',
    },
    vocab: [
      'One memory that really stands out is…',
      'I must have been about … years old.',
      'What I remember most clearly is…',
      'That\'s probably why I…',
    ],
  },
  {
    id: 'p-where-live',
    block: 'Personal',
    question: 'Where would you like to live?',
    questionEs: '¿Dónde te gustaría vivir?',
    skeleton: {
      open:  'Name a place OR a type of place ("somewhere near an airport", "a small coastal town").',
      body:  '2–3 reasons — mix practical (close to work, airport, family) and lifestyle (climate, people, pace).',
      close: 'Tie it to your career plans — "That\'s one reason I\'m open to being posted anywhere DGAC needs me."',
    },
    vocab: [
      'Ideally, I\'d love to end up living in…',
      'What draws me to that place is…',
      'I\'m open to relocating wherever the job takes me.',
    ],
    hint: 'DGAC assigns controllers across Chile — showing flexibility here helps.',
  },
  {
    id: 'p-five-years',
    block: 'Personal',
    question: 'Where do you see yourself in five years?',
    questionEs: '¿Cómo te ves en cinco años?',
    skeleton: {
      open:  'State the headline: "In five years, I see myself as…".',
      body:  '2 realistic milestones — one professional (certification, specific position), one personal (settled somewhere, family, further study).',
      close: 'Link it back to the role ("…and I see the DGAC as the place where I can grow into that").',
    },
    vocab: [
      'In five years, I see myself fully certified as a…',
      'By then, I\'d like to have gained experience in…',
      'I want to be the kind of controller colleagues can rely on.',
    ],
    hint: 'Be ambitious but realistic. "Director of DGAC" lands as naïve.',
  },
  {
    id: 'p-hobbies',
    block: 'Personal',
    question: 'What do you like to do in your free time?',
    questionEs: '¿Qué te gusta hacer en tu tiempo libre?',
    skeleton: {
      open:  'Name 1–2 hobbies — not a long list.',
      body:  'One sentence about what you enjoy about them.',
      close: 'If possible, tie one to an ATC-adjacent skill ("…that\'s where I learned to stay calm under pressure").',
    },
    vocab: [
      'When I\'m not studying / working, I usually…',
      'It\'s the way I switch off.',
      'It teaches me patience and focus — which honestly helps for ATC.',
    ],
  },

  // ── 2 · Experience ──────────────────────────────────────────────
  {
    id: 'e-dgac-first-heard',
    block: 'Experience',
    question: 'How did you first hear about the DGAC?',
    questionEs: '¿Cómo conociste la DGAC?',
    hint: 'Start with the WHEN, not the WHAT. A specific moment is more memorable than a definition.',
    skeleton: {
      open:  '"I first heard about the DGAC when…" — name the specific moment.',
      body:  'Who / what triggered it: a family member, a news story, a visit to an airport, a school talk.',
      close: '"Since then, I\'ve…" — what you did to learn more / get closer.',
    },
    vocab: [
      'I first heard about the DGAC when I was…',
      'What really caught my attention was…',
      'Since then, I\'ve been researching / preparing / taking courses on…',
    ],
  },
  {
    id: 'e-why-atc',
    block: 'Experience',
    question: 'Why did you choose ATC as a career?',
    questionEs: '¿Por qué elegiste ATC como carrera?',
    skeleton: {
      open:  'The honest 1-line answer — avoid "because it\'s a stable job".',
      body:  '2 reasons: one about the work itself (responsibility, decision-making, teamwork) + one about aviation in general.',
      close: 'A short line on what keeps you committed to it.',
    },
    vocab: [
      'What drew me to ATC was…',
      'It\'s the combination of responsibility and precision that appeals to me.',
      'I\'ve always been fascinated by aviation.',
      'I like that no two shifts are exactly the same.',
    ],
  },
  {
    id: 'e-studies',
    block: 'Experience',
    question: 'Tell me about your studies.',
    questionEs: 'Cuéntame sobre tus estudios.',
    skeleton: {
      open:  'Name your current / most recent programme + institution + year.',
      body:  '2 highlights — a subject you loved, a project that stretched you, or an achievement.',
      close: 'Link what you studied to ATC ("That\'s where I developed…").',
    },
    vocab: [
      'I\'m currently in my … year of … at …',
      'The subject I enjoyed most was…',
      'That\'s where I first got a taste of…',
    ],
  },
  {
    id: 'e-pressure',
    block: 'Experience',
    question: 'Tell me about a time you worked under pressure.',
    questionEs: 'Cuéntame una vez que trabajaste bajo presión.',
    hint: 'STAR structure: Situation, Task, Action, Result. Keep it under 90 seconds.',
    skeleton: {
      open:  'Set the scene in one sentence: when, where, what was at stake.',
      body:  'What you had to do + the action you took + how you kept calm (specific technique).',
      close: 'The outcome + what you learned about how you perform under pressure.',
    },
    vocab: [
      'A good example would be when…',
      'What made it stressful was…',
      'I took a step back, prioritised…, and…',
      'Looking back, I learned that I work well when…',
    ],
  },
  {
    id: 'e-mistake',
    block: 'Experience',
    question: 'Tell me about a mistake you\'ve made and what you learned from it.',
    questionEs: 'Cuéntame un error que hayas cometido y qué aprendiste.',
    hint: 'Pick a real mistake with a real lesson. Fake-perfect answers are obvious.',
    skeleton: {
      open:  'Name the mistake clearly — don\'t hedge ("A mistake I made was…").',
      body:  'Why it happened + what the consequence was + how you owned it.',
      close: 'The specific habit or rule you now follow because of it.',
    },
    vocab: [
      'A mistake I made was…',
      'What I should have done was…',
      'I took responsibility for it, and since then I\'ve made a point of…',
      'That\'s one reason I\'m careful about…',
    ],
  },

  // ── 3 · Technical ───────────────────────────────────────────────
  {
    id: 't-dgac-role',
    block: 'Technical',
    question: 'What do you know about the DGAC and its role?',
    questionEs: '¿Qué sabes sobre la DGAC y su rol?',
    skeleton: {
      open:  'One-line definition ("DGAC is Chile\'s civil aviation authority").',
      body:  'Its 2 main responsibilities you know well: air traffic services + airport operations + regulation.',
      close: 'Why its work matters ("It\'s what keeps civil aviation safe in Chile").',
    },
    vocab: [
      'The DGAC is Chile\'s civil aviation authority, under the Air Force.',
      'It\'s responsible for air navigation services, airport operations and aeronautical regulation.',
      'Essentially, it\'s what keeps every flight in Chilean airspace safe and coordinated.',
    ],
  },
  {
    id: 't-atc-duties',
    block: 'Technical',
    question: 'What are the main duties of an air traffic controller?',
    questionEs: '¿Cuáles son las funciones principales de un controlador de tráfico aéreo?',
    skeleton: {
      open:  'Lead with the mission: "A controller keeps aircraft safely separated and traffic flowing."',
      body:  '3 concrete duties: separation, clearances, coordination with pilots and adjacent sectors.',
      close: 'One line on the mindset it takes.',
    },
    vocab: [
      'Our main job is to maintain safe separation between aircraft at all times.',
      'We issue clearances, coordinate with pilots, and hand off traffic between sectors.',
      'It requires constant situational awareness and precise communication.',
    ],
  },
  {
    id: 't-english-aviation',
    block: 'Technical',
    question: 'Why is English the international standard in aviation?',
    questionEs: '¿Por qué el inglés es el estándar internacional en aviación?',
    skeleton: {
      open:  'The one-line answer: "ICAO adopted English as the standard to avoid misunderstandings between pilots and controllers of different nationalities."',
      body:  'Give the historical frame (post-WWII, ICAO Chicago Convention) + the safety reason.',
      close: 'Why it matters for you personally as a Chilean controller.',
    },
    vocab: [
      'ICAO set English as the common language for international aviation.',
      'The goal is to prevent misunderstandings — in this job, one misinterpreted word can cost lives.',
      'That\'s why ICAO phraseology is so strict — it leaves no room for ambiguity.',
    ],
    hint: 'Mentioning "ICAO Level 4" as the minimum operational standard scores points.',
  },
  {
    id: 't-tower-approach-enroute',
    block: 'Technical',
    question: 'What\'s the difference between tower, approach, and en-route control?',
    questionEs: '¿Cuál es la diferencia entre torre, aproximación y ruta?',
    skeleton: {
      open:  'Frame it as a sequence: "A flight passes through three types of control…".',
      body:  'Tower = ground + runway + traffic within the airport\'s immediate zone. Approach = aircraft arriving/departing within ~50 NM. En-route = aircraft cruising through controlled airspace.',
      close: 'Note the hand-offs: "Each sector hands traffic off to the next cleanly."',
    },
    vocab: [
      'Tower controllers handle everything within the airport\'s immediate zone — taxiways and runways.',
      'Approach controllers manage arrivals and departures within about 50 nautical miles.',
      'En-route controllers handle aircraft cruising between sectors in upper airspace.',
      'Each handoff has to be precise — it\'s how we keep continuity of control.',
    ],
  },
  {
    id: 't-icao-phraseology',
    block: 'Technical',
    question: 'What ICAO phraseology are you familiar with?',
    questionEs: '¿Qué fraseología OACI conoces?',
    hint: 'Pick 3–4 concrete phrases you can actually use. "I know some" lands flat.',
    skeleton: {
      open:  'Name the standard you\'ve been studying: ICAO Doc 4444 or similar.',
      body:  'Give 3–4 specific phrases you\'ve practised, with a one-line context for each.',
      close: 'A short honest note about where you still need to improve.',
    },
    vocab: [
      '"Cleared for takeoff, runway…"',
      '"Line up and wait, runway…"',
      '"Contact tower on one-one-eight decimal three."',
      '"Say again" — which is always preferable to guessing.',
    ],
  },

  // ── 4 · Situational ─────────────────────────────────────────────
  {
    id: 's-pilot-doesnt-understand',
    block: 'Situational',
    question: 'A pilot doesn\'t understand your instruction. What do you do?',
    questionEs: 'Un piloto no entiende tu instrucción. ¿Qué haces?',
    skeleton: {
      open:  'Do NOT repeat the same words louder. Name the rule: "Say again, using different words."',
      body:  'Your 3-step response: slow down, simplify, use standard ICAO phraseology. If still unclear, ask them to read back what they understood.',
      close: 'If in doubt, hand off to a supervisor — "Safety always beats pride."',
    },
    vocab: [
      'First, I\'d slow down and repeat the instruction using standard phraseology.',
      'I\'d ask for a read-back so I know what they actually understood.',
      'If the misunderstanding persists, I\'d escalate to the supervisor rather than guess.',
    ],
  },
  {
    id: 's-converging-aircraft',
    block: 'Situational',
    question: 'Two aircraft are on converging paths. How do you handle it?',
    questionEs: 'Dos aeronaves están en rumbos convergentes. ¿Cómo lo manejas?',
    hint: 'They want to hear your decision process, not a textbook. Priority → action → verify.',
    skeleton: {
      open:  'Priority first: "Safety of flight is non-negotiable."',
      body:  'Standard action: identify the conflict, issue an avoiding action to one or both aircraft (vector or altitude), confirm the read-back.',
      close: 'Verify separation is restored + file an incident report if required.',
    },
    vocab: [
      'My first job is to restore safe separation — nothing else matters in that moment.',
      'I\'d issue an avoiding action to the aircraft best positioned to manoeuvre.',
      'Once separation is restored, I\'d verify and, if needed, document the event.',
    ],
  },
  {
    id: 's-night-shift',
    block: 'Situational',
    question: 'You\'re working a 12-hour night shift. How do you stay alert?',
    questionEs: 'Trabajas un turno nocturno de 12 horas. ¿Cómo te mantienes alerta?',
    skeleton: {
      open:  'Acknowledge the reality: "Fatigue is a real operational risk, not just a personal issue."',
      body:  'Concrete habits: structured breaks, hydration, light meals, moving every hour, caffeine timed strategically.',
      close: 'Team habit: watching out for each other — "If I notice a colleague is flagging, I\'ll speak up."',
    },
    vocab: [
      'Fatigue management isn\'t optional in ATC — it\'s part of the job.',
      'I pace myself with structured breaks and avoid heavy meals.',
      'If I notice I\'m not sharp, I ask for a handover. Pride has no place in this job.',
    ],
  },
  {
    id: 's-colleague-wrong-info',
    block: 'Situational',
    question: 'A colleague gives you wrong information during a handoff. How do you respond?',
    questionEs: 'Un colega te da información equivocada durante un traspaso. ¿Cómo reaccionas?',
    skeleton: {
      open:  'Flag the discrepancy professionally and immediately — safety comes first.',
      body:  '3 steps: verify what you have against the strip / radar, request confirmation from the source, if still mismatched, escalate.',
      close: 'Afterwards: no blame in the moment, but mention it in debrief so it doesn\'t repeat.',
    },
    vocab: [
      'I\'d flag it on the spot and ask them to confirm — politely, but immediately.',
      'If the discrepancy remained, I\'d escalate rather than take a guess.',
      'In the debrief I\'d bring it up — without pointing fingers, just so we can learn from it.',
    ],
  },

  // ── Expectations / fit (teacher list) ──────────────────────────
  {
    id: 'p-expectations-atc',
    block: 'Experience',
    question: 'What are your expectations for working in ATC?',
    questionEs: '¿Cuáles son tus expectativas de trabajar en ATC?',
    skeleton: {
      open:  'Two or three realistic expectations — not "I expect everything to be perfect".',
      body:  'One about growth (certifications, mentors, specialisation), one about the work itself (teamwork, shifts, responsibility).',
      close: 'A line showing you\'re prepared for the hard parts: "I know the first years are demanding, and I\'m ready for that."',
    },
    vocab: [
      'My main expectation is to keep growing as a controller — through certifications and mentoring.',
      'I\'m ready for shift work and the responsibility that comes with it.',
      'I know the learning curve is steep — that\'s part of what attracts me.',
    ],
  },
  {
    id: 't-good-controller',
    block: 'Technical',
    question: 'What makes a good air traffic controller?',
    questionEs: '¿Qué hace que un controlador aéreo sea bueno?',
    skeleton: {
      open:  'Lead with ONE quality, then build.',
      body:  '3 traits: calm under pressure, precise communication, strong situational awareness. Name them, don\'t just list.',
      close: 'A one-line summary that ties them together — "In short, the ability to think clearly when things get loud."',
    },
    vocab: [
      'Above all, a good controller stays calm when the pressure is highest.',
      'They communicate precisely — no room for ambiguity.',
      'And they keep the whole picture in their head without losing any one aircraft.',
    ],
  },

];

// ─── Helpers ───────────────────────────────────────────────────────

export function filterAtcQuestions(
  blocks: ReadonlySet<AtcInterviewBlock> | null,
): AtcInterviewQuestion[] {
  if (!blocks || blocks.size === 0) return ATC_INTERVIEW_QUESTIONS;
  return ATC_INTERVIEW_QUESTIONS.filter(q => blocks.has(q.block));
}

export function atcQuestionCounts(): Record<AtcInterviewBlock, number> {
  const counts = {} as Record<AtcInterviewBlock, number>;
  ATC_INTERVIEW_BLOCKS.forEach(b => { counts[b] = 0; });
  for (const q of ATC_INTERVIEW_QUESTIONS) counts[q.block] += 1;
  return counts;
}
