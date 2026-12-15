// FriendlyTeaching.cl — Assign Extra Sidebar Functions
//
// Teacher-only route. Lets a teacher pick a student and toggle which of
// the registered EXTRA_SIDEBAR_FEATURES should appear in that student's
// sidebar. The student sees the entry appear/disappear live; nothing
// else changes about their nav.

'use client';

import { useMemo, useState, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '@/lib/firebase/config';
import { LayoutGrid, CheckCircle2, Circle, Search, User2 } from 'lucide-react';
import TopBar from '@/components/layout/TopBar';
import { useStudents } from '@/hooks/useStudents';
import { useStudentExtraFeatures } from '@/hooks/useStudentExtraFeatures';
import { EXTRA_SIDEBAR_FEATURES, type ExtraSidebarFeature } from '@/lib/sidebar/extraFeatures';

export default function AssignExtraFeaturesPage() {
  // Teacher uid for the audit trail written on each toggle.
  const [actorUid, setActorUid] = useState<string>(() => auth.currentUser?.uid ?? '');
  useEffect(() => onAuthStateChanged(auth, (u) => setActorUid(u?.uid ?? '')), []);

  const { students } = useStudents();

  // Student picker — search box + list of matches.
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = students ?? [];
    if (!q) return list.slice(0, 50);
    return list
      .filter(s =>
        (s.fullName ?? '').toLowerCase().includes(q) ||
        (s.email ?? '').toLowerCase().includes(q)
      )
      .slice(0, 50);
  }, [students, query]);

  const selected = (students ?? []).find(s => s.uid === selectedId) || null;

  // ─── Render ────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-grid">
      <div className="p-6">
        <TopBar
          title="Assign Extra Sidebar Functions"
          subtitle="Turn on specialised tools for one student at a time. Nothing appears in their sidebar until you toggle it here."
          breadcrumbs={[
            { label: 'Dashboard',   href: '/dashboard' },
            { label: 'Assignments', href: '/dashboard/teacher/assign' },
            { label: 'Extras' },
          ]}
        />

        <div className="max-w-5xl mx-auto mt-8 grid gap-6 md:grid-cols-[320px_1fr]">
          {/* Student picker column */}
          <section className="bg-white rounded-3xl shadow-sm border border-[#e5d9f2] p-4 h-fit">
            <div className="flex items-center gap-2 mb-3">
              <User2 className="w-4 h-4 text-[#845ec2]" strokeWidth={2.4} />
              <h2 className="font-fun text-lg font-bold text-[#4b3869]">Pick a student</h2>
            </div>
            <div className="relative mb-3">
              <Search className="w-3.5 h-3.5 text-[#9474c4] absolute left-3 top-1/2 -translate-y-1/2" strokeWidth={2.5} />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Name or email…"
                className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-[#e5d9f2] bg-[#faf7fd] text-[#4b3869] focus:outline-none focus:border-[#845ec2]"
              />
            </div>
            <ul className="max-h-[420px] overflow-y-auto divide-y divide-[#f3eefc]">
              {filtered.length === 0 && (
                <li className="py-4 text-xs text-[#9474c4] text-center italic">No students match.</li>
              )}
              {filtered.map(s => {
                const isSel = s.uid === selectedId;
                return (
                  <li key={s.uid}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(s.uid)}
                      className={`w-full text-left px-2 py-2 rounded-xl transition-colors ${
                        isSel ? 'bg-[#f3eefc] border border-[#d0bdf4]' : 'hover:bg-[#faf7fd] border border-transparent'
                      }`}
                    >
                      <div className="text-sm font-bold text-[#4b3869] truncate">{s.fullName || '(no name)'}</div>
                      <div className="text-[11px] text-[#9474c4] truncate">{s.email || '—'}</div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* Feature toggle column */}
          <section>
            {!selected ? (
              <div className="bg-white rounded-3xl shadow-sm border border-[#e5d9f2] p-10 text-center">
                <LayoutGrid className="w-10 h-10 text-[#d0bdf4] mx-auto mb-3" strokeWidth={1.8} />
                <h3 className="font-fun text-xl font-bold text-[#4b3869] mb-1">Pick a student to start</h3>
                <p className="text-sm text-[#7A7387]">
                  Toggles land live on the student&rsquo;s sidebar. You can turn them off again at any time.
                </p>
              </div>
            ) : (
              <StudentFeaturePanel
                studentId={selected.uid}
                studentLabel={selected.fullName || selected.email || '(no name)'}
                actorUid={actorUid}
                savingId={savingId}
                setSavingId={setSavingId}
                saveError={saveError}
                setSaveError={setSaveError}
              />
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

function StudentFeaturePanel({
  studentId, studentLabel, actorUid,
  savingId, setSavingId, saveError, setSaveError,
}: {
  studentId: string;
  studentLabel: string;
  actorUid: string;
  savingId: string | null;
  setSavingId: (id: string | null) => void;
  saveError: string | null;
  setSaveError: (msg: string | null) => void;
}) {
  const { loading, isEnabled, setEnabled } = useStudentExtraFeatures(studentId);

  async function toggle(feat: ExtraSidebarFeature) {
    if (!actorUid) {
      setSaveError('You need to be signed in as a teacher to change this.');
      return;
    }
    setSaveError(null);
    setSavingId(feat.id);
    try {
      await setEnabled(feat.id, !isEnabled(feat.id), actorUid);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Save failed';
      setSaveError(msg);
    } finally {
      setSavingId(null);
    }
  }

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-3xl shadow-sm border border-[#e5d9f2] p-4 flex items-center gap-3">
        <div className="w-10 h-10 rounded-2xl bg-[#f3eefc] text-[#845ec2] flex items-center justify-center font-fun font-bold">
          {studentLabel.slice(0, 1).toUpperCase()}
        </div>
        <div className="min-w-0">
          <div className="text-[10px] font-bold uppercase tracking-wider text-[#9474c4]">Editing</div>
          <div className="font-fun font-bold text-[#4b3869] truncate">{studentLabel}</div>
        </div>
      </div>

      {saveError && (
        <div className="bg-[#FDE2E2] text-[#9c2e5c] border border-[#E25A5A] rounded-2xl px-4 py-3 text-xs font-semibold">
          {saveError}
        </div>
      )}

      {loading && (
        <div className="text-center text-xs text-[#9474c4] py-4">Loading current toggles…</div>
      )}

      <div className="grid grid-cols-1 gap-3">
        {EXTRA_SIDEBAR_FEATURES.map((feat) => {
          const Icon = feat.icon;
          const on = isEnabled(feat.id);
          const saving = savingId === feat.id;
          return (
            <button
              key={feat.id}
              type="button"
              disabled={saving}
              onClick={() => toggle(feat)}
              className={`text-left bg-white rounded-3xl shadow-sm border-2 p-4 md:p-5 transition-all active:scale-[0.99] disabled:opacity-60 ${
                on ? 'border-[#0F7A4F] ring-2 ring-[#8CD1A8]/40' : 'border-[#e5d9f2] hover:border-[#d0bdf4]'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 ${feat.iconBg} ${feat.iconColor}`}>
                  <Icon className="w-5 h-5" strokeWidth={2.3} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-fun text-lg font-bold text-[#4b3869] leading-tight">{feat.label}</h3>
                    <span
                      className={`inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                        on ? 'bg-[#EAF7EB] text-[#0F5B36]' : 'bg-[#f3eefc] text-[#845ec2]'
                      }`}
                    >
                      {on ? <CheckCircle2 className="w-3 h-3" strokeWidth={3} /> : <Circle className="w-3 h-3" strokeWidth={2.5} />}
                      {on ? 'Enabled' : 'Off'}
                    </span>
                  </div>
                  <p className="text-sm text-[#5a4a6e] leading-snug mt-1">{feat.description}</p>
                  <p className="text-[11px] text-[#9474c4] mt-2 font-mono truncate">{feat.href}</p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <p className="text-[11px] text-[#9474c4] text-center">
        Changes land in the student&rsquo;s sidebar within a second — they don&rsquo;t need to refresh.
      </p>
    </div>
  );
}
