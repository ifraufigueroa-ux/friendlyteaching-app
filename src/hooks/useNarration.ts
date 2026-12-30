// FriendlyTeaching.cl — plays the voice of a Quick Lesson, one slide at a time
//
// One <audio> element is reused for the whole lesson: phones only allow sound
// on an element first played by a tap, and `unlock()` does that on Start.
//
// Wireless headphones fall asleep in the silences between sentences and swallow
// the first word when the voice comes back. While a lesson is speaking, an
// inaudible low tone keeps the sound output awake.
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

/** What sleeping headphones need before they sound. */
const WAKE_MS = 600;

function createKeepAwake() {
  let ctx: AudioContext | null = null;
  let since = 0;
  return {
    /** Starts the tone. Returns how long to wait before the voice is safe. */
    on(): number {
      try {
        if (!ctx) {
          ctx = new AudioContext();
          const tone = ctx.createOscillator();
          const gain = ctx.createGain();
          tone.frequency.value = 30;
          gain.gain.value = 0.003;
          tone.connect(gain).connect(ctx.destination);
          tone.start();
          since = performance.now();
        } else if (ctx.state !== 'running') {
          ctx.resume().catch(() => {});
          since = performance.now();
        }
      } catch { return 0; } // No Web Audio: the voice plays as it always did.
      return Math.max(0, WAKE_MS - (performance.now() - since));
    },
    off() { if (ctx?.state === 'running') ctx.suspend().catch(() => {}); },
    close() { ctx?.close().catch(() => {}); ctx = null; },
  };
}

export function useNarration(audioByCue: Record<string, CueAudio> | undefined, level: string, slow: boolean) {
  const [state, setState] = useState<NarrationState>(IDLE);
  const el = useRef<HTMLAudioElement | null>(null);
  const cues = useRef<Cue[]>([]);
  const single = useRef(false);
  const live = useRef<NarrationState>(IDLE);
  const awake = useRef<ReturnType<typeof createKeepAwake> | null>(null);
  const frame = useRef(0);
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

  const wake = useCallback(() => (awake.current ??= createKeepAwake()).on(), []);

  const clear = useCallback(() => {
    cancelAnimationFrame(frame.current);
    if (timer.current) window.clearTimeout(timer.current.id);
    timer.current = null;
    const a = el.current;
    if (a) { a.onended = null; a.onerror = null; a.pause(); }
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
      a.onended = null;
      cancelAnimationFrame(frame.current);
      const next = () => (i + 1 < cues.current.length ? playCue(i + 1) : set({ phase: 'done' }));
      if (single.current) { set({ phase: 'done' }); return; }
      // The clip already ends in a little silence: count it as part of the gap.
      const ms = Math.max(200, gapMs(cue.then, clip.speechEnd, level) / rateRef.current - (clip.dur - clip.speechEnd));
      set({ phase: cue.then, waitMs: ms });
      wait(ms, next);
    };
    // Every frame: `timeupdate` comes four times a second, late for a highlight.
    cancelAnimationFrame(frame.current);
    if (clip.starts.length > 1) {
      const follow = () => {
        const t = a.currentTime * 1000 + 40;
        let part = 0;
        clip.starts.forEach((s, k) => { if (t >= s) part = k; });
        if (part !== live.current.part) set({ part });
        frame.current = requestAnimationFrame(follow);
      };
      frame.current = requestAnimationFrame(follow);
    }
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
    wake();
  }, [audio, wake]);

  const playSlide = useCallback((list: Cue[]) => {
    clear();
    cues.current = list;
    single.current = false;
    if (list.length === 0) { live.current = IDLE; setState(IDLE); return; }
    // Fetch the slide's clips now, so the silences are ours and not the network's.
    for (const c of list) { const src = audioByCue?.[c.id]?.src; if (src) fetch(src).catch(() => {}); }
    const ms = Math.max(SETTLE_MS, wake());
    set({ phase: 'settle', cue: 0, part: 0, paused: false, waitMs: ms });
    wait(ms, () => playCue(0));
  }, [audioByCue, clear, playCue, set, wait, wake]);

  /** Hear one sentence again without restarting the slide. */
  const playOne = useCallback((list: Cue[], i: number) => {
    clear();
    cues.current = list;
    single.current = true;
    const ms = wake();
    if (ms === 0) { set({ paused: false }); playCue(i); return; }
    set({ phase: 'settle', cue: i, part: 0, paused: false, waitMs: ms });
    wait(ms, () => playCue(i));
  }, [clear, playCue, set, wait, wake]);

  const stop = useCallback(() => { clear(); awake.current?.off(); live.current = IDLE; setState(IDLE); }, [clear]);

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
    const lag = wake();
    const go = () => { el.current?.play().catch(() => set({ phase: 'error' })); };
    if (timer.current) wait(Math.max(lag, timer.current.left), timer.current.run);
    else if (lag) wait(lag, go);
    else go();
  }, [set, wait, wake]);

  useEffect(() => {
    rateRef.current = rate;
    if (el.current) el.current.playbackRate = rate;
  }, [rate]);

  useEffect(() => {
    const onHide = () => { if (document.hidden) { pause(); awake.current?.off(); } };
    document.addEventListener('visibilitychange', onHide);
    return () => { document.removeEventListener('visibilitychange', onHide); clear(); awake.current?.close(); awake.current = null; };
  }, [clear, pause]);

  return { state, unlock, playSlide, playOne, stop, pause, resume };
}
