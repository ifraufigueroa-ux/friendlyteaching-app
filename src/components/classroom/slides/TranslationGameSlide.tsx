// FriendlyTeaching.cl — Slide 8: Translation Game (full-lyric karaoke)
//
// Rewritten 2026-12-17: the previous version rendered a 4-line window
// (current + 3 next) on top of a tiny floating YouTube player. On any
// song longer than its chorus the student lost sight of the full
// translation structure — the slide felt broken because the lesson
// looked like "just a couple of lines".
//
// The new layout mirrors LyricsGameSlide: a full scrolling bilingual
// lyric with the active line highlighted, English hint above each
// Spanish line, inline blank pills, right-column score panel + video,
// bottom alternatives bar. Theme tokens come from `.theme-friendlyrics`
// in globals.css so colours and fonts stay consistent with the rest of
// the music-lesson player.
'use client';
import { useEffect, useMemo, useRef, useState, Fragment } from 'react';
import type { Slide, LyricsBlank } from '@/types/firebase';

interface Props {
  slide: Slide;
  brand?: 'Friendlyrics' | 'FriendlyTales' | 'Friendlyflix';
}

function extractVideoId(url: string): string | null {
  const m = url.match(/(?:v=|\/embed\/|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return m?.[1] ?? null;
}

type YTPlayer = {
  getCurrentTime(): number;
  getDuration(): number;
  destroy(): void;
};

interface Line {
  english: string;
  parts: string[];       // text parts surrounding each blank
  blankIdxs: number[];   // global blank indices on this line
  hasBlank: boolean;
}

export default function TranslationGameSlide({ slide }: Props) {
  // AI-generated lessons occasionally ship an options list that doesn't
  // contain the correct word — the game would then be unwinnable. Patch
  // defensively at mount so every blank is always solvable.
  const blanksData: LyricsBlank[] = useMemo(() => {
    const raw = slide.blanksData ?? [];
    return raw.map((b) => {
      const opts = b.options ?? [];
      const answer = b.word ?? '';
      const hasAnswer = opts.some(o => o.toLowerCase().trim() === answer.toLowerCase().trim());
      if (hasAnswer || !answer) return b;
      const fixed = [...opts];
      if (fixed.length === 0) return { ...b, options: [answer] };
      const slot = Math.floor(Math.random() * fixed.length);
      fixed[slot] = answer;
      return { ...b, options: fixed };
    });
  }, [slide.blanksData]);

  const numBlanks = blanksData.length;
  // Normalise every `{{…}}` marker down to the canonical `{{blank}}`
  // token BEFORE any split runs — AI output occasionally wraps the
  // answer inside the braces (`{{investigaba}}`) instead of leaving a
  // marker, so a literal split would never find it.
  const spanishText = (slide.content ?? '').replace(/\{\{[^}]+\}\}/g, '{{blank}}');
  const englishText = slide.translationText ?? '';
  const videoId = slide.songData?.youtubeUrl ? extractVideoId(slide.songData.youtubeUrl) : null;

  // ── Game state ─────────────────────────────────────────────────
  const [answers, setAnswers] = useState<(string | null)[]>(() => Array(numBlanks).fill(null));
  const [answerStates, setAnswerStates] = useState<('correct' | 'wrong' | null)[]>(() => Array(numBlanks).fill(null));
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [ytProgress, setYtProgress] = useState(0);
  const [wrongFlash, setWrongFlash] = useState(false);

  const answersRef = useRef<(string | null)[]>(Array(numBlanks).fill(null));
  const currentIdxRef = useRef(0);
  const playerRef = useRef<YTPlayer | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const playerDivId = useRef(`yt-trans-${Math.random().toString(36).slice(2)}`);
  const lineRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  // ── Build line structure (full-lyric karaoke) ──────────────────
  const lines: Line[] = useMemo(() => {
    const esLines = spanishText.split('\n');
    const enLines = englishText.split('\n');
    const out: Line[] = [];
    let running = 0;
    for (let i = 0; i < esLines.length; i++) {
      const raw = esLines[i] ?? '';
      const parts = raw.split('{{blank}}');
      const blankCount = parts.length - 1;
      const blankIdxs: number[] = [];
      for (let k = 0; k < blankCount; k++) blankIdxs.push(running + k);
      running += blankCount;
      out.push({
        english: enLines[i] ?? '',
        parts,
        blankIdxs,
        hasBlank: blankCount > 0,
      });
    }
    return out;
  }, [spanishText, englishText]);

  const currentLineIdx = useMemo(() => {
    const idx = lines.findIndex(l => l.blankIdxs.includes(currentIdx));
    return idx >= 0 ? idx : Math.max(0, lines.length - 1);
  }, [lines, currentIdx]);

  // Scroll the current line into view as the student advances.
  useEffect(() => {
    const el = lineRefs.current[currentLineIdx];
    const container = scrollerRef.current;
    if (!el || !container) return;
    container.scrollTo({
      top: el.offsetTop - container.clientHeight / 2 + el.clientHeight / 2,
      behavior: 'smooth',
    });
  }, [currentLineIdx]);

  function goToBlank(idx: number) {
    const c = Math.max(0, Math.min(numBlanks - 1, idx));
    setCurrentIdx(c);
    currentIdxRef.current = c;
  }

  // ── YouTube player (passive — only drives the top progress bar) ──
  useEffect(() => {
    if (!videoId || typeof window === 'undefined') return;

    const initPlayer = () => {
      const YT = (window as unknown as { YT?: { Player?: new (...args: unknown[]) => YTPlayer } }).YT;
      if (!YT?.Player) return;
      playerRef.current = new YT.Player(playerDivId.current, {
        videoId,
        height: 180,
        width: 320,
        playerVars: { controls: 1, rel: 0, modestbranding: 1, playsinline: 1 },
        events: {
          onReady: () => {
            intervalRef.current = setInterval(() => {
              if (!playerRef.current?.getCurrentTime) return;
              const t = playerRef.current.getCurrentTime();
              const d = playerRef.current.getDuration() || 1;
              setYtProgress(Math.min(t / d, 1));
            }, 300);
          },
        },
      });
    };

    const win = window as unknown as {
      YT?: { Player?: unknown };
      onYouTubeIframeAPIReady?: () => void;
    };
    if (win.YT?.Player) {
      initPlayer();
    } else {
      const prev = win.onYouTubeIframeAPIReady;
      win.onYouTubeIframeAPIReady = () => { prev?.(); initPlayer(); };
      if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
        const s = document.createElement('script');
        s.src = 'https://www.youtube.com/iframe_api';
        document.head.appendChild(s);
      }
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      try { playerRef.current?.destroy(); } catch { /* ignore */ }
    };
  }, [videoId]);

  function handleAnswer(option: string) {
    if (currentIdx >= numBlanks) return;
    if (answerStates[currentIdx] === 'correct') return;
    const blank = blanksData[currentIdx];
    const isCorrect = option.toLowerCase().trim() === blank.word.toLowerCase().trim();

    if (isCorrect) {
      const na = [...answersRef.current];
      na[currentIdx] = option;
      answersRef.current = na;
      setAnswers([...na]);
      setAnswerStates(prev => { const n = [...prev]; n[currentIdx] = 'correct'; return n; });
      setScore(s => s + 10);
      setCorrect(c => c + 1);
      const next = na.findIndex((a, i) => i > currentIdx && a === null);
      if (next >= 0) { setCurrentIdx(next); currentIdxRef.current = next; }
    } else {
      setWrong(w => w + 1);
      setWrongFlash(true);
      setTimeout(() => setWrongFlash(false), 500);
    }
  }

  const allAnswered = numBlanks > 0 && answers.every(a => a !== null);
  const answeredCount = answers.filter(a => a !== null).length;
  const currentOptions = !allAnswered && blanksData[currentIdx]?.options
    ? blanksData[currentIdx].options
    : [];
  const accuracyPct = (correct + wrong) > 0 ? Math.round((correct / (correct + wrong)) * 100) : 100;
  const streakBadge = correct >= 2 ? correct : 0;

  // ── JSX ────────────────────────────────────────────────────────
  return (
    <div className="theme-friendlyrics relative flex flex-col h-full min-h-[560px] overflow-hidden">

      {/* Top thin bar — progress + stat chips */}
      <div className="flex-shrink-0 flex items-center gap-3 px-4 py-1.5 bg-[rgba(21,8,43,0.85)] backdrop-blur border-b border-white/10">
        <div className="flex-1 min-w-0">
          <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[var(--fr-saffron)] to-[var(--fr-rose)] transition-all duration-300 rounded-full"
              style={{
                width: `${Math.max(ytProgress * 100, (answeredCount / Math.max(numBlanks, 1)) * 100)}%`,
                boxShadow: '0 0 10px rgba(255,179,71,0.4)',
              }}
            />
          </div>
        </div>
        <p className="text-[10px] text-[var(--fr-text-muted)] flex-shrink-0 truncate max-w-[220px]">
          {slide.songData?.title} · {slide.songData?.artist}
        </p>
        <span className="fr-stat-chip is-score">⭐ {score}<span className="opacity-70 font-normal ml-0.5">pts</span></span>
        {streakBadge > 0 && (
          <span className="fr-stat-chip is-streak">🔥 {streakBadge}x</span>
        )}
        {(correct + wrong) > 0 && (
          <span className="fr-stat-chip is-accuracy">🎯 {accuracyPct}%</span>
        )}
      </div>

      {/* Main 2-column area ──────────────────────────────────────── */}
      <div className="flex-1 flex min-h-0">

        {/* Left: bilingual karaoke scroll */}
        <div
          ref={scrollerRef}
          className="flex-1 min-w-0 overflow-y-auto px-6"
          style={{ scrollbarWidth: 'none' }}
        >
          <div style={{ height: 80 }} />
          {lines.map((line, lineIdx) => {
            const dist = lineIdx - currentLineIdx;
            const isActive = dist === 0;
            const isNear = Math.abs(dist) === 1;
            const isPast = dist < 0;
            return (
              <div
                key={lineIdx}
                ref={el => { lineRefs.current[lineIdx] = el; }}
                className={`py-2 transition-all duration-500 ${
                  isActive ? 'opacity-100'
                  : isNear  ? 'opacity-70'
                  : isPast  ? 'opacity-30'
                            : 'opacity-40'
                }`}
              >
                {/* English hint — always visible so the student can build the bridge */}
                {line.english && (
                  <p
                    className={`text-center ${
                      isActive
                        ? 'text-[var(--fr-saffron)] text-base md:text-lg font-semibold'
                        : 'text-[var(--fr-saffron)]/60 text-sm md:text-base'
                    }`}
                  >
                    {line.english}
                  </p>
                )}
                {/* Spanish with inline blank pills */}
                <div
                  className={`text-center fr-display leading-snug ${
                    isActive ? 'text-[1.5rem] md:text-[1.7rem] text-white font-bold mt-1'
                             : 'text-lg md:text-xl text-white/80 mt-0.5'
                  }`}
                >
                  {line.parts.map((part, i) => (
                    <Fragment key={i}>
                      <span className="whitespace-pre-wrap">{part}</span>
                      {i < line.parts.length - 1 && (() => {
                        const bIdx = line.blankIdxs[i];
                        const isCurrent = bIdx === currentIdx;
                        const filled = answers[bIdx];
                        const answered = filled !== null && answerStates[bIdx] === 'correct';
                        return (
                          <span
                            onClick={() => { if (!answered) goToBlank(bIdx); }}
                            className={`fr-blank-drop ${
                              answered ? 'is-answered'
                              : isCurrent
                                  ? (wrongFlash ? 'is-wrong' : '')
                                  : 'is-pending'
                            }`}
                            style={{ cursor: answered ? 'default' : 'pointer' }}
                          >
                            {answered ? filled : isCurrent ? '?' : '···'}
                          </span>
                        );
                      })()}
                    </Fragment>
                  ))}
                </div>
              </div>
            );
          })}
          <div style={{ height: 80 }} />
        </div>

        {/* Right sidebar ──────────────────────────────────────────── */}
        <div className="w-80 flex-shrink-0 flex flex-col border-l border-white/10 bg-[rgba(21,8,43,0.85)]">

          {/* Score panel */}
          <div className="flex-shrink-0 p-4 border-b border-white/10">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] text-[var(--fr-text-muted)] uppercase tracking-widest">Puntaje</span>
              <span className="text-[10px] text-[var(--fr-violet)]">{answeredCount}/{numBlanks}</span>
            </div>
            <div className="fr-display text-3xl font-bold text-white leading-none">
              {score} <span className="text-sm font-normal text-white/40">pts</span>
            </div>
            <div className="flex gap-4 mt-2 text-sm font-semibold">
              <span className="text-[var(--fr-mint)]">✓ {correct}</span>
              <span className="text-red-400">✗ {wrong}</span>
            </div>
          </div>

          {/* YouTube video — proper aspect ratio, not a sliver */}
          <div className="flex-1 bg-black/60 min-h-0 flex items-center justify-center p-3">
            {videoId ? (
              <div className="w-full" style={{ aspectRatio: '16 / 9' }}>
                <div id={playerDivId.current} className="w-full h-full rounded-lg overflow-hidden shadow-lg" />
              </div>
            ) : (
              <p className="text-[var(--fr-text-muted)]/60 text-xs text-center p-4">
                Agrega una URL de YouTube para ver el video aquí.
              </p>
            )}
          </div>

          {/* Instruction hint */}
          <div className="flex-shrink-0 p-4 border-t border-white/10">
            <p className="text-[11px] text-[var(--fr-text-muted)] text-center leading-relaxed">
              Lee la traducción al español y completa la palabra que falta. Las alternativas aparecen abajo.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom bar — alternatives */}
      <div className="flex-shrink-0 bg-[rgba(15,8,32,0.9)] border-t border-white/10 px-6 pt-4 pb-4">
        {allAnswered ? (
          <div className="text-center py-3">
            <p className="fr-title-saffron text-xl font-bold">🎉 ¡Completado!</p>
            <p className="text-[var(--fr-text-muted)] text-sm mt-1">
              <span className="text-[var(--fr-saffron)] font-bold">{score}</span> pts ·{' '}
              <span className="text-[var(--fr-mint)] font-bold">{correct}</span>/{numBlanks} correctos
            </p>
          </div>
        ) : currentOptions.length > 0 ? (
          <div className="max-w-4xl mx-auto">
            <p className="text-center text-[var(--fr-text-muted)] text-xs mb-2 uppercase tracking-widest">
              Blank {currentIdx + 1} de {numBlanks}
            </p>
            <div className="grid grid-cols-4 gap-3">
              {currentOptions.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleAnswer(opt)}
                  className={`fr-option-btn ${wrongFlash ? 'opacity-60 scale-95' : ''}`}
                >
                  {opt.charAt(0).toUpperCase() + opt.slice(1)}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="h-[80px] flex items-center justify-center text-[var(--fr-text-muted)]/60 text-sm">
            Selecciona un blank en la letra de arriba para empezar.
          </div>
        )}
      </div>
    </div>
  );
}
