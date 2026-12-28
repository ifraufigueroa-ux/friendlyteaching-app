// Friendlistenings® — loads and autosaves one student's lesson progress.
//
// Saving stays off for teacher previews, while a teacher is impersonating
// the student, and when the saved doc could not be read (otherwise an empty
// lesson could overwrite real work).

'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { readImpersonationClaims } from '@/lib/firebase/impersonate';
import { setListeningAssignmentStatus } from '@/hooks/useFriendlisteningAssignments';
import { scoreLesson, type FLAnswer } from '@/lib/friendlistenings/grading';
import {
  loadProgress, saveProgress,
  type FLProgress, type FLProgressData, type FLSpeaking,
} from '@/lib/friendlistenings/progressStore';
import type { FriendlyAssignmentStatus } from '@/types/firebase';
import type { FLLesson } from '@/types/friendlistenings';

const SAVE_DELAY_MS = 1200;

export type SaveState = 'off' | 'saving' | 'saved' | 'error';

interface Work {
  answers:  Record<string, FLAnswer>;
  openText: Record<string, string>;
  speaking: FLSpeaking | null;
}

type AssignmentRef = { id: string; teacherId: string; status: FriendlyAssignmentStatus };

function syncAssignments(assignments: AssignmentRef[], status: FLProgressData['status']) {
  return Promise.all(
    assignments
      .filter(a => a.status !== status && a.status !== 'completed')
      .map(a => setListeningAssignmentStatus(a.id, status)),
  );
}

export function useListeningProgress({ lesson, studentId, assignments, idx, work, onRestore }: {
  lesson:      FLLesson;
  studentId:   string;
  assignments: AssignmentRef[];
  idx:         number;
  work:        Work;
  onRestore:   (saved: FLProgress) => void;
}) {
  const [loaded, setLoaded] = useState(!studentId);
  const [canSave, setCanSave] = useState(false);
  const [saveState, setSaveState] = useState<SaveState>('off');
  const [teacherFeedback, setTeacherFeedback] = useState('');

  const meta = useRef<{ attempts: number; completedAt: string | null }>({ attempts: 1, completedAt: null });
  const lastSaved = useRef('');          // serialised work, to skip no-op saves
  const pending = useRef<(() => void) | null>(null);
  const restore = useRef(onRestore);
  restore.current = onRestore;
  const assignmentsRef = useRef(assignments);
  assignmentsRef.current = assignments;

  const { answers, openText, speaking } = work;

  useEffect(() => {
    if (!studentId) return;
    let alive = true;
    (async () => {
      try {
        const [saved, claims] = await Promise.all([
          loadProgress(studentId, lesson.id), readImpersonationClaims(),
        ]);
        if (!alive) return;
        if (saved) {
          meta.current = { attempts: saved.attempts, completedAt: saved.completedAt };
          setTeacherFeedback(saved.teacherFeedback ?? '');
          lastSaved.current = JSON.stringify([saved.stepIdx, saved.answers, saved.openText, saved.speaking]);
          restore.current(saved);
        } else {
          // Opening the lesson is not work yet; the first change is.
          lastSaved.current = JSON.stringify([0, {}, {}, null]);
        }
        if (!claims?.impersonatedBy) {
          setCanSave(true);
          setSaveState('saved');
          // The tab may have closed between the two writes last time.
          if (saved) syncAssignments(assignmentsRef.current, saved.status).catch(err =>
            console.warn('[useListeningProgress] status sync failed:', err));
        }
      } catch (err) {
        console.warn('[useListeningProgress] load failed:', err);
        if (alive) setSaveState('error');
      } finally {
        if (alive) setLoaded(true);
      }
    })();
    return () => { alive = false; };
  }, [studentId, lesson.id]);

  useEffect(() => {
    if (!canSave) return;
    const snapshot = JSON.stringify([idx, answers, openText, speaking]);
    if (snapshot === lastSaved.current) {
      // Back to what is already stored — drop any queued older save.
      if (pending.current) { pending.current = null; setSaveState('saved'); }
      return;
    }

    if (idx >= lesson.steps.length && !meta.current.completedAt) {
      meta.current.completedAt = new Date().toISOString();
    }
    const status = meta.current.completedAt ? 'completed' as const : 'in_progress' as const;
    const data: FLProgressData = {
      studentId, lessonId: lesson.id,
      teacherId:   assignmentsRef.current[0]?.teacherId ?? '',
      status, stepIdx: idx, answers, openText, speaking,
      ...scoreLesson(lesson, answers),
      attempts:    meta.current.attempts,
      completedAt: meta.current.completedAt,
    };

    const run = () => {
      pending.current = null;
      lastSaved.current = snapshot;
      saveProgress(data)
        .then(() => syncAssignments(assignmentsRef.current, status))
        .then(() => { if (lastSaved.current === snapshot) setSaveState('saved'); })
        .catch(err => {
          console.warn('[useListeningProgress] save failed:', err);
          if (lastSaved.current === snapshot) lastSaved.current = '';
          setSaveState('error');
        });
    };
    setSaveState('saving');
    pending.current = run;
    const timer = setTimeout(run, SAVE_DELAY_MS);
    return () => clearTimeout(timer);
  }, [canSave, studentId, lesson, idx, answers, openText, speaking]);

  // Don't lose the last second of work when the tab is hidden or closed.
  useEffect(() => {
    const flush = () => pending.current?.();
    const onHide = () => { if (document.visibilityState === 'hidden') flush(); };
    document.addEventListener('visibilitychange', onHide);
    window.addEventListener('pagehide', flush);
    return () => {
      document.removeEventListener('visibilitychange', onHide);
      window.removeEventListener('pagehide', flush);
      flush();
    };
  }, []);

  const startNewAttempt = useCallback(() => { meta.current.attempts += 1; }, []);

  return { loaded, canSave, saveState, teacherFeedback, startNewAttempt };
}
