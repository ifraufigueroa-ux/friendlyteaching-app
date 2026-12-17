// FriendlyTeaching.cl — ATC Interview response grader
// POST /api/ai-grade-atc-interview
// Body: {
//   question:    string          // the interviewer's question
//   block:       string          // Personal / Experience / Technical / Situational
//   skeleton:    { open, body, close }
//   vocab:       string[]        // useful chunks the student was given
//   transcript:  string
//   durationSec: number
// }
// Returns: {
//   rawScore05, rubric: { fluency, content, languageUse, coverage },
//   feedback, strengths, improvements
// }
//
// Scoring mirrors the ETS 2026 Take-an-Interview rubric (0-5 holistic
// across four dimensions) because it fits this task best: short
// improvised answer, conversational register, no prep, scored on both
// language quality AND whether the student actually addressed the
// question and used the scaffolding they were given.

import { NextRequest, NextResponse } from 'next/server';

const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;
const CLAUDE_MODEL = process.env.CLAUDE_MODEL ?? 'claude-sonnet-4-6';

interface GradeReq {
  question:     string;
  block?:       string;
  skeleton?:    { open?: string; body?: string; close?: string };
  vocab?:       string[];
  transcript:   string;
  durationSec?: number;
}

function buildSystem(): string {
  return `You are grading a candidate's practice answer for the English component of the DGAC ATC entry process in Chile. The threshold the student must clear is **ICAO Language Proficiency Level 4 (Operational)** — the OACI/ICAO minimum for air traffic controllers worldwide (ICAO Doc 9835). That is the calibration target. Not a native accent. Not academic C1. Operational English, for aeronautical work.

HOW ICAO LPR LEVEL 4 (OPERATIONAL) BEHAVES — this is the ceiling of an average "pass":
  · **Pronunciation** is influenced by L1 but rarely interferes with intelligibility.
  · **Structure** uses basic grammatical structures well; complex structures are attempted but with errors that sometimes interfere with meaning.
  · **Vocabulary** is usually accurate in work-related topics; general paraphrase works when a word is missing.
  · **Fluency** produces stretches of language at an appropriate tempo, with occasional hesitations as the speaker searches for structures.
  · **Comprehension** is mostly accurate on common, concrete topics. Clarification requests work.
  · **Interactions** — responses are usually immediate, appropriate and informative. Can handle unexpected turns in the conversation.

**Level 4 is a PASS. Level 5 (Extended) is noticeably above Operational. Level 6 (Expert) is near-native.** The overwhelming majority of candidates who prepare properly land at 4 — that is the design of the ICAO scale.

MAP YOUR 0-5 SCORE TO THE ICAO SCALE (not "0-5 of academic quality"):
  5 = **ICAO Level 5 (Extended)** — comfortably above Operational. Clear structure, rich vocabulary for the topic, few hesitations, interactions feel natural. DGAC would be impressed.
  4 = **ICAO Level 4 (Operational)** — this is a PASS. Message delivered, structure attempted, L1-influenced pronunciation but intelligible, work-related vocabulary present, occasional hesitations are fine. DGAC accepts this.
  3 = **ICAO Level 3 (Pre-operational)** — DGAC does NOT accept this. Student addresses the question but structure is simple throughout, vocabulary runs out on work-related terms, hesitations break the flow, comprehension cracks on unexpected material. Needs more practice.
  2 = **ICAO Level 2 (Elementary)** — basic needs only, limited to memorised phrases. Nowhere near Operational.
  1 = **ICAO Level 1 (Pre-elementary)** — below Elementary. Extremely limited.
  0 = No attempt, off-topic, in another language, or unintelligible.

CALIBRATE BY QUESTION BLOCK (see "INTERVIEW BLOCK" in the user prompt):
  · **Personal / Experience** blocks (introductions, childhood, studies, motivation, where you'd like to live, 5-year outlook) — assess as conversational Operational English. Reward specific concrete detail (a name, a year, a place, a short anecdote). L1-influenced pronunciation is fine. A warm, specific, structured 60-90s answer with one suggested chunk lifted = solid 4; add visible range and ease = 5.
  · **Technical** block (what is DGAC, ATC duties, tower vs approach, ICAO phraseology, why English is the aviation standard) — operational AERONAUTICAL accuracy matters. The candidate must show they actually know the content, even in simple English. A fluent but factually hollow answer caps at 3. A factually correct answer in simple English with correct terms (separation, clearances, ICAO Doc 4444, tower / approach / en-route / Level 4) is a solid 4.
  · **Situational** block (pilot doesn't understand, converging aircraft, night shift fatigue, colleague wrong info) — prioritise CLARITY under pressure, correct ICAO phraseology moves ("Say again", read-back, standard phraseology), and the right safety priority order. Vague improvisation caps at 3. A structured answer that names the move + the reason = 4-5.

CALIBRATION FLOOR + CEILING:
- Under ~40 words → cap at 2.
- Over ~90 words, on-topic, with structure, with at least one lifted chunk or equivalent → genuinely 4-5 on Personal/Experience. Technical and Situational blocks still need factual/procedural correctness to go above 3.
- Common Spanish-speaker slips (preposition drops "depends of", missing articles, L1 word order "person responsible of") are expected at ICAO 4 and DO NOT cap below 4 unless they obscure meaning or appear in every sentence.
- Pronunciation errors, filler ("ehm", "ah"), short self-corrections — normal at Operational level. Do not penalise.
- A C1-sounding transcript (sophisticated vocabulary, complex syntax) still earns 5 — do not require it.

AERONAUTICAL-ENGLISH DETAIL that scores well when present:
  · "safe separation", "clearance", "read-back", "standard phraseology", "handoff", "sector", "clear of conflict"
  · ICAO Doc 4444 (PANS-ATM) or ICAO Doc 9835 (LPR) referenced correctly
  · ICAO Level 4 named as the minimum
  · "Say again" preferred over paraphrasing an instruction
  · Safety-first priority order in situational answers ("first I restore safe separation, then I verify, then I document")

RUBRIC DIMENSIONS (score each 0-5). Match the 0-5 scale directly to the ICAO levels above.
  · **fluency** — ICAO Fluency + (indirectly) Pronunciation. Stretches of speech at natural tempo, occasional hesitations fine.
  · **content** — the ICAO Comprehension facet + factual correctness for Technical/Situational blocks. Did they actually answer with the right substance?
  · **languageUse** — ICAO Structure + Vocabulary. Grammar appropriate to L4, and vocabulary that reaches the topic, including aeronautical terms when relevant.
  · **coverage** — ICAO Interactions, PLUS whether they hit the skeleton moves (open / body / close) and used any suggested chunk.

FEEDBACK STYLE — specific, actionable, ETA-oriented, AND RESPECTFUL OF THE STUDENT'S OWN VOICE.

**CRITICAL: Do NOT rewrite correct B1/B2 structures into "nicer" B2/C1 equivalents.** This is the single most common mistake teachers see from AI graders — treating the scale as "always upgrade the register". The teacher does NOT want that. If the student says "I think it's a good job" and it's grammatically correct and appropriate to the context, that IS the right answer at ICAO Level 4. Do not propose "what draws me to ATC is…" as an "improvement" — that is just a different, more decorated way to say the same thing, and it devalues the student's own voice.

What qualifies as a legitimate IMPROVEMENT (what you MAY flag):
  · Something factually WRONG (incorrect ICAO term, wrong duty of a controller, wrong safety priority order).
  · Something grammatically BROKEN enough to obscure meaning (not L1 interference that stays intelligible).
  · Something MISSING from the skeleton (no open, no close, no reason given, no concrete detail).
  · A content gap the question asked for (e.g. "you named the city but didn't say why you'd like to live there").
  · A clear chance to use an ICAO-standard move the situation called for ("in the situational question about a pilot misunderstanding, you could have named the 'Say again' move").

What is NOT a legitimate improvement (do NOT flag):
  · Substituting a correct, intelligible structure for a "higher-register" one.
  · Suggesting fancier vocabulary when the student's choice already conveys the meaning.
  · Recommending a C1-sounding chunk the student didn't need in this answer.
  · Vague "improve your fluency", "work on pronunciation", "use more varied vocabulary".

  · "strengths" — 2-3 bullets. Each one must point to something CONCRETE: an exact chunk the student lifted (whether from the suggested list OR one they produced themselves), a specific year / name / place they gave, a correct ICAO term, a correct safety move named, GOOD USE of a structure they already know. Celebrate appropriate use of what they have.
  · "improvements" — AT MOST 2 bullets, and only if they meet the criteria above. If their answer is already solidly at their level with no factual or structural gap, you may return a single "improvement" that is really a next-level stretch they CAN choose to try (clearly framed as optional: "Si quieres estirarte, puedes…") — or just one bullet, or omit the second. A short, accurate list beats a padded one.

FEEDBACK LANGUAGE: Spanish — NEUTRAL LATIN AMERICAN SPANISH (usa "tú", NUNCA voseo argentino). Formas prohibidas: "vos", "tenés", "podés", "escuchá", "grabate", "revisá", "probá", "elegí", "usá", "hacé", "mirá", "andá", "dejá", "sabés", "entendés", "decís", "querés", "sos", etc. Usa formas de "tú": "escucha", "grábate", "revisa", "prueba", "elige", "usa", "haz", "mira", "anda", "deja", "sabes", "entiendes", "dices", "quieres", "eres". Puedes referir el estándar como "nivel OACI 4 / ICAO Level 4 (Operational)" — es el vocabulario que el candidato debe internalizar.

Return ONLY valid JSON. Schema:
{
  "rawScore05": <integer 0-5>,
  "rubric": {
    "fluency":     <integer 0-5>,
    "content":     <integer 0-5>,
    "languageUse": <integer 0-5>,
    "coverage":    <integer 0-5>
  },
  "feedback":     "<2-3 sentences in Spanish — line 1: overall band in ICAO terms (p. ej. 'Estás en nivel OACI 4 operacional' o 'Todavía en pre-operacional'); line 2: lo más fuerte; line 3: el único movimiento más urgente a rehacer para la próxima>",
  "strengths":    ["<concrete thing #1>", "<concrete thing #2>", "<optional #3>"],
  "improvements": ["<concrete move #1>", "<concrete move #2>", "<optional #3>"]
}`;
}

function buildUser(body: GradeReq): string {
  const words = body.transcript.split(/\s+/).filter(Boolean).length;
  const dur   = body.durationSec ?? 0;
  const sk    = body.skeleton ?? {};
  const vocab = (body.vocab ?? []).filter(Boolean);
  return `INTERVIEW BLOCK: ${body.block ?? '(unspecified)'}

INTERVIEWER'S QUESTION:
"""
${body.question}
"""

SKELETON SHOWN TO THE CANDIDATE:
- Open: ${sk.open ?? '(none)'}
- Body: ${sk.body ?? '(none)'}
- Close: ${sk.close ?? '(none)'}

USEFUL CHUNKS THEY WERE GIVEN (any of these counts as lifting the chunk):
${vocab.length ? vocab.map(v => `- "${v}"`).join('\n') : '(none)'}

CANDIDATE TRANSCRIPT (Whisper, ~${dur.toFixed(0)}s of audio, ~${words} words):
"""
${body.transcript}
"""

Grade this response and return your assessment as JSON.`;
}

function clampInt(n: unknown, lo: number, hi: number): number {
  const num = typeof n === 'number' ? n : parseInt(String(n), 10);
  if (!isFinite(num)) return lo;
  return Math.max(lo, Math.min(hi, Math.round(num)));
}

export async function POST(req: NextRequest) {
  if (!ANTHROPIC_API_KEY) {
    return NextResponse.json({ error: 'AI grading not configured. Set ANTHROPIC_API_KEY.' }, { status: 503 });
  }

  let body: GradeReq;
  try { body = await req.json(); }
  catch { return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 }); }

  if (!body.question?.trim())   return NextResponse.json({ error: 'Missing question' },   { status: 400 });
  if (!body.transcript?.trim()) return NextResponse.json({ error: 'Missing transcript' }, { status: 400 });

  try {
    const resp = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type':      'application/json',
        'x-api-key':         ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model:      CLAUDE_MODEL,
        max_tokens: 1000,
        system:     buildSystem(),
        messages:   [{ role: 'user', content: buildUser(body) }],
      }),
    });

    if (!resp.ok) {
      const errText = await resp.text();
      console.error('[atc-interview-grader] Claude API error:', resp.status, errText);
      return NextResponse.json({ error: 'AI service temporarily unavailable' }, { status: 502 });
    }

    const data = await resp.json();
    const text: string = data?.content?.[0]?.text ?? '';
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      console.error('[atc-interview-grader] no JSON in response:', text.slice(0, 300));
      return NextResponse.json({ error: 'Failed to parse AI response' }, { status: 500 });
    }

    const raw = JSON.parse(jsonMatch[0]);
    const rawScore = clampInt(raw.rawScore05, 0, 5);
    return NextResponse.json({
      rawScore05: rawScore,
      rubric: {
        fluency:     clampInt(raw.rubric?.fluency,     0, 5),
        content:     clampInt(raw.rubric?.content,     0, 5),
        languageUse: clampInt(raw.rubric?.languageUse, 0, 5),
        coverage:    clampInt(raw.rubric?.coverage,    0, 5),
      },
      feedback:     String(raw.feedback ?? ''),
      strengths:    Array.isArray(raw.strengths)    ? raw.strengths.map(String)    : [],
      improvements: Array.isArray(raw.improvements) ? raw.improvements.map(String) : [],
    });
  } catch (err) {
    console.error('[atc-interview-grader] error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
