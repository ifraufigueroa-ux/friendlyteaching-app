'use client';
// FriendlyTeaching.cl — Student Detail Modal
// Shows gap analysis radar chart, assessment history, and allows adding new evaluations.

import { useState } from 'react';
import {
  MessagesSquare,
  Ear,
  BookMarked,
  PenTool,
  Ruler,
  BookOpen,
  Star,
  Save,
  X,
  BarChart3,
  ClipboardList,
  TrendingUp,
  Plus,
  AlertTriangle,
  CheckCircle2,
  FileText,
  Inbox,
  Link2,
  Package,
  ExternalLink,
  Mic,
  Check,
  type LucideIcon,
} from 'lucide-react';
import { useSkillAssessments } from '@/hooks/useSkillAssessments';
import { useLevelHistory } from '@/hooks/useLevelHistory';
import { useExportReport } from '@/hooks/useExportReport';
import { useStudentAssignments } from '@/hooks/useStudentAssignments';
import { usePronunciationAttempts, type PronunciationAttemptDoc } from '@/hooks/usePronunciationAttempts';
import { setStudentToeflAccess } from '@/hooks/useStudents';
import {
  useToeflPracticeAssignmentsForStudent,
  createToeflPracticeAssignment,
  cancelToeflPracticeAssignment,
  deleteToeflPracticeAssignment,
} from '@/hooks/useToeflPracticeAssignments';
import { TOEFL_MOCKS } from '@/lib/data/toefl/mock-1';
import { TOEFL_SECTIONS, TOEFL_SECTION_META, type TOEFLSection, type TOEFLPracticeAssignment } from '@/types/toefl';
import { SkillRadarChart } from './SkillRadarChart';
import { LevelTimeline } from './LevelTimeline';
import type { FTUser, SkillScores, StudentAssignment } from '@/types/firebase';
import type { ProgressReportData } from '@/app/api/export-report/route';

const SKILL_KEYS: (keyof SkillScores)[] = [
  'speaking',
  'listening',
  'reading',
  'writing',
  'grammar',
  'vocabulary',
];

const SKILL_META: Record<keyof SkillScores, { label: string; Icon: LucideIcon }> = {
  speaking: { label: 'Hablar', Icon: MessagesSquare },
  listening: { label: 'Escuchar', Icon: Ear },
  reading: { label: 'Leer', Icon: BookMarked },
  writing: { label: 'Escribir', Icon: PenTool },
  grammar: { label: 'Gramática', Icon: Ruler },
  vocabulary: { label: 'Vocabulario', Icon: BookOpen },
};

const LEVEL_COLORS: Record<string, string> = {
  A0: 'bg-gray-100 text-gray-600',
  A1: 'bg-blue-100 text-blue-700',
  A2: 'bg-sky-100 text-sky-700',
  B1: 'bg-green-100 text-green-700',
  'B1+': 'bg-emerald-100 text-emerald-700',
  B2: 'bg-amber-100 text-amber-700',
  'B2+': 'bg-orange-100 text-orange-700',
  C1: 'bg-purple-100 text-purple-700',
};

function StarRating({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map(star => (
        <button
          key={star}
          type="button"
          onClick={() => onChange(star)}
          className="text-xl transition-transform hover:scale-110 focus:outline-none"
        >
          <Star className={`w-5 h-5 ${star <= value ? 'fill-current' : ''}`} strokeWidth={2.25} />
        </button>
      ))}
    </div>
  );
}

const STAR_COLORS = ['', 'text-red-400', 'text-orange-400', 'text-amber-400', 'text-lime-500', 'text-green-500'];

// ─── Track access toggles ───────────────────────────────────────────────────
// One switch per optional learner track the student can be gated into (TOEFL
// today — IELTS / corporate can plug in the same way). Writes directly to the
// student user doc so the gate updates everywhere the hook reads `profile`.

function TrackAccessPanel({ student, teacherId }: { student: FTUser; teacherId: string }) {
  const toeflOn = student.studentData?.toeflAccess === true;
  const [busy, setBusy]           = useState(false);
  const [optimistic, setOptimistic] = useState<boolean | null>(null);
  const active = optimistic ?? toeflOn;

  async function handleToggle() {
    if (busy) return;
    const next = !active;
    setBusy(true);
    setOptimistic(next);
    try {
      await setStudentToeflAccess(student.uid, next);
    } catch (err) {
      setOptimistic(toeflOn);
      console.error('setStudentToeflAccess failed', err);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-gray-100 bg-white/70 p-4">
        <p className="text-xs font-bold text-[#5A3D7A] uppercase tracking-wider mb-3">
          Programs &amp; tracks
        </p>
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-sm font-bold text-gray-800">TOEFL Mocks</p>
            <p className="text-[11px] text-gray-500 mt-0.5 leading-snug">
              Unlocks the autonomous TOEFL practice hub in the student&apos;s
              dashboard — full mocks, individual components, and optional
              quick-reviews before each test.
            </p>
          </div>
          <button
            type="button"
            onClick={handleToggle}
            disabled={busy}
            aria-pressed={active}
            className={`relative shrink-0 w-11 h-6 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#9B7CB8]/40 ${
              active ? 'bg-[#9B7CB8]' : 'bg-gray-200'
            } ${busy ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer'}`}
          >
            <span
              className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                active ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </div>

      {active && (
        <ToeflAssignmentPanel student={student} teacherId={teacherId} />
      )}
    </div>
  );
}

// ─── TOEFL Practice assignment panel ───────────────────────────────────────
// Only mounted when the student has TOEFL access ON. Lists pending +
// completed assignments and exposes a compact form to assign a new one.
// Lives under the Nivel tab of the student detail modal.

function ToeflAssignmentPanel({ student, teacherId }: { student: FTUser; teacherId: string }) {
  const { assignments, loading } = useToeflPracticeAssignmentsForStudent(teacherId, student.uid);
  const [showForm, setShowForm] = useState(false);

  const pending   = assignments.filter(a => a.status === 'assigned' || a.status === 'in_progress');
  const completed = assignments.filter(a => a.status === 'completed');
  const cancelled = assignments.filter(a => a.status === 'cancelled');

  return (
    <div className="rounded-2xl border border-gray-100 bg-white/70 p-4">
      <div className="flex items-center justify-between gap-2 mb-3">
        <p className="text-xs font-bold text-[#5A3D7A] uppercase tracking-wider">
          TOEFL Practice assignments
        </p>
        {!showForm && (
          <button
            type="button"
            onClick={() => setShowForm(true)}
            className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-[#5A3D7A] text-white hover:bg-[#4b3869] transition"
          >
            + Assign
          </button>
        )}
      </div>

      {showForm && (
        <ToeflAssignmentForm
          teacherId={teacherId}
          student={student}
          onDone={() => setShowForm(false)}
        />
      )}

      {loading && !assignments.length ? (
        <p className="text-xs text-gray-400 text-center py-4">Loading…</p>
      ) : assignments.length === 0 ? (
        <p className="text-xs text-gray-400 text-center py-3 italic">
          No assignments yet for this student.
        </p>
      ) : (
        <div className="mt-2 space-y-2">
          {pending.length > 0 && (
            <ToeflAssignmentList label="Pending" items={pending} />
          )}
          {completed.length > 0 && (
            <ToeflAssignmentList label="Completed" items={completed} />
          )}
          {cancelled.length > 0 && (
            <ToeflAssignmentList label="Cancelled" items={cancelled} />
          )}
        </div>
      )}
    </div>
  );
}

function ToeflAssignmentForm({
  teacherId, student, onDone,
}: {
  teacherId: string;
  student:   FTUser;
  onDone:    () => void;
}) {
  const [mockId, setMockId]           = useState(TOEFL_MOCKS[0]?.id ?? 'mock-1');
  const [sections, setSections]       = useState<TOEFLSection[]>([...TOEFL_SECTIONS]);
  const [note, setNote]               = useState('');
  const [requireReview, setRequire]   = useState(false);
  const [saving, setSaving]           = useState(false);
  const [err, setErr]                 = useState('');

  function toggleSection(s: TOEFLSection) {
    setSections(prev =>
      prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s],
    );
  }

  async function handleAssign() {
    if (saving) return;
    if (sections.length === 0) { setErr('Pick at least one section.'); return; }
    setErr('');
    setSaving(true);
    try {
      await createToeflPracticeAssignment({
        teacherId,
        studentId:    student.uid,
        studentName:  student.fullName,
        studentEmail: student.email,
        mockId,
        sections,
        note:         note.trim() || undefined,
        requireReview,
      });
      onDone();
    } catch (e) {
      console.error('createToeflPracticeAssignment:', e);
      setErr('Could not create the assignment. Try again.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="rounded-xl border border-dashed border-[#C8A8DC] bg-[#F7EFFF]/50 p-3 mb-3 space-y-3">
      <div>
        <label className="block text-[10px] font-black text-[#5A3D7A] uppercase tracking-wider mb-1">
          Mock
        </label>
        <select
          value={mockId}
          onChange={e => setMockId(e.target.value)}
          className="w-full text-sm px-3 py-2 rounded-lg border border-slate-200 bg-white"
        >
          {TOEFL_MOCKS.map(m => (
            <option key={m.id} value={m.id}>{m.title}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-[10px] font-black text-[#5A3D7A] uppercase tracking-wider mb-1">
          Sections
        </label>
        <div className="grid grid-cols-4 gap-1.5">
          {TOEFL_SECTIONS.map(s => {
            const on = sections.includes(s);
            const meta = TOEFL_SECTION_META[s];
            return (
              <button
                key={s}
                type="button"
                onClick={() => toggleSection(s)}
                className={`text-[11px] font-bold py-2 rounded-lg border-2 transition ${
                  on
                    ? 'border-[#5A3D7A] bg-[#5A3D7A] text-white'
                    : 'border-slate-200 text-slate-600 hover:border-[#C8A8DC]'
                }`}
              >
                {meta.icon} {meta.label}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label className="block text-[10px] font-black text-[#5A3D7A] uppercase tracking-wider mb-1">
          Note (optional)
        </label>
        <textarea
          value={note}
          onChange={e => setNote(e.target.value)}
          rows={2}
          maxLength={200}
          placeholder="e.g. Focus on your notes for the lecture."
          className="w-full text-sm px-3 py-2 rounded-lg border border-slate-200 bg-white resize-none"
        />
      </div>

      <label className="flex items-center gap-2 text-xs font-bold text-[#4b3869] cursor-pointer">
        <input
          type="checkbox"
          checked={requireReview}
          onChange={e => setRequire(e.target.checked)}
          className="w-4 h-4 accent-[#5A3D7A]"
        />
        Suggest a Quick Review before the student starts
      </label>

      {err && <p className="text-[11px] text-rose-600 font-semibold">{err}</p>}

      <div className="flex items-center justify-end gap-2 pt-1">
        <button
          type="button"
          onClick={onDone}
          disabled={saving}
          className="text-[11px] font-bold px-3 py-1.5 rounded-lg text-slate-500 hover:text-slate-700"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleAssign}
          disabled={saving}
          className="text-[11px] font-bold px-3 py-1.5 rounded-lg bg-[#5A3D7A] text-white hover:bg-[#4b3869] disabled:opacity-60 transition"
        >
          {saving ? 'Assigning…' : 'Assign'}
        </button>
      </div>
    </div>
  );
}

function ToeflAssignmentList({ label, items }: { label: string; items: TOEFLPracticeAssignment[] }) {
  async function handleCancel(a: TOEFLPracticeAssignment) {
    if (a.status === 'assigned') {
      if (!confirm('Delete this un-started assignment?')) return;
      try { await deleteToeflPracticeAssignment(a.id); } catch (e) { console.error(e); }
    } else if (a.status === 'in_progress') {
      if (!confirm('Cancel this in-progress assignment?')) return;
      try { await cancelToeflPracticeAssignment(a.id); } catch (e) { console.error(e); }
    }
  }

  return (
    <div>
      <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1">{label}</p>
      <div className="space-y-1.5">
        {items.map(a => {
          const mock = TOEFL_MOCKS.find(m => m.id === a.mockId);
          const sectionLabel = (a.sections ?? []).map(s => (s === 'reading' ? 'R' : s === 'listening' ? 'L' : s === 'speaking' ? 'S' : 'W')).join(' ');
          const removable = a.status === 'assigned' || a.status === 'in_progress';
          return (
            <div
              key={a.id}
              className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs"
            >
              <div className="min-w-0">
                <p className="font-bold text-[#4b3869] truncate">
                  {mock?.title ?? a.mockId} <span className="text-slate-400 font-semibold">· {sectionLabel}</span>
                </p>
                {a.overallScore != null && (
                  <p className="text-[10px] text-emerald-700 font-black">
                    Band {a.overallScore.toFixed(1)} / 6
                  </p>
                )}
              </div>
              {removable && (
                <button
                  type="button"
                  onClick={() => handleCancel(a)}
                  className="text-[10px] font-bold text-rose-600 hover:text-rose-800"
                >
                  {a.status === 'assigned' ? 'Delete' : 'Cancel'}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ScoreBar({ score }: { score: number }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-[#C8A8DC] to-[#9B7CB8] rounded-full transition-all duration-500"
          style={{ width: `${(score / 5) * 100}%` }}
        />
      </div>
      <span className="text-xs font-bold text-[#5A3D7A] w-6 text-right">{score}</span>
    </div>
  );
}

// ─── New assessment form ──────────────────────────────────────────────────────

function AssessmentForm({
  onSave,
  onCancel,
}: {
  onSave: (scores: SkillScores, notes: string) => Promise<void>;
  onCancel: () => void;
}) {
  const [scores, setScores] = useState<SkillScores>({
    speaking: 3,
    listening: 3,
    reading: 3,
    writing: 3,
    grammar: 3,
    vocabulary: 3,
  });
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    setSaving(true);
    try {
      await onSave(scores, notes);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-500">
        Evalúa el desempeño del estudiante en cada habilidad de 1 (inicial) a 5 (excelente).
      </p>

      {/* Radar preview */}
      <div className="bg-[#FFFCF7] rounded-2xl p-3 border border-[#E5D8F0]">
        <SkillRadarChart scores={scores} compact />
      </div>

      {/* Skill sliders */}
      <div className="space-y-3">
        {SKILL_KEYS.map(key => (
          <div key={key} className="flex items-center gap-3">
            <span className="w-6 flex justify-center">{(() => { const I = SKILL_META[key].Icon; return <I className="w-4 h-4 text-[#5A3D7A]" strokeWidth={2.25} />; })()}</span>
            <span className="text-sm font-semibold text-gray-700 w-24">{SKILL_META[key].label}</span>
            <div className={`${STAR_COLORS[scores[key]]}`}>
              <StarRating value={scores[key]} onChange={v => setScores(s => ({ ...s, [key]: v }))} />
            </div>
            <span className="text-xs text-gray-400 ml-auto">{scores[key]}/5</span>
          </div>
        ))}
      </div>

      {/* Notes */}
      <div>
        <label className="text-xs font-bold text-[#5A3D7A] uppercase tracking-wider block mb-1.5">
          Observaciones (opcional)
        </label>
        <textarea
          value={notes}
          onChange={e => setNotes(e.target.value)}
          rows={2}
          placeholder="Ej: Mejoró pronunciación pero necesita trabajar escritura..."
          className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#C8A8DC] focus:border-transparent"
        />
      </div>

      <div className="flex gap-3 pt-1">
        <button
          onClick={onCancel}
          className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm font-semibold text-gray-500 hover:bg-gray-50 transition-colors"
        >
          Cancelar
        </button>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex-1 py-2.5 bg-[#C8A8DC] hover:bg-[#9B7CB8] text-white rounded-xl text-sm font-bold disabled:opacity-50 transition-colors"
        >
          {saving ? 'Guardando...' : <span className="inline-flex items-center justify-center gap-1.5"><Save className="w-3.5 h-3.5" strokeWidth={2.5} /> Guardar evaluación</span>}
        </button>
      </div>
    </div>
  );
}

// ─── Assessment history entry ─────────────────────────────────────────────────

function AssessmentCard({
  assessment,
  index,
  isLatest,
}: {
  assessment: import('@/types/firebase').SkillAssessment;
  index: number;
  isLatest: boolean;
}) {
  const [expanded, setExpanded] = useState(isLatest);
  const date = assessment.assessedAt?.toDate?.()
    ? assessment.assessedAt.toDate().toLocaleDateString('es-CL', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : '—';

  const avg =
    Math.round(
      ((assessment.scores.speaking +
        assessment.scores.listening +
        assessment.scores.reading +
        assessment.scores.writing +
        assessment.scores.grammar +
        assessment.scores.vocabulary) /
        6) *
        10,
    ) / 10;

  return (
    <div
      className={`rounded-xl border transition-all ${
        isLatest ? 'border-[#C8A8DC] bg-[#FDFAFF]' : 'border-gray-100 bg-white'
      }`}
    >
      <button
        onClick={() => setExpanded(e => !e)}
        className="w-full flex items-center justify-between px-4 py-3 text-left"
      >
        <div className="flex items-center gap-3">
          {isLatest && (
            <span className="text-xs bg-[#C8A8DC] text-white px-2 py-0.5 rounded-full font-semibold">
              Última
            </span>
          )}
          <span className="text-sm font-semibold text-gray-700">
            Evaluación #{index + 1}
          </span>
          <span className="text-xs text-gray-400">{date}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm font-bold text-[#5A3D7A]">Prom {avg}/5</span>
          <span className="text-gray-400 text-xs">{expanded ? '▲' : '▼'}</span>
        </div>
      </button>

      {expanded && (
        <div className="px-4 pb-4 space-y-2 border-t border-gray-50 pt-3">
          {SKILL_KEYS.map(key => (
            <div key={key} className="flex items-center gap-2">
              <span className="w-5 flex justify-center">{(() => { const I = SKILL_META[key].Icon; return <I className="w-3.5 h-3.5 text-[#5A3D7A]" strokeWidth={2.25} />; })()}</span>
              <span className="text-xs text-gray-500 w-20">{SKILL_META[key].label}</span>
              <div className="flex-1">
                <ScoreBar score={assessment.scores[key]} />
              </div>
            </div>
          ))}
          {assessment.notes && (
            <p className="text-xs text-gray-500 italic mt-2 bg-gray-50 rounded-lg px-3 py-2">
              &ldquo;{assessment.notes}&rdquo;
            </p>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Main modal ───────────────────────────────────────────────────────────────

interface Props {
  student: FTUser;
  teacherId: string;
  onClose: () => void;
}

export function StudentDetailModal({ student, teacherId, onClose }: Props) {
  const { assessments, loading, addAssessment, averageScores } = useSkillAssessments(
    student.uid,
    teacherId,
  );
  const { history: levelHistory, loading: levelLoading } = useLevelHistory(student.uid, teacherId);
  const { exportReport, loading: exporting, error: exportError } = useExportReport();
  const { assignments: studentAssignments, loading: assignmentsLoading } = useStudentAssignments(student.uid);
  const [view, setView] = useState<'chart' | 'history' | 'level' | 'material' | 'practice' | 'new'>('chart');

  function handleExportProgress() {
    const now = new Date();
    const periodStr = now.toLocaleDateString('es-CL', { month: 'long', year: 'numeric' });
    const periodCapitalized = periodStr.charAt(0).toUpperCase() + periodStr.slice(1);

    const reportData: ProgressReportData = {
      type: 'progress',
      studentName: student.fullName,
      studentLevel: student.studentData?.level ?? 'A1',
      teacherName: 'Profesor FT',
      period: periodCapitalized,
      lessonsCompleted: assessments.length,
      totalLessons: assessments.length,
      homeworkScore: averageScores
        ? Math.round(((averageScores.speaking + averageScores.listening + averageScores.reading + averageScores.writing + averageScores.grammar + averageScores.vocabulary) / 6) * 10) / 10
        : 0,
      attendance: 100,
      ...(averageScores && {
        skillScores: {
          speaking: averageScores.speaking,
          listening: averageScores.listening,
          reading: averageScores.reading,
          writing: averageScores.writing,
          grammar: averageScores.grammar,
          vocabulary: averageScores.vocabulary,
        },
      }),
    };

    exportReport(reportData);
  }

  const level = student.studentData?.level;

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="glass-strong rounded-t-3xl sm:rounded-2xl w-full sm:max-w-lg shadow-glass-xl max-h-[92vh] overflow-hidden flex flex-col border border-white/40">

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#F0E5FF] flex items-center justify-center text-[#5A3D7A] font-bold text-sm">
              {student.fullName[0]?.toUpperCase()}
            </div>
            <div>
              <p className="font-bold text-gray-800 text-sm">{student.fullName}</p>
              <div className="flex items-center gap-2">
                {level && (
                  <span className={`text-xs font-bold px-1.5 py-0.5 rounded-full ${LEVEL_COLORS[level]}`}>
                    {level}
                  </span>
                )}
                <span className="text-xs text-gray-400">{student.email}</span>
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 transition-colors"
          >
            <X className="w-4 h-4" strokeWidth={2.5} />
          </button>
        </div>

        {/* Tab bar */}
        <div className="flex border-b border-gray-100 flex-shrink-0">
          {([
            ['chart',    BarChart3,      'Análisis'],
            ['history',  ClipboardList,  'Historial'],
            ['level',    TrendingUp,     'Nivel'],
            ['material', Package,        'Material'],
            ['practice', Mic,            'Práctica'],
            ['new',      Plus,           'Evaluar'],
          ] as const).map(([tab, Icon, label]) => (
            <button
              key={tab}
              onClick={() => setView(tab)}
              className={`flex-1 py-3 text-xs font-bold transition-colors inline-flex items-center justify-center gap-1.5 ${
                view === tab
                  ? 'text-[#5A3D7A] border-b-2 border-[#9B7CB8]'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <Icon className="w-3.5 h-3.5" strokeWidth={2.5} /> {label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5">

          {/* ── Chart view ── */}
          {view === 'chart' && (
            <div>
              {loading ? (
                <div className="flex justify-center py-12">
                  <div className="w-8 h-8 border-4 border-[#C8A8DC] border-t-transparent rounded-full animate-spin" />
                </div>
              ) : averageScores ? (
                <>
                  <p className="text-xs text-gray-400 text-center mb-1">
                    Promedio de {assessments.length} evaluación{assessments.length !== 1 ? 'es' : ''}
                  </p>
                  <SkillRadarChart
                    scores={averageScores}
                    previousScores={assessments.length > 1 ? assessments[assessments.length - 1].scores : null}
                  />
                  {/* Score summary row */}
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {SKILL_KEYS.map(key => (
                      <div
                        key={key}
                        className="bg-[#FDFAFF] rounded-xl px-3 py-2 border border-[#EDE0F6] text-center"
                      >
                        <div className="flex justify-center">{(() => { const I = SKILL_META[key].Icon; return <I className="w-4 h-4 text-[#5A3D7A]" strokeWidth={2.25} />; })()}</div>
                        <p className="text-xs text-gray-500 leading-tight">{SKILL_META[key].label}</p>
                        <p className="text-sm font-bold text-[#5A3D7A] mt-0.5">
                          {averageScores[key]}/5
                        </p>
                      </div>
                    ))}
                  </div>
                  {/* Identify weakest skill */}
                  {(() => {
                    const weakest = SKILL_KEYS.reduce((a, b) =>
                      averageScores[a] < averageScores[b] ? a : b,
                    );
                    const strongest = SKILL_KEYS.reduce((a, b) =>
                      averageScores[a] > averageScores[b] ? a : b,
                    );
                    return (
                      <div className="mt-3 space-y-2">
                        <div className="flex items-center gap-2 bg-red-50 text-red-700 rounded-xl px-3 py-2 text-xs font-semibold">
                          <AlertTriangle className="w-4 h-4 flex-shrink-0" strokeWidth={2.5} />
                          <span>
                            Área a reforzar: <strong>{SKILL_META[weakest].label}</strong> ({averageScores[weakest]}/5)
                          </span>
                        </div>
                        <div className="flex items-center gap-2 bg-green-50 text-green-700 rounded-xl px-3 py-2 text-xs font-semibold">
                          <CheckCircle2 className="w-4 h-4 flex-shrink-0" strokeWidth={2.5} />
                          <span>
                            Mejor habilidad: <strong>{SKILL_META[strongest].label}</strong> ({averageScores[strongest]}/5)
                          </span>
                        </div>
                      </div>
                    );
                  })()}

                  {/* Export progress report button */}
                  <button
                    onClick={handleExportProgress}
                    disabled={exporting}
                    className="w-full mt-4 py-2.5 bg-gradient-to-r from-[#C8A8DC] to-[#9B7CB8] hover:opacity-90 text-white rounded-xl text-sm font-bold disabled:opacity-50 transition-all flex items-center justify-center gap-2"
                  >
                    {exporting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Generando...
                      </>
                    ) : (
                      <><FileText className="w-3.5 h-3.5" strokeWidth={2.5} /> Exportar reporte de progreso</>
                    )}
                  </button>
                  {exportError && (
                    <p className="text-xs text-red-500 text-center mt-1">{exportError}</p>
                  )}
                </>
              ) : (
                <div className="text-center py-12">
                  <BarChart3 className="w-10 h-10 mx-auto mb-3 text-gray-300" strokeWidth={2} />
                  <p className="text-gray-500 text-sm font-semibold">Sin evaluaciones aún</p>
                  <p className="text-xs text-gray-400 mt-1 mb-5">
                    Registra la primera evaluación para ver el análisis de brechas.
                  </p>
                  <button
                    onClick={() => setView('new')}
                    className="px-5 py-2.5 bg-[#C8A8DC] hover:bg-[#9B7CB8] text-white rounded-xl text-sm font-bold transition-colors inline-flex items-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5" strokeWidth={2.5} /> Primera evaluación
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ── History view ── */}
          {view === 'history' && (
            <div className="space-y-3">
              {loading ? (
                <div className="flex justify-center py-12">
                  <div className="w-8 h-8 border-4 border-[#C8A8DC] border-t-transparent rounded-full animate-spin" />
                </div>
              ) : assessments.length === 0 ? (
                <div className="text-center py-10">
                  <ClipboardList className="w-8 h-8 mx-auto mb-2 text-gray-300" strokeWidth={2} />
                  <p className="text-gray-500 text-sm">Sin historial de evaluaciones.</p>
                </div>
              ) : (
                assessments.map((a, i) => (
                  <AssessmentCard
                    key={a.id}
                    assessment={a}
                    index={assessments.length - 1 - i}
                    isLatest={i === 0}
                  />
                ))
              )}
            </div>
          )}

          {/* ── Level timeline view ── */}
          {view === 'level' && (
            <div className="space-y-5">
              <LevelTimeline
                history={levelHistory}
                currentLevel={student.studentData?.level ?? null}
                loading={levelLoading}
              />
              <TrackAccessPanel student={student} teacherId={teacherId} />
            </div>
          )}

          {/* ── Assigned material view ── */}
          {view === 'material' && (
            <AssignedMaterialList
              assignments={studentAssignments}
              loading={assignmentsLoading}
            />
          )}

          {/* ── Pronunciation practice view ── */}
          {view === 'practice' && (
            <PronunciationActivityList studentId={student.uid} />
          )}

          {/* ── New assessment view ── */}
          {view === 'new' && (
            <AssessmentForm
              onSave={async (scores, notes) => {
                await addAssessment(scores, notes);
                setView('chart');
              }}
              onCancel={() => setView('chart')}
            />
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Assigned material list ───────────────────────────────────────────────────

function formatAssignedAgo(a: StudentAssignment): string {
  const ts = a.createdAt;
  const d = ts?.toDate?.();
  if (!d) return '—';
  const diffMs = Date.now() - d.getTime();
  const mins = Math.round(diffMs / 60000);
  if (mins < 1)  return 'recién';
  if (mins < 60) return `hace ${mins}m`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `hace ${hrs}h`;
  const days = Math.round(hrs / 24);
  if (days < 30) return `hace ${days}d`;
  return d.toLocaleDateString('es-CL', { month: 'short', day: '2-digit', year: 'numeric' });
}

function statusChip(a: StudentAssignment): { label: string; className: string } {
  const s = a.status ?? 'assigned';
  if (s === 'completed') return { label: 'Completado',   className: 'bg-emerald-50 text-emerald-700 border-emerald-200' };
  if (s === 'in_progress') return { label: 'En curso',    className: 'bg-amber-50 text-amber-700 border-amber-200' };
  return                        { label: 'Asignado',     className: 'bg-[#F0E5FF] text-[#5A3D7A] border-[#D0B8E8]' };
}

function AssignedMaterialList({
  assignments, loading,
}: {
  assignments: StudentAssignment[];
  loading:     boolean;
}) {
  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="w-6 h-6 border-4 border-[#C8A8DC] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }
  if (assignments.length === 0) {
    return (
      <div className="bg-[#FAFAFF] border border-[#F0E5FF] rounded-2xl py-10 text-center">
        <Inbox className="w-7 h-7 text-[#C8A8DC] mx-auto mb-2.5" strokeWidth={1.8} />
        <p className="text-sm font-semibold text-[#5A3D7A]">Nada asignado todavía.</p>
        <p className="text-xs text-gray-400 mt-1">Asigna una lección desde la pestaña <span className="font-semibold">Assign Lesson</span> del sidebar o desde las class notes.</p>
      </div>
    );
  }

  const sorted = [...assignments].sort((a, b) => {
    const am = a.createdAt?.toMillis?.() ?? 0;
    const bm = b.createdAt?.toMillis?.() ?? 0;
    return bm - am;
  });

  return (
    <ul className="space-y-2">
      {sorted.map((a) => {
        const chip  = statusChip(a);
        const isFT  = a.source === 'lesson';
        const href  = isFT
          ? (a.refId ? `/classroom/${a.refId}` : null)
          : (a.externalUrl ?? null);
        const SourceIcon = isFT ? BookOpen : Link2;
        const sourceLabel = isFT ? 'FT Library' : 'Externo';

        return (
          <li key={a.id} className="border border-[#E8D5F0] rounded-xl p-3 hover:bg-[#FAFAFF] transition-colors">
            <div className="flex items-start gap-3">
              <span className={`w-9 h-9 rounded-lg flex-shrink-0 flex items-center justify-center ${isFT ? 'bg-[#F0E5FF] text-[#5A3D7A]' : 'bg-sky-100 text-sky-700'}`}>
                <SourceIcon className="w-4 h-4" strokeWidth={2.25} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[#2D1B4E] truncate">{a.title}</p>
                <p className="text-[11px] text-gray-500 inline-flex items-center gap-1.5 mt-0.5 flex-wrap">
                  <span className="font-semibold text-[#9B7CB8]">{sourceLabel}</span>
                  {a.level && <><span>·</span><span>{a.level}</span></>}
                  <span>·</span>
                  <span>Asignado {formatAssignedAgo(a)}</span>
                </p>
                {a.notes && (
                  <p className="text-[11px] text-gray-500 italic mt-1 line-clamp-2">“{a.notes}”</p>
                )}
                <div className="flex items-center gap-2 mt-2">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${chip.className}`}>
                    {chip.label}
                  </span>
                  {href && (
                    isFT ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[10px] font-semibold text-[#5A3D7A] hover:underline inline-flex items-center gap-0.5"
                      >
                        Abrir en classroom <ExternalLink className="w-2.5 h-2.5" strokeWidth={2.5} />
                      </a>
                    ) : (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[10px] font-semibold text-sky-700 hover:underline inline-flex items-center gap-0.5 truncate max-w-[180px]"
                      >
                        Abrir link <ExternalLink className="w-2.5 h-2.5" strokeWidth={2.5} />
                      </a>
                    )
                  )}
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

// ─── Pronunciation activity list ─────────────────────────────────────────────

function formatAttemptAgo(a: PronunciationAttemptDoc): string {
  const d = a.at?.toDate?.();
  if (!d) return '—';
  const diffMs = Date.now() - d.getTime();
  const mins = Math.round(diffMs / 60000);
  if (mins < 1)  return 'recién';
  if (mins < 60) return `hace ${mins}m`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24)  return `hace ${hrs}h`;
  const days = Math.round(hrs / 24);
  if (days < 30) return `hace ${days}d`;
  return d.toLocaleDateString('es-CL', { month: 'short', day: '2-digit', year: 'numeric' });
}

function PronunciationActivityList({ studentId }: { studentId: string }) {
  const { items, loading } = usePronunciationAttempts(studentId, 50);

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="w-8 h-8 border-4 border-[#C8A8DC] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <Mic className="w-10 h-10 mx-auto mb-3 text-gray-300" strokeWidth={2} />
        <p className="text-gray-500 text-sm font-semibold">Sin actividad de pronunciación</p>
        <p className="text-xs text-gray-400 mt-1">
          Cuando el estudiante haga ejercicios de pronunciation en Daily Practice, aparecerán acá.
        </p>
      </div>
    );
  }

  // Summary chips (top of panel): total attempts, pass rate, most-missed
  const total = items.length;
  const passed = items.filter(i => i.passed).length;
  const passPct = Math.round((passed / total) * 100);
  const missedCounter = new Map<string, number>();
  for (const it of items) {
    for (const w of it.missedWords ?? []) {
      missedCounter.set(w, (missedCounter.get(w) ?? 0) + 1);
    }
  }
  const topMissed = Array.from(missedCounter.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);

  return (
    <div className="space-y-4">
      {/* Summary row */}
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-[#FDFAFF] rounded-xl p-3 border border-[#EDE0F6] text-center">
          <p className="text-xl font-extrabold text-[#5A3D7A]">{total}</p>
          <p className="text-[10px] text-gray-500 font-semibold">intentos</p>
        </div>
        <div className="bg-[#FDFAFF] rounded-xl p-3 border border-[#EDE0F6] text-center">
          <p className="text-xl font-extrabold text-emerald-600">{passPct}%</p>
          <p className="text-[10px] text-gray-500 font-semibold">pass rate</p>
        </div>
        <div className="bg-[#FDFAFF] rounded-xl p-3 border border-[#EDE0F6] text-center">
          <p className="text-xl font-extrabold text-amber-600">{passed}/{total}</p>
          <p className="text-[10px] text-gray-500 font-semibold">pasados</p>
        </div>
      </div>

      {topMissed.length > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3">
          <p className="text-[10px] font-black text-amber-800 uppercase tracking-widest mb-2">
            Palabras más falladas
          </p>
          <div className="flex flex-wrap gap-1.5">
            {topMissed.map(([word, count]) => (
              <span
                key={word}
                className="inline-flex items-center gap-1 bg-white border border-amber-200 rounded-full px-2 py-0.5 text-xs font-semibold text-amber-900"
              >
                {word} <span className="text-amber-500 text-[10px] font-black">×{count}</span>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Attempts list */}
      <ul className="space-y-2">
        {items.map(it => (
          <li
            key={it.id}
            className="bg-white rounded-xl border border-gray-100 shadow-sm p-3"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[#2D1B4E] leading-snug">
                  &ldquo;{it.targetPhrase}&rdquo;
                </p>
                <p className="text-[11px] text-gray-500 mt-0.5">
                  {it.unitLevel} · {it.unitId} · {formatAttemptAgo(it)}
                </p>
                {it.lastTranscript && (
                  <p className="text-[11px] italic text-gray-500 mt-1 truncate">
                    I heard: &ldquo;{it.lastTranscript}&rdquo;
                  </p>
                )}
                {it.missedWords?.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {it.missedWords.map(w => (
                      <span
                        key={w}
                        className="inline-block text-[10px] font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded px-1.5 py-0.5"
                      >
                        {w}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <div className="flex flex-col items-end gap-1 flex-shrink-0">
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-black ${
                    it.passed
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-rose-50 text-rose-700 border border-rose-200'
                  }`}
                >
                  {it.passed ? <Check className="w-3 h-3" strokeWidth={3} /> : <X className="w-3 h-3" strokeWidth={3} />}
                  {it.bestAccuracy}%
                </span>
                <span className="text-[10px] text-gray-400">
                  {it.attempts} intento{it.attempts === 1 ? '' : 's'}
                </span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
