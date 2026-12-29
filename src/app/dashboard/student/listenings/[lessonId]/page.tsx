// Friendlistenings® — student lesson page. Checks access, then hands over
// to the slide deck.
'use client';

import { use } from 'react';
import Link from 'next/link';
import LessonDeck from '@/components/friendlistenings/LessonDeck';
import { useAssignmentGate } from '@/hooks/useAssignmentGate';
import { getFriendlisteningsLesson } from '@/lib/data/friendlistenings';

export default function FriendlisteningsPage({ params }: { params: Promise<{ lessonId: string }> }) {
  const { lessonId } = use(params);
  const lesson = getFriendlisteningsLesson(lessonId);

  // Students only see this lesson if their teacher assigned it. Teachers
  // (and anyone else previewing) pass through.
  const { ready, allowed, assignments, studentId, catalogHref } = useAssignmentGate('listening', lessonId);
  if (!ready || !allowed) return null;

  if (!lesson) {
    return (
      <div className="min-h-full flex items-center justify-center p-6 text-center">
        <div>
          <h1 className="font-serif text-2xl font-bold text-[#4A2060]">Lesson not found</h1>
          <p className="mt-2 text-[#6B6478]">It may have been renamed or unpublished.</p>
          <Link href={catalogHref} className="mt-4 inline-block font-semibold text-[#6B3F8C] underline underline-offset-4">
            Back to Friendlistenings
          </Link>
        </div>
      </div>
    );
  }

  return <LessonDeck key={lesson.id} lesson={lesson} studentId={studentId} assignments={assignments} catalogHref={catalogHref} />;
}
