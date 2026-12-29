'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { managesSavedWork, useHtmlSavedWork, type SavedWorkStore } from '@/hooks/useHtmlSavedWork';
import type { HtmlSavedWork } from '@/types/firebase';

const VIEWERS = ['student-a', 'student-b', 'teacher'] as const;
type Viewer = (typeof VIEWERS)[number];
const LABELS: Record<Viewer, string> = { 'student-a': 'Student A', 'student-b': 'Student B', teacher: 'Teacher preview' };

/** Stands in for Firestore. `ft-bench-offline` = '1' makes every call fail. */
function fakeStore(user: string): SavedWorkStore {
  const key = `ft-bench-account:${user}`;
  const read = () => JSON.parse(localStorage.getItem(key) ?? '{}') as Record<string, HtmlSavedWork>;
  const network = async () => {
    await new Promise((r) => setTimeout(r, 150));
    if (localStorage.getItem('ft-bench-offline') === '1') throw new Error('offline (simulated)');
  };
  return {
    async load() { await network(); return { items: read(), readOnly: false }; },
    async put(id, item) { await network(); localStorage.setItem(key, JSON.stringify({ ...read(), [id]: item })); },
    async remove(id) { await network(); const all = read(); delete all[id]; localStorage.setItem(key, JSON.stringify(all)); },
  };
}

export default function EssayBench({ html }: { html: string }) {
  const [viewer, setViewer] = useState<Viewer | null>(null);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('as');
    setViewer(VIEWERS.find((v) => v === q) ?? 'student-a');
  }, []);
  if (!viewer) return null;
  return (
    <div className="h-dvh flex flex-col">
      <nav className="flex flex-wrap items-center gap-2 px-3 py-2 bg-white border-b-2 border-[#e5d9f2] text-sm">
        <span className="text-[#5a4a6e]">Local test, fake accounts:</span>
        {VIEWERS.map((v) => (
          <a key={v} href={`?as=${v}`} aria-current={v === viewer ? 'page' : undefined}
            className={`px-3 py-2 rounded-full font-semibold ${v === viewer ? 'bg-[#4b3869] text-white' : 'bg-[#f3eefc] text-[#4b3869]'}`}>
            {LABELS[v]}
          </a>
        ))}
      </nav>
      <Lesson html={html} viewer={viewer} />
    </div>
  );
}

function Lesson({ html, viewer }: { html: string; viewer: Viewer }) {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const store = useMemo(() => (viewer === 'teacher' ? null : fakeStore(viewer)), [viewer]);
  useHtmlSavedWork({ enabled: managesSavedWork(html), iframeRef, store, userKey: viewer, onComplete: () => { document.title = 'Completed'; } });
  return (
    <iframe ref={iframeRef} title="HTML lesson" srcDoc={html} className="flex-1 w-full border-0"
      sandbox="allow-scripts allow-same-origin allow-forms allow-downloads allow-popups allow-popups-to-escape-sandbox" />
  );
}
