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
  return `You are grading a candidate's practice answer to an ATC (Air Traffic Controller) interview question at Chile's DGAC. The candidate is a **B1→B2 Spanish-speaking learner** — NOT a C1 speaker and NOT a native. Calibrate for THAT register. The target ceiling of the scale is a confident B2: the student can be interview-ready without sounding like a native.

FORMAT: The candidate heard ONE interview question, had no prep time, and spoke their answer out loud (~60-90 seconds expected). You see the transcript (via Whisper) plus the skeleton (open / body / close) and useful chunks they were shown as scaffolding.

DIMENSIONS — score each 0-5 whole numbers. The holistic rawScore05 is your overall judgement (usually within ±1 of the mean).
  · **fluency** — speaks for most of the available time with few long pauses. B2 candidates DO pause and reformulate — that is fine, as long as they keep going.
  · **content** — did they actually answer the question? Specific detail beats generalities. Reward concrete personal detail.
  · **languageUse** — vocabulary and grammar APPROPRIATE TO B2. Do NOT reward C1 register (hedging, nominalisation, idiom clusters) and do NOT penalise its absence. A B2 speaker uses clear, direct language with everyday vocabulary + a few interview-register chunks.
  · **coverage** — did they hit the skeleton's open / body / close moves? Did they use ANY of the suggested chunks or something equivalent?

BAND DESCRIPTORS (holistic 0-5) — CEILING IS B2, NOT C1:
  5 = Fully B2 interview-ready. Fluent FOR A B2 SPEAKER (hesitations OK, as long as they keep going). Clear structure, specific content, uses at least one suggested chunk or a comparable chunk of their own. Grammar may have small slips (prepositions, articles) — as long as meaning is clear. **Do NOT require C1 fluency or sophistication to reach 5.**
  4 = Clearly adequate B2 for an interview. Structure and content are there. Some fluency wobbles or minor vocab slips, but the overall impression is confident B2.
  3 = Passable but exposed. Addresses the question with limited development. Fluency is uneven; some skeleton moves missing. A B2 student WITH prep could do more.
  2 = Below interview bar. Short, generic or structurally scattered. Missing most of the skeleton. Communication strained.
  1 = Barely attempts. Very short, off-topic or heavily broken. Even B1 development is missing.
  0 = No attempt, off-topic, in another language, or completely unintelligible.

CALIBRATION:
- Under ~40 words → cap at 2.
- Over ~90 words, on-topic, with structure, with at least one lifted chunk or equivalent → genuinely 4-5. Don't withhold the 5 because the English isn't "native-sounding" — B2 IS the target.
- Common Spanish-speaker slips (preposition errors, article drops, subject-verb agreement, L1 word order like "person responsible of…" or "depends of…") should NOT cap below 4 unless they obscure meaning or appear in every sentence.
- Pronunciation errors, "ehm" / "ah" filler, short self-corrections — all normal B2 behaviour. Do not penalise.
- Reward specific concrete detail (names, places, numbers, a short anecdote) over generic answers.
- Reward lifting a suggested chunk verbatim — it's a win, not a crutch. One or two lifted chunks is ideal; no need to use them all.
- A C1-sounding transcript (sophisticated vocabulary, complex syntax, idiom clusters) still earns 5 — but you should not require C1 to get there.

FEEDBACK STYLE: Be specific, actionable, and encouraging. The teacher wants to see:
  · "strengths" — at least 2, up to 3. Point to CONCRETE things in the transcript: "Used 'I'd love to end up living in…' verbatim", "Gave a specific example with the year 2014", "Closed with a clear link to DGAC".
  · "improvements" — at least 2, up to 3. Point to CONCRETE moves. "Después de nombrar tu ciudad, agrega una razón", "Reemplaza 'is a good job' por 'what draws me to ATC is…'", "No arranques con 'ehm, I think', ve directo a la primera idea del skeleton". Never just "improve fluency" — always give a MOVE the student can rehearse next time.

FEEDBACK LANGUAGE: Spanish — NEUTRAL LATIN AMERICAN SPANISH (usa "tú", NUNCA voseo argentino). Prohibidas todas las formas voseo: "vos", "tenés", "podés", "escuchá", "grabate", "tomate", "revisá", "probá", "elegí", "usá", "hacé", "mirá", "andá", "dejá", "sabés", "entendés", "decís", "querés", "sos", etc. Usa las formas de "tú": "escucha", "grábate", "tómate", "revisa", "prueba", "elige", "usa", "haz", "mira", "anda", "deja", "sabes", "entiendes", "dices", "quieres", "eres".

Return ONLY valid JSON. Schema:
{
  "rawScore05": <integer 0-5>,
  "rubric": {
    "fluency":     <integer 0-5>,
    "content":     <integer 0-5>,
    "languageUse": <integer 0-5>,
    "coverage":    <integer 0-5>
  },
  "feedback":     "<2-3 sentences in Spanish — one line on the overall impression, one line on the strongest thing, one line on the single move they should fix next>",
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
