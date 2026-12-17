// FriendlyTeaching.cl — Student · ATC Interview Simulator
//
// Student-facing variant of /dashboard/teacher/tools/interview-atc.
// Same 22-question DGAC pool, same block filter, same skeletons — but
// now the student records an audio answer per question, Whisper
// transcribes it, Claude grades it (0-5 + rubric + Spanish feedback),
// and the attempt lands in atcInterviewResponses/{uid}/responses/
// so the teacher can review the whole history later.
//
// No practice limit: each question can be re-recorded indefinitely,
// each attempt gets its own doc, history shows the full chain.
//
// Opt-in via EXTRA_SIDEBAR_FEATURES — the teacher turns it on at
// /dashboard/teacher/assign/extras and then the "ATC Interview" entry
// appears in the student's sidebar.

'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft, Sparkles, ChevronRight, RotateCcw, Shuffle, CheckCircle2, Globe2,
  Lightbulb, Mic, StopCircle, Loader2, AlertTriangle, Volume2, Trophy, Flame,
} from 'lucide-react';
import { auth, db, storage } from '@/lib/firebase/config';
import { onAuthStateChanged } from 'firebase/auth';
import { addDoc, collection, doc, serverTimestamp, updateDoc } from 'firebase/firestore';
import { ref as storageRef, uploadBytes, getDownloadURL } from 'firebase/storage';
import TopBar from '@/components/layout/TopBar';
import FullscreenButton, { useIsFullscreen } from '@/components/ui/FullscreenButton';
import { useAuthStore } from '@/store/authStore';
import {
  ATC_INTERVIEW_QUESTIONS,
  ATC_INTERVIEW_BLOCKS,
  ATC_INTERVIEW_BLOCK_META,
  atcQuestionCounts,
  type AtcInterviewBlock,
  type AtcInterviewQuestion,
} from '@/lib/data/dgacAtcInterview';
import { useAtcInterviewResponses, type AtcInterviewResponseDoc } from '@/hooks/useAtcInterviewResponses';

const LS_BLOCKS  = 'atc-interview-student:blocks:v1';
const LS_SHOW_ES = 'atc-interview-student:showEs:v1';

type RecState = 'idle' | 'recording' | 'uploading' | 'transcribing' | 'grading' | 'done' | 'error';

export default function StudentAtcInterviewPage() {
  const isFullscreen = useIsFullscreen();
  const { profile } = useAuthStore();

  const [uid, setUid] = useState<string>(() => auth.currentUser?.uid ?? '');
  useEffect(() => onAuthStateChanged(auth, (u) => setUid(u?.uid ?? '')), []);
  const teacherId = profile?.studentData?.approvedByTeacherId ?? '';

  const [selectedBlocks, setSelectedBlocks] = useState<Set<AtcInterviewBlock>>(new Set());
  const [showEs,         setShowEs]         = useState(false);
  const [index,    setIndex]    = useState(0);
  const [shuffled, setShuffled] = useState<string[]>([]);
  const [revealTips, setRevealTips] = useState(false);

  // Recorder state
  const [recState, setRecState] = useState<RecState>('idle');
  const [recError, setRecError] = useState('');
  const [lastAttemptId, setLastAttemptId] = useState<string | null>(null);
  const [elapsedSec, setElapsedSec] = useState(0);
  const chunks       = useRef<Blob[]>([]);
  const recorder     = useRef<MediaRecorder | null>(null);
  const streamRef    = useRef<MediaStream | null>(null);
  const startedAt    = useRef<number>(0);
  const elapsedTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  // History (live Firestore sub)
  const { byQuestion, rows } = useAtcInterviewResponses(uid);

  // Hydrate from LS
  useEffect(() => {
    try {
      const b = localStorage.getItem(LS_BLOCKS);
      if (b) {
        const arr = JSON.parse(b) as string[];
        const valid = new Set<AtcInterviewBlock>();
        arr.forEach(s => {
          if (ATC_INTERVIEW_BLOCKS.includes(s as AtcInterviewBlock)) {
            valid.add(s as AtcInterviewBlock);
          }
        });
        setSelectedBlocks(valid);
      }
      const es = localStorage.getItem(LS_SHOW_ES);
      if (es === '1') setShowEs(true);
    } catch { /* ignore */ }
  }, []);
  useEffect(() => { try { localStorage.setItem(LS_BLOCKS,  JSON.stringify([...selectedBlocks])); } catch {} }, [selectedBlocks]);
  useEffect(() => { try { localStorage.setItem(LS_SHOW_ES, showEs ? '1' : '0'); } catch {} }, [showEs]);

  const pool = useMemo<AtcInterviewQuestion[]>(() => {
    if (selectedBlocks.size === 0) return ATC_INTERVIEW_QUESTIONS;
    return ATC_INTERVIEW_QUESTIONS.filter(q => selectedBlocks.has(q.block));
  }, [selectedBlocks]);

  useEffect(() => {
    setShuffled(pool.map(q => q.id));
    setIndex(0);
    setRevealTips(false);
    setLastAttemptId(null);
  }, [pool]);

  const current = useMemo(() => {
    if (shuffled.length === 0) return null;
    const id = shuffled[index % shuffled.length];
    return pool.find(q => q.id === id) ?? null;
  }, [shuffled, index, pool]);

  const counts = useMemo(() => atcQuestionCounts(), []);

  // History for the CURRENT question
  const currentHistory: AtcInterviewResponseDoc[] = current ? (byQuestion.get(current.id) ?? []) : [];

  function toggleBlock(b: AtcInterviewBlock) {
    setSelectedBlocks(prev => {
      const next = new Set(prev);
      if (next.has(b)) next.delete(b); else next.add(b);
      return next;
    });
  }

  function shuffleDeck() {
    const arr = [...shuffled];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    setShuffled(arr);
    setIndex(0);
    setRevealTips(false);
    setLastAttemptId(null);
  }

  function next() {
    setIndex(i => (i + 1) % shuffled.length);
    setRevealTips(false);
    setLastAttemptId(null);
    setRecError('');
    setRecState('idle');
  }

  // ─── Recording ────────────────────────────────────────────────
  async function startRecording() {
    if (!current || !uid) return;
    setRecError('');
    try {
      const s = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = s;
      const candidates = [
        'audio/webm;codecs=opus', 'audio/webm',
        'audio/mp4;codecs=mp4a.40.2', 'audio/mp4',
      ];
      const mimeType = candidates.find(t => MediaRecorder.isTypeSupported(t)) ?? '';
      const rec = mimeType ? new MediaRecorder(s, { mimeType }) : new MediaRecorder(s);
      chunks.current = [];
      rec.ondataavailable = (e) => { if (e.data.size > 0) chunks.current.push(e.data); };
      rec.start();
      recorder.current = rec;
      startedAt.current = Date.now();
      setElapsedSec(0);
      elapsedTimer.current = setInterval(() => {
        setElapsedSec(Math.floor((Date.now() - startedAt.current) / 1000));
      }, 250);
      setRecState('recording');
    } catch (err) {
      console.error('[atc-interview] mic error:', err);
      setRecError('No se pudo acceder al micrófono. Revisa los permisos del navegador.');
      setRecState('error');
    }
  }

  async function stopAndProcess() {
    if (!recorder.current || !current || !uid) return;
    const recMime = recorder.current.mimeType || 'audio/webm';
    const bareMime = recMime.split(';')[0].trim() || 'audio/webm';
    setRecState('uploading');
    if (elapsedTimer.current) { clearInterval(elapsedTimer.current); elapsedTimer.current = null; }

    await new Promise<void>((resolve) => {
      const rec = recorder.current!;
      rec.onstop = () => resolve();
      rec.stop();
    });
    streamRef.current?.getTracks().forEach(t => t.stop());

    const blob = new Blob(chunks.current, { type: recMime });
    if (blob.size === 0) {
      setRecError('La grabación quedó vacía. Revisa el micrófono y prueba de nuevo.');
      setRecState('error');
      return;
    }
    const durationSec = Math.max(1, Math.floor((Date.now() - startedAt.current) / 1000));
    const ext = bareMime.includes('mp4') ? 'mp4' : bareMime.includes('wav') ? 'wav' : 'webm';
    const path = `audio/atc-interview/${uid}/${current.id}-${Date.now()}.${ext}`;

    try {
      // 1 · upload the audio
      const sref = storageRef(storage, path);
      await uploadBytes(sref, blob, { contentType: bareMime });
      const audioUrl = await getDownloadURL(sref);

      // 2 · write the initial doc (so the student sees the attempt
      //     in the history immediately, even if grading fails).
      const ref = await addDoc(collection(db, 'atcInterviewResponses', uid, 'responses'), {
        studentId:   uid,
        teacherId:   teacherId || null,
        questionId:  current.id,
        question:    current.question,
        block:       current.block,
        transcript:  '',
        audioUrl,
        storagePath: path,
        durationSec,
        createdAt:   serverTimestamp(),
      });
      setLastAttemptId(ref.id);

      // 3 · Whisper
      setRecState('transcribing');
      const wRes = await fetch('/api/transcribe-speech', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ audioUrl, language: 'en' }),
      });
      if (!wRes.ok) {
        const err = await wRes.text().catch(() => '');
        throw new Error(`transcribe ${wRes.status}: ${err.slice(0, 120)}`);
      }
      const { text: transcript } = (await wRes.json()) as { text: string };
      await updateDoc(doc(db, 'atcInterviewResponses', uid, 'responses', ref.id), {
        transcript: transcript || '',
      });
      if (!transcript || transcript.trim().length < 3) {
        await updateDoc(doc(db, 'atcInterviewResponses', uid, 'responses', ref.id), {
          aiError: 'Transcripción vacía o muy corta.',
        });
        setRecError('No alcanzamos a escucharte. Prueba de nuevo, hablando más cerca del micrófono.');
        setRecState('error');
        return;
      }

      // 4 · Grading
      setRecState('grading');
      const gRes = await fetch('/api/ai-grade-atc-interview', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({
          question:    current.question,
          block:       current.block,
          skeleton:    current.skeleton,
          vocab:       current.vocab,
          transcript,
          durationSec,
        }),
      });
      if (!gRes.ok) {
        const err = await gRes.text().catch(() => '');
        await updateDoc(doc(db, 'atcInterviewResponses', uid, 'responses', ref.id), {
          aiError: `grade ${gRes.status}: ${err.slice(0, 120)}`,
        });
        throw new Error(`grade ${gRes.status}`);
      }
      const grading = await gRes.json();
      await updateDoc(doc(db, 'atcInterviewResponses', uid, 'responses', ref.id), {
        score:        grading.rawScore05,
        rubric:       grading.rubric,
        feedback:     grading.feedback,
        strengths:    grading.strengths,
        improvements: grading.improvements,
        gradedAt:     serverTimestamp(),
      });
      setRecState('done');
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error('[atc-interview] record pipeline error:', msg);
      setRecError(`Falló la calificación: ${msg}. Tu grabación quedó guardada en el historial.`);
      setRecState('error');
    }
  }

  function cancelRecording() {
    if (elapsedTimer.current) { clearInterval(elapsedTimer.current); elapsedTimer.current = null; }
    if (recorder.current && recorder.current.state === 'recording') {
      try { recorder.current.stop(); } catch { /* ignore */ }
    }
    streamRef.current?.getTracks().forEach(t => t.stop());
    chunks.current = [];
    setElapsedSec(0);
    setRecState('idle');
  }

  const lastAttempt = lastAttemptId ? rows.find(r => r.id === lastAttemptId) : null;

  return (
    <div className={`${isFullscreen ? '' : 'min-h-screen'} bg-grid`}>
      <div className={isFullscreen ? 'p-4' : 'p-4 sm:p-6 lg:p-8'}>
        {!isFullscreen && (
          <TopBar
            title="ATC Interview"
            subtitle="Práctica para tu entrevista en la DGAC. Cada respuesta se graba, se transcribe y se califica por IA."
            breadcrumbs={[
              { label: 'Dashboard', href: '/dashboard/student' },
              { label: 'ATC Interview' },
            ]}
            actions={
              <div className="hidden sm:flex items-center gap-2 bg-[#ecfeff] pl-2 pr-3 py-1.5 rounded-2xl border border-[#a5f3fc] shadow-sm">
                <div className="w-7 h-7 rounded-lg bg-sky-500 text-white flex items-center justify-center flex-shrink-0">
                  <Trophy className="w-3.5 h-3.5" strokeWidth={2.5} />
                </div>
                <div className="flex flex-col items-start leading-none">
                  <span className="text-[10px] font-bold text-sky-700 uppercase tracking-wider">Attempts</span>
                  <span className="text-xs font-extrabold text-[#0c4a6e] leading-none mt-0.5">
                    {rows.length}
                  </span>
                </div>
              </div>
            }
          />
        )}

        <div className="max-w-4xl mx-auto mt-6">

          {/* Hero */}
          <div
            className="rounded-3xl p-5 relative overflow-hidden mb-5 shadow-sm border border-[#bae6fd]/60"
            style={{ background: 'linear-gradient(to right, #ffffff, #f0f9ff, #cffafe)' }}
          >
            <div className="absolute -right-6 -bottom-6 w-40 h-40 rounded-full pointer-events-none" style={{ background: 'rgba(14,165,233,0.18)', filter: 'blur(32px)' }} />
            <div className="relative z-10 text-center space-y-2 max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-sky-100 px-3 py-1 rounded-full text-sky-800 text-xs font-extrabold">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" strokeWidth={2.25} />
                <span>DGAC · {ATC_INTERVIEW_QUESTIONS.length} questions</span>
              </div>
              <h1 className="font-fun text-2xl md:text-3xl font-bold text-[#0c4a6e] tracking-tight">
                ATC Interview
              </h1>
              <p className="font-serif italic text-sm text-[#334155] leading-relaxed" style={{ fontVariationSettings: '"SOFT" 50' }}>
                Graba tu respuesta a cada pregunta. La IA la transcribe y te
                califica (0-5 + feedback). Sin límite de intentos — practica
                hasta sentirte listo.
              </p>
            </div>
          </div>

          {/* Block filter + Spanish toggle */}
          <div className="mb-4">
            <div className="flex flex-wrap justify-center gap-2 mb-2">
              {ATC_INTERVIEW_BLOCKS.map(b => {
                const meta = ATC_INTERVIEW_BLOCK_META[b];
                const active = selectedBlocks.has(b);
                return (
                  <button key={b} onClick={() => toggleBlock(b)}
                    className={`text-xs font-bold px-3 py-1.5 rounded-full border-2 transition-all ${
                      active
                        ? `${meta.chipBg} ${meta.chipText} border-transparent shadow-sm`
                        : 'bg-white text-[#0c4a6e] border-[#bae6fd] hover:border-sky-400'
                    }`}
                  >
                    {meta.emoji} {meta.label} <span className="opacity-70 ml-1">· {counts[b]}</span>
                  </button>
                );
              })}
              {selectedBlocks.size > 0 && (
                <button onClick={() => setSelectedBlocks(new Set())}
                  className="text-xs font-bold px-3 py-1.5 rounded-full bg-white text-sky-700 border-2 border-dashed border-[#bae6fd] hover:border-sky-400">
                  All blocks
                </button>
              )}
            </div>
            <div className="flex justify-center">
              <button onClick={() => setShowEs(v => !v)}
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-sky-700 hover:text-sky-900 bg-white border border-sky-200 rounded-full px-3 py-1"
              >
                <Globe2 className="w-3 h-3" strokeWidth={2.4} />
                {showEs ? 'Hide Spanish' : 'Show Spanish'}
              </button>
            </div>
          </div>

          {/* Current question */}
          {current && (
            <div className="rounded-3xl bg-white shadow-md border-2 p-6 md:p-7 mb-4"
              style={{ borderColor: ATC_INTERVIEW_BLOCK_META[current.block].accent + '55' }}>

              <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                <div className="inline-flex items-center gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.2em] px-2.5 py-1 rounded-full text-white"
                    style={{ background: ATC_INTERVIEW_BLOCK_META[current.block].accent }}>
                    {ATC_INTERVIEW_BLOCK_META[current.block].emoji} {current.block}
                  </span>
                  {current.official && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-[0.2em] px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
                      ⭐ Official ETA
                    </span>
                  )}
                </div>
                <span className="text-[11px] font-semibold text-slate-400">
                  {(index % shuffled.length) + 1} / {shuffled.length}
                  {currentHistory.length > 0 && <span className="ml-2 inline-flex items-center gap-1 text-emerald-600 font-bold">
                    <Flame className="w-3 h-3" strokeWidth={2.5} />{currentHistory.length} attempt{currentHistory.length === 1 ? '' : 's'}
                  </span>}
                </span>
              </div>

              <h2 className="font-serif text-2xl md:text-[28px] font-bold text-[#0c4a6e] leading-tight mb-2">
                {current.question}
              </h2>
              {showEs && current.questionEs && (
                <p className="text-sm italic text-slate-500 mb-3">{current.questionEs}</p>
              )}
              {current.hint && (
                <p className="text-[12px] text-amber-700 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 inline-flex items-start gap-2 mb-4">
                  <Lightbulb className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" strokeWidth={2.4} />
                  <span>{current.hint}</span>
                </p>
              )}

              {!revealTips && (
                <button type="button" onClick={() => setRevealTips(true)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold text-sky-700 bg-sky-50 border-2 border-sky-200 hover:bg-sky-100 transition-colors mb-4"
                >
                  <Lightbulb className="w-3.5 h-3.5" strokeWidth={2.5} />
                  Show skeleton &amp; chunks
                </button>
              )}

              {revealTips && (
                <div className="space-y-3 mt-3 mb-4">
                  <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
                    <p className="text-[10px] font-black uppercase tracking-wider text-slate-500 mb-2">Skeleton</p>
                    <ul className="space-y-1.5 text-sm text-slate-700 leading-snug">
                      <li><span className="inline-block w-12 text-[10px] font-black uppercase tracking-wider text-sky-600 mr-2">Open</span>{current.skeleton.open}</li>
                      <li><span className="inline-block w-12 text-[10px] font-black uppercase tracking-wider text-violet-600 mr-2">Body</span>{current.skeleton.body}</li>
                      <li><span className="inline-block w-12 text-[10px] font-black uppercase tracking-wider text-emerald-600 mr-2">Close</span>{current.skeleton.close}</li>
                    </ul>
                  </div>
                  <div className="rounded-2xl bg-sky-50 border border-sky-200 p-4">
                    <p className="text-[10px] font-black uppercase tracking-wider text-sky-700 mb-2">Useful chunks</p>
                    <ul className="space-y-1 text-sm text-[#0c4a6e] leading-snug">
                      {current.vocab.map((v, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="flex-shrink-0 w-4 h-4 rounded-full bg-sky-500 text-white text-[9px] font-bold flex items-center justify-center mt-0.5">{i+1}</span>
                          <span>{v}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Recorder */}
              <RecorderPanel
                state={recState}
                elapsedSec={elapsedSec}
                error={recError}
                onStart={startRecording}
                onStop={stopAndProcess}
                onCancel={cancelRecording}
                onRetry={() => { setRecState('idle'); setLastAttemptId(null); setRecError(''); }}
              />

              {/* Latest attempt grading */}
              {lastAttempt && (recState === 'done' || recState === 'error') && (
                <AttemptCard attempt={lastAttempt} isLatest />
              )}
            </div>
          )}

          {/* Navigation */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
            <button type="button" onClick={next}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-white bg-gradient-to-r from-sky-600 to-cyan-500 shadow-md hover:shadow-lg transition-all">
              Next question <ChevronRight className="w-4 h-4" strokeWidth={2.5} />
            </button>
            <button type="button" onClick={shuffleDeck}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold text-sky-700 bg-white border-2 border-sky-200 hover:border-sky-400">
              <Shuffle className="w-3.5 h-3.5" strokeWidth={2.5} /> Shuffle
            </button>
            <button type="button" onClick={() => { setIndex(0); setRevealTips(false); setLastAttemptId(null); }}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-full text-[11px] font-semibold text-slate-500 hover:text-sky-700">
              <RotateCcw className="w-3 h-3" /> Back to #1
            </button>
            <FullscreenButton />
          </div>

          {/* Previous attempts for this question */}
          {current && currentHistory.length > 0 && (
            <div className="rounded-3xl bg-white border border-sky-200 shadow-sm p-5">
              <p className="font-fun text-sm font-bold text-[#0c4a6e] mb-3 inline-flex items-center gap-2">
                <Flame className="w-4 h-4 text-amber-500" strokeWidth={2.4} />
                Tu historial en esta pregunta
              </p>
              <div className="space-y-2">
                {currentHistory.slice(0, 5).map(a => (
                  <AttemptCard key={a.id} attempt={a} isLatest={a.id === lastAttemptId} compact />
                ))}
                {currentHistory.length > 5 && (
                  <p className="text-[11px] text-slate-400 italic text-center">
                    + {currentHistory.length - 5} más atrás.
                  </p>
                )}
              </div>
            </div>
          )}

          <div className="mt-6 text-center">
            <Link href="/dashboard/student" className="inline-flex items-center gap-1 text-[11px] font-semibold text-sky-700 hover:text-sky-900">
              <ArrowLeft className="w-3 h-3" /> Back to dashboard
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Recorder panel ─────────────────────────────────────────────

function RecorderPanel({
  state, elapsedSec, error, onStart, onStop, onCancel, onRetry,
}: {
  state: RecState;
  elapsedSec: number;
  error: string;
  onStart: () => void;
  onStop: () => void;
  onCancel: () => void;
  onRetry: () => void;
}) {
  const mm = Math.floor(elapsedSec / 60).toString().padStart(1, '0');
  const ss = (elapsedSec % 60).toString().padStart(2, '0');

  if (state === 'idle') {
    return (
      <div className="rounded-2xl bg-sky-50 border-2 border-sky-200 p-4 text-center">
        <button type="button" onClick={onStart}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-white bg-gradient-to-r from-sky-600 to-cyan-500 shadow-md hover:shadow-lg">
          <Mic className="w-4 h-4" strokeWidth={2.5} />
          Grabar respuesta
        </button>
        <p className="text-[11px] text-sky-700 mt-2">Habla 60-90 segundos. Al detener, la IA transcribe y califica.</p>
      </div>
    );
  }

  if (state === 'recording') {
    return (
      <div className="rounded-2xl bg-rose-50 border-2 border-rose-300 p-4 text-center">
        <div className="inline-flex items-center gap-2 text-rose-700 font-bold text-sm mb-3">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500"></span>
          </span>
          Grabando · {mm}:{ss}
        </div>
        <div className="flex justify-center gap-2">
          <button type="button" onClick={onStop}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-white bg-gradient-to-r from-rose-600 to-pink-500 shadow-md">
            <StopCircle className="w-4 h-4" strokeWidth={2.5} /> Detener y calificar
          </button>
          <button type="button" onClick={onCancel}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold text-rose-700 bg-white border-2 border-rose-200">
            Cancelar
          </button>
        </div>
      </div>
    );
  }

  if (state === 'uploading' || state === 'transcribing' || state === 'grading') {
    const label =
      state === 'uploading'    ? 'Subiendo audio…' :
      state === 'transcribing' ? 'Transcribiendo con IA…' :
                                 'Calificando con IA…';
    return (
      <div className="rounded-2xl bg-violet-50 border-2 border-violet-200 p-4 text-center">
        <div className="inline-flex items-center gap-2 text-violet-700 font-bold text-sm">
          <Loader2 className="w-4 h-4 animate-spin" strokeWidth={2.5} />
          {label}
        </div>
      </div>
    );
  }

  if (state === 'done') {
    return (
      <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-200 p-4 text-center">
        <div className="inline-flex items-center gap-2 text-emerald-700 font-bold text-sm mb-2">
          <CheckCircle2 className="w-4 h-4" strokeWidth={2.5} /> Respuesta calificada
        </div>
        <button type="button" onClick={onRetry}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold text-sky-700 bg-white border-2 border-sky-200 hover:border-sky-400">
          <Mic className="w-3.5 h-3.5" strokeWidth={2.5} /> Grabar otra vez
        </button>
      </div>
    );
  }

  // error
  return (
    <div className="rounded-2xl bg-rose-50 border-2 border-rose-200 p-4">
      <div className="inline-flex items-start gap-2 text-rose-700 text-sm mb-2">
        <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" strokeWidth={2.5} />
        <span>{error || 'Algo salió mal.'}</span>
      </div>
      <button type="button" onClick={onRetry}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold text-rose-700 bg-white border-2 border-rose-200">
        <Mic className="w-3.5 h-3.5" strokeWidth={2.5} /> Intentar de nuevo
      </button>
    </div>
  );
}

// ─── Attempt card (used both for the latest attempt + history) ──

function AttemptCard({ attempt, isLatest, compact }: {
  attempt: AtcInterviewResponseDoc;
  isLatest?: boolean;
  compact?: boolean;
}) {
  const score = attempt.score;
  const scoreColor =
    score == null          ? 'bg-slate-200 text-slate-600' :
    score >= 4             ? 'bg-emerald-500 text-white'    :
    score >= 3             ? 'bg-sky-500 text-white'         :
    score >= 2             ? 'bg-amber-500 text-white'       :
                             'bg-rose-500 text-white';
  return (
    <div className={`rounded-2xl ${isLatest ? 'bg-emerald-50 border-emerald-300' : 'bg-white border-slate-200'} border p-3 mt-3`}>
      <div className="flex items-center gap-3 mb-2">
        <span className={`flex-shrink-0 w-10 h-10 rounded-xl ${scoreColor} inline-flex items-center justify-center font-fun font-black text-base`}>
          {score != null ? `${score}/5` : '…'}
        </span>
        <div className="flex-1 min-w-0">
          <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
            {attempt.durationSec}s · {attempt.gradedAt ? 'calificada' : attempt.aiError ? 'error' : 'procesando'}
          </p>
          {attempt.audioUrl && (
            <audio controls src={attempt.audioUrl} className="w-full h-7 mt-1" preload="none" />
          )}
        </div>
      </div>

      {attempt.transcript && !compact && (
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 mb-2">
          <p className="text-[10px] font-black uppercase tracking-wider text-slate-500 mb-1">Transcripción</p>
          <p className="text-[13px] text-slate-700 leading-snug italic">&ldquo;{attempt.transcript}&rdquo;</p>
        </div>
      )}

      {attempt.feedback && (
        <div className="rounded-xl bg-[#f3eefc] border border-[#e5d9f2] p-3 mb-2">
          <p className="text-[10px] font-black uppercase tracking-wider text-[#845ec2] mb-1">Feedback</p>
          <p className="text-[13px] text-[#4b3869] leading-snug">{attempt.feedback}</p>
        </div>
      )}

      {!compact && attempt.rubric && (
        <div className="grid grid-cols-4 gap-1.5 mb-2">
          {([
            ['fluency',     'Fluency'],
            ['content',     'Content'],
            ['languageUse', 'Language'],
            ['coverage',    'Coverage'],
          ] as const).map(([k, lbl]) => (
            <div key={k} className="rounded-lg bg-slate-50 border border-slate-200 text-center p-1.5">
              <p className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">{lbl}</p>
              <p className="font-fun text-sm font-bold text-[#0c4a6e]">{attempt.rubric![k]}/5</p>
            </div>
          ))}
        </div>
      )}

      {!compact && (attempt.strengths?.length || attempt.improvements?.length) ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {attempt.strengths?.length ? (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-2.5">
              <p className="text-[10px] font-black uppercase tracking-wider text-emerald-700 mb-1">Strengths</p>
              <ul className="text-[12px] text-emerald-900 space-y-0.5">
                {attempt.strengths.map((s, i) => <li key={i}>· {s}</li>)}
              </ul>
            </div>
          ) : null}
          {attempt.improvements?.length ? (
            <div className="rounded-xl bg-amber-50 border border-amber-200 p-2.5">
              <p className="text-[10px] font-black uppercase tracking-wider text-amber-700 mb-1">Improve</p>
              <ul className="text-[12px] text-amber-900 space-y-0.5">
                {attempt.improvements.map((s, i) => <li key={i}>· {s}</li>)}
              </ul>
            </div>
          ) : null}
        </div>
      ) : null}

      {attempt.aiError && (
        <p className="text-[11px] text-rose-600 mt-2 inline-flex items-center gap-1">
          <AlertTriangle className="w-3 h-3" strokeWidth={2.5} /> {attempt.aiError}
        </p>
      )}
    </div>
  );
}
