// Friendlistenings® — AI feedback for a recorded answer. Shown to the
// student in the lesson and to the teacher in the results page.

import type { FLSpeaking, FLSpeakingGrade } from '@/lib/friendlistenings/progressStore';

const RUBRIC = [
  ['fluency', 'Fluency'], ['content', 'Content'], ['languageUse', 'Language'], ['coverage', 'Lesson language'],
] as const;

export function ScoreBadge({ score }: { score: number | null }) {
  const tone = score === null ? 'bg-[#E8D8F5] text-[#4A2060]'
    : score >= 4 ? 'bg-[#7BC67E] text-[#1F4A22]' : score >= 3 ? 'bg-[#F9E27A] text-[#4A2060]' : 'bg-[#F4B8D0] text-[#6B2446]';
  return <span className={`shrink-0 inline-flex items-center justify-center h-11 min-w-14 px-2 rounded-xl text-[18px] font-extrabold tabular-nums ${tone}`}>{score === null ? '–' : `${score}/5`}</span>;
}

function Bullets({ title, items, tone }: { title: string; items: string[]; tone: string }) {
  if (items.length === 0) return null;
  return (
    <div className={`rounded-xl border-l-[5px] px-4 py-3 ${tone}`}>
      <h3 className="text-[15px] font-extrabold">{title}</h3>
      <ul lang="es" className="mt-1 list-disc pl-4 space-y-1 text-[15px] leading-snug">{items.map(t => <li key={t}>{t}</li>)}</ul>
    </div>
  );
}

export function GradeDetail({ grade }: { grade: FLSpeakingGrade }) {
  return (
    <div className="space-y-3">
      <dl className="grid grid-cols-2 gap-2">
        {RUBRIC.map(([k, label]) => (
          <div key={k} className="rounded-xl bg-[#F6F0FA] px-3 py-2 flex items-center justify-between gap-2">
            <dt className="text-[14px] text-[#4B4554]">{label}</dt>
            <dd className="text-[15px] font-extrabold text-[#4A2060] tabular-nums">{grade.rubric[k]}/5</dd>
          </div>
        ))}
      </dl>
      <Bullets title="What worked" items={grade.strengths} tone="bg-[#EAF7EB] border-[#7BC67E] text-[#2F6B33]" />
      <Bullets title="Try this next time" items={grade.improvements} tone="bg-[#FCF7D8] border-[#E5CF4F] text-[#5C4A12]" />
    </div>
  );
}

/** Everything about the recording: rubric, transcript and older attempts. */
export default function SpeakingFeedback({ speaking }: { speaking: FLSpeaking }) {
  const { grade, transcript, previous = [] } = speaking;
  return (
    <div className="space-y-4 text-[#2E2A33]">
      {grade && (
        <>
          <div className="flex items-start gap-3">
            <ScoreBadge score={grade.score} />
            <p lang="es" className="text-[16px] leading-relaxed">{grade.feedback}</p>
          </div>
          <GradeDetail grade={grade} />
        </>
      )}
      <div>
        <h3 className="text-[15px] font-extrabold text-[#4A2060]">Transcript</h3>
        <p className="mt-1 text-[15px] leading-relaxed whitespace-pre-wrap">{transcript || 'No transcript available.'}</p>
      </div>
      {previous.length > 0 && (
        <div>
          <h3 className="text-[15px] font-extrabold text-[#4A2060]">Earlier attempts</h3>
          <ul className="mt-1.5 space-y-2">
            {previous.map(p => (
              <li key={p.recordedAt} className="flex items-center gap-3">
                <ScoreBadge score={p.score} />
                <audio controls className="flex-1 min-w-0 h-10" src={p.audioUrl} preload="none" />
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
