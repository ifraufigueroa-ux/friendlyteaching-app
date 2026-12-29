// Local-only test bench for the Essay Builder. Fake accounts stored in this
// browser, no Firestore. Returns 404 in any production build.
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { notFound } from 'next/navigation';
import EssayBench from './EssayBench';

export const dynamic = 'force-dynamic';

export default async function Page() {
  if (process.env.NODE_ENV === 'production') notFound();
  const html = await readFile(path.join(process.cwd(), 'content/html-lessons/essay-builder.html'), 'utf8');
  return <EssayBench html={html} />;
}
