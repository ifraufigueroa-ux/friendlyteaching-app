// FriendlyTeaching.cl — plays the voice of a Quick Lesson, one slide at a time
//
// One <audio> element is reused for the whole lesson: phones only allow sound
// on an element first played by a tap, and `unlock()` does that on Start.
'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { gapMs, SETTLE_MS, type Cue, type CueAudio } from '@/lib/practice/narration';

export type NarrationPhase = 'idle' | 'settle' | 'speaking' | 'breath' | 'sentence' | 'absorb' | 'repeat' | 'think' | 'done' | 'error';

export interface NarrationState {
  phase: NarrationPhase;
  /** Index inside the slide's cues. */
  cue: number;
  part: number;
  paused: boolean;
  /** Length of the current silence, for the countdown bar. */
  waitMs: number;
}

const IDLE: NarrationState = { phase: 'idle', cue: 0, part: 0, paused: false, waitMs: 0 };
const SILENCE = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=';

export function useNarration(audioByCue: Record<string, CueAudio> | undefined, level: string, slow: boolean) {
  const [state, setState] = useState<NarrationState>(IDLE);
  const el = useRef<HTMLAudioElement | null>(null);
  const cues = useRef<Cue[]>([]);
  const single = useRef(false);
  const live = useRef<NarrationState>(IDLE);
  const timer = useRef<{ id: number; endsAt: number; left: number; run: () => void } | null>(null);
  const rate = slow ? 0.85 : 1;
  const rateRef = useRef(rate);

  const set = useCallback((patch: Partial<NarrationState>) => {
    live.current = { ...live.current, ...patch };
    setState(live.current);
  }, []);

  const audio = useCallback(() => {
    if (!el.current) { el.current = new Audio(); el.current.preload = 'auto'; }
    return el.current;
  }, []);

  const clear = useCallback(() => {
    if (timer.current) window.clearTimeout(timer.current.id);
    timer.current = null;
    const a = el.current;
    if (a) { a.onended = null; a.ontimeupdate = null; a.onerror = null; a.pause(); }
  }, []);

  const wait = useCallback((ms: number, run: () => void) => {
    // A finished timer must not look like a silence that can be paused.
    const fire = () => { timer.current = null; run(); };
    timer.current = { id: window.setTimeout(fire, ms), endsAt: performance.now() + ms, left: ms, run };
  }, []);

  const playCue = useCallback((i: number) => {
    const cue = cues.current[i];
    const clip = cue && audioByCue?.[cue.id];
    if (!clip) { set({ phase: 'done' }); return; }
    const a = audio();
    a.onended = () => {
      a.onended = null; a.ontimeupdate = null;
      const next = () => (i + 1 < cues.current.length ? playCue(i + 1) : set({ phase: 'done' }));
      if (single.current) { set({ phase: 'done' }); return; }
      // The clip already ends in a little silence: count it as part of the gap.
      const ms = Math.max(200, gapMs(cue.then, clip.speechEnd, level) / rateRef.current - (clip.dur - clip.speechEnd));
      set({ phase: cue.then, waitMs: ms });
      wait(ms, next);
    };
    a.ontimeupdate = () => {
      const t = a.currentTime * 1000 + 80;
      let part = 0;
      clip.starts.forEach((s, k) => { if (t >= s) part = k; });
      if (part !== live.current.part) set({ part });
    };
    a.onerror = () => { clear(); set({ phase: 'error' }); };
    a.src = clip.src;
    a.playbackRate = rateRef.current;
    set({ phase: 'speaking', cue: i, part: 0, waitMs: 0 });
    // AbortError only means another clip replaced this one.
    a.play().catch((e: DOMException) => { if (e.name !== 'AbortError') { clear(); set({ phase: 'error' }); } });
  }, [audio, audioByCue, clear, level, set, wait]);

  /** Call inside the first tap. */
  const unlock = useCallback(() => {
    const a = audio();
    a.src = SILENCE;
    a.play().catch(() => {});
  }, [audio]);

  const playSlide = useCallback((list: Cue[]) => {
    clear();
    cues.current = list;
    single.current = false;
    if (list.length === 0) { live.current = IDLE; setState(IDLE); return; }
    // Fetch the slide's clips now, so the silences are ours and not the network's.
    for (const c of list) { const src = audioByCue?.[c.id]?.src; if (src) fetch(src).catch(() => {}); }
    set({ phase: 'settle', cue: 0, part: 0, paused: false, waitMs: SETTLE_MS });
    wait(SETTLE_MS, () => playCue(0));
  }, [audioByCue, clear, playCue, set, wait]);

  /** Hear one sentence again without restarting the slide. */
  const playOne = useCallback((list: Cue[], i: number) => {
    clear();
    cues.current = list;
    single.current = true;
    set({ paused: false });
    playCue(i);
  }, [clear, playCue, set]);

  const stop = useCallback(() => { clear(); live.current = IDLE; setState(IDLE); }, [clear]);

  const pause = useCallback(() => {
    const p = live.current.phase;
    if (live.current.paused || p === 'idle' || p === 'done' || p === 'error') return;
    if (timer.current) {
      window.clearTimeout(timer.current.id);
      timer.current.left = Math.max(0, timer.current.endsAt - performance.now());
    } else el.current?.pause();
    set({ paused: true });
  }, [set]);

  const resume = useCallback(() => {
    if (!live.current.paused) return;
    set({ paused: false });
    if (timer.current) wait(timer.current.left, timer.current.run);
    else el.current?.play().catch(() => set({ phase: 'error' }));
  }, [set, wait]);

  useEffect(() => {
    rateRef.current = rate;
    if (el.current) el.current.playbackRate = rate;
  }, [rate]);

  useEffect(() => {
    const onHide = () => { if (document.hidden) pause(); };
    document.addEventListener('visibilitychange', onHide);
    return () => { document.removeEventListener('visibilitychange', onHide); clear(); };
  }, [clear, pause]);

  return { state, unlock, playSlide, playOne, stop, pause, resume };
}
