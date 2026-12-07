// FriendlyTeaching.cl — Web Push registration helper
//
// Orchestrates the browser side of streak-reminder push notifications:
//   1. Feature-checks Notification API + FCM web support.
//   2. Prompts for permission (must be called from a user gesture).
//   3. Registers /firebase-messaging-sw.js scoped to "/".
//   4. Asks FCM for a device token using the public VAPID key.
//   5. Persists the token under users/{uid}/fcmTokens/{tokenHash} so the
//      server-side cron can broadcast to every device the student uses.
//
// The subcollection id is a stable hash of the token — re-running this
// on the same device is a no-op (setDoc overwrites the same id) instead
// of leaking duplicate rows every time the app boots.

'use client';

import { getMessaging, getToken, isSupported, type Messaging } from 'firebase/messaging';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import app, { db } from '@/lib/firebase/config';

export type RegisterResult =
  | { ok: true; token: string }
  | { ok: false; reason: 'no_window' | 'unsupported' | 'denied' | 'default' | 'no_vapid_key' | 'no_sw' | 'no_token' | 'error'; detail?: string };

let messagingPromise: Promise<Messaging | null> | null = null;

async function getMessagingInstance(): Promise<Messaging | null> {
  if (!messagingPromise) {
    messagingPromise = (async () => {
      if (typeof window === 'undefined') return null;
      try {
        if (!(await isSupported())) return null;
        return getMessaging(app);
      } catch {
        return null;
      }
    })();
  }
  return messagingPromise;
}

/** Call from a click/tap handler. Returns a tagged result so the caller
 *  can show a precise error (denied vs. unsupported vs. missing env). */
export async function enablePushForStudent(uid: string): Promise<RegisterResult> {
  if (typeof window === 'undefined')         return { ok: false, reason: 'no_window' };
  if (!('Notification' in window))           return { ok: false, reason: 'unsupported' };
  if (!(await isSupported().catch(() => false))) return { ok: false, reason: 'unsupported' };

  const vapidKey = process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY;
  if (!vapidKey) return { ok: false, reason: 'no_vapid_key' };

  // Permission MUST be requested from a user gesture — upstream caller
  // is expected to invoke this from onClick, not on mount.
  let permission: NotificationPermission = Notification.permission;
  if (permission === 'default') {
    permission = await Notification.requestPermission();
  }
  if (permission === 'denied')  return { ok: false, reason: 'denied' };
  if (permission !== 'granted') return { ok: false, reason: 'default' };

  let registration: ServiceWorkerRegistration;
  try {
    registration = await navigator.serviceWorker.register('/firebase-messaging-sw.js', { scope: '/' });
    await navigator.serviceWorker.ready;
  } catch (err) {
    return { ok: false, reason: 'no_sw', detail: (err as Error).message };
  }

  const messaging = await getMessagingInstance();
  if (!messaging) return { ok: false, reason: 'unsupported' };

  let token: string;
  try {
    token = await getToken(messaging, { vapidKey, serviceWorkerRegistration: registration });
  } catch (err) {
    return { ok: false, reason: 'error', detail: (err as Error).message };
  }
  if (!token) return { ok: false, reason: 'no_token' };

  const tokenId = await hashToken(token);
  try {
    await setDoc(
      doc(db, 'users', uid, 'fcmTokens', tokenId),
      {
        token,
        userAgent:  navigator.userAgent,
        createdAt:  serverTimestamp(),
        lastUsedAt: serverTimestamp(),
      },
      { merge: true },
    );
  } catch (err) {
    return { ok: false, reason: 'error', detail: (err as Error).message };
  }

  return { ok: true, token };
}

async function hashToken(token: string): Promise<string> {
  const data = new TextEncoder().encode(token);
  const hash = await crypto.subtle.digest('SHA-256', data);
  const hex = Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
  // Firestore doc ids have a soft 1500-byte limit; 40 hex chars is
  // plenty of collision-resistance for one student's device fleet.
  return hex.slice(0, 40);
}

/** Lightweight read of the current permission state — safe during SSR. */
export function currentPushPermission(): NotificationPermission | 'unavailable' {
  if (typeof window === 'undefined') return 'unavailable';
  if (!('Notification' in window))   return 'unavailable';
  return Notification.permission;
}
