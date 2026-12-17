// FriendlyTeaching.cl — Maze Arcade
//
// A ninja-cat navigates a maze and avoids patrolling skeletons to
// reach one of four answer tiles (the four map corners). Picking the
// correct tile = right answer, moves to the next question. Wrong tile
// or skeleton hit = -1 life. Three lives, eight questions, three
// difficulty tiers.
//
// Content comes from the shared adapter so a new source (TOEFL,
// Friendlistenings quiz, etc.) only touches contentAdapter.ts.

'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Heart, Target, Sparkles, Trophy, RotateCcw, Maximize2, Minimize2, ChevronUp, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { auth } from '@/lib/firebase/config';
import { onAuthStateChanged } from 'firebase/auth';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';

import { PRACTICE_UNITS } from '@/lib/data/practice/general-english';
import { VOCAB_POOLS, POOL_IDS } from '@/lib/data/vocab';
import { awardBonusXp } from '@/lib/gamification/awardBonusXp';
import { buildArcadeQuestions } from '@/lib/arcade/contentAdapter';
import { generateMaze, canMove, moved, skeletonStep, catTouchesSkeleton, catOnAnswerTile, type Maze, type Pos } from '@/lib/arcade/maze';
import { ARCADE_GRID, type ArcadeDifficulty, type ArcadeSource, type ArcadeQuestion } from '@/types/arcade';

const QUESTIONS_PER_RUN = 8;
const STARTING_LIVES = 3;
const SKELETON_STEP_MS = 820;

// ─── Entry point ─────────────────────────────────────────────────

type Phase = 'setup' | 'playing' | 'answering' | 'won' | 'lost';

export default function ArcadePage() {
  const [uid, setUid] = useState<string>(() => auth.currentUser?.uid ?? '');
  useEffect(() => onAuthStateChanged(auth, (u) => setUid(u?.uid ?? '')), []);

  const [phase, setPhase] = useState<Phase>('setup');
  const [source, setSource] = useState<ArcadeSource | null>(null);
  const [difficulty, setDifficulty] = useState<ArcadeDifficulty>('medium');
  const [questions, setQuestions] = useState<ArcadeQuestion[]>([]);

  function startGame(src: ArcadeSource, diff: ArcadeDifficulty) {
    const qs = buildArcadeQuestions(src, QUESTIONS_PER_RUN);
    if (!qs.length) {
      alert('No questions found for that source. Pick a different level or deck.');
      return;
    }
    setSource(src);
    setDifficulty(diff);
    setQuestions(qs);
    setPhase('playing');
  }

  function resetToSetup() {
    setPhase('setup');
    setSource(null);
    setQuestions([]);
  }

  if (!uid) {
    return (
      <Shell>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="w-full max-w-sm bg-white rounded-3xl shadow-md border border-[#E8D5F0] p-8 text-center">
            <h1 className="font-fun text-2xl font-bold text-[#4b3869] mb-2">Sign in to play</h1>
            <Link href="/dashboard/student" className="inline-block mt-4 px-5 py-2.5 rounded-full text-sm font-bold text-white bg-gradient-to-r from-[#5A3D7A] to-[#9B7CB8]">Back</Link>
          </div>
        </div>
      </Shell>
    );
  }

  const playing = phase === 'playing' || phase === 'answering';
  return (
    <Shell wide={playing}>
      {phase === 'setup' && <SetupScreen onStart={startGame} />}
      {(phase === 'playing' || phase === 'answering' || phase === 'won' || phase === 'lost') && source && (
        <GameRunner
          uid={uid}
          source={source}
          difficulty={difficulty}
          questions={questions}
          phase={phase}
          setPhase={setPhase}
          onPlayAgain={resetToSetup}
        />
      )}
    </Shell>
  );
}

// ─── Shell ────────────────────────────────────────────────────────

function Shell({ children, wide = false }: { children: React.ReactNode; wide?: boolean }) {
  // Setup/end screens stay at max-w-5xl (readable form chrome).
  // Gameplay goes to max-w-screen-2xl so the maze can use the whole
  // display — the renderer scales via viewBox + container bounds.
  return (
    <div className="min-h-screen bg-grid">
      <div className={`${wide ? 'max-w-screen-2xl' : 'max-w-5xl'} mx-auto px-3 md:px-6 py-4 md:py-6`}>
        <div className="mb-3">
          <Link href="/dashboard/student" className="inline-flex items-center gap-1.5 text-sm text-[#5A3D7A]/80 hover:text-[#4A2060] font-semibold">
            <ArrowLeft className="w-3.5 h-3.5" /> Dashboard
          </Link>
        </div>
        {children}
      </div>
    </div>
  );
}

// ─── Setup screen ─────────────────────────────────────────────────

function SetupScreen({ onStart }: { onStart: (src: ArcadeSource, diff: ArcadeDifficulty) => void }) {
  const [kind, setKind] = useState<'daily-practice-level' | 'daily-practice-unit' | 'vocab-review'>('daily-practice-level');
  const [level, setLevel] = useState<string>('A2');
  const [unitId, setUnitId] = useState<string>('');
  const [poolId, setPoolId] = useState<string>('general-english');
  const [vocabLevel, setVocabLevel] = useState<string>('A2');
  const [difficulty, setDifficulty] = useState<ArcadeDifficulty>('medium');

  const levels = useMemo(() => Array.from(new Set(PRACTICE_UNITS.map((u) => u.level))).sort(), []);
  const unitsAtLevel = useMemo(() => PRACTICE_UNITS.filter((u) => u.level === level), [level]);

  useEffect(() => {
    if (kind === 'daily-practice-unit' && !unitId && unitsAtLevel[0]) setUnitId(unitsAtLevel[0].id);
  }, [kind, unitId, unitsAtLevel]);

  function handleStart() {
    let src: ArcadeSource;
    if (kind === 'daily-practice-level')     src = { kind, level };
    else if (kind === 'daily-practice-unit') src = { kind, unitId: unitId || unitsAtLevel[0]?.id || '' };
    else                                     src = { kind: 'vocab-review', poolId, cefrLevel: vocabLevel };
    onStart(src, difficulty);
  }

  return (
    <>
      <HeroCard
        title="Maze Arcade"
        subtitle="Help the ninja-cat escape the skeletons and reach the correct answer. Three lives, eight questions, one brain."
        emoji="🥷🐱"
      />

      <div className="bg-white rounded-3xl shadow-md border border-[#E8D5F0] p-5 md:p-7 space-y-5">
        <section>
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#845ec2] mb-2">1 · Content source</div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            <SourceChip label="Daily Practice · level" active={kind === 'daily-practice-level'} onClick={() => setKind('daily-practice-level')} />
            <SourceChip label="Daily Practice · unit"  active={kind === 'daily-practice-unit'}  onClick={() => setKind('daily-practice-unit')} />
            <SourceChip label="Vocab deck"             active={kind === 'vocab-review'}         onClick={() => setKind('vocab-review')} />
          </div>
        </section>

        {kind === 'daily-practice-level' && (
          <section>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#845ec2] mb-2">CEFR level</div>
            <div className="flex flex-wrap gap-2">
              {levels.map((lvl) => (
                <LevelChip key={lvl} label={lvl} active={level === lvl} onClick={() => setLevel(lvl)} />
              ))}
            </div>
          </section>
        )}

        {kind === 'daily-practice-unit' && (
          <section>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#845ec2] mb-2">Pick a unit</div>
            <div className="flex flex-wrap gap-2 mb-3">
              {levels.map((lvl) => (
                <LevelChip key={lvl} label={lvl} active={level === lvl} onClick={() => { setLevel(lvl); setUnitId(''); }} />
              ))}
            </div>
            <select value={unitId} onChange={(e) => setUnitId(e.target.value)} className="w-full text-sm px-3 py-2 rounded-xl border-2 border-[#E8D5F0] bg-white text-[#4b3869] focus:outline-none focus:border-[#845ec2]">
              {unitsAtLevel.map((u) => <option key={u.id} value={u.id}>{u.title}</option>)}
            </select>
          </section>
        )}

        {kind === 'vocab-review' && (
          <>
            <section>
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#845ec2] mb-2">Vocab deck</div>
              <div className="flex flex-wrap gap-2">
                {POOL_IDS.map((pid) => (
                  <LevelChip key={pid} label={VOCAB_POOLS[pid].label} active={poolId === pid} onClick={() => setPoolId(pid)} />
                ))}
              </div>
            </section>
            {poolId === 'general-english' && (
              <section>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#845ec2] mb-2">Deck level</div>
                <div className="flex flex-wrap gap-2">
                  {['A2', 'B1', 'B2'].map((lvl) => (
                    <LevelChip key={lvl} label={lvl} active={vocabLevel === lvl} onClick={() => setVocabLevel(lvl)} />
                  ))}
                </div>
              </section>
            )}
          </>
        )}

        <section>
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#845ec2] mb-2">2 · Maze size</div>
          <div className="grid grid-cols-3 gap-2">
            {(['small', 'medium', 'large'] as ArcadeDifficulty[]).map((d) => {
              const spec = ARCADE_GRID[d];
              return (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDifficulty(d)}
                  className="rounded-2xl px-3 py-3 text-center border-2 transition-all"
                  style={{
                    background:   difficulty === d ? '#F3E9FC' : '#FFFDF5',
                    borderColor:  difficulty === d ? '#845EC2' : '#E8D5F0',
                    color:        '#4b3869',
                  }}
                >
                  <div className="font-fun font-bold text-base capitalize">{d}</div>
                  <div className="text-[11px] text-[#7A7387] mt-1">{spec.cols}×{spec.rows} · {spec.skeletons} skeletons</div>
                </button>
              );
            })}
          </div>
        </section>

        <button
          type="button"
          onClick={handleStart}
          className="btn-game w-full py-4 font-fun font-bold rounded-2xl text-sm uppercase tracking-wider text-white"
          style={{ backgroundColor: '#E87BAD', borderBottomColor: '#B85181' }}
        >
          Start the run →
        </button>
      </div>
    </>
  );
}

function SourceChip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-xl px-3 py-2 text-xs font-bold border-2 transition-all"
      style={{
        background:  active ? '#845EC2' : '#FFFDF5',
        color:       active ? 'white'   : '#4b3869',
        borderColor: active ? '#845EC2' : '#E8D5F0',
      }}
    >
      {label}
    </button>
  );
}

function LevelChip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="text-xs font-extrabold px-3 py-1.5 rounded-full border-2 transition-all"
      style={{
        background:  active ? '#845EC2' : '#FFFDF5',
        color:       active ? 'white'   : '#4b3869',
        borderColor: active ? '#845EC2' : '#E8D5F0',
      }}
    >
      {label}
    </button>
  );
}

function HeroCard({ title, subtitle, emoji }: { title: string; subtitle: string; emoji: string }) {
  return (
    <div
      className="rounded-3xl p-5 md:p-7 relative overflow-hidden mb-5 shadow-md border border-white/30 text-white"
      style={{ background: 'linear-gradient(135deg, #2D1B4E 0%, #5A3D7A 55%, #E87BAD 120%)' }}
    >
      <div className="absolute -right-10 -bottom-10 w-48 h-48 rounded-full pointer-events-none" style={{ background: 'rgba(255,255,255,0.18)', filter: 'blur(32px)' }} />
      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-2xl md:text-3xl">{emoji}</span>
          <h1 className="font-fun text-2xl md:text-3xl font-bold">{title}</h1>
        </div>
        <p className="font-serif italic text-sm md:text-base opacity-90">{subtitle}</p>
      </div>
    </div>
  );
}

// ─── Game runner ──────────────────────────────────────────────────

function GameRunner({ uid, source, difficulty, questions, phase, setPhase, onPlayAgain }: {
  uid: string;
  source: ArcadeSource;
  difficulty: ArcadeDifficulty;
  questions: ArcadeQuestion[];
  phase: Phase;
  setPhase: (p: Phase) => void;
  onPlayAgain: () => void;
}) {
  const [maze, setMaze] = useState<Maze>(() => generateMaze(difficulty));
  const [qIdx, setQIdx] = useState(0);
  const [lives, setLives] = useState(STARTING_LIVES);
  const [correctCount, setCorrectCount] = useState(0);
  const [skeletonHits, setSkeletonHits] = useState(0);
  const [startedAt] = useState(() => new Date().toISOString());
  const [feedback, setFeedback] = useState<'right' | 'wrong' | null>(null);
  // Facing direction + a monotonically-increasing move tick drive the
  // sprite's squash-stretch keyframe: the renderer flips the cat left
  // when facing: 'left', and retriggers the one-shot "hop" animation
  // every time moveTick changes.
  const [facing, setFacing] = useState<'left' | 'right'>('right');
  const [moveTick, setMoveTick] = useState(0);
  const savedRef = useRef(false);

  const currentQuestion = questions[qIdx];

  // Reset the maze between questions (but keep lives + score across a run)
  const nextQuestion = useCallback(() => {
    setQIdx((i) => i + 1);
    setMaze(generateMaze(difficulty));
    setFeedback(null);
    setPhase('playing');
  }, [difficulty, setPhase]);

  // Skeleton tick
  useEffect(() => {
    if (phase !== 'playing') return;
    const id = window.setInterval(() => {
      setMaze((m) => {
        const next = m.skeletons.map((s) => skeletonStep(m, s));
        const nextMaze = { ...m, skeletons: next };
        if (catTouchesSkeleton(m.cat, next)) {
          setLives((l) => Math.max(0, l - 1));
          setSkeletonHits((h) => h + 1);
          setFeedback('wrong');
          setPhase('answering'); // freeze the field
          window.setTimeout(nextQuestion, 900);
        }
        return nextMaze;
      });
    }, SKELETON_STEP_MS);
    return () => window.clearInterval(id);
  }, [phase, nextQuestion, setPhase]);

  // Single move handler — shared by keyboard, swipe and on-screen
  // d-pad. useCallback keeps the ref stable so the touch/keyboard
  // effects don't re-attach on every render.
  const handleMove = useCallback((dir: 'top' | 'right' | 'bottom' | 'left') => {
    if (phase !== 'playing') return;
    if (!currentQuestion) return;
    if (dir === 'left')  setFacing('left');
    else if (dir === 'right') setFacing('right');
    setMoveTick((t) => t + 1);
    setMaze((m) => {
      if (!canMove(m, m.cat, dir)) return m;
      const newCat = moved(m.cat, dir);
      const nextMaze = { ...m, cat: newCat };
      if (catTouchesSkeleton(newCat, m.skeletons)) {
        setLives((l) => Math.max(0, l - 1));
        setSkeletonHits((h) => h + 1);
        setFeedback('wrong');
        setPhase('answering');
        window.setTimeout(nextQuestion, 900);
        return nextMaze;
      }
      const picked = catOnAnswerTile(newCat, m.answerTiles);
      if (picked !== null) {
        const isRight = picked === currentQuestion.correctIdx;
        if (isRight) {
          setCorrectCount((c) => c + 1);
          setFeedback('right');
          void awardBonusXp(uid, 3);
        } else {
          setLives((l) => Math.max(0, l - 1));
          setFeedback('wrong');
        }
        setPhase('answering');
        window.setTimeout(nextQuestion, 1100);
      }
      return nextMaze;
    });
  }, [phase, currentQuestion, nextQuestion, setPhase, uid]);

  // Keyboard controls
  useEffect(() => {
    if (phase !== 'playing') return;
    function onKey(e: KeyboardEvent) {
      let dir: 'top' | 'right' | 'bottom' | 'left' | null = null;
      if (e.key === 'ArrowUp'    || e.key === 'w') dir = 'top';
      if (e.key === 'ArrowDown'  || e.key === 's') dir = 'bottom';
      if (e.key === 'ArrowLeft'  || e.key === 'a') dir = 'left';
      if (e.key === 'ArrowRight' || e.key === 'd') dir = 'right';
      if (!dir) return;
      e.preventDefault();
      handleMove(dir);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, handleMove]);

  // Game-over conditions
  useEffect(() => {
    if (lives <= 0 && phase !== 'lost') setPhase('lost');
    else if (qIdx >= questions.length && phase !== 'won') setPhase('won');
  }, [lives, qIdx, questions.length, phase, setPhase]);

  // Persist on game end
  useEffect(() => {
    if ((phase !== 'won' && phase !== 'lost') || savedRef.current) return;
    savedRef.current = true;
    const xpAwarded = correctCount * 3 + (phase === 'won' ? 10 : 0);
    if (phase === 'won') void awardBonusXp(uid, 10); // win bonus
    void addDoc(collection(db, 'arcadeSessions', uid, 'sessions'), {
      difficulty,
      source,
      startedAt,
      finishedAt:    new Date().toISOString(),
      outcome:       phase,
      questionsAsked: qIdx,
      questionsRight: correctCount,
      livesUsed:      STARTING_LIVES - lives,
      skeletonHits,
      xpAwarded,
      createdAt:     serverTimestamp(),
    }).catch((err: Error) => console.warn('[arcade] session save failed:', err.message));
  }, [phase, uid, difficulty, source, startedAt, qIdx, correctCount, lives, skeletonHits]);

  if (phase === 'won' || phase === 'lost') {
    return <EndScreen outcome={phase} correctCount={correctCount} total={questions.length} onPlayAgain={onPlayAgain} />;
  }

  return (
    <>
      {currentQuestion && (
        <MazeStage
          maze={maze}
          question={currentQuestion}
          facing={facing}
          moveTick={moveTick}
          lives={lives}
          qIdx={qIdx}
          total={questions.length}
          correctCount={correctCount}
          feedback={feedback}
          onMove={handleMove}
        />
      )}

      <p className="text-center text-[11px] text-[#7A7387] mt-3">
        <span className="hidden sm:inline">Move with arrow keys or WASD, or swipe on the maze.</span>
        <span className="sm:hidden">Swipe inside the maze — or use the arrows below.</span>
        {' '}Pick up the right answer tile. Skeletons chase on tick.
      </p>
    </>
  );
}

// ─── Maze stage — responsive container + fullscreen toggle ─────────
//
// Wraps the HUD, question banner AND renderer in a single div that can
// be fullscreen'd. HUD and question banner live inside this wrapper so
// they stay visible when requestFullscreen fires — otherwise only the
// maze would show and the student would lose the prompt.

function MazeStage({
  maze, question, facing, moveTick, lives, qIdx, total, correctCount, feedback, onMove,
}: {
  maze: Maze;
  question: ArcadeQuestion;
  facing: 'left' | 'right';
  moveTick: number;
  lives: number;
  qIdx: number;
  total: number;
  correctCount: number;
  feedback: 'right' | 'wrong' | null;
  onMove: (dir: 'top' | 'right' | 'bottom' | 'left') => void;
}) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [isFs, setIsFs] = useState(false);
  // Swipe detection — threshold in px for a gesture to count.
  // Anything smaller is treated as a tap (ignored). We lock the
  // dominant axis once per gesture so a diagonal doesn't fire two
  // directions at once.
  const SWIPE_MIN = 30;
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    function onFsChange() {
      setIsFs(document.fullscreenElement === stageRef.current);
    }
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  function onTouchStart(e: React.TouchEvent) {
    const t = e.touches[0];
    if (!t) return;
    touchStart.current = { x: t.clientX, y: t.clientY };
  }
  function onTouchEnd(e: React.TouchEvent) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const t = e.changedTouches[0];
    if (!t) return;
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    const ax = Math.abs(dx);
    const ay = Math.abs(dy);
    if (Math.max(ax, ay) < SWIPE_MIN) return;      // tap, not a swipe
    if (ax > ay) onMove(dx > 0 ? 'right' : 'left');
    else         onMove(dy > 0 ? 'bottom' : 'top');
  }

  function toggleFs() {
    const el = stageRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => undefined);
    } else {
      void el.requestFullscreen().catch(() => undefined);
    }
  }

  return (
    <div
      ref={stageRef}
      className="relative rounded-3xl bg-grid flex flex-col"
      style={{
        // Fill the available vertical space. dvh beats vh on mobile
        // browsers whose URL bar hides/shows.
        minHeight: isFs ? '100dvh' : 'min(78dvh, 880px)',
        padding: isFs ? '16px 24px 24px' : '12px',
      }}
    >
      {/* Fullscreen toggle sits at the top-right of the stage so it
          travels into fullscreen along with it. */}
      <button
        type="button"
        onClick={toggleFs}
        aria-label={isFs ? 'Exit fullscreen' : 'Enter fullscreen'}
        title={isFs ? 'Exit fullscreen' : 'Fullscreen'}
        className="absolute top-3 right-3 z-20 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white text-[#5A3D7A] border-2 border-[#E8D5F0] shadow-md hover:bg-[#F3E9FC] transition-colors"
      >
        {isFs ? <Minimize2 className="w-4 h-4" strokeWidth={2.5} /> : <Maximize2 className="w-4 h-4" strokeWidth={2.5} />}
      </button>

      {/* HUD and question banner live INSIDE the stage so fullscreen
          shows them too. HUD is the thin row on top; question is the
          FT-branded hero banner below it. */}
      <HudBar lives={lives} qIdx={qIdx} total={total} correctCount={correctCount} />
      <QuestionBar q={question} feedback={feedback} />

      {/* Maze canvas — flex-1 so it eats the remaining vertical space
          and lets the SVG fill its slot via viewBox. Touch handlers
          here capture swipe gestures on mobile; `touchAction: 'none'`
          disables the browser's own pull-to-refresh / horizontal
          navigation while the student is playing. */}
      <div
        className="flex-1 min-h-0 rounded-3xl shadow-md border-2 border-[#E8D5F0] overflow-hidden p-2 md:p-3 bg-white"
        style={{ touchAction: 'none' }}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <MazeRenderer maze={maze} question={question} facing={facing} moveTick={moveTick} />
      </div>

      {/* On-screen D-Pad for mobile. Shown on narrow screens only;
          desktop keeps relying on arrow keys / WASD + swipe, which
          are enough. Buttons are chunky (56×56 target area) so they
          work with a thumb without accidental taps. */}
      <DPad className="sm:hidden mt-3" onMove={onMove} />

      {/* Options legend — the corner tiles only show the letter now;
          this panel carries the full option text in a comfortable size
          so long options can't ever get truncated. Grid wraps 2×2 on
          narrow screens, 4-across on tablet+. */}
      <OptionsLegend options={question.options} />
    </div>
  );
}

// ─── On-screen D-Pad (mobile) ───────────────────────────────────
// Four-arrow cross centred under the maze. Uses the shared onMove
// handler so keyboard, swipe and d-pad all go through the same code
// path. Button size is comfortably over the 44px touch-target
// minimum. Hidden on sm+ via the parent's className.

function DPad({ className, onMove }: {
  className?: string;
  onMove: (dir: 'top' | 'right' | 'bottom' | 'left') => void;
}) {
  const btn = 'inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white border-2 border-[#E8D5F0] text-[#5A3D7A] shadow-md active:scale-95 active:bg-[#F3E9FC] transition-transform select-none';
  return (
    <div className={`${className ?? ''} flex justify-center`}>
      <div className="inline-grid grid-cols-3 gap-2" style={{ touchAction: 'manipulation' }}>
        <div />
        <button type="button" aria-label="Move up"    onClick={() => onMove('top')}    className={btn}><ChevronUp    className="w-6 h-6" strokeWidth={2.75} /></button>
        <div />
        <button type="button" aria-label="Move left"  onClick={() => onMove('left')}   className={btn}><ChevronLeft  className="w-6 h-6" strokeWidth={2.75} /></button>
        <div />
        <button type="button" aria-label="Move right" onClick={() => onMove('right')}  className={btn}><ChevronRight className="w-6 h-6" strokeWidth={2.75} /></button>
        <div />
        <button type="button" aria-label="Move down"  onClick={() => onMove('bottom')} className={btn}><ChevronDown  className="w-6 h-6" strokeWidth={2.75} /></button>
        <div />
      </div>
    </div>
  );
}

// ─── Options legend (below the maze) ────────────────────────────
//
// The old design crammed the option text inside each tiny corner
// tile, which worked for 2-3 words but truncated anything longer
// ("I have been to the gym in 2026" became "been to the gym last").
// We split responsibilities: the tile = the big letter A/B/C/D (the
// visual target in the maze), and this panel carries the full text
// in a readable size. Each pill reuses the tile's fill + border so a
// student glances at "A" in the maze and the "A" pill in the legend
// and sees the same colour.

function OptionsLegend({ options }: { options: readonly string[] }) {
  const palette = [
    { fill: '#FBE7F1', border: '#E87BAD', letterBg: '#E87BAD' },
    { fill: '#FCF7D8', border: '#D4B14A', letterBg: '#D4B14A' },
    { fill: '#E6F6F9', border: '#5FB4CF', letterBg: '#5FB4CF' },
    { fill: '#EAF7EB', border: '#7BC67E', letterBg: '#7BC67E' },
  ];
  return (
    <div className="mt-3 grid grid-cols-2 lg:grid-cols-4 gap-2">
      {options.map((opt, i) => {
        const p = palette[i];
        const letter = String.fromCharCode(65 + i);
        return (
          <div
            key={`legend-${i}`}
            className="flex items-center gap-2 rounded-2xl px-3 py-2 border-2 shadow-sm"
            style={{ background: p.fill, borderColor: p.border }}
          >
            <span
              className="flex-shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-xl text-white font-fun font-black text-base shadow-sm"
              style={{ background: p.letterBg }}
            >
              {letter}
            </span>
            <span className="text-sm font-semibold text-[#4b3869] leading-snug">
              {opt}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function HudBar({ lives, qIdx, total, correctCount }: { lives: number; qIdx: number; total: number; correctCount: number }) {
  // Bigger pill-shaped HUD with chrome that matches the Daily Practice
  // stat tiles — white game-card over the bg-grid so it reads as part
  // of the gamified board, not a thin status line.
  return (
    <div className="flex items-center justify-between gap-3 mb-3">
      <div className="inline-flex items-center gap-2 game-card rounded-full px-4 py-2">
        <span className="text-[10px] font-bold uppercase tracking-wider text-[#9474c4]">Lives</span>
        <div className="flex gap-1">
          {Array.from({ length: STARTING_LIVES }).map((_, i) => (
            <Heart
              key={i}
              className={`w-5 h-5 transition-transform ${i < lives ? 'animate-pulse' : ''}`}
              fill={i < lives ? '#E87BAD' : 'none'}
              stroke={i < lives ? '#E87BAD' : '#D9C9F0'}
              strokeWidth={2.2}
            />
          ))}
        </div>
      </div>
      <div className="inline-flex items-center gap-3 game-card rounded-full px-4 py-2 text-sm font-bold text-[#4b3869]">
        <span className="inline-flex items-center gap-1.5">
          <Target className="w-4 h-4 text-emerald-500" strokeWidth={2.4} />
          <span className="font-fun">{correctCount}</span>
          <span className="text-[10px] text-[#9474c4] uppercase tracking-wider">right</span>
        </span>
        <span className="w-px h-4 bg-[#E8D5F0]" />
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-[#845ec2]" strokeWidth={2.4} />
          <span className="font-fun">{qIdx + 1}/{total}</span>
        </span>
      </div>
    </div>
  );
}

function QuestionBar({ q, feedback }: { q: ArcadeQuestion; feedback: 'right' | 'wrong' | null }) {
  // Full-blooded FT hero chrome for the question — dark purple → pink
  // gradient when idle, green/red washes on feedback. Fraunces italic
  // serif for the prompt itself (same move as the Hero in SetupScreen
  // and the SRS review cards), so the question reads as a headline the
  // student can't miss on their way into the maze.
  const gradient =
    feedback === 'right' ? 'linear-gradient(135deg, #0e5033 0%, #157a4e 50%, #7BC67E 115%)' :
    feedback === 'wrong' ? 'linear-gradient(135deg, #5a1b1b 0%, #a53030 50%, #FFB4B4 115%)' :
                           'linear-gradient(135deg, #2D1B4E 0%, #5A3D7A 55%, #E87BAD 120%)';
  return (
    <div
      className="relative rounded-3xl overflow-hidden mb-3 shadow-lg border-2 border-white/40 transition-colors"
      style={{ background: gradient }}
    >
      {/* Soft bloom in the corner, same move as the HeroCard */}
      <div
        className="absolute -right-12 -bottom-12 w-48 h-48 rounded-full pointer-events-none"
        style={{ background: 'rgba(255,255,255,0.22)', filter: 'blur(36px)' }}
      />
      <div className="relative z-10 px-5 py-4 md:px-7 md:py-5 text-center text-white">
        <div className="inline-flex items-center gap-1.5 bg-white/18 backdrop-blur-sm text-[11px] font-black uppercase tracking-[0.22em] px-3 py-1 rounded-full mb-2 border border-white/30">
          <Sparkles className="w-3 h-3" strokeWidth={2.6} />
          {q.sourceLabel ?? 'Question'}
        </div>
        <p className="font-serif italic text-xl md:text-2xl lg:text-3xl font-semibold leading-tight tracking-tight drop-shadow-sm">
          {q.prompt}
        </p>
        {feedback === 'right' && (
          <p className="font-fun text-sm mt-2 text-emerald-100">¡Correct! Onto the next…</p>
        )}
        {feedback === 'wrong' && (
          <p className="font-fun text-sm mt-2 text-rose-100">
            {q.explain ? q.explain : 'Not quite — regenerating the maze.'}
          </p>
        )}
      </div>
    </div>
  );
}

// ─── Maze renderer ────────────────────────────────────────────────
//
// Virtual coordinate system — every cell is CELL=100 units in viewBox
// space; the SVG then scales to fill its parent box via `width=100%
// height=100% preserveAspectRatio="xMidYMid meet"`. Sprites use SVG
// <image> with a CSS transform-origin at their centre so idle-bob and
// hop keyframes read correctly.

const CELL = 100;

function MazeRenderer({
  maze, question, facing, moveTick,
}: {
  maze: Maze;
  question: ArcadeQuestion;
  facing: 'left' | 'right';
  moveTick: number;
}) {
  const W = maze.cols * CELL;
  const H = maze.rows * CELL;
  const PAD = 14;

  // Wall paths
  // Floor = deep FT purple (`#5A3D7A`); walls = soft pink
  // (`#FBE7F1` / stroke `#E87BAD`) so the maze reads as a FT-branded
  // night scene instead of the flat pale canvas the first pass had.
  const walls: React.ReactNode[] = [];
  for (let y = 0; y < maze.rows; y++) {
    for (let x = 0; x < maze.cols; x++) {
      const c = maze.cells[y][x];
      const x0 = x * CELL, y0 = y * CELL;
      const strokeProps = { stroke: '#FBE7F1', strokeWidth: 7, strokeLinecap: 'round' as const };
      if (c.walls.top)    walls.push(<line key={`t${x},${y}`} x1={x0} y1={y0} x2={x0 + CELL} y2={y0} {...strokeProps} />);
      if (c.walls.left)   walls.push(<line key={`l${x},${y}`} x1={x0} y1={y0} x2={x0} y2={y0 + CELL} {...strokeProps} />);
      if (c.walls.right)  walls.push(<line key={`r${x},${y}`} x1={x0 + CELL} y1={y0} x2={x0 + CELL} y2={y0 + CELL} {...strokeProps} />);
      if (c.walls.bottom) walls.push(<line key={`b${x},${y}`} x1={x0} y1={y0 + CELL} x2={x0 + CELL} y2={y0 + CELL} {...strokeProps} />);
    }
  }

  // Sprite box = ~82% of a cell, centred. Separate consts so the
  // keyframes below stay honest.
  const SPRITE = Math.round(CELL * 0.82);
  const SPRITE_OFFSET = (CELL - SPRITE) / 2;

  return (
    <div className="w-full h-full flex items-center justify-center" style={{ minHeight: 0 }}>
      <style>{`
        @keyframes arcade-cat-idle {
          0%, 100% { transform: translateY(0) scale(1, 1); }
          50%      { transform: translateY(-4px) scale(1.02, 0.98); }
        }
        @keyframes arcade-cat-hop {
          0%   { transform: translateY(0) scale(1, 1); }
          40%  { transform: translateY(-10px) scale(0.92, 1.1); }
          70%  { transform: translateY(2px) scale(1.08, 0.9); }
          100% { transform: translateY(0) scale(1, 1); }
        }
        @keyframes arcade-skeleton-sway {
          0%, 100% { transform: translateY(0) rotate(-3deg); }
          50%      { transform: translateY(-3px) rotate(3deg); }
        }
        .arcade-cat {
          transform-box: fill-box;
          transform-origin: center;
          animation: arcade-cat-idle 1.8s ease-in-out infinite;
        }
        .arcade-cat[data-moving="1"] {
          animation: arcade-cat-hop 280ms cubic-bezier(.34,1.56,.64,1);
        }
        .arcade-skeleton {
          transform-box: fill-box;
          transform-origin: center bottom;
          animation: arcade-skeleton-sway 2.4s ease-in-out infinite;
        }
      `}</style>
      <svg
        viewBox={`${-PAD} ${-PAD} ${W + PAD * 2} ${H + PAD * 2}`}
        width="100%" height="100%"
        preserveAspectRatio="xMidYMid meet"
        style={{ maxHeight: '100%', display: 'block' }}
      >
        {/* Floor — deep FT purple so the pastel answer tiles pop and
            the hero gradient (used in HudBar + QuestionBar) stays
            continuous with the maze canvas. */}
        <defs>
          <radialGradient id="arcadeFloor" cx="50%" cy="38%" r="75%">
            <stop offset="0%"  stopColor="#6B4A8F" />
            <stop offset="100%" stopColor="#3D2659" />
          </radialGradient>
          <filter id="arcadeTileShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#1a0b35" floodOpacity="0.45" />
          </filter>
        </defs>
        <rect x={-PAD} y={-PAD} width={W + PAD * 2} height={H + PAD * 2} rx={28} fill="url(#arcadeFloor)" />

        {/* Answer tiles — ONLY the letter now (A/B/C/D). Full text
            lives in the OptionsLegend panel below the maze, so long
            options can't ever truncate inside the tile. The pastel
            fill + border still colour-codes the tile against its
            legend pill so the student maps "A in maze" ↔ "A pill". */}
        {maze.answerTiles.map(({ pos, optionIdx }) => {
          const fill   = ['#FBE7F1', '#FCF7D8', '#E6F6F9', '#EAF7EB'][optionIdx];
          const border = ['#E87BAD', '#D4B14A', '#5FB4CF', '#7BC67E'][optionIdx];
          const letter = String.fromCharCode(65 + optionIdx); // A B C D
          const tileX  = pos.x * CELL + 6;
          const tileY  = pos.y * CELL + 6;
          const tileSz = CELL - 12;
          return (
            <g key={`tile-${optionIdx}`} filter="url(#arcadeTileShadow)">
              <rect
                x={tileX} y={tileY}
                width={tileSz} height={tileSz}
                rx={18} fill={fill} stroke={border} strokeWidth={3.5}
              />
              <text
                x={pos.x * CELL + CELL / 2} y={pos.y * CELL + CELL / 2}
                textAnchor="middle" dominantBaseline="central"
                fontSize={52} fontWeight={900} fill="#4b3869"
              >{letter}</text>
            </g>
          );
        })}

        {/* Walls */}
        {walls}

        {/* Skeletons — image sprite, swaying idle animation */}
        {maze.skeletons.map((s, i) => (
          <image
            key={`sk-${i}`}
            className="arcade-skeleton"
            href="/arcade/skeleton.png"
            x={s.x * CELL + SPRITE_OFFSET}
            y={s.y * CELL + SPRITE_OFFSET}
            width={SPRITE}
            height={SPRITE}
            style={{
              transition: 'x 220ms cubic-bezier(.34,1.56,.64,1), y 220ms cubic-bezier(.34,1.56,.64,1)',
              animationDelay: `${i * 0.3}s`,
            }}
          />
        ))}

        {/* Cat — image sprite, hops on moveTick, flips with facing */}
        <image
          className="arcade-cat"
          data-moving={moveTick > 0 ? '1' : undefined}
          /* key on moveTick to restart the hop animation each step */
          key={`cat-${moveTick}`}
          href="/arcade/cat.png"
          x={maze.cat.x * CELL + SPRITE_OFFSET}
          y={maze.cat.y * CELL + SPRITE_OFFSET}
          width={SPRITE}
          height={SPRITE}
          style={{
            transition: 'x 220ms cubic-bezier(.34,1.56,.64,1), y 220ms cubic-bezier(.34,1.56,.64,1)',
            // Horizontal flip when facing left. Combined with keyframe
            // via `transform-box: fill-box` so hop/idle still work.
            transform: facing === 'left' ? 'scaleX(-1)' : undefined,
            transformBox: 'fill-box',
            transformOrigin: 'center',
          }}
        />
      </svg>
    </div>
  );
}

// ─── End screen ───────────────────────────────────────────────────

function EndScreen({ outcome, correctCount, total, onPlayAgain }: { outcome: 'won' | 'lost'; correctCount: number; total: number; onPlayAgain: () => void }) {
  const won = outcome === 'won';
  return (
    <div className="bg-white rounded-3xl shadow-md border border-[#E8D5F0] p-8 text-center">
      <div className="text-6xl mb-3">{won ? '🏆' : '💀'}</div>
      <h2 className="font-fun text-2xl font-bold text-[#4b3869] mb-2">
        {won ? 'You made it out!' : 'The skeletons caught you.'}
      </h2>
      <p className="text-sm text-[#7A7387] mb-6">
        {correctCount} / {total} correct answers · {won ? '+10 XP win bonus ·' : ''} {correctCount * 3}{won ? ' + 10' : ''} XP total.
      </p>
      <div className="flex gap-2 justify-center">
        <button
          type="button"
          onClick={onPlayAgain}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-bold text-white bg-gradient-to-r from-[#5A3D7A] to-[#9B7CB8] shadow-md"
        >
          <RotateCcw className="w-4 h-4" /> Play again
        </button>
        <Link href="/dashboard/student" className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-bold text-[#4b3869] border-2 border-[#E8D5F0] bg-white">
          <Trophy className="w-4 h-4" /> Back
        </Link>
      </div>
    </div>
  );
}
