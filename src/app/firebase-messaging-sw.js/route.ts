// FriendlyTeaching.cl — Firebase Cloud Messaging service worker (dynamic)
//
// Served at /firebase-messaging-sw.js. Firebase's web SDK looks for the
// SW at exactly that path by default, so this route name must stay.
// Served through Next (not public/) so NEXT_PUBLIC_FIREBASE_* values
// are injected at build time — the published Firebase client config is
// safe to expose (it's the same one the browser JS bundle ships with),
// but keeping ONE source of truth avoids drift between the main app
// init and the SW's init.
//
// This SW is separate from public/sw.js (the kill-switch). That one
// unregisters itself on activate but leaves OTHER registrations alone,
// so this FCM worker survives.

import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
// Rebuilt on deploy via env-var change — not request-time. A missed
// rotation won't matter because the Firebase apiKey is public by design.
export const dynamic = 'force-static';

export function GET() {
  const config = {
    apiKey:             process.env.NEXT_PUBLIC_FIREBASE_API_KEY ?? '',
    authDomain:         process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN ?? '',
    projectId:          process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ?? '',
    storageBucket:      process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET ?? '',
    messagingSenderId:  process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID ?? '',
    appId:              process.env.NEXT_PUBLIC_FIREBASE_APP_ID ?? '',
  };

  // The compat build is self-contained (plain scripts, no ESM) — the
  // only shape importScripts can load in a classic service worker.
  const body = `/* auto-generated — see src/app/firebase-messaging-sw.js/route.ts */
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');

firebase.initializeApp(${JSON.stringify(config)});
const messaging = firebase.messaging();

messaging.onBackgroundMessage(function (payload) {
  var data = payload.data || {};
  var title = (payload.notification && payload.notification.title) || data.title || 'FriendlyTeaching';
  var options = {
    body:  (payload.notification && payload.notification.body)  || data.body  || '',
    icon:  '/logo-friendlyteaching.jpg',
    badge: '/logo-friendlyteaching.jpg',
    data:  data,
    tag:   data.tag || 'ft-notification',
  };
  return self.registration.showNotification(title, options);
});

self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  var url = (event.notification.data && event.notification.data.url) || '/dashboard/student/practice';
  event.waitUntil((async function () {
    var all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (var i = 0; i < all.length; i++) {
      var c = all[i];
      if (c.url.indexOf(url) !== -1) { return c.focus(); }
    }
    return self.clients.openWindow(url);
  })());
});
`;

  return new NextResponse(body, {
    headers: {
      'Content-Type':           'application/javascript; charset=utf-8',
      // Must allow root scope so the SW can own the whole origin.
      'Service-Worker-Allowed': '/',
      // Browsers already validate SW source on each navigation; opt out
      // of CDN caching to avoid stuck versions after a config rotation.
      'Cache-Control':          'public, max-age=0, must-revalidate',
    },
  });
}
