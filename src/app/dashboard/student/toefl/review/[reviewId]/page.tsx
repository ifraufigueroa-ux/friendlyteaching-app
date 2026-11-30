// FriendlyTeaching.cl — TOEFL Quick-Review viewer
//
// Renders one TOEFLQuickReview as a scrollable "quick lesson": summary →
// what you'll see → how it's scored (with rubric table if present) → tips
// & tricks → common pitfalls → Start-the-test CTA.
//
// The CTA resolves to the full-mock runner (/toefl-mock/mock-1) with
// the right ?sections=… scope so the student starts the matching
// section immediately. Autonomous: ?selfStudent=1 pulls the user's
// profile and skips the landing form; ?mode=practice turns off hard
// timers and visible section scores.

'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft, ArrowRight, Sparkles, AlertTriangle, Target, CheckCircle2, Clock,
} from 'lucide-react';
import TopBar from '@/components/layout/TopBar';
import { useAuthStore } from '@/store/authStore';
import { getQuickReview } from '@/lib/data/toefl/quick-reviews';
import type { TOEFLQuickReviewId } from '@/types/toefl-review';
import type { TOEFLSection } from '@/types/toefl';

// Map a review id to the sections query the runner expects. Reading /
// listening reviews run the whole single section. Speaking / writing
// sub-task reviews run the whole section — the student can review ONE
// sub-task then run the WHOLE section to practise all of them.
function resolveRunHref(id: TOEFLQuickReviewId, section: TOEFLSection): string {
  const sections = section;
  return `/toefl-mock/mock-1?selfStudent=1&mode=practice&sections=${sections}`;
}

export default function ToeflQuickReviewPage() {
  const { reviewId } = useParams<{ reviewId: string }>();
  const { profile } = useAuthStore();
  const hasAccess = profile?.studentData?.toeflAccess === true;

  const review = getQuickReview(reviewId as TOEFLQuickReviewId);

  if (!hasAccess) {
    return (
      <Shell>
        <div className="max-w-md mx-auto bg-white rounded-3xl shadow-md border-2 border-[#e5d9f2] p-8 text-center mt-6">
          <h2 className="text-xl font-extrabold text-[#4b3869] mb-2">TOEFL Practice is locked</h2>
          <p className="text-sm text-slate-500">
            Ask your teacher to turn on TOEFL Mocks for your account.
          </p>
        </div>
      </Shell>
    );
  }

  if (!review) {
    return (
      <Shell>
        <div className="max-w-md mx-auto bg-white rounded-3xl shadow-md border-2 border-[#e5d9f2] p-8 text-center mt-6">
          <h2 className="text-xl font-extrabold text-[#4b3869] mb-2">Review not found</h2>
          <p className="text-sm text-slate-500 mb-4">We couldn&apos;t find a review for that id.</p>
          <Link
            href="/dashboard/student/toefl"
            className="inline-flex items-center gap-1 text-sm font-bold text-[#5A3D7A] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={2.5} /> Back to the hub
          </Link>
        </div>
      </Shell>
    );
  }

  const runHref = resolveRunHref(review.id, review.section);

  return (
    <Shell>
      <div className="max-w-3xl mx-auto">
        {/* ── Back link ────────────────────────────── */}
        <Link
          href="/dashboard/student/toefl"
          className="inline-flex items-center gap-1 text-xs font-bold text-[#5A3D7A] hover:underline mb-4"
        >
          <ArrowLeft className="w-3.5 h-3.5" strokeWidth={2.5} /> TOEFL Practice
        </Link>

        {/* ── Hero header ──────────────────────────── */}
        <section
          className="rounded-3xl p-6 md:p-8 text-white shadow-lg mb-6"
          style={{ background: `linear-gradient(135deg, ${review.accent} 0%, #2D1B4E 100%)` }}
        >
          <p className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.2em] bg-white/15 px-2.5 py-1 rounded-full">
            <Sparkles className="w-3 h-3" strokeWidth={2.5} /> Quick review · {review.readingTimeMin} min
          </p>
          <h1 className="font-fun text-3xl md:text-4xl font-extrabold mt-3 tracking-tight flex items-center gap-3">
            <span className="text-4xl">{review.icon}</span> {review.title}
          </h1>
          <p className="text-white/75 text-sm mt-2 max-w-2xl">{review.subtitle}</p>
        </section>

        {/* ── Summary ──────────────────────────────── */}
        <Block>
          <p className="text-[15px] leading-relaxed text-[#4b3869] font-semibold">
            {review.summary}
          </p>
        </Block>

        {/* ── What you see ─────────────────────────── */}
        <SectionHeading icon={Target} label="What you'll see on test day" />
        <Block>
          <div className="space-y-5">
            {review.whatYouSee.map((b, i) => (
              <div key={i}>
                <h3 className="text-sm font-black text-[#4b3869] mb-1">{b.heading}</h3>
                <p className="text-sm text-slate-700 leading-relaxed">{b.body}</p>
                {b.examples && b.examples.length > 0 && (
                  <ul className="mt-2 space-y-1">
                    {b.examples.map((ex, j) => (
                      <li key={j} className="text-xs italic text-slate-500 pl-3 border-l-2 border-[#C8A8DC]">
                        {ex}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </Block>

        {/* ── How it's scored ──────────────────────── */}
        <SectionHeading icon={Clock} label="How it's scored" />
        <Block>
          <p className="text-[10px] font-black uppercase tracking-widest text-[#9B7CB8] mb-1">
            {review.howItsScored.headline}
          </p>
          <p className="text-sm text-slate-700 leading-relaxed">
            {review.howItsScored.body}
          </p>
          {review.howItsScored.rubric && review.howItsScored.rubric.length > 0 && (
            <div className="mt-4 rounded-xl border border-slate-200 overflow-hidden">
              <table className="w-full text-xs">
                <thead className="bg-[#F5EEFF]">
                  <tr>
                    <th className="text-left px-3 py-2 font-black text-[#5A3D7A] uppercase tracking-wider w-16">
                      Band
                    </th>
                    <th className="text-left px-3 py-2 font-black text-[#5A3D7A] uppercase tracking-wider">
                      Reads like…
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {review.howItsScored.rubric.map((r, i) => (
                    <tr key={i}>
                      <td className="px-3 py-2 font-black text-[#4b3869]">{r.band}</td>
                      <td className="px-3 py-2 text-slate-700 leading-snug">{r.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Block>

        {/* ── Tips & tricks ────────────────────────── */}
        <SectionHeading icon={CheckCircle2} label="Tips & tricks" />
        <Block>
          <div className="space-y-4">
            {review.tips.map((t, i) => (
              <div key={i} className="flex gap-3">
                <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 font-black text-xs inline-flex items-center justify-center flex-shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-sm font-black text-[#4b3869] mb-0.5">{t.title}</h3>
                  <p className="text-sm text-slate-700 leading-relaxed">{t.body}</p>
                </div>
              </div>
            ))}
          </div>
        </Block>

        {/* ── Pitfalls ─────────────────────────────── */}
        <SectionHeading icon={AlertTriangle} label="Common mistakes" />
        <Block>
          <div className="space-y-4">
            {review.pitfalls.map((p, i) => (
              <div key={i} className="flex gap-3">
                <span className="w-6 h-6 rounded-full bg-rose-100 text-rose-700 font-black text-xs inline-flex items-center justify-center flex-shrink-0 mt-0.5">
                  ×
                </span>
                <div>
                  <h3 className="text-sm font-black text-[#4b3869] mb-0.5">{p.title}</h3>
                  <p className="text-sm text-slate-700 leading-relaxed">{p.body}</p>
                </div>
              </div>
            ))}
          </div>
        </Block>

        {/* ── CTA ──────────────────────────────────── */}
        <div className="sticky bottom-4 mt-10 z-10">
          <Link
            href={runHref}
            className="group block w-full text-center py-4 rounded-2xl bg-[#5A3D7A] text-white font-black text-sm uppercase tracking-widest shadow-xl hover:bg-[#4b3869] transition"
          >
            <span className="inline-flex items-center gap-2">
              {review.ctaLabel}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" strokeWidth={2.5} />
            </span>
          </Link>
          <p className="text-[11px] text-center text-slate-400 mt-2 font-semibold">
            Your attempt will be saved automatically. Practice mode — no hard timers.
          </p>
        </div>
      </div>
    </Shell>
  );
}

// ─── Primitives ──────────────────────────────────────────────────────────

function SectionHeading({ icon: Icon, label }: { icon: typeof Target; label: string }) {
  return (
    <div className="mt-6 mb-2 flex items-center gap-1.5">
      <Icon className="w-3.5 h-3.5 text-[#5A3D7A]" strokeWidth={2.5} />
      <h2 className="text-xs font-black uppercase tracking-[0.18em] text-[#5A3D7A]">{label}</h2>
    </div>
  );
}

function Block({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border-2 border-[#e5d9f2] bg-white p-5 shadow-sm">
      {children}
    </div>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-grid">
      <div className="p-6">
        <TopBar
          title="TOEFL · Quick Review"
          breadcrumbs={[
            { label: 'Dashboard', href: '/dashboard' },
            { label: 'TOEFL Practice', href: '/dashboard/student/toefl' },
            { label: 'Quick Review' },
          ]}
        />
        {children}
      </div>
    </div>
  );
}
