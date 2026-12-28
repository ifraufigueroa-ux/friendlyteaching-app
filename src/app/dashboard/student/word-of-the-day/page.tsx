// FriendlyTeaching.cl — Student · Word of the Day
//
// Dedicated home for the Word of the Day. Lives under Learning in the
// sidebar so the dashboard can stay focused on today's loop (daily
// missions only). Top of the page hosts the existing WordOfTheDay
// card (submit today's example, see teacher feedback inbox); below it
// renders the full history of past submissions with their feedback.

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, History, MessageSquare, ChevronDown, Lightbulb, Volume2 } from 'lucide-react';
import TopBar from '@/components/layout/TopBar';
import WordOfTheDay from '@/components/gamification/WordOfTheDay';
import { useAuthStore } from '@/store/authStore';
import { useGamification } from '@/hooks/useGamification';
import { useWordOfDay } from '@/hooks/useWordOfDay';
import { findWordEntry } from '@/data/wordOfTheDay';

function formatDate(dateStr: string): string {
  // 'YYYY-MM-DD' → local long format. Guard against malformed values
  // (older docs occasionally landed with an ISO suffix); fall back to
  // the raw string so the row still renders.
  try {
    const [y, m, d] = dateStr.split('-').map(Number);
    if (!y || !m || !d) return dateStr;
    return new Date(y, m - 1, d).toLocaleDateString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric',
    });
  } catch {
    return dateStr;
  }
}

export default function WordOfTheDayPage() {
  const { firebaseUser } = useAuthStore();
  const uid = firebaseUser?.uid ?? '';
  const { recordWordOfDay } = useGamification(uid);
  const { recentSubmissions, totalSubmissions, wordStreak } = useWordOfDay(uid);

  const withFeedback = recentSubmissions.filter((s) => !!s.feedback).length;

  return (
    <div className="min-h-full bg-grid">
      <div className="max-w-4xl mx-auto p-3 sm:p-5 md:p-8">

        <TopBar
          title="Word of the Day"
          subtitle="One new word a day — chosen for your level. Write an example sentence to earn XP and get feedback from your teacher."
          breadcrumbs={[
            { label: 'Dashboard', href: '/dashboard/student' },
            { label: 'Word of the Day' },
          ]}
        />

        <Link
          href="/dashboard/student"
          className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#9B7CB8] hover:text-[#5A3D7A] mt-2 mb-4"
        >
          <ArrowLeft className="w-3 h-3" strokeWidth={2.5} /> Back to dashboard
        </Link>

        {/* Stats strip */}
        <div className="grid grid-cols-3 gap-3 mb-5">
          <div className="game-card rounded-2xl p-4 text-center">
            <p className="font-fun text-xl font-bold text-[#845ec2]">{wordStreak}</p>
            <p className="text-[10px] text-slate-500 mt-0.5 leading-tight">
              Day{wordStreak === 1 ? '' : 's'} streak
            </p>
          </div>
          <div className="game-card rounded-2xl p-4 text-center">
            <p className="font-fun text-xl font-bold text-emerald-600">{totalSubmissions}</p>
            <p className="text-[10px] text-slate-500 mt-0.5 leading-tight">Submissions</p>
          </div>
          <div className="game-card rounded-2xl p-4 text-center">
            <p className="font-fun text-xl font-bold text-rose-500">{withFeedback}</p>
            <p className="text-[10px] text-slate-500 mt-0.5 leading-tight">With feedback</p>
          </div>
        </div>

        {/* Today's word */}
        {uid && <WordOfTheDay studentId={uid} recordWordOfDay={recordWordOfDay} />}

        {/* History */}
        <div className="mt-6">
          <h2 className="font-fun font-bold text-[#4b3869] text-lg inline-flex items-center gap-2 mb-3">
            <History className="w-4 h-4 text-[#845ec2]" strokeWidth={2.25} />
            History
          </h2>

          {recentSubmissions.length === 0 ? (
            <div className="game-card rounded-2xl p-6 text-center">
              <p className="text-sm text-slate-500">
                You haven&rsquo;t submitted any examples yet. Send today&rsquo;s word above to start your history.
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {recentSubmissions.map((s) => (
                <HistoryRow key={s.id} submission={s} formatDate={formatDate} />
              ))}
            </ul>
          )}

          {recentSubmissions.length >= 35 && (
            <p className="text-[11px] text-slate-400 text-center mt-3 italic">
              Showing your last 35 submissions.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── History row — tap to reveal the word's full entry ──────────
//
// Teacher ask (2026-12-15): students could see their past submissions
// but not re-access the word's definition / example / tip. Each row is
// now an expandable <details> that resolves the word back to its
// catalogue entry via findWordEntry — if the word was removed from
// the catalogue after the submission, we fall back to showing just
// the stored example and feedback.

function HistoryRow({
  submission: s,
  formatDate,
}: {
  submission: {
    id: string;
    word: string;
    example: string;
    date: string;
    feedback?: string;
  };
  formatDate: (d: string) => string;
}) {
  const [open, setOpen] = useState(false);
  const entry = findWordEntry(s.word);

  function speak() {
    // Opportunistic native TTS so the student can hear the word again
    // from the history — we don't bake WOD audios like we do SRS. No-op
    // on servers / unsupported browsers.
    try {
      const u = new SpeechSynthesisUtterance(s.word);
      u.lang = 'en-US';
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    } catch { /* ignore */ }
  }

  return (
    <li className="game-card rounded-2xl p-4">
      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <p className="font-fun font-bold text-[#4b3869] text-base">{s.word}</p>
            {entry?.ipa && (
              <span className="text-[11px] text-[#9474c4] font-mono">{entry.ipa}</span>
            )}
            {entry?.level && (
              <span className="text-[9px] font-bold text-[#845ec2] bg-[#f3eefc] border border-[#e5d9f2] px-1.5 py-0.5 rounded-full uppercase tracking-wider">
                {entry.level}
              </span>
            )}
          </div>
          <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
            {formatDate(s.date)}
            {entry?.type && <span className="normal-case tracking-normal italic"> · {entry.type}</span>}
          </p>
        </div>
        {s.feedback && (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#845ec2] bg-[#f3eefc] border border-[#e5d9f2] px-2 py-1 rounded-full flex-shrink-0">
            <MessageSquare className="w-3 h-3" strokeWidth={2.5} /> Feedback
          </span>
        )}
      </div>

      <p className="text-sm text-slate-600 italic leading-snug mb-2">
        &ldquo;{s.example}&rdquo;
      </p>

      {entry ? (
        <>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="inline-flex items-center gap-1 text-[11px] font-bold text-[#845ec2] hover:text-[#5a3d7a] transition-colors"
          >
            {open ? 'Hide' : 'Show'} definition, meaning &amp; tip
            <ChevronDown className={`w-3 h-3 transition-transform ${open ? 'rotate-180' : ''}`} strokeWidth={2.5} />
          </button>

          {open && (
            <div className="mt-2 rounded-xl bg-[#FBF8FF] border border-[#e5d9f2] p-3 space-y-2">
              <div>
                <div className="flex items-center justify-between mb-0.5">
                  <p className="text-[10px] font-bold text-[#845ec2] uppercase tracking-wider">
                    Meaning
                  </p>
                  <button
                    type="button"
                    onClick={speak}
                    className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#f3eefc] text-[#845ec2] hover:bg-[#e5d9f2]"
                    title="Hear the word"
                    aria-label="Hear the word"
                  >
                    <Volume2 className="w-3 h-3" strokeWidth={2.5} />
                  </button>
                </div>
                <p className="text-sm text-[#4b3869] leading-snug italic">{entry.meaning}</p>
              </div>

              <div>
                <p className="text-[10px] font-bold text-[#845ec2] uppercase tracking-wider mb-0.5">
                  Catalogue example
                </p>
                <p className="text-sm text-slate-700 leading-snug">&ldquo;{entry.example}&rdquo;</p>
              </div>

              {entry.tip && (
                <div className="flex gap-2 pt-1 border-t border-[#e5d9f2]">
                  <Lightbulb className="w-3.5 h-3.5 text-amber-500 flex-shrink-0 mt-0.5" strokeWidth={2.4} />
                  <p className="text-[12px] text-slate-600 leading-snug">{entry.tip}</p>
                </div>
              )}
            </div>
          )}
        </>
      ) : (
        <p className="text-[10px] text-slate-400 italic mt-1">
          This word is no longer in the daily rotation — only your own example is available.
        </p>
      )}

      {s.feedback ? (
        <div className="mt-3 rounded-xl bg-[#f3eefc] border border-[#e5d9f2] px-3 py-2.5">
          <p className="text-[10px] font-bold text-[#845ec2] uppercase tracking-wider mb-1">
            Teacher feedback
          </p>
          <p className="text-sm text-[#4b3869] leading-snug">{s.feedback}</p>
        </div>
      ) : (
        <p className="text-[11px] text-slate-400 italic mt-2">
          No feedback yet.
        </p>
      )}
    </li>
  );
}
