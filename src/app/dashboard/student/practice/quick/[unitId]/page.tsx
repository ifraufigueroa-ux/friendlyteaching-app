// FriendlyTeaching.cl — Daily Practice: Quick Lesson
//
// Reached from the "Quick Lesson" button on any unit card. A short slide
// deck (see QuickLessonDeck) that ends in the drill at
// /dashboard/student/practice/lesson/[unitId].
'use client';

import { use } from 'react';
import Link from 'next/link';
import { QuickLessonDeck } from '@/components/practice/QuickLessonDeck';
import { findUnit } from '@/lib/data/practice/general-english';

export default function QuickLessonPage({ params }: { params: Promise<{ unitId: string }> }) {
  const { unitId } = use(params);
  const unit = findUnit(unitId);

  if (unit?.quickLesson) return <QuickLessonDeck unit={unit} quick={unit.quickLesson} />;

  return (
    <div className="min-h-full bg-grid flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white rounded-3xl border-2 border-[#e5d9f2] p-8 text-center">
        <p className="text-[#4b3869] font-semibold mb-4">
          {unit ? 'This quick lesson is coming soon.' : 'Unit not found.'}
        </p>
        <Link
          href={unit ? `/dashboard/student/practice/lesson/${unit.id}` : '/dashboard/student/practice'}
          className="btn-game inline-flex px-6 py-3 rounded-2xl text-sm font-fun font-bold"
        >
          {unit ? 'Go practice' : 'Back to Daily Practice'}
        </Link>
      </div>
    </div>
  );
}
