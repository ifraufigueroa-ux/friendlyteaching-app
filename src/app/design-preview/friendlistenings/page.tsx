// Local-only preview of the Friendlistenings deck, without signing in.
// Nothing is saved. Returns 404 in any production build.
import { notFound } from 'next/navigation';
import Preview, { RecorderPreview } from './Preview';

export default async function Page({ searchParams }: { searchParams: Promise<{ lesson?: string; audio?: string; recorder?: string }> }) {
  if (process.env.NODE_ENV === 'production') notFound();
  const { lesson, audio, recorder } = await searchParams;
  if (recorder) return <RecorderPreview lessonId="b1-vet-vaccine-adverse-effects" />;
  return <Preview initial={lesson ?? 'b1-vet-vaccine-adverse-effects'} audio={audio} />;
}
