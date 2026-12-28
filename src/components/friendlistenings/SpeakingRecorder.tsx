// Friendlistenings® — recorder for the speaking production step.
//
// Record → upload to audio/friendlistenings-speaking/{uid}/ → transcribe.
// The recording is handed over as soon as the upload finishes; a failed
// transcription never costs the student their audio.

'use client';

import { useEffect, useRef, useState } from 'react';
import { Mic, RotateCcw, Square } from 'lucide-react';
import { getDownloadURL, ref as storageRef, uploadBytes } from 'firebase/storage';
import { storage } from '@/lib/firebase/config';
import type { FLSpeaking } from '@/lib/friendlistenings/progressStore';

const MAX_SECONDS = 300;
const MIME_CANDIDATES = [
  'audio/webm;codecs=opus', 'audio/webm', 'audio/mp4;codecs=mp4a.40.2', 'audio/mp4',
];

type Phase = 'idle' | 'recording' | 'uploading' | 'transcribing';

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

export default function SpeakingRecorder({ uid, lessonId, minSeconds, value, onChange }: {
  /** Empty when nobody's work should be saved (teacher preview). */
  uid:        string;
  lessonId:   string;
  minSeconds: number;
  value:      FLSpeaking | null;
  onChange:   (s: FLSpeaking) => void;
}) {
  const [phase, setPhase] = useState<Phase>('idle');
  const [seconds, setSeconds] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const recorder = useRef<MediaRecorder | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const alive = useRef(true);

  const release = () => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
    recorder.current?.stream.getTracks().forEach(t => t.stop());
  };

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      // Leaving the step mid-recording discards it and frees the mic.
      if (recorder.current) recorder.current.onstop = null;
      release();
    };
  }, []);

  async function start() {
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!alive.current) { stream.getTracks().forEach(t => t.stop()); return; }
      const mimeType = MIME_CANDIDATES.find(t => MediaRecorder.isTypeSupported(t));
      const rec = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
      const chunks: Blob[] = [];
      const startedAt = Date.now();
      rec.ondataavailable = e => { if (e.data.size > 0) chunks.push(e.data); };
      rec.onstop = () => {
        release();
        void deliver(new Blob(chunks, { type: rec.mimeType }), Math.max(1, Math.round((Date.now() - startedAt) / 1000)));
      };
      recorder.current = rec;
      rec.start();
      setSeconds(0);
      setPhase('recording');
      timer.current = setInterval(() => {
        const s = Math.floor((Date.now() - startedAt) / 1000);
        setSeconds(s);
        if (s >= MAX_SECONDS && rec.state === 'recording') rec.stop();
      }, 250);
    } catch {
      setError('We could not use your microphone. Check the browser permissions and try again.');
    }
  }

  async function deliver(blob: Blob, durationSec: number) {
    if (blob.size === 0) {
      setError('The recording came out empty. Check your microphone and try again.');
      setPhase('idle');
      return;
    }
    const type = blob.type.split(';')[0] || 'audio/webm';
    const storagePath = `audio/friendlistenings-speaking/${uid}/${lessonId}-${Date.now()}.${type.includes('mp4') ? 'mp4' : 'webm'}`;
    let saved: FLSpeaking;
    setPhase('uploading');
    try {
      const target = storageRef(storage, storagePath);
      await uploadBytes(target, blob, { contentType: type });
      saved = {
        audioUrl: await getDownloadURL(target), storagePath, durationSec,
        transcript: '', recordedAt: new Date().toISOString(),
      };
      onChange(saved);
    } catch (err) {
      console.warn('[SpeakingRecorder] upload failed:', err);
      setError('Your recording could not be uploaded. Check your connection and record it again.');
      setPhase('idle');
      return;
    }

    setPhase('transcribing');
    try {
      const res = await fetch('/api/transcribe-speech', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ audioUrl: saved.audioUrl, language: 'en' }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const { text } = (await res.json()) as { text: string };
      onChange({ ...saved, transcript: text });
    } catch (err) {
      console.warn('[SpeakingRecorder] transcription failed:', err);
    }
    setPhase('idle');
  }

  if (!uid) {
    return (
      <p className="rounded-2xl border-2 border-dashed border-[#9B72B8] bg-white p-6 text-center text-sm text-[#4A2060]">
        🎙️ Recording is off in this view. Students record their answer here ({minSeconds}+ seconds).
      </p>
    );
  }

  const busy = phase === 'uploading' || phase === 'transcribing';
  return (
    <div className="rounded-2xl border-2 border-dashed border-[#9B72B8] bg-white p-5 space-y-3">
      {phase === 'recording' ? (
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <span className="font-serif text-2xl font-black text-[#4A2060] tabular-nums">
            🔴 {clock(seconds)} <span className="text-sm text-[#7A7387]">/ {clock(minSeconds)}</span>
          </span>
          <button
            type="button"
            onClick={() => recorder.current?.stop()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-black text-white bg-[#E87BAD] active:scale-95 transition"
          >
            <Square className="w-4 h-4" strokeWidth={2.5} /> Stop and send
          </button>
        </div>
      ) : (
        <div className="text-center space-y-2">
          <button
            type="button"
            onClick={start}
            disabled={busy}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-black text-white bg-[#9B72B8] disabled:opacity-50 active:scale-95 transition"
          >
            {value ? <RotateCcw className="w-4 h-4" strokeWidth={2.5} /> : <Mic className="w-4 h-4" strokeWidth={2.5} />}
            {phase === 'uploading' ? 'Uploading…' : phase === 'transcribing' ? 'Writing the transcript…' : value ? 'Record again' : 'Start recording'}
          </button>
          <p className="text-[12px] text-[#7A7387]">
            Target: {minSeconds} seconds. {value ? 'A new recording replaces this one.' : 'Your teacher will hear it.'}
          </p>
        </div>
      )}
      {value && phase !== 'recording' && (
        <div className="space-y-2">
          <audio controls className="w-full" src={value.audioUrl} preload="metadata" />
          {value.transcript && (
            <p className="text-[13px] text-[#2E2A33] bg-[#FFFDF5] border border-[#E8D8F5] rounded-xl px-3 py-2">
              {value.transcript}
            </p>
          )}
        </div>
      )}
      {error && <p role="alert" className="text-[12px] text-[#B23A5E] text-center">{error}</p>}
    </div>
  );
}
