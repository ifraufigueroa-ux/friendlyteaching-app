// Friendlistenings® — teacher catalog.
//
// Lists every published Friendlistenings lesson with its target chunks,
// opens the student runner in a new tab for preview, and — the piece this
// screen owns — generates the shared audio for each lesson via ElevenLabs.
// The generated URL is written to Firestore so every student loads the same
// MP3 instead of each teacher paying for their own.

'use client';
import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight, Clock, Headphones, Sparkles,
  Mic, CheckCircle2, AlertTriangle, RotateCcw, Download, UserPlus,
} from 'lucide-react';
import { getAuth, onAuthStateChanged } from 'firebase/auth';
import { ref as storageRef, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage } from '@/lib/firebase/config';
import TopBar from '@/components/layout/TopBar';
import { FRIENDLISTENINGS_LESSONS } from '@/lib/data/friendlistenings';
import {
  loadFriendlisteningsAudio, saveFriendlisteningsAudio,
} from '@/lib/friendlistenings/audioStore';
import { exportLessonToHTML } from '@/lib/friendlistenings/exportHTML';
import type { FLLesson, FLStepLanguageAwareness } from '@/types/friendlistenings';
import { useAuthStore } from '@/store/authStore';
import { useStudents } from '@/hooks/useStudents';
import { useTeacherListeningAssignments } from '@/hooks/useFriendlisteningAssignments';
import AssignFriendlyLessonModal from '@/components/teacher/AssignFriendlyLessonModal';
import { LevelFolder, LEVEL_ORDER, LEVEL_SEQUENCE, getLevelTheme } from '@/components/friendlistenings/LevelFolder';
import { LayoutGrid, List } from 'lucide-react';

const COLLAPSED_LS_KEY = 'friendlistenings_teacher_collapsed_levels';
const VIEW_MODE_LS_KEY = 'friendlistenings_teacher_view_mode';

const LEVEL_TONE: Record<string, string> = {
  A1: '#7ED6E0', A2: '#7BC67E', B1: '#F4A261', 'B1+': '#E88C3F',
  B2: '#9B72B8', 'B2+': '#845ec2', C1: '#E87BAD', C2: '#4A2060',
};

export default function FriendlisteningsTeacherIndex() {
  const { firebaseUser } = useAuthStore();
  const teacherId = firebaseUser?.uid ?? '';
  const { students } = useStudents();
  const activeStudents = useMemo(
    () => students
      .filter(s => s.status === 'active' || s.status === 'approved')
      .map(s => ({ uid: s.uid, fullName: s.fullName })),
    [students],
  );
  const { assignments } = useTeacherListeningAssignments(teacherId);
  const [modalLesson, setModalLesson] = useState<FLLesson | null>(null);

  // Build a per-lesson count of how many students currently have this
  // lesson assigned — surfaces on each card so the teacher knows at a
  // glance who is covered.
  const assignedCountByLesson = useMemo(() => {
    const m = new Map<string, number>();
    for (const a of assignments) {
      m.set(a.lessonId, (m.get(a.lessonId) ?? 0) + 1);
    }
    return m;
  }, [assignments]);

  // Group every published Friendlistening by CEFR level so each section
  // gets its own manila folder. Order follows LEVEL_ORDER from the
  // shared chrome.
  const byLevel = useMemo(() => {
    const m = new Map<string, FLLesson[]>();
    for (const l of FRIENDLISTENINGS_LESSONS) {
      const list = m.get(l.level) ?? [];
      list.push(l);
      m.set(l.level, list);
    }
    return m;
  }, []);
  const orderedLevels = useMemo(
    () => Array.from(byLevel.keys()).sort((a, b) => (LEVEL_ORDER[a] ?? 99) - (LEVEL_ORDER[b] ?? 99)),
    [byLevel],
  );

  // Which audios are already generated — one Firestore read per lesson at
  // mount, result cached. Drives the "X with audio" count on the folder
  // tab so the teacher knows at a glance how much prep is left per level.
  const [audioReady, setAudioReady] = useState<Set<string>>(new Set());
  useEffect(() => {
    let alive = true;
    (async () => {
      const results = await Promise.all(
        FRIENDLISTENINGS_LESSONS.map(l => loadFriendlisteningsAudio(l.id).then(url => ({ id: l.id, hasAudio: !!url }))),
      );
      if (!alive) return;
      setAudioReady(new Set(results.filter(r => r.hasAudio).map(r => r.id)));
    })();
    return () => { alive = false; };
  }, []);

  // Collapsed state persisted so the teacher doesn't re-collapse on every
  // route visit. Default: everything COLLAPSED — teacher feedback 2026-12-18
  // was that open-by-default at this scale is overwhelming; they want to
  // pick a level and dive in.
  const [collapsed, setCollapsed] = useState<Set<string>>(() => new Set(LEVEL_SEQUENCE));
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(COLLAPSED_LS_KEY);
      if (raw) setCollapsed(new Set(JSON.parse(raw) as string[]));
    } catch { /* localStorage may be blocked — just keep default collapsed */ }
  }, []);
  // Accordion behaviour (teacher request 2026-12-18): opening one
  // level collapses every other level. Clicking an already-open level
  // closes it. Keeps the page from turning into a wall of expanded cards.
  const toggleLevel = useCallback((lvl: string) => {
    setCollapsed(prev => {
      const wasOpen = !prev.has(lvl);
      const next = new Set<string>(LEVEL_SEQUENCE);
      if (!wasOpen) next.delete(lvl); // open THIS one, collapse the rest
      try { window.localStorage.setItem(COLLAPSED_LS_KEY, JSON.stringify(Array.from(next))); } catch { /* ignore */ }
      return next;
    });
  }, []);

  // View mode: 'list' (vertical stack) or 'grid' (2-col mosaic, DEFAULT).
  // Persisted in localStorage. Teacher-only preference for now.
  // Default flipped to 'grid' 2026-12-18 per teacher request — when a
  // folder is opened, lesson cards render as a mosaic rather than a
  // long single-column stack.
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('grid');
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(VIEW_MODE_LS_KEY);
      if (saved === 'grid' || saved === 'list') setViewMode(saved);
    } catch { /* ignore */ }
  }, []);
  const setView = useCallback((m: 'list' | 'grid') => {
    setViewMode(m);
    try { window.localStorage.setItem(VIEW_MODE_LS_KEY, m); } catch { /* ignore */ }
  }, []);

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#E8D8F5] to-[#FFFDF5] text-[#2E2A33]">
      <div className="max-w-5xl mx-auto px-6 pt-6 pb-16">
        <TopBar
          title="Friendlistenings®"
          subtitle="CLT listening lessons. Lead-in → vocab → prediction → gist → detail → language → practice → production."
          breadcrumbs={[
            { label: 'Dashboard', href: '/dashboard' },
            { label: 'Friendlistenings' },
          ]}
        />

        {FRIENDLISTENINGS_LESSONS.length === 0 ? (
          <p className="text-center text-sm text-[#7A7387] mt-20">
            No lessons published yet.
          </p>
        ) : (
          <>
            {/* View toggle — list (vertical stack) vs grid (2-col mosaic). */}
            <div className="mt-6 flex items-center justify-end gap-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-[#7A7387]">View</span>
              <div className="inline-flex rounded-full border border-[#C8A8DC]/50 bg-white/60 p-0.5 shadow-sm">
                <button
                  type="button"
                  onClick={() => setView('list')}
                  aria-pressed={viewMode === 'list'}
                  className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider transition-colors ${
                    viewMode === 'list'
                      ? 'bg-gradient-to-r from-[#5A3D7A] to-[#9B7CB8] text-white shadow'
                      : 'text-[#5A3D7A] hover:bg-[#F3EEFF]'
                  }`}
                  title="Stacked list view"
                >
                  <List className="w-3.5 h-3.5" strokeWidth={2.5} />
                  List
                </button>
                <button
                  type="button"
                  onClick={() => setView('grid')}
                  aria-pressed={viewMode === 'grid'}
                  className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider transition-colors ${
                    viewMode === 'grid'
                      ? 'bg-gradient-to-r from-[#5A3D7A] to-[#9B7CB8] text-white shadow'
                      : 'text-[#5A3D7A] hover:bg-[#F3EEFF]'
                  }`}
                  title="Mosaic grid view"
                >
                  <LayoutGrid className="w-3.5 h-3.5" strokeWidth={2.5} />
                  Grid
                </button>
              </div>
            </div>

            <div className={`mt-4 ${viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 gap-5' : 'space-y-6'}`}>
              {orderedLevels.map(level => {
                const rows = byLevel.get(level) ?? [];
                const theme = getLevelTheme(level);
                const isOpen = !collapsed.has(level);
                // Prep signals the teacher cares about:
                //   doneCount       = lessons with audio already generated
                //   inProgressCount = lessons without audio but currently
                //                     assigned to at least one student
                const withAudio = rows.filter(l => audioReady.has(l.id)).length;
                const assignedNoAudio = rows.filter(l =>
                  !audioReady.has(l.id) && (assignedCountByLesson.get(l.id) ?? 0) > 0,
                ).length;
                const previewEmojis = rows.slice(0, 5).map(l => l.cover.emoji ?? '🎧');
                const toStart = Math.max(0, rows.length - withAudio - assignedNoAudio);
                const sublabel =
                  `${withAudio} audio ready` +
                  (assignedNoAudio > 0 ? ` · ${assignedNoAudio} assigned without audio` : '') +
                  (toStart > 0 ? ` · ${toStart} to prep` : '');
                const topRight =
                  `${rows.length} ${rows.length === 1 ? 'lesson' : 'lessons'}` +
                  (withAudio > 0 ? ` · ${withAudio} audio ready` : '');
                // In grid mode, an open folder spans the full row so its
                // (potentially many) lesson cards aren't crammed into a
                // single column. Collapsed folders stay in the 2-up mosaic.
                const openSpanClass = viewMode === 'grid' && isOpen ? 'md:col-span-2' : '';
                return (
                  <div key={level} className={openSpanClass}>
                    <LevelFolder
                      level={level}
                      theme={theme}
                      count={rows.length}
                      doneCount={withAudio}
                      inProgressCount={assignedNoAudio}
                      previewEmojis={previewEmojis}
                      isOpen={isOpen}
                      onToggle={() => toggleLevel(level)}
                      sublabel={sublabel}
                      topRightLabel={topRight}
                      showProgress={false}
                    >
                      {/* Lesson cards inside an open folder — always a
                          responsive mosaic grid (teacher request
                          2026-12-18). Stacks on narrow screens, 2 columns
                          at md, 3 columns once there's headroom.
                          TeacherLessonCard was redesigned to fit a
                          grid cell. */}
                      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                        {rows.map(lesson => (
                          <TeacherLessonCard
                            key={lesson.id}
                            lesson={lesson}
                            assignedCount={assignedCountByLesson.get(lesson.id) ?? 0}
                            onAssign={() => setModalLesson(lesson)}
                          />
                        ))}
                      </div>
                    </LevelFolder>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>

      {modalLesson && teacherId && (
        <AssignFriendlyLessonModal
          product="listening"
          teacherId={teacherId}
          lesson={{ id: modalLesson.id, title: modalLesson.title, level: modalLesson.level }}
          students={activeStudents}
          existingAssignments={assignments}
          onClose={() => setModalLesson(null)}
        />
      )}
    </div>
  );
}

function TeacherLessonCard({ lesson, assignedCount, onAssign }: {
  lesson: FLLesson;
  assignedCount: number;
  onAssign: () => void;
}) {
  const tone = LEVEL_TONE[lesson.level] ?? '#9B72B8';
  const awareness = lesson.steps.find(s => s.kind === 'language-awareness') as FLStepLanguageAwareness | undefined;
  const [audioUrl, setAudioUrl] = useState<string | null>(lesson.audio.audioUrl ?? null);

  // Load any audio that's already been generated for this lesson.
  useEffect(() => {
    let alive = true;
    loadFriendlisteningsAudio(lesson.id).then(url => {
      if (alive && url) setAudioUrl(url);
    });
    return () => { alive = false; };
  }, [lesson.id]);

  // Compact mosaic-cell version of the card (redesigned 2026-12-18 for
  // the folder-is-a-grid teacher view). Vertical layout, tighter
  // paddings, scenario clamped to two lines, target chunks collapse
  // after three. Keeps every control (Preview / Assign / Download /
  // audio panel) but at a tap target that fits ~3 cards per row at
  // 1280px and 2 per row at 900px.
  const chunksToShow = awareness ? awareness.chunks.slice(0, 3) : [];
  const chunksLeftOver = awareness ? Math.max(0, awareness.chunks.length - chunksToShow.length) : 0;
  return (
    <div
      className="bg-white rounded-2xl border border-white shadow-[0_8px_24px_-14px_rgba(74,32,96,0.25)] p-4 flex flex-col gap-3 h-full"
      style={{ borderTop: `4px solid ${tone}` }}
    >
      {/* Header strip — icon + level chip + metadata */}
      <div className="flex items-start gap-3">
        <div
          className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
          style={{ background: tone + '22', color: tone }}
        >
          {lesson.cover.emoji ?? '🎧'}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span
              className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-black tracking-wider text-white"
              style={{ background: tone }}
            >
              {lesson.level}
            </span>
            <span className="text-[10px] text-[#7A7387] inline-flex items-center gap-1">
              <Clock className="w-3 h-3" strokeWidth={2.5} /> {lesson.estimatedMin}m
            </span>
            <span className="text-[10px] text-[#7A7387] inline-flex items-center gap-1">
              <Headphones className="w-3 h-3" strokeWidth={2.5} />
              {Math.floor(lesson.audio.durationSec / 60)}:{String(lesson.audio.durationSec % 60).padStart(2, '0')}
            </span>
          </div>
          <h3 className="font-serif text-lg font-bold text-[#2E2A33] leading-tight mt-1">
            {lesson.title}
          </h3>
          <p className="text-[12px] text-[#9B72B8] leading-tight">{lesson.subtitle}</p>
        </div>
      </div>

      {/* Scenario — clamped so mosaic cells line up */}
      <p className="text-[12px] text-[#7A7387] leading-snug line-clamp-2">
        {lesson.scenario}
      </p>

      {/* Target chunks — first 3 only, +N more */}
      {chunksToShow.length > 0 && (
        <div className="flex flex-wrap gap-1 items-center">
          <Sparkles className="w-3 h-3 text-[#9B72B8]" strokeWidth={2.5} />
          {chunksToShow.map(c => (
            <span
              key={c.id}
              className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#FBE7F1] text-[#4A2060] border border-[#E8D8F5]"
            >
              {c.chunk}
            </span>
          ))}
          {chunksLeftOver > 0 && (
            <span className="text-[10px] text-[#9B72B8] font-bold">+{chunksLeftOver}</span>
          )}
        </div>
      )}

      {/* Audio panel — generate or play */}
      <AudioPanel lesson={lesson} audioUrl={audioUrl} onGenerated={setAudioUrl} />

      {/* Actions — pushed to the bottom with mt-auto so cards of unequal
          chunk / scenario length still align their button rows. */}
      <div className="mt-auto pt-1 flex items-center gap-2 flex-wrap">
        <Link
          href={`/dashboard/student/listenings/${lesson.id}`}
          target="_blank"
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-black uppercase tracking-wider text-white shadow-sm active:scale-95 transition-all"
          style={{ background: tone }}
        >
          Preview <ArrowRight className="w-3 h-3" strokeWidth={2.5} />
        </Link>
        <button
          type="button"
          onClick={onAssign}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-black uppercase tracking-wider text-[#4A2060] bg-white border-2 border-[#E8D8F5] hover:border-[#9B72B8] active:scale-95 transition-all"
        >
          <UserPlus className="w-3 h-3" strokeWidth={2.5} />
          {assignedCount > 0 ? `· ${assignedCount}` : 'Assign'}
        </button>
        <DownloadHTMLButton lesson={lesson} audioUrl={audioUrl} />
      </div>
    </div>
  );
}

// ─── Audio generation panel ──────────────────────────────────

function AudioPanel({ lesson, audioUrl, onGenerated }: {
  lesson:      FLLesson;
  audioUrl:    string | null;
  onGenerated: (url: string) => void;
}) {
  const [teacherId, setTeacherId] = useState<string | null>(null);
  const [generating, setGenerating] = useState(false);
  const [progress, setProgress] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const auth = getAuth();
    return onAuthStateChanged(auth, u => setTeacherId(u?.uid ?? null));
  }, []);

  const handleGenerate = useCallback(async () => {
    setError(null);
    if (!teacherId) { setError('You need to be signed in to generate audio.'); return; }

    // Build (voiceId, text) segments from the script + speakers.
    const byId = new Map(lesson.audio.speakers.map(s => [s.id, s]));
    const segments = lesson.audio.script.map(line => ({
      voiceId: byId.get(line.speakerId)?.suggestedVoice.voiceId ?? '',
      text:    line.text,
    }));
    const missing = segments.find(s => !s.voiceId || s.voiceId === 'TBD');
    if (missing) {
      setError('One of the speakers is missing a voiceId. Fix the lesson data.');
      return;
    }

    setGenerating(true);
    try {
      setProgress(`Generating with ElevenLabs (${segments.length} lines · may take 30–60s)…`);
      const res = await fetch('/api/tts/elevenlabs-dialogue', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ segments, speed: lesson.audio.speed }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({ error: `HTTP ${res.status}` }));
        setError('ElevenLabs: ' + (data.error ?? `HTTP ${res.status}`));
        return;
      }
      const blob = await res.blob();

      setProgress('Uploading to Firebase Storage…');
      const path = `audio/friendlistenings-${lesson.id}-${Date.now()}.mp3`;
      const ref = storageRef(storage, path);
      await uploadBytes(ref, blob, { contentType: 'audio/mpeg' });
      const url = await getDownloadURL(ref);

      setProgress('Saving binding…');
      await saveFriendlisteningsAudio({
        lessonId: lesson.id,
        audioUrl: url,
        source:   'generated',
        teacherId,
      });
      onGenerated(url);
      setProgress('');
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setGenerating(false);
    }
  }, [lesson, teacherId, onGenerated]);

  // Already generated — show a small preview + regenerate affordance.
  // Compacted 2026-12-18 for the mosaic layout — tighter padding, the
  // audio player kept at full width so it stays usable.
  if (audioUrl) {
    return (
      <div className="space-y-1.5">
        <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#2F6B33]">
          <CheckCircle2 className="w-3 h-3" strokeWidth={2.5} /> Audio ready
        </div>
        <audio controls className="w-full h-8" src={audioUrl} preload="metadata" />
        <button
          type="button"
          onClick={handleGenerate}
          disabled={generating}
          className="inline-flex items-center gap-1 text-[10px] font-bold text-[#7A7387] hover:text-[#4A2060] disabled:opacity-50"
          title="Regenerate — this will spend ElevenLabs tokens again"
        >
          <RotateCcw className="w-3 h-3" strokeWidth={2.5} />
          {generating ? (progress || 'Regenerating…') : 'Regenerate'}
        </button>
        {error && <p className="text-[10px] text-[#B23A5E] inline-flex items-center gap-1"><AlertTriangle className="w-3 h-3" />{error}</p>}
      </div>
    );
  }

  // No audio yet — compact CTA (the long explanatory paragraph was
  // useful in the old vertical stack but overflows a mosaic cell).
  return (
    <div className="bg-gradient-to-br from-[#F9F5FF] to-[#F0E5FF] border border-[#C8A8DC] rounded-lg p-2 space-y-1.5">
      <p className="text-[9px] font-black text-[#5A3D7A] uppercase tracking-[0.2em]">
        🎙 Audio not generated yet
      </p>
      <button
        type="button"
        onClick={handleGenerate}
        disabled={generating}
        className="w-full inline-flex items-center justify-center gap-1.5 py-1.5 bg-gradient-to-r from-[#5A3D7A] to-[#9B7CB8] text-white rounded-full text-[11px] font-bold shadow hover:shadow-lg disabled:opacity-50 transition-all"
        title={`Generates the full dialogue (${lesson.audio.script.length} lines · ${lesson.audio.speakers.length} voices).`}
      >
        <Mic className="w-3.5 h-3.5" strokeWidth={2.5} />
        {generating ? (progress || 'Generating…') : 'Generate with ElevenLabs'}
      </button>
      {error && <p className="text-[10px] text-[#B23A5E] inline-flex items-center gap-1"><AlertTriangle className="w-3 h-3" />{error}</p>}
    </div>
  );
}

// ─── Download standalone HTML ─────────────────────────────────

function DownloadHTMLButton({ lesson, audioUrl }: { lesson: FLLesson; audioUrl: string | null }) {
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleDownload = useCallback(async () => {
    setError(null);
    setBusy(true);
    try {
      await exportLessonToHTML(lesson, audioUrl, msg => setStatus(msg));
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
      setStatus('');
    }
  }, [lesson, audioUrl]);

  return (
    <div className="inline-flex flex-col items-start gap-0.5">
      <button
        type="button"
        onClick={handleDownload}
        disabled={busy}
        title={audioUrl
          ? 'Download a standalone .html file with the audio embedded — send it to a student over WhatsApp / email.'
          : 'Downloads the lesson HTML, but without audio (teacher hasn\'t generated it yet).'
        }
        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-black uppercase tracking-wider text-[#4A2060] bg-white border-2 border-[#E8D8F5] hover:border-[#9B72B8] active:scale-95 transition-all disabled:opacity-60"
      >
        <Download className="w-3 h-3" strokeWidth={2.5} />
        {busy ? (status || '…') : 'HTML'}
      </button>
      {error && (
        <p className="text-[11px] text-[#B23A5E] inline-flex items-center gap-1 mt-0.5">
          <AlertTriangle className="w-3 h-3" /> {error}
        </p>
      )}
    </div>
  );
}
