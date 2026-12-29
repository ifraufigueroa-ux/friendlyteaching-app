// Friendlistenings® — audio bar for the slide deck.
//
// Stays mounted while the student moves between question slides, so the
// audio never restarts. Two things <audio controls> can't give us:
//
//   1. Speed control (0.75× / 0.85× / 1×) without the browser's menu.
//   2. Reliable seeking for our ElevenLabs concat MP3s. They lack a
//      Xing/Info header for the full file, so the time→byte mapping
//      restarts at 0 on seek. We transcode to WAV in the browser (linear
//      PCM), which makes seek pure math.

'use client';

import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

const SPEED_OPTIONS: { label: string; rate: number }[] = [
  { label: '0.75×', rate: 0.75 },
  { label: '0.85×', rate: 0.85 },
  { label: '1×',    rate: 1.0  },
];

// Serialise an AudioBuffer (decoded in-browser) to a WAV blob with linear
// PCM 16-bit LE samples. See the component doc above for why WAV.
function audioBufferToWavBlob(buffer: AudioBuffer): Blob {
  const numChannels    = buffer.numberOfChannels;
  const sampleRate     = buffer.sampleRate;
  const numFrames      = buffer.length;
  const bytesPerSample = 2;
  const blockAlign     = numChannels * bytesPerSample;
  const byteRate       = sampleRate * blockAlign;
  const dataSize       = numFrames * blockAlign;
  const headerSize     = 44;

  const ab   = new ArrayBuffer(headerSize + dataSize);
  const view = new DataView(ab);
  const write = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
  };

  write(0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  write(8, 'WAVE');
  write(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, byteRate, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, bytesPerSample * 8, true);
  write(36, 'data');
  view.setUint32(40, dataSize, true);

  const channels: Float32Array[] = [];
  for (let c = 0; c < numChannels; c++) channels.push(buffer.getChannelData(c));
  let offset = headerSize;
  for (let i = 0; i < numFrames; i++) {
    for (let c = 0; c < numChannels; c++) {
      const s = Math.max(-1, Math.min(1, channels[c][i]));
      view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7FFF, true);
      offset += 2;
    }
  }
  return new Blob([ab], { type: 'audio/wav' });
}

function fmtClock(t: number): string {
  if (!Number.isFinite(t) || t < 0) t = 0;
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

export default function LessonAudioBar({ src, stacked = false }: {
  src: string;
  /** Slider on its own row, for the narrow side panel. */
  stacked?: boolean;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [rate,        setRate]        = useState(1);
  const [playableSrc, setPlayableSrc] = useState<string | null>(null);
  const [seekRisk,    setSeekRisk]    = useState(false);
  const [playing,     setPlaying]     = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration,    setDuration]    = useState(0);

  // Transcode MP3 → WAV via the same-origin audio proxy. This bypasses
  // Firebase Storage's restrictive CORS and gives us seek that works.
  useEffect(() => {
    let cancelled = false;
    let createdUrl: string | null = null;
    setPlayableSrc(null);
    setSeekRisk(false);

    const proxied = `/api/audio-proxy?url=${encodeURIComponent(src)}`;
    (async () => {
      try {
        const res = await fetch(proxied);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const mp3Buffer = await res.arrayBuffer();
        if (cancelled) return;
        const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new Ctx();
        try {
          const audioBuffer = await ctx.decodeAudioData(mp3Buffer.slice(0));
          if (cancelled) return;
          const wavBlob = audioBufferToWavBlob(audioBuffer);
          createdUrl = URL.createObjectURL(wavBlob);
          setPlayableSrc(createdUrl);
        } finally {
          ctx.close().catch(() => {});
        }
      } catch (err) {
        if (cancelled) return;
        // Fallback to the proxied URL — seek may misbehave but at least
        // playback keeps working.
        console.warn('[LessonAudioBar] transcode to WAV failed, using proxied URL:', err);
        setPlayableSrc(proxied);
        setSeekRisk(true);
      }
    })();

    return () => {
      cancelled = true;
      if (createdUrl) URL.revokeObjectURL(createdUrl);
    };
  }, [src]);

  // Keep the audio element in sync with the chosen rate.
  useEffect(() => {
    if (audioRef.current) audioRef.current.playbackRate = rate;
  }, [rate, playableSrc]);

  // Playback telemetry wiring.
  useEffect(() => {
    const el = audioRef.current;
    if (!el || !playableSrc) return;
    const onTime = () => setCurrentTime(el.currentTime);
    const onDur  = () => setDuration(Number.isFinite(el.duration) ? el.duration : 0);
    el.addEventListener('timeupdate',     onTime);
    el.addEventListener('loadedmetadata', onDur);
    el.addEventListener('durationchange', onDur);
    return () => {
      el.removeEventListener('timeupdate',     onTime);
      el.removeEventListener('loadedmetadata', onDur);
      el.removeEventListener('durationchange', onDur);
    };
  }, [playableSrc]);

  const togglePlay = () => {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };
  const seek = (t: number) => {
    const el = audioRef.current;
    if (!el || duration <= 0) return;
    el.currentTime = Math.max(0, Math.min(duration, t));
    setCurrentTime(el.currentTime);
  };
  const nextRate = () => setRate(r => {
    const i = SPEED_OPTIONS.findIndex(o => o.rate === r);
    return SPEED_OPTIONS[(i + SPEED_OPTIONS.length - 1) % SPEED_OPTIONS.length].rate;
  });
  const rateLabel = SPEED_OPTIONS.find(o => o.rate === rate)?.label ?? '1×';

  return (
    <div className="min-w-0 flex-1">
      <div className={`flex items-center gap-2.5 ${stacked ? 'flex-wrap justify-between' : ''}`}>
        {playableSrc && (
          <audio
            ref={audioRef}
            src={playableSrc}
            preload="auto"
            onLoadedMetadata={e => { e.currentTarget.playbackRate = rate; }}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
          />
        )}
        <button
          type="button"
          onClick={togglePlay}
          disabled={!playableSrc}
          aria-label={playing ? 'Pause audio' : 'Play audio'}
          className="w-11 h-11 rounded-full bg-[#9B72B8] text-white flex items-center justify-center shrink-0 active:scale-95 transition disabled:opacity-60"
        >
          {!playableSrc
            ? <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
            : playing
              ? <Pause className="w-5 h-5 fill-current" strokeWidth={0} />
              : <Play className="w-5 h-5 fill-current ml-0.5" strokeWidth={0} />}
        </button>
        {playableSrc ? (
          <>
            <input
              type="range"
              min={0}
              max={Math.max(1, duration)}
              step={1}
              value={Math.min(currentTime, Math.max(1, duration))}
              onChange={e => seek(Number(e.target.value))}
              aria-label="Audio position"
              aria-valuetext={`${fmtClock(currentTime)} of ${fmtClock(duration)}`}
              className={`h-8 min-w-0 cursor-pointer ${stacked ? 'order-first w-full flex-none' : 'flex-1'}`}
              style={{ accentColor: '#9B72B8' }}
            />
            <span className="text-[13px] tabular-nums text-[#4A2060] shrink-0">
              {fmtClock(currentTime)} / {fmtClock(duration)}
            </span>
          </>
        ) : (
          <span role="status" className="flex-1 text-[13px] text-[#4A2060]">Preparing audio…</span>
        )}
        <button
          type="button"
          onClick={nextRate}
          aria-label={`Speed ${rateLabel}. Tap to change`}
          className="h-9 min-w-[52px] px-2 rounded-full bg-white border border-[#C8A8DC] text-[13px] font-bold tabular-nums text-[#4A2060] shrink-0"
        >
          {rateLabel}
        </button>
      </div>
      {seekRisk && (
        <p className="text-[12px] mt-1 text-[#B23A5E]">The audio plays, but jumping to another moment may not work.</p>
      )}
    </div>
  );
}
