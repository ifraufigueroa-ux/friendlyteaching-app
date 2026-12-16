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
import { ArrowLeft, Heart, Target, Sparkles, Trophy, RotateCcw, Maximize2, Minimize2 } from 'lucide-react';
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
const SKELETON_STEP_MS = 650;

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
      // Remember which way the sprite should face; the renderer flips
      // the cat horizontally for 'left'. Bump a move tick so the one-
      // shot "hop" keyframe re-triggers on every step.
      if (dir === 'left') setFacing('left');
      else if (dir === 'right') setFacing('right');
      setMoveTick((t) => t + 1);
      setMaze((m) => {
        if (!canMove(m, m.cat, dir!)) return m;
        const newCat = moved(m.cat, dir!);
        const nextMaze = { ...m, cat: newCat };
        // Did we hit a skeleton?
        if (catTouchesSkeleton(newCat, m.skeletons)) {
          setLives((l) => Math.max(0, l - 1));
          setSkeletonHits((h) => h + 1);
          setFeedback('wrong');
          setPhase('answering');
          window.setTimeout(nextQuestion, 900);
          return nextMaze;
        }
        // Did we land on an answer tile?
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
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, currentQuestion, nextQuestion, setPhase, uid]);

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
      <HudBar lives={lives} qIdx={qIdx} total={questions.length} correctCount={correctCount} />

      {currentQuestion && (
        <QuestionBar q={currentQuestion} feedback={feedback} />
      )}

      {currentQuestion && (
        <MazeStage
          maze={maze}
          question={currentQuestion}
          facing={facing}
          moveTick={moveTick}
        />
      )}

      <p className="text-center text-[11px] text-[#7A7387] mt-3">
        Move with arrow keys or WASD. Pick up the right answer tile. Skeletons chase on tick.
      </p>
    </>
  );
}

// ─── Maze stage — responsive container + fullscreen toggle ─────────
//
// Wraps the renderer in a div that CAN be fullscreen'd. We intentionally
// don't lock an aspect ratio on the wrapper — the SVG inside uses a
// viewBox so it auto-scales to whatever container it gets, landscape OR
// portrait. The wrapper reserves roughly all the vertical space that's
// left under the HUD and question bar via dynamic viewport units.

function MazeStage({
  maze, question, facing, moveTick,
}: {
  maze: Maze;
  question: ArcadeQuestion;
  facing: 'left' | 'right';
  moveTick: number;
}) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [isFs, setIsFs] = useState(false);

  useEffect(() => {
    function onFsChange() {
      setIsFs(document.fullscreenElement === stageRef.current);
    }
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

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
      className="relative bg-white rounded-3xl shadow-md border border-[#E8D5F0] p-3 md:p-5 mt-3"
      style={{
        // Fill the available vertical space under HUD + question bar.
        // dvh beats vh on mobile browsers whose URL bar hides/shows.
        minHeight: isFs ? '100dvh' : 'min(72dvh, 820px)',
      }}
    >
      <button
        type="button"
        onClick={toggleFs}
        aria-label={isFs ? 'Exit fullscreen' : 'Enter fullscreen'}
        title={isFs ? 'Exit fullscreen' : 'Fullscreen'}
        className="absolute top-3 right-3 z-10 inline-flex items-center justify-center w-9 h-9 rounded-full bg-white text-[#5A3D7A] border-2 border-[#E8D5F0] shadow-sm hover:bg-[#F3E9FC] transition-colors"
      >
        {isFs ? <Minimize2 className="w-4 h-4" strokeWidth={2.5} /> : <Maximize2 className="w-4 h-4" strokeWidth={2.5} />}
      </button>
      <MazeRenderer maze={maze} question={question} facing={facing} moveTick={moveTick} />
    </div>
  );
}

function HudBar({ lives, qIdx, total, correctCount }: { lives: number; qIdx: number; total: number; correctCount: number }) {
  return (
    <div className="flex items-center justify-between gap-3 mb-3">
      <div className="flex gap-1">
        {Array.from({ length: STARTING_LIVES }).map((_, i) => (
          <Heart
            key={i}
            className="w-5 h-5"
            fill={i < lives ? '#E87BAD' : 'none'}
            stroke={i < lives ? '#E87BAD' : '#9474c4'}
            strokeWidth={2.2}
          />
        ))}
      </div>
      <div className="flex items-center gap-4 text-xs font-bold text-[#4b3869]">
        <span className="inline-flex items-center gap-1"><Target className="w-3.5 h-3.5" /> {correctCount}</span>
        <span className="inline-flex items-center gap-1"><Sparkles className="w-3.5 h-3.5" /> {qIdx + 1} / {total}</span>
      </div>
    </div>
  );
}

function QuestionBar({ q, feedback }: { q: ArcadeQuestion; feedback: 'right' | 'wrong' | null }) {
  const bg = feedback === 'right' ? '#EAF7EB' : feedback === 'wrong' ? '#FDE2E2' : 'white';
  const border = feedback === 'right' ? '#7BC67E' : feedback === 'wrong' ? '#E25A5A' : '#E8D5F0';
  return (
    <div className="rounded-3xl shadow-sm border-2 p-4 text-center transition-colors" style={{ background: bg, borderColor: border }}>
      <div className="text-[10px] font-bold uppercase tracking-wider text-[#845ec2] mb-1">{q.sourceLabel ?? 'Question'}</div>
      <p className="font-fun text-base md:text-lg font-bold text-[#4b3869] leading-tight">{q.prompt}</p>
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
  const walls: React.ReactNode[] = [];
  for (let y = 0; y < maze.rows; y++) {
    for (let x = 0; x < maze.cols; x++) {
      const c = maze.cells[y][x];
      const x0 = x * CELL, y0 = y * CELL;
      const strokeProps = { stroke: '#4b3869', strokeWidth: 5, strokeLinecap: 'round' as const };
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
        {/* Floor */}
        <rect x={-PAD} y={-PAD} width={W + PAD * 2} height={H + PAD * 2} rx={28} fill="#FBF8FF" />

        {/* Answer tiles in the corners — larger text + option snippet */}
        {maze.answerTiles.map(({ pos, optionIdx }) => {
          const fill = ['#FBE7F1', '#FCF7D8', '#E6F6F9', '#EAF7EB'][optionIdx];
          const letter = String.fromCharCode(65 + optionIdx); // A B C D
          const snippet = (question.options[optionIdx] ?? '').slice(0, 22);
          return (
            <g key={`tile-${optionIdx}`}>
              <rect
                x={pos.x * CELL + 8} y={pos.y * CELL + 8}
                width={CELL - 16} height={CELL - 16}
                rx={18} fill={fill} stroke="#9474c4" strokeWidth={3}
              />
              <text
                x={pos.x * CELL + CELL / 2} y={pos.y * CELL + CELL * 0.38}
                textAnchor="middle" dominantBaseline="central"
                fontSize={26} fontWeight={900} fill="#4b3869"
              >{letter}</text>
              <text
                x={pos.x * CELL + CELL / 2} y={pos.y * CELL + CELL * 0.72}
                textAnchor="middle" dominantBaseline="central"
                fontSize={14} fontWeight={700} fill="#5a4a6e"
              >{snippet}</text>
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
