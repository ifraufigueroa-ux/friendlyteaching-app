// Friendlistenings® — teacher results.
//
// One row per assigned lesson: status, score and, when opened, everything
// the student answered, wrote or recorded, plus a feedback box the student
// reads on their recap screen.

'use client';

import { useEffect, useMemo, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import TopBar from '@/components/layout/TopBar';
import { useAuthStore } from '@/store/authStore';
import { useStudents } from '@/hooks/useStudents';
import { useTeacherListeningAssignments } from '@/hooks/useFriendlisteningAssignments';
import { getFriendlisteningsLesson } from '@/lib/data/friendlistenings';
import { gradedQuestions, isAnswerCorrect, type FLAnswer } from '@/lib/friendlistenings/grading';
import {
  saveTeacherFeedback, watchTeacherProgress, type FLProgress,
} from '@/lib/friendlistenings/progressStore';
import type { FriendlyAssignmentStatus } from '@/types/firebase';
import type { FLLesson, FLQuestion } from '@/types/friendlistenings';

const STATUS: Record<FriendlyAssignmentStatus, { label: string; cls: string }> = {
  assigned:    { label: 'Not started', cls: 'bg-[#F0EDF4] text-[#5C5568]' },
  in_progress: { label: 'In progress', cls: 'bg-amber-100 text-amber-800' },
  completed:   { label: 'Completed',   cls: 'bg-[#EAF7EB] text-[#2F6B33]' },
};

interface Row {
  key:       string;
  studentId: string;
  lessonId:  string;
  title:     string;
  level:     string;
  status:    FriendlyAssignmentStatus;
  progress:  FLProgress | null;
  sortMs:    number;
}

export default function FriendlisteningsResultsPage() {
  const teacherId = useAuthStore(s => s.firebaseUser?.uid ?? '');
  const { students } = useStudents();
  const { assignments, loading } = useTeacherListeningAssignments(teacherId);
  const [progress, setProgress] = useState<FLProgress[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [studentFilter, setStudentFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState<FriendlyAssignmentStatus | ''>('');
  const [openKey, setOpenKey] = useState<string | null>(null);

  useEffect(() => {
    if (!teacherId) return;
    return watchTeacherProgress(teacherId, rows => { setProgress(rows); setError(null); }, setError);
  }, [teacherId]);

  const names = useMemo(() => new Map(students.map(s => [s.uid, s.fullName])), [students]);

  const rows = useMemo<Row[]>(() => {
    const byKey = new Map<string, Row>();
    for (const a of assignments) {
      const key = `${a.studentId}_${a.lessonId}`;
      if (byKey.has(key)) continue;
      byKey.set(key, {
        key, studentId: a.studentId, lessonId: a.lessonId, title: a.lessonTitle,
        level: a.lessonLevel ?? '', status: a.status, progress: null,
        sortMs: a.assignedAt?.toMillis?.() ?? 0,
      });
    }
    // Work stays visible even after the lesson is unassigned.
    for (const p of progress) {
      const key = `${p.studentId}_${p.lessonId}`;
      const lesson = getFriendlisteningsLesson(p.lessonId);
      const base = byKey.get(key);
      byKey.set(key, {
        key, studentId: p.studentId, lessonId: p.lessonId,
        title: base?.title ?? lesson?.title ?? p.lessonId,
        level: base?.level || (lesson?.level ?? ''),
        status: p.status, progress: p,
        sortMs: Math.max(base?.sortMs ?? 0, p.updatedAt?.toMillis?.() ?? 0),
      });
    }
    return [...byKey.values()].sort((a, b) => b.sortMs - a.sortMs);
  }, [assignments, progress]);

  const studentOptions = useMemo(
    () => [...new Set(rows.map(r => r.studentId))]
      .map(uid => ({ uid, name: names.get(uid) ?? 'Unknown student' }))
      .sort((a, b) => a.name.localeCompare(b.name)),
    [rows, names],
  );
  const inStudent = rows.filter(r => !studentFilter || r.studentId === studentFilter);
  const visible = inStudent.filter(r => !statusFilter || r.status === statusFilter);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E8D8F5] to-[#FFFDF5] text-[#2E2A33]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 pb-16">
        <TopBar
          title="Friendlistenings results"
          subtitle="Scores, answers and recordings for the lessons you assigned."
          breadcrumbs={[
            { label: 'Dashboard', href: '/dashboard' },
            { label: 'Friendlistenings', href: '/dashboard/teacher/listenings' },
            { label: 'Results' },
          ]}
        />

        <div className="mt-6 flex items-center gap-2 flex-wrap">
          <select
            aria-label="Filter by student"
            value={studentFilter}
            onChange={e => setStudentFilter(e.target.value)}
            className="px-3 py-2 rounded-full text-sm font-semibold text-[#4A2060] bg-white border-2 border-[#E8D8F5]"
          >
            <option value="">All students</option>
            {studentOptions.map(s => <option key={s.uid} value={s.uid}>{s.name}</option>)}
          </select>
          {(['', 'completed', 'in_progress', 'assigned'] as const).map(st => (
            <button
              key={st || 'all'}
              type="button"
              aria-pressed={statusFilter === st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-2 rounded-full text-[12px] font-bold border-2 transition-colors ${
                statusFilter === st
                  ? 'bg-[#5A3D7A] border-[#5A3D7A] text-white'
                  : 'bg-white border-[#E8D8F5] text-[#4A2060] hover:border-[#9B72B8]'
              }`}
            >
              {st ? STATUS[st].label : 'All'} {inStudent.filter(r => !st || r.status === st).length}
            </button>
          ))}
        </div>

        {error && (
          <p role="alert" className="mt-4 text-sm text-[#B23A5E]">Results could not be loaded: {error}</p>
        )}

        <div className="mt-4 space-y-3">
          {visible.map(row => (
            <ResultRow
              key={row.key}
              row={row}
              studentName={names.get(row.studentId) ?? 'Unknown student'}
              open={openKey === row.key}
              onToggle={() => setOpenKey(k => (k === row.key ? null : row.key))}
            />
          ))}
          {!loading && visible.length === 0 && (
            <p className="text-center text-sm text-[#7A7387] py-16">
              {rows.length === 0 ? 'Assign a Friendlistening and the results will show up here.' : 'Nothing matches these filters.'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function ResultRow({ row, studentName, open, onToggle }: {
  row: Row; studentName: string; open: boolean; onToggle: () => void;
}) {
  const p = row.progress;
  const lesson = getFriendlisteningsLesson(row.lessonId);
  const canOpen = !!p && !!lesson;
  return (
    <div className="bg-white rounded-2xl border border-[#E8D8F5] shadow-sm overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        disabled={!canOpen}
        aria-expanded={open}
        className="w-full text-left p-4 flex items-center gap-3 disabled:cursor-default"
      >
        <div className="flex-1 min-w-0">
          <p className="font-bold text-[#2E2A33] truncate">{studentName}</p>
          <p className="text-[13px] text-[#7A7387] truncate">{row.level && `${row.level} · `}{row.title}</p>
        </div>
        {p && (
          <div className="text-right flex-shrink-0">
            <p className="font-serif text-lg font-black text-[#4A2060] tabular-nums">
              {p.total ? `${Math.round((p.correct / p.total) * 100)}%` : '—'}
            </p>
            <p className="text-[11px] text-[#7A7387] tabular-nums">{p.total}/{p.available} answered</p>
          </div>
        )}
        <span className={`flex-shrink-0 px-2.5 py-1 rounded-full text-[11px] font-bold ${STATUS[row.status].cls}`}>
          {STATUS[row.status].label}
        </span>
        {canOpen && <ChevronDown className={`w-4 h-4 flex-shrink-0 text-[#9B72B8] transition-transform ${open ? 'rotate-180' : ''}`} />}
      </button>
      {open && p && lesson && <ResultDetail lesson={lesson} progress={p} />}
    </div>
  );
}

function describe(q: FLQuestion, a: FLAnswer): { given: string; expected: string } {
  if (q.kind === 'gap-fill') {
    return { given: a.kind === 'gap-fill' ? a.vals.join(' · ') : '', expected: q.answers.join(' · ') };
  }
  const picked = a.kind === 'gap-fill' ? null : a.picked;
  if (q.kind === 'true-false') {
    const label = { T: 'True', F: 'False', NG: 'Not given' };
    return { given: picked ? label[picked as 'T' | 'F' | 'NG'] : '', expected: label[q.correct] };
  }
  const text = (id: string | null) => q.options.find(o => o.id === id)?.text ?? '';
  return {
    given:    text(picked),
    expected: (Array.isArray(q.correct) ? q.correct : [q.correct]).map(text).join(' / '),
  };
}

function ResultDetail({ lesson, progress }: { lesson: FLLesson; progress: FLProgress }) {
  const mistakes = gradedQuestions(lesson).filter(
    q => progress.answers[q.id]?.locked && !isAnswerCorrect(q, progress.answers[q.id]),
  );
  const production = lesson.steps.find(s => s.kind === 'production');
  const written = progress.openText[`prod-${lesson.id}`]?.trim();
  const leadIn = lesson.steps
    .flatMap(s => (s.kind === 'lead-in' ? s.openQuestions : []))
    .filter(q => progress.openText[q.id]?.trim());

  return (
    <div className="border-t border-[#E8D8F5] bg-[#FFFDF5] p-4 sm:p-5 space-y-5">
      <Section title={mistakes.length ? `Mistakes (${mistakes.length})` : 'Mistakes'}>
        {mistakes.length === 0 ? (
          <p className="text-sm text-[#7A7387]">{progress.total ? 'None so far.' : 'No questions checked yet.'}</p>
        ) : (
          <ul className="space-y-3">
            {mistakes.map(q => {
              const { given, expected } = describe(q, progress.answers[q.id]);
              return (
                <li key={q.id} className="text-sm">
                  <p className="text-[#2E2A33]">{q.kind === 'gap-fill' ? q.sentence : q.prompt}</p>
                  <p className="text-[#B23A5E]">Answered: {given || '—'}</p>
                  <p className="text-[#2F6B33]">Expected: {expected}</p>
                </li>
              );
            })}
          </ul>
        )}
      </Section>

      {production?.kind === 'production' && (
        <Section title={production.mode === 'speaking' ? 'Speaking' : 'Writing'}>
          <p className="text-[13px] text-[#7A7387] mb-2">{production.prompt}</p>
          {production.mode === 'speaking' ? (
            progress.speaking ? (
              <div className="space-y-2">
                <audio controls className="w-full" src={progress.speaking.audioUrl} preload="none" />
                <p className="text-sm text-[#2E2A33] whitespace-pre-wrap">
                  {progress.speaking.transcript || 'No transcript available.'}
                </p>
              </div>
            ) : <p className="text-sm text-[#7A7387]">No recording yet.</p>
          ) : (
            <p className="text-sm text-[#2E2A33] whitespace-pre-wrap">{written || 'Nothing written yet.'}</p>
          )}
        </Section>
      )}

      {leadIn.length > 0 && (
        <Section title="Lead-in notes">
          <ul className="space-y-2 text-sm">
            {leadIn.map(q => (
              <li key={q.id}>
                <p className="text-[#7A7387]">{q.prompt}</p>
                <p className="text-[#2E2A33] whitespace-pre-wrap">{progress.openText[q.id]}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <FeedbackBox progress={progress} />
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h3 className="text-sm font-bold text-[#4A2060] mb-2">{title}</h3>
      {children}
    </section>
  );
}

function FeedbackBox({ progress }: { progress: FLProgress }) {
  const [text, setText] = useState(progress.teacherFeedback ?? '');
  const [status, setStatus] = useState<'idle' | 'saving' | 'error'>('idle');
  const unchanged = text.trim() === (progress.teacherFeedback ?? '');

  async function save() {
    setStatus('saving');
    try {
      await saveTeacherFeedback(progress.studentId, progress.lessonId, text.trim());
      setStatus('idle');
    } catch (err) {
      console.warn('[friendlistenings results] feedback failed:', err);
      setStatus('error');
    }
  }

  return (
    <Section title="Your feedback">
      <textarea
        aria-label="Your feedback"
        value={text}
        onChange={e => setText(e.target.value)}
        rows={3}
        placeholder="The student sees this on the last screen of the lesson."
        className="w-full px-3 py-2 border-2 border-[#E8D8F5] rounded-xl text-sm bg-white focus:outline-none focus:border-[#9B72B8]"
      />
      <div className="mt-2 flex items-center gap-3">
        <button
          type="button"
          onClick={save}
          disabled={unchanged || status === 'saving'}
          className="px-4 py-2 rounded-full text-[12px] font-bold text-white bg-[#5A3D7A] disabled:opacity-40"
        >
          {status === 'saving' ? 'Saving…' : 'Send feedback'}
        </button>
        {status === 'error' && <p role="alert" className="text-[12px] text-[#B23A5E]">It was not saved. Try again.</p>}
        {status === 'idle' && unchanged && text && <p className="text-[12px] text-[#2F6B33]">Sent</p>}
      </div>
    </Section>
  );
}
