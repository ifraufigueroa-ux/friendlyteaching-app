// FriendlyTeaching.cl — Student Homework Page
'use client';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  GraduationCap,
  BookOpenCheck,
  Link2,
  ClipboardList,
  Send,
  CheckCircle2,
  PartyPopper,
  Inbox,
  AlertTriangle,
  Clock,
  BookOpen,
  Calendar,
  Check,
  type LucideIcon,
} from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { useStudentHomework, submitHomework, markExternalHomeworkDone, saveHomeworkDraft } from '@/hooks/useHomework';
import { usePublishedLessons } from '@/hooks/useLessons';
import { useGamification } from '@/hooks/useGamification';
import TopBar from '@/components/layout/TopBar';
import BadgeUnlockToast from '@/components/gamification/BadgeUnlockToast';
import type { Homework, HomeworkExternalPlatform } from '@/types/firebase';
import type { Timestamp } from 'firebase/firestore';

const EXTERNAL_PLATFORMS: Record<HomeworkExternalPlatform, { label: string; Icon: LucideIcon; badge: string }> = {
  off2class: { label: 'Off2Class',       Icon: GraduationCap, badge: 'bg-orange-100 text-orange-700' },
  ellii:     { label: 'Ellii',           Icon: BookOpenCheck, badge: 'bg-emerald-100 text-emerald-700' },
  other:     { label: 'Own material',    Icon: Link2,         badge: 'bg-purple-100 text-[#5A3D7A]' },
  html:      { label: 'HTML lesson',     Icon: Link2,         badge: 'bg-sky-100 text-sky-700' },
};

function formatDate(ts: Timestamp | undefined) {
  if (!ts) return '—';
  return ts.toDate().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
}

function isDueSoon(ts: Timestamp | undefined) {
  if (!ts) return false;
  const diff = ts.toDate().getTime() - Date.now();
  return diff > 0 && diff < 1000 * 60 * 60 * 48; // within 48 hours
}

function isOverdue(ts: Timestamp | undefined) {
  if (!ts) return false;
  return ts.toDate().getTime() < Date.now();
}

const STATUS_CONFIG: Record<string, { label: string; color: string }> = {
  assigned:  { label: 'Pending',    color: 'bg-blue-100 text-blue-700' },
  submitted: { label: 'Submitted',  color: 'bg-amber-100 text-amber-700' },
  reviewed:  { label: 'Reviewed',   color: 'bg-green-100 text-green-700' },
  pending:   { label: 'Pending',    color: 'bg-gray-100 text-gray-500' },
};

export default function StudentHomeworkPage() {
  const router = useRouter();
  const { firebaseUser, role, isInitialized } = useAuthStore();
  const uid = firebaseUser?.uid ?? '';

  const { homework, loading } = useStudentHomework(uid);
  const { lessons } = usePublishedLessons();
  const { recordHomeworkSubmit, newBadges, dismissBadges } = useGamification(uid);

  const [activeHw, setActiveHw] = useState<Homework | null>(null);
  const [answer, setAnswer] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [savingDraft, setSavingDraft] = useState(false);
  // Local clock for the "Last saved…" chip. Prefer the Firestore
  // timestamp from the hw doc, but when the student just saved it
  // this tick carries the write-moment so the chip updates right
  // away without waiting for the snapshot round-trip.
  const [justSavedAt, setJustSavedAt] = useState<number | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('pending');
  // Guarda el id de la tarea externa que se está marcando para desactivar
  // el botón y evitar doble click mientras Firestore responde.
  const [markingId, setMarkingId] = useState<string | null>(null);

  useEffect(() => {
    if (isInitialized && !firebaseUser) router.replace('/auth/login');
    if (isInitialized && role === 'teacher') router.replace('/dashboard/teacher');
  }, [isInitialized, firebaseUser, role, router]);

  const handleSubmit = async () => {
    if (!activeHw || !answer.trim() || submitting) return;
    setSubmitting(true);
    try {
      await submitHomework(activeHw.id, { textAnswer: answer });
      // Award gamification XP
      const onTime = activeHw.dueDate ? activeHw.dueDate.toDate().getTime() > Date.now() : true;
      recordHomeworkSubmit(onTime, false).catch(() => {/* non-critical */});
      setActiveHw(null);
      setAnswer('');
      setJustSavedAt(null);
    } finally {
      setSubmitting(false);
    }
  };

  // Debounced autosave — Guillermo reported losing progress on
  // 2026-12-15. Replacing manual-save-button with autosave-on-change
  // so a power cut or browser crash never loses work the student
  // already typed. Still exposes a Save button but it's now
  // immediate/confirmation only — the server already has the text.
  const autosaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastSavedText = useRef<string>('');
  useEffect(() => {
    if (!activeHw) return;
    const trimmed = answer.trim();
    if (!trimmed) return;
    if (trimmed === lastSavedText.current) return;
    if (autosaveTimer.current) clearTimeout(autosaveTimer.current);
    autosaveTimer.current = setTimeout(async () => {
      try {
        await saveHomeworkDraft(activeHw.id, { textAnswer: answer });
        lastSavedText.current = trimmed;
        setJustSavedAt(Date.now());
      } catch (err) {
        console.warn('[homework autosave] failed:', (err as Error).message);
      }
    }, 1200);
    return () => {
      if (autosaveTimer.current) clearTimeout(autosaveTimer.current);
    };
  }, [answer, activeHw]);
  // Reset the "last saved" cache when the student opens a different
  // homework — we don't want to skip the first autosave on a new one.
  useEffect(() => { lastSavedText.current = ''; }, [activeHw?.id]);

  // Manual Save still works — now it just flushes the debounce and
  // gives the student instant confirmation. The server has usually
  // already saved what's in the textarea by the time they click it.
  const handleSaveDraft = async () => {
    if (!activeHw || savingDraft) return;
    const trimmed = answer.trim();
    if (!trimmed) return;
    setSavingDraft(true);
    try {
      if (autosaveTimer.current) { clearTimeout(autosaveTimer.current); autosaveTimer.current = null; }
      await saveHomeworkDraft(activeHw.id, { textAnswer: answer });
      lastSavedText.current = trimmed;
      setJustSavedAt(Date.now());
    } finally {
      setSavingDraft(false);
    }
  };

  const handleMarkExternalDone = async (hw: Homework) => {
    if (markingId) return;
    setMarkingId(hw.id);
    try {
      await markExternalHomeworkDone(hw.id);
      const onTime = hw.dueDate ? hw.dueDate.toDate().getTime() > Date.now() : true;
      recordHomeworkSubmit(onTime, false).catch(() => {/* non-critical */});
    } finally {
      setMarkingId(null);
    }
  };

  const pending = homework.filter(h => h.status === 'assigned' || h.status === 'pending');
  const submitted = homework.filter(h => h.status === 'submitted');
  const reviewed = homework.filter(h => h.status === 'reviewed');

  const displayed = filterStatus === 'pending' ? pending
    : filterStatus === 'submitted' ? submitted
    : filterStatus === 'reviewed' ? reviewed
    : homework;

  const lessonTitle = (id?: string) => lessons.find(l => l.id === id)?.title ?? '';

  return (
    <div className="min-h-full">
      <TopBar
        title="My Homework"
        subtitle={`${pending.length} pending task${pending.length !== 1 ? 's' : ''}`}
        breadcrumbs={[
          { label: 'Dashboard', href: '/dashboard' },
          { label: 'Homework' }
        ]}
      />
      <div className="p-3 sm:p-6">

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-6">
        {[
          { label: 'Pending', value: pending.length, Icon: ClipboardList, color: pending.length > 0 ? 'text-amber-600' : 'text-gray-400' },
          { label: 'Submitted', value: submitted.length, Icon: Send, color: 'text-blue-600' },
          { label: 'Reviewed', value: reviewed.length, Icon: CheckCircle2, color: 'text-green-600' },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-2xl p-3 sm:p-4 shadow-sm text-center">
            <div className={`mb-0.5 flex justify-center ${s.color}`}><s.Icon className="w-5 h-5" strokeWidth={2.25} /></div>
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-[10px] text-gray-400 mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-4 flex-wrap">
        {[['pending', 'Pending'], ['submitted', 'Submitted'], ['reviewed', 'Reviewed'], ['all', 'All']].map(([v, l]) => (
          <button
            key={v}
            onClick={() => setFilterStatus(v)}
            className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${
              filterStatus === v ? 'bg-[#845ec2] text-white' : 'bg-white text-gray-500 border border-gray-200 hover:border-[#C8A8DC]'
            }`}
          >
            {l}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <div className="w-8 h-8 border-4 border-[#C8A8DC] border-t-transparent rounded-full animate-spin" />
        </div>
      ) : displayed.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center shadow-sm">
          <div className="mb-3 flex justify-center text-gray-400">{filterStatus === 'pending' ? <PartyPopper className="w-10 h-10 text-amber-500" strokeWidth={2} /> : <Inbox className="w-10 h-10" strokeWidth={2} />}</div>
          <p className="text-gray-500 text-sm">
            {filterStatus === 'pending' ? 'No pending homework!' : 'No homework in this section.'}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {displayed.map(hw => {
            const cfg = STATUS_CONFIG[hw.status] ?? STATUS_CONFIG.pending;
            const overdue = isOverdue(hw.dueDate) && hw.status !== 'submitted' && hw.status !== 'reviewed';
            const dueSoon = isDueSoon(hw.dueDate) && hw.status !== 'submitted' && hw.status !== 'reviewed';

            const isExternal = !!hw.externalUrl;
            // Homework linked to an FT Library lesson: treat the lesson route
            // as the "open" target, and use the same "mark as done" flow as
            // external links so the student doesn't have to paste their work
            // in a textarea (the lesson itself captures their progress).
            const isLibraryLink = !isExternal && !!hw.lessonId;
            const openHref = isExternal
              ? hw.externalUrl
              : isLibraryLink
                ? `/classroom/${hw.lessonId}`
                : undefined;
            const openInNewTab = isExternal;
            const platform = isExternal ? EXTERNAL_PLATFORMS[hw.externalPlatform ?? 'other'] : null;
            const PlatformIcon = platform?.Icon;
            const canAct = hw.status === 'assigned' || hw.status === 'pending';

            return (
              <div key={hw.id} className={`bg-white rounded-2xl p-4 shadow-sm border ${overdue ? 'border-red-200' : dueSoon ? 'border-amber-200' : 'border-gray-100'}`}>
                <div className="flex items-start gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${cfg.color}`}>{cfg.label}</span>
                      {platform && (
                        <span className={`text-xs font-bold px-2 py-0.5 rounded-full inline-flex items-center gap-1 ${platform.badge}`}>
                          <platform.Icon className="w-3 h-3" strokeWidth={2.25} /> {platform.label}
                        </span>
                      )}
                      {overdue && <span className="text-xs font-bold text-red-500 inline-flex items-center gap-1"><AlertTriangle className="w-3 h-3" strokeWidth={2.5} /> Overdue</span>}
                      {dueSoon && <span className="text-xs font-bold text-amber-500 inline-flex items-center gap-1"><Clock className="w-3 h-3" strokeWidth={2.5} /> Due soon</span>}
                      <p className="text-sm font-bold text-[#5A3D7A]">{hw.title}</p>
                    </div>
                    {hw.lessonId && <p className="text-xs text-gray-400 inline-flex items-center gap-1"><BookOpen className="w-3 h-3" strokeWidth={2.25} /> {lessonTitle(hw.lessonId)}</p>}
                    {hw.description && <p className="text-sm text-gray-600 mt-1">{hw.description}</p>}
                    <p className="text-xs text-gray-400 mt-1 inline-flex items-center gap-1"><Calendar className="w-3 h-3" strokeWidth={2.25} /> Due: {formatDate(hw.dueDate)}</p>

                    {/* Reviewed: show feedback */}
                    {hw.status === 'reviewed' && hw.feedback && (
                      <div className="mt-2 bg-green-50 rounded-xl p-3">
                        <p className="text-xs font-bold text-green-700 mb-1">Teacher feedback:</p>
                        <p className="text-sm text-green-700">{hw.feedback}</p>
                        {hw.score !== undefined && <p className="text-xs font-bold text-green-700 mt-1">Grade: {hw.score}/7</p>}
                      </div>
                    )}

                    {/* Submitted */}
                    {hw.status === 'submitted' && (
                      <p className="text-xs text-amber-600 mt-1 font-medium inline-flex items-center gap-1"><Check className="w-3 h-3" strokeWidth={2.5} /> Submitted on {formatDate(hw.submittedAt)} · Awaiting review</p>
                    )}
                  </div>

                  {/* CTAs */}
                  <div className="flex flex-col gap-2 flex-shrink-0">
                    {openHref && (
                      <a
                        href={openHref}
                        target={openInNewTab ? '_blank' : undefined}
                        rel={openInNewTab ? 'noopener noreferrer' : undefined}
                        className="px-4 py-2 bg-[#F0E5FF] hover:bg-[#E0CCFF] text-[#5A3D7A] rounded-xl text-sm font-bold transition-colors text-center inline-flex items-center justify-center gap-1.5"
                      >
                        {PlatformIcon
                          ? <PlatformIcon className="w-3.5 h-3.5" strokeWidth={2.25} />
                          : isLibraryLink
                            ? <BookOpen className="w-3.5 h-3.5" strokeWidth={2.25} />
                            : null}
                        Open {isLibraryLink ? 'lesson' : ''}
                      </a>
                    )}
                    {canAct && (
                      isExternal || isLibraryLink ? (
                        <button
                          onClick={() => handleMarkExternalDone(hw)}
                          disabled={markingId === hw.id}
                          className="px-4 py-2 bg-[#845ec2] hover:bg-[#6b4c9a] text-white rounded-xl text-sm font-bold disabled:opacity-40 transition-colors"
                        >
                          {markingId === hw.id ? 'Saving…' : <span className="inline-flex items-center gap-1.5"><Check className="w-3.5 h-3.5" strokeWidth={2.5} /> Mark as done</span>}
                        </button>
                      ) : (
                        <button
                          onClick={() => {
                            setActiveHw(hw);
                            // Hydrate the textarea from a previously
                            // saved draft so the student picks up where
                            // they left off.
                            const draft = (hw.draftAnswers as { textAnswer?: string } | undefined)?.textAnswer;
                            setAnswer(typeof draft === 'string' ? draft : '');
                            setJustSavedAt(null);
                          }}
                          className="px-4 py-2 bg-[#845ec2] hover:bg-[#6b4c9a] text-white rounded-xl text-sm font-bold transition-colors"
                        >
                          Submit
                        </button>
                      )
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Submit modal */}
      {activeHw && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl">
            <h2 className="text-lg font-bold text-[#5A3D7A] mb-1">Submit homework</h2>
            <p className="text-sm text-gray-500 mb-4">{activeHw.title}</p>
            {activeHw.description && (
              <div className="bg-[#F9F5FF] rounded-xl p-3 mb-4">
                <p className="text-xs font-bold text-[#5A3D7A] mb-1">Instructions:</p>
                <p className="text-sm text-gray-700">{activeHw.description}</p>
              </div>
            )}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-bold text-[#5A3D7A] uppercase tracking-wider">Your answer</label>
                {/* Saved-at chip. Prefer the fresh local timestamp when
                    the student just clicked Save, otherwise fall back to
                    whatever the hw doc carries so the chip is still
                    visible on first open with a draft from a prior
                    session. */}
                {(() => {
                  const liveMs = justSavedAt;
                  const docMs  = (activeHw.draftSavedAt as { toMillis?: () => number } | undefined)?.toMillis?.();
                  const ms = liveMs ?? docMs ?? null;
                  if (!ms) return null;
                  const when = new Date(ms).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
                  return (
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-600">
                      <Check className="w-3 h-3" strokeWidth={2.5} /> Saved · {when}
                    </span>
                  );
                })()}
              </div>
              <textarea
                value={answer}
                onChange={e => setAnswer(e.target.value)}
                rows={5}
                className="w-full border border-[#C8A8DC] rounded-xl px-3 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#C8A8DC]"
                placeholder="Write your answer here…"
              />
              <p className="text-[11px] text-gray-400 mt-1">
                Your progress <strong>saves automatically</strong> as you type — no need to press anything. <strong>Submit</strong> sends it to your teacher for review.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 mt-4">
              <button
                onClick={() => setActiveHw(null)}
                className="sm:flex-1 py-2.5 border border-gray-200 rounded-xl text-sm font-semibold text-gray-500 hover:bg-gray-50 transition-colors"
              >
                Close
              </button>
              <button
                onClick={handleSaveDraft}
                disabled={!answer.trim() || savingDraft}
                className="sm:flex-1 py-2.5 bg-white border border-[#C8A8DC] text-[#5A3D7A] hover:bg-[#F9F5FF] rounded-xl text-sm font-bold disabled:opacity-40 transition-colors inline-flex items-center justify-center gap-1.5"
              >
                {savingDraft
                  ? 'Saving…'
                  : <><Clock className="w-3.5 h-3.5" strokeWidth={2.5} /> Save progress</>}
              </button>
              <button
                onClick={handleSubmit}
                disabled={!answer.trim() || submitting}
                className="sm:flex-1 py-2.5 bg-[#845ec2] hover:bg-[#6b4c9a] text-white rounded-xl text-sm font-bold disabled:opacity-40 transition-colors"
              >
                {submitting ? 'Sending…' : <span className="inline-flex items-center gap-1.5"><Send className="w-3.5 h-3.5" strokeWidth={2.25} /> Submit</span>}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Badge unlock toast */}
      <BadgeUnlockToast badgeIds={newBadges} onDismiss={dismissBadges} />
      </div>
    </div>
  );
}
