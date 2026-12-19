// FriendlyTeaching.cl — Impersonation banner
//
// Renders a persistent top banner whenever the current Firebase session
// is a teacher impersonating a student (custom-claims
// impersonatedBy/impersonatedByEmail on the id token). One-tap "Return
// to your account" signs the student session out and sends the teacher
// back to /auth/login with their email prefilled.
//
// Collapsible: the full banner covers the top of the page and, in some
// student views (Friendlistenings audio player), hides interactive
// chrome behind it. The user can collapse it to a tiny pill in the
// top-right corner; the state persists across navigations via
// localStorage so it survives the student-side SPA routing.

'use client';

import { useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth } from '@/lib/firebase/config';
import { endImpersonation, readImpersonationClaims } from '@/lib/firebase/impersonate';
import { UserCircle2, LogOut, ChevronUp, ChevronDown } from 'lucide-react';

interface State {
  impersonatedByEmail: string;
  impersonatedByName:  string;
}

const COLLAPSED_KEY = 'ft:impersonation-banner-collapsed';

export default function ImpersonationBanner() {
  const [state, setState] = useState<State | null>(null);
  const [leaving, setLeaving] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  // Hydrate collapsed preference from localStorage on mount only
  // (localStorage is browser-only; wrapped in try/catch because private
  // mode / disabled site data can throw on access).
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(COLLAPSED_KEY);
      if (raw === '1') setCollapsed(true);
    } catch { /* ignore */ }
  }, []);

  useEffect(() => {
    let mounted = true;
    async function refresh(user: User | null) {
      if (!user) { if (mounted) setState(null); return; }
      const claims = await readImpersonationClaims();
      if (!mounted) return;
      if (!claims?.impersonatedBy) { setState(null); return; }
      setState({
        impersonatedByEmail: claims.impersonatedByEmail ?? '',
        impersonatedByName:  claims.impersonatedByName  ?? '',
      });
    }
    void refresh(auth.currentUser);
    const unsub = onAuthStateChanged(auth, (user) => { void refresh(user); });
    return () => { mounted = false; unsub(); };
  }, []);

  if (!state) return null;

  const who = state.impersonatedByName || state.impersonatedByEmail || 'the teacher';

  async function leave() {
    setLeaving(true);
    try { await endImpersonation(); }
    catch { setLeaving(false); }
  }

  function toggle() {
    setCollapsed((prev) => {
      const next = !prev;
      try { window.localStorage.setItem(COLLAPSED_KEY, next ? '1' : '0'); } catch { /* ignore */ }
      return next;
    });
  }

  // Collapsed form: a compact pill pinned top-right. Non-sticky, so it
  // only occupies its own corner and doesn't shift page layout down.
  if (collapsed) {
    return (
      <div className="fixed top-2 right-2 z-[70] inline-flex items-center gap-1 bg-amber-500 text-amber-950 rounded-full shadow-md border border-amber-700/50">
        <button
          onClick={toggle}
          aria-label="Expand impersonation banner"
          className="pl-2 pr-1 py-1.5 inline-flex items-center gap-1 text-xs font-bold hover:bg-amber-400/70 rounded-l-full transition-colors"
        >
          <UserCircle2 className="w-3.5 h-3.5" strokeWidth={2.5} />
          <ChevronDown className="w-3 h-3" strokeWidth={2.5} />
        </button>
        <button
          onClick={leave}
          disabled={leaving}
          title="Return to my account"
          aria-label="Return to my account"
          className="inline-flex items-center gap-1 pl-1 pr-2.5 py-1.5 rounded-r-full bg-amber-900 text-amber-50 text-xs font-bold hover:bg-amber-950 transition-colors disabled:opacity-50"
        >
          <LogOut className="w-3 h-3" strokeWidth={2.5} />
          {leaving ? '…' : 'Exit'}
        </button>
      </div>
    );
  }

  return (
    <div className="sticky top-0 z-[70] bg-amber-500 text-amber-950 border-b border-amber-700 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-2 flex items-center gap-3 text-xs sm:text-sm">
        <UserCircle2 className="w-4 h-4 flex-shrink-0" strokeWidth={2.5} />
        <p className="flex-1 min-w-0">
          You are signed in as this student.{' '}
          <span className="font-bold">{who}</span> has an impersonation session open.
        </p>
        <button
          onClick={toggle}
          aria-label="Collapse impersonation banner"
          title="Collapse"
          className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-amber-600/70 hover:bg-amber-700/80 text-amber-50 transition-colors flex-shrink-0"
        >
          <ChevronUp className="w-4 h-4" strokeWidth={2.5} />
        </button>
        <button
          onClick={leave}
          disabled={leaving}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-900 text-amber-50 text-xs font-bold hover:bg-amber-950 transition-colors disabled:opacity-50 flex-shrink-0"
        >
          <LogOut className="w-3 h-3" strokeWidth={2.5} />
          {leaving ? 'Returning…' : 'Return to my account'}
        </button>
      </div>
    </div>
  );
}
