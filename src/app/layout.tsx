import type { Metadata, Viewport } from 'next';
import { Inter, Fraunces, Cinzel, Plus_Jakarta_Sans, Fredoka } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/components/auth/AuthProvider';
import ImpersonationBanner from '@/components/auth/ImpersonationBanner';
import PWAProvider from '@/components/pwa/PWAProvider';

// Platform-wide type system — Fraunces (serif display, variable) for
// headings and feature titles, Inter (geometric humanist sans) for UI
// and body copy. Fraunces's `SOFT` axis gives the serif the warmer,
// less academic look that fits FriendlyTeaching's palette.
// Inter is a VARIABLE font — drop the explicit weight array so Next
// loads a single file for the whole 100–900 axis. Previously we were
// listing 5 weights, which forced Next to generate 5 separate
// *.module.css files and tripped the Turbopack build flake on
// production deploys (memory [[daily-practice-font-flake]] — same
// family of issues that already hit Cinzel and Jakarta). All
// `font-medium/semibold/bold/extrabold` usage keeps working because
// the variable file covers the whole axis.
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});
const fraunces = Fraunces({
  subsets: ['latin'],
  axes: ['SOFT', 'opsz'],
  // Variable font: omit `weight` so every weight on the 100–900 axis is
  // available (next/font forbids `weight` + `axes` together).
  variable: '--font-fraunces',
  display: 'swap',
});

// FriendlyTales theme fonts — Cinzel for titles/headers, Plus Jakarta Sans
// for body/inputs. Loaded here so <html> exposes the CSS variables and the
// `.theme-friendly-tales` scope in globals.css can consume them.
// Cinzel is the recurring victim of a Vercel Turbopack + next/font flake
// — loading multiple weights triggers "Can't resolve
// @vercel/turbopack-next/internal/font/google/font" on every other build.
// Keep it to a single weight so there's one URL to resolve, not four.
const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['700'],
  variable: '--font-cinzel',
  display: 'swap',
});
// Jakarta — converted to variable-font loading 2026-12-18 after the
// 2-weight list (400 + 700) kept flaking Turbopack on production builds
// (two deploys failed on plus_jakarta_sans_aff5f205.module.css — the
// 400-weight file — before this fix; see memory
// [[daily-practice-font-flake]]). Plus Jakarta Sans ships a variable
// file covering 200–800, so omitting `weight` loads one asset instead
// of two and removes the per-weight module.css files that Turbopack
// occasionally can't resolve. Default (globals.css via --font-jakarta)
// and font-bold both keep rendering because the variable axis covers
// the whole range.
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

// Fredoka — rounded playful display used in the gamified student
// surfaces (Daily Practice + the student profile). Consumed via the
// `.font-fun` utility defined in globals.css. Variable font — same
// flake-dodging treatment as Inter above.
const fredoka = Fredoka({
  subsets: ['latin'],
  variable: '--font-fredoka',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://friendlyteaching.cl'),
  title: 'FriendlyTeaching.cl — Academia de Inglés Online',
  description: 'Aprende inglés de forma amigable y efectiva con clases personalizadas.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'FriendlyTeaching',
    // iOS Safari uses this icon for "Add to Home Screen" — the
    // manifest icons are ignored there. Points at the same logo
    // served from /public so no new asset needed.
    startupImage: ['/logo-friendlyteaching.jpg'],
  },
  icons: {
    icon:            '/logo-friendlyteaching.jpg',
    apple:           '/logo-friendlyteaching.jpg',
    shortcut:        '/logo-friendlyteaching.jpg',
  },
  openGraph: {
    title: 'FriendlyTeaching.cl',
    description: 'Aprende inglés de forma amigable y efectiva',
    url: 'https://friendlyteaching.cl',
    siteName: 'FriendlyTeaching.cl',
    images: [
      {
        url: 'https://friendlyteachingcl.vercel.app/logo-friendlyteaching.jpg',
        width: 800,
        height: 800,
        alt: 'FriendlyTeaching.cl',
      },
    ],
    locale: 'es_CL',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'FriendlyTeaching.cl',
    description: 'Aprende inglés de forma amigable y efectiva',
    images: ['https://friendlyteachingcl.vercel.app/logo-friendlyteaching.jpg'],
  },
};

export const viewport: Viewport = {
  themeColor: '#C8A8DC',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-CL" className={`${inter.variable} ${fraunces.variable} ${cinzel.variable} ${jakarta.variable} ${fredoka.variable}`}>
      <body className="antialiased">
        <AuthProvider>
          <ImpersonationBanner />
          {children}
          <PWAProvider />
        </AuthProvider>
      </body>
    </html>
  );
}
