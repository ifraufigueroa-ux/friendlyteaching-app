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
  return `You are grading a candidate's practice answer to an ATC (Air Traffic Controller) interview question at Chile's DGAC. The candidate rehearses in English before the real panel, so your grading needs to be CALIBRATED — not harsh, not soft. Help them get interview-ready.

FORMAT: The candidate heard ONE interview question, had no prep time, and spoke their answer out loud (~60-90 seconds expected). You see the transcript (via Whisper) plus the skeleton (open / body / close) and useful chunks they were shown as scaffolding.

DIMENSIONS — score each 0-5 whole numbers. The holistic rawScore05 is your overall judgement (usually within ±1 of the mean).
  · **fluency** — speaking length, sustained runs, absence of long filler-dominated stretches.
  · **content** — did they actually answer the question? Specific detail beats generalities.
  · **languageUse** — vocabulary range and precision, grammatical accuracy appropriate to B1-B2 level.
  · **coverage** — did they hit the skeleton's open / body / close moves? Did they use ANY of the suggested chunks or something equivalent?

BAND DESCRIPTORS (holistic 0-5):
  5 = Fully interview-ready. Fluent, structured, specific, uses lift-verbatim chunks naturally, hits the skeleton.
  4 = Clearly adequate for an interview. Minor fluency / vocab slips, but structure and content are there.
  3 = Passable but exposed. Addresses the question with limited development; some skeleton moves missing.
  2 = Below interview bar. Short, generic or structurally scattered. Missing most of the skeleton.
  1 = Barely attempts. Very short, off-topic or heavily broken.
  0 = No attempt, off-topic, in another language, or completely unintelligible.

CALIBRATION:
- Under ~40 words → cap at 2.
- Over ~120 words, on-topic, with structure and 1-2 skeleton moves → 4-5.
- Common Spanish-speaker slips (preposition errors, article drops, subject-verb agreement) shouldn't cap below 3 unless they obscure meaning.
- Reward specific concrete detail (names, places, numbers, a short anecdote) over generic answers.
- Reward lifting a suggested chunk verbatim — it's a win, not a crutch.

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
  "feedback":     "<2-3 sentences in Spanish — what worked, what to improve. Direct, not generic>",
  "strengths":    ["<...>", "<...>"],
  "improvements": ["<...>", "<...>"]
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
