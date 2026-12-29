// FriendlyTeaching.cl — Classroom Page
'use client';
import { use, useEffect, useRef, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useLesson } from '@/hooks/useLessons';
import { useAuthStore } from '@/store/authStore';
import { findOrCreateProgress, completeProgress, updateProgress } from '@/hooks/useProgress';
import SlideViewer from '@/components/classroom/SlideViewer';
import { isHtmlDeck } from '@/hooks/useHtmlSavedWork';
import HtmlContentSlide from '@/components/classroom/slides/HtmlContentSlide';
import type { SaveNowDetail } from '@/hooks/useHtmlSavedWork';
import Link from 'next/link';

interface PageProps {
  params: Promise<{ lessonId: string }>;
}

export default function ClassroomPage({ params }: PageProps) {
  const { lessonId } = use(params);
  const searchParams = useSearchParams();
  const isPreview = searchParams.get('preview') === 'student';
  const { lesson, course, loading, error } = useLesson(lessonId);
  const { isInitialized, firebaseUser, profile, role } = useAuthStore();
  const router = useRouter();
  const [progressId, setProgressId] = useState<string | null>(null);
  const [resumeSlideIndex, setResumeSlideIndex] = useState(0);
  const startTimeRef = useRef<number>(Date.now());
  // Transient feedback for the HTML-lesson "Save Progress" button so
  // students see something happen when they press it. Clears itself.
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const savedTimerRef = useRef<number | null>(null);

  async function handleSaveProgress() {
    if (!progressId) return;
    if (savedTimerRef.current) {
      window.clearTimeout(savedTimerRef.current);
      savedTimerRef.current = null;
    }
    setSaveState('saving');
    // Fire a custom event so HtmlContentSlide snapshots every input
    // currently visible in the iframe and writes it to Firestore before
    // the teacher's HTML pagination can wipe them.
    // Each listener reports whether its write went through, so the button
    // never says "Saved" for work that did not reach the account.
    const waitFor: Promise<boolean>[] = [];
    window.dispatchEvent(new CustomEvent<SaveNowDetail>('ft-html-save-now', { detail: { waitFor } }));
    const duration = Math.round((Date.now() - startTimeRef.current) / 60000);
    try {
      // Offline writes never settle, hence the timeout.
      const timeout = new Promise<boolean>((resolve) => window.setTimeout(() => resolve(false), 8000));
      const results = await Promise.race([
        Promise.all([...waitFor, updateProgress(progressId, { duration }).then(() => true)]),
        timeout.then((ok) => [ok]),
      ]);
      setSaveState(results.every(Boolean) ? 'saved' : 'error');
    } catch {
      setSaveState('error');
    }
    savedTimerRef.current = window.setTimeout(() => setSaveState('idle'), 2500);
  }
  useEffect(() => () => {
    if (savedTimerRef.current) window.clearTimeout(savedTimerRef.current);
  }, []);

  // Start (or resume) progress tracking when lesson loads — students only.
  // findOrCreateProgress prevents duplicate docs when re-entering mid-session,
  // and returns the last visited slide so the student can continue where they left off.
  useEffect(() => {
    if (!lesson || !firebaseUser || role !== 'student' || isPreview) return;
    const teacherUid = profile?.studentData?.approvedByTeacherId ?? lesson.teacherId ?? undefined;
    findOrCreateProgress(firebaseUser.uid, lessonId, teacherUid)
      .then(({ id, resumeSlideIndex: rsi }) => {
        setProgressId(id);
        setResumeSlideIndex(rsi);
      })
      .catch(() => {/* non-critical */});
    startTimeRef.current = Date.now();

    return () => {
      // On unmount: only save the elapsed time against the in-progress doc.
      // DO NOT mark as completed here — the student might have just clicked
      // "Back". Completion only happens through handleLessonComplete, which
      // is fired by the explicit "Terminar" action in the viewer.
      setProgressId((pid) => {
        if (pid) {
          const duration = Math.round((Date.now() - startTimeRef.current) / 60000);
          updateProgress(pid, { duration }).catch(() => {});
        }
        return null;
      });
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson?.id, firebaseUser?.uid]);

  // Called from SlideViewer when student presses "Terminar"
  async function handleLessonComplete(score?: number) {
    if (isPreview) {
      router.push('/dashboard/teacher/lessons');
      return;
    }
    if (progressId) {
      const duration = Math.round((Date.now() - startTimeRef.current) / 60000);
      await completeProgress(progressId, score, duration).catch(() => {});
      setProgressId(null); // prevent double-complete on unmount
    }
    router.push('/dashboard/student');
  }

  if (!isInitialized) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--gradient-hero)' }}>
        <div className="w-10 h-10 border-4 border-[#C8A8DC] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!firebaseUser) {
    router.replace('/auth/login');
    return null;
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--gradient-hero)' }}>
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-4 border-[#C8A8DC] border-t-transparent rounded-full animate-spin" />
          <p className="text-[#9B7CB8] font-medium text-sm">Loading lesson…</p>
        </div>
      </div>
    );
  }

  if (error || !lesson) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--gradient-hero)' }}>
        <div className="bg-white rounded-2xl p-8 text-center shadow-lg max-w-sm mx-4">
          <div className="text-4xl mb-3">😕</div>
          <h2 className="font-bold text-[#5A3D7A] mb-2">Lesson not found</h2>
          <p className="text-gray-400 text-sm mb-4">{error ?? "This lesson doesn't exist."}</p>
          <Link
            href="/dashboard"
            className="inline-block px-6 py-2.5 bg-[#C8A8DC] text-white rounded-xl text-sm font-semibold hover:bg-[#9B7CB8] transition-colors"
          >
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const isDeck = isHtmlDeck(lesson.slides?.[0]?.htmlContent);

  return (
    <div
      className="h-dvh flex flex-col"
      style={{ background: 'var(--gradient-hero)' }}
    >
      {/* Compact top nav */}
      <div className={`flex items-center justify-between px-4 py-2 backdrop-blur-sm border-b flex-shrink-0 ${isPreview ? 'bg-amber-50/90 border-amber-200' : 'bg-white/80 border-white/50'}`}>
        <Link
          href={
            isPreview
              ? '/dashboard/teacher/lessons'
              : role === 'teacher'
                ? '/dashboard/teacher'
                : '/dashboard/student/lessons'
          }
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white text-[#5A3D7A] text-xs font-bold border border-[#E8D5F0] shadow-sm hover:bg-[#F7EFFF] hover:border-[#5A3D7A] transition-colors"
        >
          ←{' '}
          {isPreview
            ? 'Back to lessons'
            : role === 'teacher'
              ? 'Teacher dashboard'
              : 'My lessons'}
        </Link>
        {isPreview ? (
          <span className="text-xs font-bold text-amber-700 bg-amber-200 px-3 py-1 rounded-full">
            Student preview
          </span>
        ) : isDeck && role === 'student' ? (
          <button
            onClick={() => handleLessonComplete()}
            className="px-3 py-1.5 rounded-xl bg-[#5A3D7A] hover:bg-[#3D1F6B] text-white text-xs font-bold transition-colors"
          >
            Mark as complete
          </button>
        ) : (
          <p className="text-xs text-gray-400 font-medium">
            FriendlyTeaching.cl
          </p>
        )}
      </div>

      {/* ── HTML upload: render the HTML page directly ─────────
          An HTML upload is always a single `html_content` slide wrapped
          in a lesson doc. The HTML author usually adds their own title
          and internal navigation, so we get out of the way: full-width
          canvas, no FT header duplication, and a floating "Mark as
          complete" button for the student. */}
      {(lesson.source === 'html' || lesson.source === 'html-hosted') &&
       (lesson.slides?.length ?? 0) === 1 ? (
        <div className="flex-1 overflow-y-auto relative">
          <HtmlContentSlide
            slide={lesson.slides![0]}
            isTeacher={role === 'teacher' && !isPreview}
            lessonId={lesson.id}
            teacherId={lesson.teacherId}
            onComplete={handleLessonComplete}
          />
          {(role === 'student' || isPreview) && !isDeck && (
            <div className="fixed bottom-6 right-6 z-20 inline-flex items-center gap-2">
              <button
                onClick={handleSaveProgress}
                disabled={saveState === 'saving' || !progressId}
                className="px-5 py-3 bg-white hover:bg-[#F7EFFF] text-[#5A3D7A] border-2 border-[#E8D5F0] hover:border-[#5A3D7A] rounded-full text-sm font-semibold shadow-[0_10px_28px_-10px_rgba(90,61,122,0.35)] transition-colors inline-flex items-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {saveState === 'saving' ? (
                  <>
                    <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                    Saving…
                  </>
                ) : saveState === 'saved' ? (
                  <>✓ Saved</>
                ) : saveState === 'error' ? (
                  <>⚠ Not saved, try again</>
                ) : (
                  <>💾 Save Progress</>
                )}
              </button>
              <button
                onClick={() => handleLessonComplete()}
                className="px-5 py-3 bg-[#5A3D7A] hover:bg-[#3D1F6B] text-white rounded-full text-sm font-semibold shadow-[0_10px_28px_-10px_rgba(90,61,122,0.6)] transition-colors inline-flex items-center gap-2"
              >
                ✓ Mark as complete
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Slide viewer */
        <div className="flex-1 overflow-hidden p-3 sm:p-4">
          <div className="bg-white rounded-2xl shadow-xl h-full overflow-hidden">
            <SlideViewer
              lesson={lesson}
              course={course}
              progressId={isPreview ? null : progressId}
              initialSlideIndex={resumeSlideIndex}
              previewAsStudent={isPreview}
              onComplete={role === 'student' || isPreview ? handleLessonComplete : undefined}
            />
          </div>
        </div>
      )}
    </div>
  );
}
