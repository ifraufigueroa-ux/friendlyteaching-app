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
import { ArrowLeft, Heart, Target, Sparkles, Trophy, RotateCcw } from 'lucide-react';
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

  return (
    <Shell>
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

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-grid">
      <div className="max-w-5xl mx-auto px-4 py-6 md:py-10">
        <div className="mb-5">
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

      <div className="bg-white rounded-3xl shadow-md border border-[#E8D5F0] p-3 md:p-5 mt-3">
        {currentQuestion && <MazeRenderer maze={maze} question={currentQuestion} />}
      </div>

      <p className="text-center text-[11px] text-[#7A7387] mt-3">
        Move with arrow keys or WASD. Pick up the right answer tile. Skeletons chase on tick.
      </p>
    </>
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

function MazeRenderer({ maze, question }: { maze: Maze; question: ArcadeQuestion }) {
  const CELL = 44;
  const W = maze.cols * CELL;
  const H = maze.rows * CELL;

  // Wall paths
  const walls: React.ReactNode[] = [];
  for (let y = 0; y < maze.rows; y++) {
    for (let x = 0; x < maze.cols; x++) {
      const c = maze.cells[y][x];
      const x0 = x * CELL, y0 = y * CELL;
      const strokeProps = { stroke: '#4b3869', strokeWidth: 2.5, strokeLinecap: 'round' as const };
      if (c.walls.top)    walls.push(<line key={`t${x},${y}`} x1={x0} y1={y0} x2={x0 + CELL} y2={y0} {...strokeProps} />);
      if (c.walls.left)   walls.push(<line key={`l${x},${y}`} x1={x0} y1={y0} x2={x0} y2={y0 + CELL} {...strokeProps} />);
      if (c.walls.right)  walls.push(<line key={`r${x},${y}`} x1={x0 + CELL} y1={y0} x2={x0 + CELL} y2={y0 + CELL} {...strokeProps} />);
      if (c.walls.bottom) walls.push(<line key={`b${x},${y}`} x1={x0} y1={y0 + CELL} x2={x0 + CELL} y2={y0 + CELL} {...strokeProps} />);
    }
  }

  return (
    <div className="flex justify-center overflow-x-auto">
      <svg width={W} height={H} viewBox={`-6 -6 ${W + 12} ${H + 12}`} style={{ maxWidth: '100%', height: 'auto' }}>
        {/* Floor */}
        <rect x={-6} y={-6} width={W + 12} height={H + 12} rx={16} fill="#FBF8FF" />

        {/* Answer tiles in the corners */}
        {maze.answerTiles.map(({ pos, optionIdx }) => {
          const fill = ['#FBE7F1', '#FCF7D8', '#E6F6F9', '#EAF7EB'][optionIdx];
          const letter = String.fromCharCode(65 + optionIdx); // A B C D
          return (
            <g key={`tile-${optionIdx}`}>
              <rect
                x={pos.x * CELL + 4} y={pos.y * CELL + 4}
                width={CELL - 8} height={CELL - 8}
                rx={10} fill={fill} stroke="#9474c4" strokeWidth={1.8}
              />
              <text
                x={pos.x * CELL + CELL / 2} y={pos.y * CELL + CELL / 2 - 4}
                textAnchor="middle" dominantBaseline="central"
                fontSize={11} fontWeight={900} fill="#4b3869"
              >{letter}</text>
              <text
                x={pos.x * CELL + CELL / 2} y={pos.y * CELL + CELL / 2 + 10}
                textAnchor="middle" dominantBaseline="central"
                fontSize={8} fontWeight={700} fill="#5a4a6e"
              >{(question.options[optionIdx] ?? '').slice(0, 10)}</text>
            </g>
          );
        })}

        {/* Walls */}
        {walls}

        {/* Skeletons */}
        {maze.skeletons.map((s, i) => (
          <text
            key={i}
            x={s.x * CELL + CELL / 2}
            y={s.y * CELL + CELL / 2}
            textAnchor="middle" dominantBaseline="central"
            fontSize={22}
          >💀</text>
        ))}

        {/* Cat */}
        <text
          x={maze.cat.x * CELL + CELL / 2}
          y={maze.cat.y * CELL + CELL / 2}
          textAnchor="middle" dominantBaseline="central"
          fontSize={24}
        >🥷</text>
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
