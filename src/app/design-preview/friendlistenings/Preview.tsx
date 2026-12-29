'use client';

import { useMemo, useState } from 'react';
import SpeakingFeedback from '@/components/friendlistenings/SpeakingFeedback';
import SpeakingRecorder from '@/components/friendlistenings/SpeakingRecorder';
import type { FLSpeaking } from '@/lib/friendlistenings/progressStore';
import LessonDeck from '@/components/friendlistenings/LessonDeck';
import { FRIENDLISTENINGS_LESSONS } from '@/lib/data/friendlistenings';

export default function Preview({ initial, audio }: { initial: string; audio?: string }) {
  const [id, setId] = useState(initial);
  const found = FRIENDLISTENINGS_LESSONS.find(l => l.id === id) ?? FRIENDLISTENINGS_LESSONS[0];
  // Audio links need a signed-in account; `?audio=` stands in for one here.
  const lesson = useMemo(() => (audio ? { ...found, audio: { ...found.audio, audioUrl: audio } } : found), [found, audio]);
  return (
    <div className="h-dvh flex flex-col">
      {/* Same height as the dashboard's mobile top bar. */}
      <label className="shrink-0 h-[61px] px-4 bg-white flex items-center gap-2 text-sm">
        Preview
        <select id="lesson-pick" value={lesson.id} onChange={e => setId(e.target.value)} className="flex-1 min-w-0 h-10 border rounded-lg px-2">
          {FRIENDLISTENINGS_LESSONS.map(l => <option key={l.id} value={l.id}>{l.level} {l.title}</option>)}
        </select>
      </label>
      <div className="flex-1 min-h-0 overflow-y-auto"><LessonDeck catalogHref="/dashboard/teacher/listenings" key={lesson.id} lesson={lesson} studentId="" assignments={[]} /></div>
    </div>
  );
}

/** `?recorder=1`: the speaking step on its own, as a signed-in student sees it. */
export function RecorderPreview({ lessonId }: { lessonId: string }) {
  const [value, setValue] = useState<FLSpeaking | null>(null);
  const [open, setOpen] = useState(false);
  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      <SpeakingRecorder uid="preview" lessonId={lessonId} minSeconds={60} value={value} onChange={setValue} onOpenFeedback={() => setOpen(o => !o)} />
      {open && value && <SpeakingFeedback speaking={value} />}
    </div>
  );
}
