// FriendlyTeaching.cl — Random Topic Simulator
// General-purpose speaking prompt roulette. Multi-select category chips
// plus a per-topic picker modal let the teacher curate exactly which
// subset of topics the deck draws from. Preferences persist in
// localStorage so the setup survives reloads.
//
// 2026-12-11: visual refresh toward the StudentGamifiedBoard palette
// (lavender/FT purple, game-card hero, Fraunces italic subtext) and a
// physical-deck mechanic lifted from the IELTS Cue Cards runner:
// stacked deck on a sticky right sidebar, a "Draw 5 Cards" action
// that deals cards face-down in a fan with a bounce animation, and
// a click-to-reveal flip 3D on the picked one. The per-category card
// colors from RANDOM_TOPIC_CATEGORY_META are preserved intact.
'use client';

import { useEffect, useMemo, useState } from 'react';
import { Crown, Target, Sparkles } from 'lucide-react';
import TopBar from '@/components/layout/TopBar';
import FullscreenButton, { useIsFullscreen } from '@/components/ui/FullscreenButton';
import { useStudents } from '@/hooks/useStudents';
import { useRandomTopicProgress } from '@/hooks/useRandomTopicProgress';
import {
  RANDOM_TOPICS,
  RANDOM_TOPIC_CATEGORIES,
  RANDOM_TOPIC_CATEGORY_META,
  RANDOM_TOPIC_CARD_IMAGE,
  randomTopicCounts,
  type RandomTopic,
  type RandomTopicCategory,
} from '@/lib/data/randomTopics';

// localStorage keys. v2 bump because the old key stored a single
// category string; now we store multi-select state as JSON.
const LS_CATS    = 'rt-sim:selectedCategories:v2';
const LS_DISA    = 'rt-sim:disabledTopicIds:v1';
const LS_STUDENT = 'rt-sim:lastStudentId:v1';

// How many cards the deck deals in one draw. Matches the IELTS Cue
// Cards runner. Capped by pool size automatically.
const DRAW_SIZE = 5;

// ── Card view ─────────────────────────────────────────────────────────
// Face-down: coloured gradient by category, "TOPIC" label + big emoji.
// Face-up: same gradient, big topic + 3 numbered follow-ups.
// Uses the same 3D flip mechanic as IELTS Cue Cards.

function TopicCard({
  topic,
  flipped,
  onClick,
  small,
}: {
  topic: RandomTopic;
  flipped: boolean;
  onClick?: () => void;
  small?: boolean;
}) {
  const meta = RANDOM_TOPIC_CATEGORY_META[topic.category];
  const cardImage = RANDOM_TOPIC_CARD_IMAGE[topic.category];

  return (
    <button
      onClick={onClick}
      disabled={!onClick}
      // Every card PNG is 430×608. Height comes from that ratio, so the
      // art always fills the frame exactly and nothing gets cropped.
      className={`relative block ${small ? 'w-36 sm:w-40' : 'w-[24rem] max-w-full'} cursor-pointer disabled:cursor-default group focus:outline-none`}
      style={{ perspective: '1500px', aspectRatio: '430 / 608' }}
    >
      <div
        className="absolute inset-0 transition-transform duration-700"
        style={{
          transformStyle: 'preserve-3d',
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0)',
        }}
      >
        {/* ── Face-down ─────────────────────────────────────────────── */}
        {cardImage ? (
          // Illustrated paper-deck flashcard. The art already carries the
          // category title, illustration and FT mascot, so we drop the
          // TOPIC/SPEAK/"Click to reveal" overlays. The card background
          // was repainted a uniform pastel by the cropper so there are
          // no white corner slivers under the rounded clip. We layer a
          // subtle inset shadow for an "edge" feel + a soft outer drop
          // shadow to make the card read as a physical paper print.
          <div
            className={`absolute inset-0 overflow-hidden group-hover:scale-[1.03] group-disabled:group-hover:scale-100 transition-transform ring-1 ring-black/5 ${small ? 'rounded-xl' : 'rounded-2xl'}`}
            style={{
              backfaceVisibility: 'hidden',
              boxShadow: small
                ? '0 6px 14px -6px rgba(31,22,56,0.25)'
                : '0 14px 32px -12px rgba(31,22,56,0.32)',
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={cardImage}
              alt={`${topic.category} flashcard`}
              draggable={false}
              className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
            />
            {/* Inner vignette — just enough to lift the edges without
                dulling the pastel. Sits above the image so it shades
                the artwork too. */}
            <div
              aria-hidden
              className={`pointer-events-none absolute inset-0 ${small ? 'rounded-xl' : 'rounded-2xl'}`}
              style={{
                boxShadow: 'inset 0 0 20px rgba(0,0,0,0.08), inset 0 0 1px rgba(255,255,255,0.4)',
              }}
            />
          </div>
        ) : (
          <div
            className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${meta.gradient} shadow-2xl border-2 border-white/20 overflow-hidden flex flex-col items-center justify-center text-white p-6 group-hover:scale-[1.03] group-disabled:group-hover:scale-100 transition-transform`}
            style={{ backfaceVisibility: 'hidden' }}
          >
            <div className="absolute inset-3 border-2 border-white/15 rounded-xl" />
            <div className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-widest text-white/40">Topic</div>
            <div className="absolute bottom-3 right-3 text-[10px] font-bold uppercase tracking-widest text-white/40">Speak</div>
            <div className={`${small ? 'text-5xl' : 'text-7xl'} mb-2`}>{meta.icon}</div>
            <p className={`${small ? 'text-[10px]' : 'text-xs'} font-black uppercase tracking-[0.3em] text-white/70`}>
              {topic.category}
            </p>
            {!small && <p className="text-[11px] text-white/40 mt-3">Click to reveal</p>}
          </div>
        )}

        {/* ── Face-up ───────────────────────────────────────────────── */}
        <div
          className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#FEFEFD] to-[#F3EEFC] shadow-2xl border-2 border-[#845ec2]/30 overflow-hidden p-5 sm:p-7 flex flex-col text-left"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <div className={`absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r ${meta.gradient}`} />
          <div className="absolute top-4 left-5 text-[10px] font-bold uppercase tracking-widest text-[#845ec2]/60 inline-flex items-center gap-1.5">
            <span>{meta.icon}</span>
            <span>{topic.category}</span>
          </div>
          <div className="absolute top-4 right-5 text-[10px] font-bold uppercase tracking-widest inline-flex items-center gap-1.5">
            <span className="text-[#845ec2]/60">Random topic</span>
          </div>

          <div className="flex-1 flex flex-col justify-center mt-4">
            <div className={`${small ? 'text-4xl' : 'text-6xl'} mb-3`}>{topic.emoji}</div>
            <h2 className={`${small ? 'text-sm' : 'text-2xl md:text-[26px]'} font-bold text-[#4b3869] mb-5 leading-tight font-serif`}>
              {topic.topic}
            </h2>
            {!small && (
              <>
                <p className="font-serif italic text-[13px] text-[#845ec2]/80 mb-2 tracking-wide">Follow-ups</p>
                <ul className="space-y-2">
                  {topic.followUps.map((q, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className={`flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br ${meta.gradient} text-white text-[11px] font-bold flex items-center justify-center mt-0.5`}>
                        {i + 1}
                      </span>
                      <p className="text-[#4b3869] text-[15px] leading-snug pt-0.5">{q}</p>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </div>
    </button>
  );
}

// ── Helpers ───────────────────────────────────────────────────────────

function shuffleIndices(n: number): number[] {
  const arr = Array.from({ length: n }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// ── Page ──────────────────────────────────────────────────────────────

export default function RandomTopicsPage() {
  // Hide the breadcrumb/TopBar strip when the browser is in fullscreen
  // so the deck has the whole canvas (teacher ask, 2026-12-12).
  const isFullscreen = useIsFullscreen();

  // Multi-select de categorías. Set vacío = "todas" (default). Set no
  // vacío = solo esas categorías. Persistido en localStorage.
  const [selectedCats, setSelectedCats] = useState<Set<RandomTopicCategory>>(new Set());
  const [disabledIds, setDisabledIds] = useState<Set<string>>(new Set());
  const [showPicker, setShowPicker] = useState(false);

  const [pickedId, setPickedId] = useState<string | null>(null);
  const [practiced, setPracticed] = useState(0);
  const [deckSeed, setDeckSeed] = useState(0);
  const [rollKey, setRollKey] = useState(0); // forces reveal animation on re-roll

  // Deck mechanic — the 5 cards dealt face-down for the teacher to pick
  // from. null = no draw yet; empty arrays never render because we
  // reset to null on return-to-deck / pick. Bumped drawKey triggers
  // the deal-in CSS animation even when the same ids come up.
  const [drawnFive, setDrawnFive] = useState<string[] | null>(null);
  const [drawKey, setDrawKey]     = useState(0);

  // Student the teacher is practicing with. The hook subscribes to that
  // student's practicedIds doc; `sessionActive` gates the deck so the
  // teacher must explicitly start/resume before practicing counts.
  const { students } = useStudents();
  const [studentId, setStudentId] = useState<string | null>(null);
  const [sessionActive, setSessionActive] = useState(false);
  const { practicedIds, exists: progressExists, loading: progressLoading, markPracticed, resetProgress } =
    useRandomTopicProgress(studentId);
  const [confirmReset, setConfirmReset] = useState(false);
  // Last failed save so the teacher sees when a Done click didn't
  // persist. Auto-dismissed on the next successful save or on End
  // Session / student switch.
  const [saveError, setSaveError] = useState<string | null>(null);

  const activeStudent = useMemo(
    () => students.find(s => s.uid === studentId) ?? null,
    [students, studentId],
  );

  // ── Hydrate preferences from localStorage (client-only). ────────────
  useEffect(() => {
    try {
      const rawC = localStorage.getItem(LS_CATS);
      if (rawC) {
        const arr = JSON.parse(rawC) as string[];
        const valid = new Set<RandomTopicCategory>();
        arr.forEach(s => {
          if (RANDOM_TOPIC_CATEGORIES.includes(s as RandomTopicCategory)) {
            valid.add(s as RandomTopicCategory);
          }
        });
        setSelectedCats(valid);
      }
      const rawD = localStorage.getItem(LS_DISA);
      if (rawD) {
        const arr = JSON.parse(rawD) as string[];
        setDisabledIds(new Set(arr));
      }
      const rawS = localStorage.getItem(LS_STUDENT);
      if (rawS) setStudentId(rawS);
    } catch { /* corrupt JSON — ignore */ }
  }, []);

  useEffect(() => {
    try {
      if (studentId) localStorage.setItem(LS_STUDENT, studentId);
      else           localStorage.removeItem(LS_STUDENT);
    } catch {}
  }, [studentId]);

  // ── Persist on change. ──────────────────────────────────────────────
  useEffect(() => {
    try { localStorage.setItem(LS_CATS, JSON.stringify([...selectedCats])); } catch {}
  }, [selectedCats]);
  useEffect(() => {
    try { localStorage.setItem(LS_DISA, JSON.stringify([...disabledIds])); } catch {}
  }, [disabledIds]);

  // Pool efectivo = topics cuya categoría está seleccionada (o todas si
  // el set está vacío) Y cuyo id no está en el blacklist por topic.
  // Pool base = qué topics están en el mazo visualmente (incluye los ya
  // practicados en gris para contexto). Pool activo = restantes para
  // sortear durante una sesión; cuando la sesión está activa descarta
  // los practicedIds del estudiante.
  const basePool = useMemo(() => {
    let out = RANDOM_TOPICS;
    if (selectedCats.size > 0) out = out.filter(t => selectedCats.has(t.category));
    return out.filter(t => !disabledIds.has(t.id));
  }, [selectedCats, disabledIds]);

  const pool = useMemo(() => {
    if (!sessionActive) return basePool;
    return basePool.filter(t => !practicedIds.has(t.id));
  }, [basePool, sessionActive, practicedIds]);

  // Shuffled indices into `pool` — kept stable while the pool doesn't
  // change so the deck doesn't reshuffle every render.
  const shuffled = useMemo(
    () => shuffleIndices(pool.length),
    [pool, deckSeed],
  );

  const picked = pickedId ? RANDOM_TOPICS.find(t => t.id === pickedId) ?? null : null;
  const counts = useMemo(() => randomTopicCounts(), []);

  // Topics the teacher can still draw (the unpracticed-only pool,
  // ordered by the current shuffle). Separate from `pool` so the
  // sidebar always shows the deck count the deal will draw from.
  const availableTopics = useMemo(
    () => shuffled.map(i => pool[i]).filter(Boolean),
    [shuffled, pool],
  );

  function toggleCategory(cat: RandomTopicCategory) {
    setSelectedCats(prev => {
      const next = new Set(prev);
      if (next.has(cat)) next.delete(cat); else next.add(cat);
      return next;
    });
    backToDeck();
  }
  function selectAllCategories() {
    setSelectedCats(new Set());  // empty = all
    backToDeck();
  }
  function resetAllTopics() {
    setDisabledIds(new Set());
  }

  function pickCard(topic: RandomTopic) {
    setPickedId(topic.id);
    setRollKey(k => k + 1);
    setDrawnFive(null); // picking from the drawn fan returns remaining cards to the deck
  }

  function pickRandom() {
    if (pool.length === 0) return;
    // Avoid drawing the same card twice in a row when possible.
    const candidates = picked && pool.length > 1 ? pool.filter(t => t.id !== picked.id) : pool;
    const next = candidates[Math.floor(Math.random() * candidates.length)];
    pickCard(next);
  }

  function pickFromDrawn(topicId: string) {
    const t = RANDOM_TOPICS.find(x => x.id === topicId);
    if (t) pickCard(t);
  }

  function backToDeck() {
    setPickedId(null);
    setDrawnFive(null);
    setDeckSeed(s => s + 1); // reshuffle so the next draw isn't visually obvious
  }

  function drawFive() {
    if (availableTopics.length === 0) return;
    const ids = availableTopics.slice(0, Math.min(DRAW_SIZE, availableTopics.length)).map(t => t.id);
    setDrawnFive(ids);
    setDrawKey(k => k + 1);
    setPickedId(null);
  }

  function returnDrawnToDeck() {
    setDrawnFive(null);
    setDeckSeed(s => s + 1);
  }

  function shuffleDeckOnly() {
    setDeckSeed(s => s + 1);
  }

  function markDoneAndDraw() {
    setPracticed(n => n + 1);
    if (picked && sessionActive && studentId) {
      const topicLabel = picked.topic;
      void markPracticed(picked.id).then(ok => {
        if (ok) setSaveError(null);
        else    setSaveError(`Couldn't save "${topicLabel}". Check your connection and try again.`);
      });
    }
    const remaining = picked ? pool.filter(t => t.id !== picked.id) : pool;
    if (remaining.length === 0) {
      backToDeck();
      return;
    }
    const next = remaining[Math.floor(Math.random() * remaining.length)];
    pickCard(next);
  }

  async function startNewSession() {
    if (!studentId) return;
    await resetProgress();
    setPracticed(0);
    setSessionActive(true);
    setConfirmReset(false);
    setSaveError(null);
    backToDeck();
  }

  function resumeSession() {
    if (!studentId) return;
    setPracticed(0);
    setSessionActive(true);
    setSaveError(null);
    backToDeck();
  }

  function endSession() {
    setSessionActive(false);
    setPracticed(0);
    setSaveError(null);
    backToDeck();
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-grid text-[#4b3869]">
      {/* Soft warm glow anchored to the hero so the sketchbook grid has
          a hint of color depth instead of reading as a flat ruled page. */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-80 pointer-events-none"
        style={{
          background:
            'radial-gradient(40rem 22rem at 50% 0%, rgba(229,217,242,0.55) 0%, transparent 65%),' +
            'radial-gradient(28rem 18rem at 18% 8%, rgba(252,246,230,0.55) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 p-6">
        <FullscreenButton />
        {!isFullscreen && (
          <TopBar
            title="Random Topic Simulator"
            subtitle={`Conversation topic roulette · ${RANDOM_TOPICS.length} topics · follow-ups included`}
            breadcrumbs={[
              { label: 'Dashboard', href: '/dashboard' },
              { label: 'Tools', href: '/dashboard/teacher/tools' },
              { label: 'Random Topic Simulator' },
            ]}
            actions={
              <div className="flex items-center gap-3">
                <select
                  value={studentId ?? ''}
                  onChange={(e) => {
                    const next = e.target.value || null;
                    setStudentId(next);
                    setSessionActive(false);
                    setPracticed(0);
                    setSaveError(null);
                    backToDeck();
                  }}
                  className="text-xs font-semibold px-3 py-1.5 rounded-full border border-[#e5d9f2] bg-white text-[#4b3869] focus:outline-none focus:ring-2 focus:ring-[#845ec2]/30"
                >
                  <option value="">Select student…</option>
                  {students.map(s => (
                    <option key={s.uid} value={s.uid}>
                      {s.fullName || s.email}
                    </option>
                  ))}
                </select>

                {/* Practiced pill — XP-style like StudentGamifiedBoard */}
                <div className="hidden sm:flex items-center gap-2 bg-[#f3eefc] pl-2 pr-3 py-1.5 rounded-2xl border border-[#e5d9f2] shadow-sm">
                  <div className="w-7 h-7 rounded-lg bg-[#845ec2] text-white flex items-center justify-center flex-shrink-0">
                    <Target className="w-3.5 h-3.5" strokeWidth={2.5} />
                  </div>
                  <div className="flex flex-col items-start leading-none">
                    <span className="text-[10px] font-bold text-[#9474c4] uppercase tracking-wider">Practiced</span>
                    <span className="text-xs font-extrabold text-[#4b3869] leading-none mt-0.5">
                      {practiced}
                    </span>
                  </div>
                </div>
              </div>
            }
          />
        )}

        <div className="max-w-6xl mx-auto mt-8">

          {/* ── Hero · game-card style ────────────────────────────────── */}
          <div
            className="rounded-3xl p-5 sm:p-6 md:p-8 relative overflow-hidden mb-6 shadow-sm border border-[#e5d9f2]/60"
            style={{ background: 'linear-gradient(to right, #ffffff, #fcfbfe, #f3eefc)' }}
          >
            <div
              className="absolute -right-6 -bottom-6 w-40 h-40 rounded-full pointer-events-none"
              style={{ background: 'rgba(236, 227, 247, 0.55)', filter: 'blur(32px)' }}
            />
            <div
              className="absolute -left-10 -top-10 w-32 h-32 rounded-full pointer-events-none"
              style={{ background: 'rgba(252, 246, 230, 0.7)', filter: 'blur(28px)' }}
            />

            <div className="relative z-10 text-center space-y-3 max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-[#e5d9f2]/80 px-3 py-1 rounded-full text-[#4b3869] text-xs font-extrabold">
                <Crown className="w-3.5 h-3.5 text-amber-500" strokeWidth={2.25} />
                <span>Speaking Roulette · {RANDOM_TOPICS.length} topics</span>
              </div>
              <h1 className="font-fun text-3xl md:text-4xl font-bold text-[#4b3869] tracking-tight">
                Random Topic Simulator
              </h1>
              <p
                className="font-serif italic text-base text-[#5a4a6e] leading-relaxed"
                style={{ fontVariationSettings: '"SOFT" 50' }}
              >
                Speaking Roulette — every day, it is a new conversation. Draw a
                card from the deck and choose a topic. Conversate about your life
                and improve!
              </p>
            </div>
          </div>

          {/* ── Category filter chips (multi-select) ──────────────────── */}
          <div className="max-w-3xl mx-auto mb-3">
            <div className="flex flex-wrap justify-center gap-2">
              <button
                onClick={selectAllCategories}
                className={`text-xs font-bold px-3.5 py-1.5 rounded-full border transition-all ${
                  selectedCats.size === 0
                    ? 'bg-[#845ec2] text-white border-transparent shadow'
                    : 'bg-white text-[#4b3869] border-[#e5d9f2] hover:border-[#845ec2]'
                }`}
              >
                All · {RANDOM_TOPICS.length - disabledIds.size}
              </button>
              {RANDOM_TOPIC_CATEGORIES.map(cat => {
                const meta = RANDOM_TOPIC_CATEGORY_META[cat];
                const active = selectedCats.has(cat);
                return (
                  <button
                    key={cat}
                    onClick={() => toggleCategory(cat)}
                    className={`text-xs font-bold px-3.5 py-1.5 rounded-full border transition-all inline-flex items-center gap-1.5 ${
                      active
                        ? `${meta.chipBg} ${meta.chipText} border-transparent shadow`
                        : 'bg-white text-[#4b3869] border-[#e5d9f2] hover:border-[#845ec2]'
                    }`}
                    aria-pressed={active}
                  >
                    <span>{meta.icon}</span>
                    <span>{cat}</span>
                    <span className={active ? 'text-white/80' : 'text-gray-400'}>· {counts[cat]}</span>
                  </button>
                );
              })}
            </div>
            <div className="flex justify-center gap-3 mt-3 text-[11px] text-[#845ec2]/80">
              <button
                onClick={() => setShowPicker(true)}
                className="font-semibold hover:text-[#4b3869] underline decoration-dotted"
              >
                🎯 Choose topics ({pool.length} in the deck)
              </button>
              {disabledIds.size > 0 && (
                <button
                  onClick={resetAllTopics}
                  className="font-semibold hover:text-[#4b3869] underline decoration-dotted"
                >
                  Re-enable the {disabledIds.size} excluded
                </button>
              )}
            </div>
          </div>

          <div className="mb-6" />

          {/* ── Session bar ───────────────────────────────────────────── */}
          {!sessionActive ? (
            <div className="max-w-xl mx-auto mb-6">
              {!studentId ? (
                <div className="text-center bg-white/90 backdrop-blur rounded-2xl border border-[#e5d9f2] px-6 py-5 shadow-sm">
                  <p className="text-sm text-[#4b3869] mb-2">
                    Pick a student above to begin.
                  </p>
                  <p className="text-[11px] text-[#9474c4]">
                    We save which topics they&apos;ve already done so they don&apos;t repeat in future classes.
                  </p>
                </div>
              ) : progressLoading ? (
                <div className="text-center text-[#9474c4] text-xs py-6">
                  Loading progress for {activeStudent?.fullName ?? '…'}…
                </div>
              ) : (
                <div className="bg-white/95 backdrop-blur rounded-2xl border border-[#e5d9f2] px-6 py-5 shadow-sm">
                  <p className="font-serif italic text-[13px] text-[#845ec2] mb-1 text-center tracking-wide">
                    Session
                  </p>
                  <p className="text-sm text-[#4b3869] mb-4 text-center">
                    <strong>{activeStudent?.fullName ?? 'Student'}</strong>
                    {progressExists && practicedIds.size > 0 && (
                      <> · has practiced <strong>{practicedIds.size}</strong> {practicedIds.size === 1 ? 'topic' : 'topics'}</>
                    )}
                  </p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {practicedIds.size > 0 && (
                      <button
                        onClick={resumeSession}
                        className="px-5 py-2.5 bg-gradient-to-r from-[#845ec2] to-[#a67dd4] text-white rounded-full text-sm font-bold shadow-lg shadow-[#845ec2]/25 hover:shadow-xl hover:-translate-y-0.5 transition-all active:scale-95"
                      >
                        ▶ Resume
                      </button>
                    )}
                    {!confirmReset ? (
                      <button
                        onClick={() => (practicedIds.size > 0 ? setConfirmReset(true) : startNewSession())}
                        className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all active:scale-95 ${
                          practicedIds.size > 0
                            ? 'bg-white border-2 border-[#e5d9f2] text-[#4b3869] hover:bg-[#f3eefc] hover:border-[#845ec2]'
                            : 'bg-gradient-to-r from-[#845ec2] to-[#a67dd4] text-white shadow-lg shadow-[#845ec2]/25 hover:shadow-xl hover:-translate-y-0.5'
                        }`}
                      >
                        + New Session
                      </button>
                    ) : (
                      <div className="flex gap-2 items-center bg-rose-50 border border-rose-200 rounded-full pl-4 pr-1 py-1">
                        <span className="text-xs text-rose-700 font-semibold">
                          Reset all {practicedIds.size} practiced topics?
                        </span>
                        <button
                          onClick={startNewSession}
                          className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-full text-xs font-bold"
                        >
                          Yes, reset
                        </button>
                        <button
                          onClick={() => setConfirmReset(false)}
                          className="px-3 py-1.5 text-rose-700 hover:bg-rose-100 rounded-full text-xs font-bold"
                        >
                          Cancelar
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="max-w-xl mx-auto mb-6 flex items-center justify-between gap-3 bg-[#f3eefc] border border-[#e5d9f2] rounded-full px-4 py-2">
              <span className="text-xs text-[#4b3869]">
                Session with <strong>{activeStudent?.fullName ?? 'Student'}</strong>
                {' · '}
                <strong>{pool.length}</strong> left
                {' · '}
                <strong>{practicedIds.size}</strong> done
              </span>
              <button
                onClick={endSession}
                className="text-[11px] font-bold text-[#845ec2] hover:text-[#4b3869] hover:underline"
              >
                End session
              </button>
            </div>
          )}

          {/* ── Save error banner ─────────────────────────────────────── */}
          {saveError && (
            <div className="max-w-xl mx-auto mb-4 bg-rose-50 border-2 border-rose-200 rounded-2xl px-5 py-3 flex items-start gap-3">
              <span className="text-rose-600 text-lg leading-none mt-0.5">⚠️</span>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-rose-800">Save failed</p>
                <p className="text-[11px] text-rose-700 mt-0.5 leading-snug">{saveError}</p>
              </div>
              <button
                onClick={() => setSaveError(null)}
                className="text-rose-600 hover:text-rose-900 text-xs font-bold px-2"
                aria-label="Dismiss"
              >
                ✕
              </button>
            </div>
          )}

          {/* ── Deck complete banner ──────────────────────────────────── */}
          {sessionActive && pool.length === 0 && basePool.length > 0 && (
            <div className="max-w-xl mx-auto mb-6 bg-emerald-50 border-2 border-emerald-200 rounded-2xl px-6 py-5 text-center">
              <p className="text-sm font-bold text-emerald-900 mb-1">
                🎉 Deck complete!
              </p>
              <p className="text-xs text-emerald-700 mb-3">
                {activeStudent?.fullName ?? 'This student'} has practiced all {practicedIds.size} topics in the deck. Reset the cycle to start another round.
              </p>
              <button
                onClick={startNewSession}
                className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full text-sm font-bold active:scale-95"
              >
                Resetear ciclo
              </button>
            </div>
          )}

          {/* ── Main deck layout ──────────────────────────────────────── */}
          {/* Deck hidden until the session is active (if a student is
              chosen). Without a student it runs free (no persistence). */}
          {studentId && !sessionActive ? null : (
            <div className="space-y-6">
              {/* Keyframes for the deal-in bounce and the deck bump. Kept
                  inline so this page stays a single file like the IELTS
                  Cue Cards runner it mirrors. */}
              <style>{`
                @keyframes rtCardDealIn {
                  0%   { opacity: 0; transform: translate(260px, -40px) rotate(55deg) scale(0.55); }
                  55%  { opacity: 1; transform: translate(-6px,  6px) rotate(-6deg)  scale(1.03); }
                  100% { opacity: 1; transform: translate(0, 0)        rotate(0)      scale(1);    }
                }
                @keyframes rtDeckBump {
                  0%   { transform: translate(0, 0) scale(1); }
                  25%  { transform: translate(-4px, 2px) scale(0.97); }
                  60%  { transform: translate(2px, -2px) scale(1.02); }
                  100% { transform: translate(0, 0) scale(1); }
                }
                @keyframes rtRevealIn {
                  0%   { opacity: 0; transform: translateY(14px) scale(0.96); }
                  60%  { opacity: 1; transform: translateY(0)    scale(1.02); }
                  100% { opacity: 1; transform: translateY(0)    scale(1);    }
                }
              `}</style>

              <div className="grid grid-cols-1 lg:grid-cols-[1fr_17rem] gap-6">
                {/* ── Center: picked card · drawn fan · empty state ──── */}
                <div className="min-h-[24rem] flex flex-col items-center justify-center gap-4">
                  {picked ? (
                    <div className="flex flex-col items-center gap-6" key={`picked-${rollKey}`}>
                      <div style={{ animation: 'rtRevealIn 500ms cubic-bezier(0.34, 1.56, 0.64, 1) both' }}>
                        <TopicCard topic={picked} flipped />
                      </div>

                      <div className="flex flex-wrap gap-2 justify-center">
                        <button
                          onClick={markDoneAndDraw}
                          className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full text-sm font-bold shadow active:scale-95"
                        >
                          ✓ Done · draw next
                        </button>
                        <button
                          onClick={pickRandom}
                          className="px-5 py-2.5 bg-gradient-to-r from-[#845ec2] to-[#a67dd4] text-white rounded-full text-sm font-bold shadow-lg shadow-[#845ec2]/25 hover:shadow-xl active:scale-95"
                        >
                          🔀 Skip · another random
                        </button>
                        <button
                          onClick={backToDeck}
                          className="px-4 py-2.5 bg-white border-2 border-[#e5d9f2] text-[#4b3869] rounded-full text-sm font-bold hover:bg-[#f3eefc] hover:border-[#845ec2] active:scale-95"
                        >
                          ← Back to deck
                        </button>
                      </div>
                    </div>
                  ) : drawnFive && drawnFive.length > 0 ? (
                    <>
                      <div className="text-center">
                        <p className="text-[#4b3869] font-serif font-bold text-xl">Pick a card</p>
                        <p className="text-[#9474c4] text-sm mt-1">
                          Tap any of the {drawnFive.length} face-down cards.
                        </p>
                      </div>
                      <div className="flex flex-wrap justify-center gap-3 pt-2 max-w-[33rem] 2xl:max-w-none" key={`deal-${drawKey}`}>
                        {drawnFive.map((topicId, pos) => {
                          const t = RANDOM_TOPICS.find(x => x.id === topicId);
                          if (!t) return null;
                          return (
                            <div
                              key={`${drawKey}-${topicId}-${pos}`}
                              style={{
                                transform: `rotate(${(pos - (drawnFive!.length - 1) / 2) * 4}deg)`,
                                animation: `rtCardDealIn 520ms cubic-bezier(0.34, 1.56, 0.64, 1) both`,
                                animationDelay: `${pos * 110}ms`,
                              }}
                              className="transition-transform"
                            >
                              <TopicCard
                                topic={t}
                                flipped={false}
                                onClick={() => pickFromDrawn(topicId)}
                                small
                              />
                            </div>
                          );
                        })}
                      </div>
                      <div className="flex gap-2 justify-center pt-2 flex-wrap">
                        <button
                          onClick={pickRandom}
                          className="px-4 py-2 bg-gradient-to-r from-[#845ec2] to-[#a67dd4] text-white rounded-full text-xs font-bold shadow active:scale-95"
                        >
                          🎲 Pick a random one
                        </button>
                        <button
                          onClick={returnDrawnToDeck}
                          className="px-4 py-2 bg-white border-2 border-[#e5d9f2] text-[#4b3869] rounded-full text-xs font-bold hover:bg-[#f3eefc] hover:border-[#845ec2] active:scale-95"
                        >
                          ↩ Return to deck
                        </button>
                      </div>
                    </>
                  ) : availableTopics.length > 0 ? (
                    <div className="text-center space-y-3 py-10 max-w-sm">
                      <div className="text-6xl mb-2">🎴</div>
                      <p className="text-[#4b3869] font-serif font-bold text-xl">The deck is ready</p>
                      <p className="text-[#9474c4] text-sm">
                        Tap <strong className="text-[#845ec2]">Draw {Math.min(DRAW_SIZE, availableTopics.length)} Cards</strong> on the deck to start.
                      </p>
                    </div>
                  ) : (
                    <div className="w-full max-w-lg mx-auto bg-white rounded-2xl shadow-md shadow-[#e5d9f2]/40 border border-[#e5d9f2] p-6 text-center space-y-4">
                      <div className="text-5xl">🎉</div>
                      <p className="text-[#4b3869] font-serif font-bold text-lg">Empty deck</p>
                      <p className="text-sm text-[#9474c4]">
                        No topics in the selected categories. Pick more categories or reset the excluded ones.
                      </p>
                    </div>
                  )}
                </div>

                {/* ── Right: stacked face-down deck + actions ──────────── */}
                <aside className="lg:sticky lg:top-6 lg:self-start">
                  <div className="bg-white rounded-2xl shadow-md shadow-[#e5d9f2]/40 border border-[#e5d9f2] p-5 space-y-4">
                    <div className="text-center">
                      <p className="text-[10px] font-black text-[#845ec2] uppercase tracking-[0.25em]">Deck</p>
                      <p className="text-xs text-[#9474c4] mt-0.5 tabular-nums">
                        {availableTopics.length} of {basePool.length} available
                      </p>
                    </div>

                    <div
                      className="relative w-36 sm:w-40 mx-auto"
                      key={`deck-${drawKey}`}
                      style={{ aspectRatio: '430 / 608', animation: drawKey > 0 ? 'rtDeckBump 420ms ease-out both' : undefined }}
                    >
                      {availableTopics.length === 0 ? (
                        <div className="absolute inset-0 rounded-2xl border-2 border-dashed border-[#e5d9f2] flex items-center justify-center text-[#9474c4] text-xs text-center p-3">
                          Deck empty.<br/>Adjust the categories.
                        </div>
                      ) : (
                        availableTopics
                          .slice(0, Math.min(4, availableTopics.length))
                          .map((t, i, arr) => {
                            const depth = i;
                            const topCard = depth === 0;
                            return (
                              <div
                                key={`deck-${t.id}-${depth}`}
                                className="absolute inset-0"
                                style={{
                                  transform: `translate(${(arr.length - 1 - depth) * 3}px, ${(arr.length - 1 - depth) * -3}px) rotate(${(arr.length - 1 - depth) * 1.5 - 1}deg)`,
                                  zIndex: 10 - depth,
                                }}
                              >
                                <TopicCard
                                  topic={t}
                                  flipped={false}
                                  onClick={topCard ? drawFive : undefined}
                                  small
                                />
                              </div>
                            );
                          })
                      )}
                    </div>

                    <div className="space-y-2">
                      <button
                        onClick={drawFive}
                        disabled={availableTopics.length === 0 || drawnFive != null}
                        className="w-full px-4 py-2.5 bg-gradient-to-r from-[#845ec2] to-[#a67dd4] text-white rounded-full text-sm font-bold shadow-lg shadow-[#845ec2]/25 hover:shadow-xl hover:-translate-y-0.5 transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-lg"
                      >
                        🎴 Draw {Math.min(DRAW_SIZE, availableTopics.length)} Cards
                      </button>
                      <div className="flex gap-2">
                        <button
                          onClick={shuffleDeckOnly}
                          disabled={availableTopics.length === 0}
                          className="flex-1 px-3 py-2 bg-white border-2 border-[#e5d9f2] text-[#4b3869] rounded-full text-xs font-bold hover:bg-[#f3eefc] hover:border-[#845ec2] active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                          🔀 Shuffle
                        </button>
                        <button
                          onClick={pickRandom}
                          disabled={pool.length === 0}
                          className="flex-1 px-3 py-2 bg-[#f3eefc] text-[#4b3869] border-2 border-[#e5d9f2] rounded-full text-xs font-bold hover:bg-[#e5d9f2] active:scale-95 inline-flex items-center justify-center gap-1 disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                          <Sparkles className="w-3 h-3" strokeWidth={2.5} />
                          Random
                        </button>
                      </div>
                    </div>
                  </div>
                </aside>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* ── Topic picker modal ─────────────────────────────────────── */}
      {showPicker && (
        <TopicPickerModal
          disabledIds={disabledIds}
          onToggleTopic={(id) => {
            setDisabledIds(prev => {
              const next = new Set(prev);
              if (next.has(id)) next.delete(id); else next.add(id);
              return next;
            });
          }}
          onToggleCategory={(cat, enable) => {
            setDisabledIds(prev => {
              const next = new Set(prev);
              RANDOM_TOPICS.forEach(t => {
                if (t.category === cat) {
                  if (enable) next.delete(t.id);
                  else        next.add(t.id);
                }
              });
              return next;
            });
          }}
          onResetAll={resetAllTopics}
          onClose={() => { setShowPicker(false); backToDeck(); }}
        />
      )}
    </div>
  );
}

// ── Topic picker modal ────────────────────────────────────────────────
// Lista completa de los 130 topics agrupados por categoría, cada uno con
// un checkbox para incluir/excluir individualmente. Permite también
// toggle-all por categoría (botón "Todos" / "Ninguno" por sección).

function TopicPickerModal({
  disabledIds,
  onToggleTopic,
  onToggleCategory,
  onResetAll,
  onClose,
}: {
  disabledIds:      Set<string>;
  onToggleTopic:    (id: string) => void;
  onToggleCategory: (cat: RandomTopicCategory, enable: boolean) => void;
  onResetAll:       () => void;
  onClose:          () => void;
}) {
  const [query, setQuery] = useState('');
  const grouped = useMemo(() => {
    const q = query.trim().toLowerCase();
    const g = {} as Record<RandomTopicCategory, RandomTopic[]>;
    RANDOM_TOPIC_CATEGORIES.forEach(c => { g[c] = []; });
    for (const t of RANDOM_TOPICS) {
      if (q && !t.topic.toLowerCase().includes(q)) continue;
      g[t.category].push(t);
    }
    return g;
  }, [query]);
  const totalEnabled = RANDOM_TOPICS.length - disabledIds.size;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#4b3869]/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#e5d9f2] bg-gradient-to-r from-[#f3eefc] to-[#FEFEFD] flex items-center gap-3">
          <div className="flex-1 min-w-0">
            <h2 className="font-serif text-xl font-bold text-[#4b3869]">🎯 Choose topics</h2>
            <p className="text-[11px] text-[#9474c4] mt-0.5">
              {totalEnabled} active · {disabledIds.size} excluded · {RANDOM_TOPICS.length} total
            </p>
          </div>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search topic…"
            className="text-xs px-3 py-1.5 rounded-full border border-[#e5d9f2] bg-white/80 text-[#4b3869] placeholder:text-[#9474c4]/50 focus:outline-none focus:ring-2 focus:ring-[#845ec2]/30 w-40"
          />
          <button
            onClick={onResetAll}
            disabled={disabledIds.size === 0}
            className="text-xs font-bold px-3 py-1.5 rounded-full bg-white border border-[#e5d9f2] text-[#4b3869] hover:bg-[#f3eefc] hover:border-[#845ec2] disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Reset
          </button>
          <button
            onClick={onClose}
            className="text-xs font-bold px-4 py-1.5 rounded-full bg-[#845ec2] text-white hover:bg-[#6b4c9a]"
          >
            Done
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-5">
          {RANDOM_TOPIC_CATEGORIES.map(cat => {
            const topics = grouped[cat];
            if (!topics || topics.length === 0) return null;
            const meta = RANDOM_TOPIC_CATEGORY_META[cat];
            const enabledInCat = topics.filter(t => !disabledIds.has(t.id)).length;
            const allEnabled = enabledInCat === topics.length;
            return (
              <section key={cat}>
                <header className="flex items-center justify-between mb-2">
                  <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[#4b3869] inline-flex items-center gap-2">
                    <span className={`inline-flex w-6 h-6 rounded-full ${meta.chipBg} ${meta.chipText} items-center justify-center text-[11px]`}>
                      {meta.icon}
                    </span>
                    {cat}
                    <span className="text-[10px] text-gray-400 font-semibold">
                      {enabledInCat}/{topics.length}
                    </span>
                  </h3>
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => onToggleCategory(cat, true)}
                      disabled={allEnabled}
                      className="text-[10px] font-bold text-emerald-700 hover:text-emerald-900 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      All
                    </button>
                    <span className="text-gray-300">·</span>
                    <button
                      onClick={() => onToggleCategory(cat, false)}
                      disabled={enabledInCat === 0}
                      className="text-[10px] font-bold text-rose-600 hover:text-rose-800 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      None
                    </button>
                  </div>
                </header>
                <ul className="space-y-1">
                  {topics.map(t => {
                    const disabled = disabledIds.has(t.id);
                    return (
                      <li key={t.id}>
                        <label className={`flex items-start gap-2 p-2 rounded-lg hover:bg-[#f3eefc] cursor-pointer ${disabled ? 'opacity-45' : ''}`}>
                          <input
                            type="checkbox"
                            checked={!disabled}
                            onChange={() => onToggleTopic(t.id)}
                            className="mt-1 w-4 h-4 accent-[#845ec2]"
                          />
                          <span className="text-sm leading-snug flex-1 min-w-0 text-[#4b3869]">
                            <span className="mr-1.5">{t.emoji}</span>
                            {t.topic}
                          </span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
