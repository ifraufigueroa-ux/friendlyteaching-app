// Local-only preview of the student profile proposal. Sample data, no
// Firestore reads or writes. Returns 404 in any production build.
import { notFound } from 'next/navigation';
import ProfilePreview from './ProfilePreview';

export default function Page() {
  if (process.env.NODE_ENV === 'production') notFound();
  return <ProfilePreview />;
}
