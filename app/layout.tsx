import type { Metadata, Viewport } from 'next';
import { Fraunces, IBM_Plex_Mono, Instrument_Sans } from 'next/font/google';
import RouteThemeControl from '../components/RouteThemeControl';
import '../styles/globals.css';
import '../styles/print.css';

const themeBootstrap = `
try {
  const preference = window.sessionStorage.getItem('kelly-gibbens-theme');
  if (preference === 'light' || preference === 'dark') {
    document.documentElement.classList.add(preference);
  }
} catch (error) {
  console.error('Unable to restore the current-session theme preference.', error);
}
`;

const fraunces = Fraunces({
  variable: '--font-fraunces',
  subsets: ['latin'],
});

const instrumentSans = Instrument_Sans({
  variable: '--font-instrument-sans',
  subsets: ['latin'],
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: '400',
  variable: '--font-ibm-plex-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://kelly.gibbens.me'),
  title: {
    default: 'Kelly Gibbens — Design Engineer & Creative Technologist',
    template: '%s | Kelly Gibbens',
  },
  description:
    'Kelly Gibbens builds accessible digital products across UX architecture, design systems, and front-end engineering.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: 'https://kelly.gibbens.me',
    siteName: 'Kelly Gibbens',
    title: 'Kelly Gibbens — Design Engineer & Creative Technologist',
    description:
      'Accessible digital products across UX architecture, design systems, and front-end engineering.',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'rgb(244, 244, 246)' },
    { media: '(prefers-color-scheme: dark)', color: 'rgb(26, 26, 28)' },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${fraunces.variable} ${instrumentSans.variable} ${ibmPlexMono.variable} min-h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          id="theme-preference"
          dangerouslySetInnerHTML={{ __html: themeBootstrap }}
        />
      </head>
      <body className="min-h-screen bg-canvas font-sans text-ink">
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <RouteThemeControl />
        {children}
      </body>
    </html>
  );
}
