// FriendlyTeaching.cl — Enable Push banner
//
// Soft opt-in prompt shown to students who haven't granted notification
// permission yet. Hidden entirely when the browser doesn't support web
// push (SSR, Safari on iOS <16.4, locked-down WebView, etc.) so it
// never shows a dead CTA.
//
// Local-only dismiss: a 'dismissed' state is held in sessionStorage so
// the banner doesn't come back the same session, but we WANT it back
// next login — the whole point is to recapture users who haven't opted
// in yet. If the student presses Enable and grants permission, the
// banner hides because `Notification.permission` becomes 'granted'
// without any extra state tracked here.

'use client';

import { useEffect, useState } from 'react';
import { Bell, X } from 'lucide-react';
import { enablePushForStudent, currentPushPermission } from '@/lib/push/registerPush';

const DISMISS_KEY = 'ft:push-banner-dismissed';

export function EnablePushBanner({ uid }: { uid: string }) {
  const [permission, setPermission] = useState<NotificationPermission | 'unavailable' | null>(null);
  const [dismissed, setDismissed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Read permission state only after mount to keep SSR output stable.
  useEffect(() => {
    setPermission(currentPushPermission());
    try { setDismissed(sessionStorage.getItem(DISMISS_KEY) === '1'); } catch {}
  }, []);

  if (permission === null) return null;               // pre-mount
  if (permission === 'unavailable') return null;      // browser lacks web push
  if (permission === 'granted')     return null;      // already opted in
  if (dismissed) return null;
  // No VAPID public key in the build → push notifications can't work
  // at all. Hide the banner entirely instead of surfacing a technical
  // server-config error to the student. When the key is set on Vercel
  // and redeployed, this flips back to showing the banner.
  if (!process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY) return null;

  async function handleEnable() {
    setLoading(true); setError(null);
    const res = await enablePushForStudent(uid);
    setLoading(false);
    if (res.ok) {
      setPermission('granted');
      return;
    }
    switch (res.reason) {
      case 'denied':        setError('Las notificaciones están bloqueadas en tu navegador. Habilítalas en la configuración del sitio para activarlas.'); setPermission('denied'); break;
      // Technical server-config error — dismiss the banner silently
      // instead of showing the student a message they can't act on.
      case 'no_vapid_key':  setDismissed(true); break;
      case 'unsupported':   setError('Tu navegador no soporta notificaciones push.'); setPermission('unavailable'); break;
      case 'no_sw':         setError('No se pudo registrar el service worker.'); break;
      case 'no_token':      setError('No se pudo obtener un token de notificación.'); break;
      default:              setError(res.detail ?? 'Algo salió mal al activar las notificaciones.');
    }
  }

  function handleDismiss() {
    try { sessionStorage.setItem(DISMISS_KEY, '1'); } catch {}
    setDismissed(true);
  }

  return (
    <div className="mb-4 rounded-2xl border border-[#E5D9F2] bg-gradient-to-br from-[#F7EFFF] to-[#FBF8FF] p-4 flex items-start gap-3 shadow-sm">
      <div className="w-10 h-10 rounded-xl bg-white border border-[#E5D9F2] flex items-center justify-center flex-shrink-0">
        <Bell className="w-5 h-5 text-[#5A3D7A]" strokeWidth={2.25} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-[#2D1B4E] text-sm leading-snug">Protege tu racha con un recordatorio</p>
        <p className="text-xs text-slate-600 leading-snug mt-0.5">
          Activa las notificaciones del navegador y te avisamos si llevas 2 días sin practicar — justo antes de que pierdas tu racha.
        </p>
        {error && <p className="text-[11px] text-rose-600 mt-1.5 leading-snug">{error}</p>}
        <div className="mt-2.5 flex items-center gap-2">
          <button
            type="button"
            onClick={handleEnable}
            disabled={loading || permission === 'denied'}
            className="px-3 py-1.5 rounded-full bg-[#C8A8DC] hover:bg-[#B894CC] text-white text-xs font-bold disabled:opacity-40 transition-colors"
          >
            {loading ? 'Activando…' : permission === 'denied' ? 'Bloqueadas' : 'Activar notificaciones'}
          </button>
          <button
            type="button"
            onClick={handleDismiss}
            className="text-[11px] text-slate-500 hover:text-slate-700 font-semibold"
          >
            Ahora no
          </button>
        </div>
      </div>
      <button
        type="button"
        onClick={handleDismiss}
        className="w-6 h-6 rounded-lg text-slate-400 hover:text-slate-600 inline-flex items-center justify-center flex-shrink-0"
        aria-label="Cerrar"
      >
        <X className="w-3.5 h-3.5" strokeWidth={2.5} />
      </button>
    </div>
  );
}
