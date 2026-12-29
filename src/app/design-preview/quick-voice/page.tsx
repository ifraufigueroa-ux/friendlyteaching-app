// Local-only preview, without signing in. Returns 404 in any production build.
import { notFound } from 'next/navigation';
import { QuickLessonDeck } from '@/components/practice/QuickLessonDeck';
import { findUnit } from '@/lib/data/practice/general-english';

export default async function Page({ searchParams }: { searchParams: Promise<{ unit?: string }> }) {
  if (process.env.NODE_ENV === 'production') notFound();
  const unit = findUnit((await searchParams).unit ?? 'a1-verb-to-be');
  if (!unit?.quickLesson) notFound();
  return <div className="h-dvh overflow-auto"><QuickLessonDeck unit={unit} quick={unit.quickLesson} /></div>;
}
