// Local-only preview, without signing in. Returns 404 in any production build.
import { notFound } from 'next/navigation';
import TongueTwistersPage from '@/app/dashboard/teacher/tools/tongue-twisters/page';

export default function Page() {
  if (process.env.NODE_ENV === 'production') notFound();
  return <TongueTwistersPage />;
}
