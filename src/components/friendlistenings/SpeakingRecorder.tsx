// Friendlistenings® — recorder for the speaking production step.
//
// Same flow as the ATC interview practice: record → upload to
// audio/friendlistenings-speaking/{uid}/ → transcribe → AI feedback.
// The recording is handed over as soon as the upload finishes, so a failed
// transcript or grade never costs the student their audio.

'use client';

import { useEffect, useRef, useState } from 'react';
import { Loader2, Mic, RotateCcw, Square } from 'lucide-react';
import { getDownloadURL, ref as storageRef, uploadBytes } from 'firebase/storage';
import { ScoreBadge } from '@/components/friendlistenings/SpeakingFeedback';
import { auth, storage } from '@/lib/firebase/config';
import type { FLSpeaking, FLSpeakingGrade } from '@/lib/friendlistenings/progressStore';

const MAX_SECONDS = 300;
const KEEP_ATTEMPTS = 4;
const MIME_CANDIDATES = [
  'audio/webm;codecs=opus', 'audio/webm', 'audio/mp4;codecs=mp4a.40.2', 'audio/mp4',
];

type Phase = 'idle' | 'recording' | 'uploading' | 'transcribing' | 'grading';

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

async function post(url: string, body: unknown): Promise<Response> {
  const token = await auth.currentUser?.getIdToken();
  const res = await fetch(url, {
    method:  'POST',
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body:    JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`${url} HTTP ${res.status}`);
  return res;
}

export default function SpeakingRecorder({ uid, lessonId, minSeconds, value, onChange, onOpenFeedback }: {
  /** Empty when nobody's work should be saved (teacher preview). */
  uid:        string;
  lessonId:   string;
  minSeconds: number;
  value:      FLSpeaking | null;
  onChange:   (s: FLSpeaking) => void;
  /** Show the full feedback, transcript and older attempts. */
  onOpenFeedback: () => void;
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

  function cancel() {
    if (recorder.current) {
      recorder.current.onstop = null;
      if (recorder.current.state === 'recording') recorder.current.stop();
    }
    release();
    setPhase('idle');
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
        previous: value
          ? [{ audioUrl: value.audioUrl, recordedAt: value.recordedAt, score: value.grade?.score ?? null }, ...(value.previous ?? [])].slice(0, KEEP_ATTEMPTS)
          : [],
      };
      onChange(saved);
    } catch (err) {
      console.warn('[SpeakingRecorder] upload failed:', err);
      setError('Your recording could not be uploaded. Check your connection and record it again.');
      setPhase('idle');
      return;
    }

    await evaluate(saved);
  }

  /** Transcript, then AI feedback. Either can fail without losing the audio. */
  async function evaluate(recording: FLSpeaking) {
    setError(null);
    let current = recording;
    try {
      if (!current.transcript) {
        setPhase('transcribing');
        const res = await post('/api/transcribe-speech', { audioUrl: current.audioUrl, language: 'en' });
        const { text } = (await res.json()) as { text: string };
        if (!text || text.trim().length < 3) {
          setError('We could not hear you in this recording. Try again, closer to the microphone.');
          setPhase('idle');
          return;
        }
        current = { ...current, transcript: text };
        onChange(current);
      }
      setPhase('grading');
      const res = await post('/api/ai-grade-friendlistening', {
        lessonId, transcript: current.transcript, durationSec: current.durationSec,
      });
      onChange({ ...current, grade: (await res.json()) as FLSpeakingGrade });
    } catch (err) {
      console.warn('[SpeakingRecorder] feedback failed:', err);
      setError('Your recording is saved, but the feedback did not arrive.');
    }
    setPhase('idle');
  }

  if (!uid) {
    return (
      <p className="rounded-2xl border-2 border-dashed border-[#9B72B8] bg-white px-5 py-4 text-center text-[15px] text-[#4A2060]">
        Students record their answer here (about {minSeconds} seconds) and get a transcript and feedback. Recording is off in this view.
      </p>
    );
  }

  const busy = phase === 'uploading' || phase === 'transcribing' || phase === 'grading';
  const grade = value?.grade;

  if (phase === 'recording') {
    return (
      <div className="rounded-2xl border-2 border-[#E87BAD] bg-[#FBE7F1] px-5 py-4 flex items-center justify-center gap-4 flex-wrap">
        <span className="inline-flex items-center gap-3 text-[24px] font-extrabold text-[#4A2060] tabular-nums" role="timer">
          <span className="w-4 h-4 rounded-full bg-[#D6336C] animate-pulse motion-reduce:animate-none" />
          {clock(seconds)} <span className="text-[16px] font-semibold text-[#6B6478]">of {clock(minSeconds)}</span>
        </span>
        <button type="button" onClick={() => recorder.current?.stop()} className="h-11 px-5 rounded-xl text-[16px] font-bold text-white bg-[#B8336A] inline-flex items-center gap-2 active:scale-95 transition">
          <Square className="w-4 h-4" fill="currentColor" /> Stop and get feedback
        </button>
        <button type="button" onClick={cancel} className="h-11 px-3 text-[15px] font-bold text-[#7A3B5F] underline underline-offset-4">Cancel</button>
      </div>
    );
  }
  if (busy) {
    return (
      <p role="status" className="rounded-2xl border-2 border-[#E8D8F5] bg-[#F6F0FA] px-5 py-6 text-[17px] font-bold text-[#4A2060] flex items-center justify-center gap-3">
        <Loader2 className="w-5 h-5 animate-spin" strokeWidth={2.5} />
        {phase === 'uploading' ? 'Saving your recording…' : phase === 'transcribing' ? 'Writing the transcript…' : 'Preparing your feedback…'}
      </p>
    );
  }
  return (
    <div className="rounded-2xl border-2 border-dashed border-[#9B72B8] bg-white px-4 py-3.5 space-y-3">
      {value && (
        <>
          <audio controls className="w-full h-11" src={value.audioUrl} preload="metadata" />
          {grade && (
            <div className="flex items-start gap-3">
              <ScoreBadge score={grade.score} />
              <p lang="es" className="flex-1 text-[15.5px] leading-snug text-[#2E2A33]">{grade.feedback}</p>
            </div>
          )}
        </>
      )}
      {error && <p role="alert" className="text-[15px] font-semibold text-[#B23A5E]">{error}</p>}
      <div className="flex items-center justify-center gap-x-4 gap-y-2 flex-wrap">
        <button type="button" onClick={start} className="h-11 px-5 rounded-xl text-[16px] font-bold text-white bg-[#9B72B8] inline-flex items-center gap-2 active:scale-95 transition">
          {value ? <RotateCcw className="w-4 h-4" strokeWidth={2.5} /> : <Mic className="w-5 h-5" strokeWidth={2.5} />}
          {value ? 'Record again' : 'Record your answer'}
        </button>
        {value && !grade && (
          <button type="button" onClick={() => void evaluate(value)} className="h-11 text-[15px] font-bold text-[#6B4585] underline underline-offset-4">Get feedback</button>
        )}
        {value && (grade || value.transcript) && (
          <button type="button" onClick={onOpenFeedback} className="h-11 text-[15px] font-bold text-[#6B4585] underline underline-offset-4">See all the details</button>
        )}
      </div>
      {!value && <p className="text-center text-[14px] text-[#6B6478]">Speak for about {minSeconds} seconds. You get a transcript and feedback, and your teacher can listen too.</p>}
    </div>
  );
}
