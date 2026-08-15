import GoogleAnalytics from '@/components/GoogleAnalytics';
import CursorPattern from '@/components/CursorPattern';
import Header from '@/modules/Header';
import clsx from 'clsx';
import type { Metadata } from 'next';
import { IBM_Plex_Mono, Manrope } from 'next/font/google';
import { ReactNode } from 'react';
import './global.css';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-manrope',
});

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-plex-mono',
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000'),
  ),
  title: 'Russell Dias — Software Engineer',
  description:
    'Growth-focused software engineer working across product, platform systems, database infrastructure, and developer experience.',
  openGraph: {
    title: 'Russell Dias — Software Engineer',
    description: 'Growth-focused software engineer working across product and infrastructure.',
    type: 'website',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Russell Dias, Product Engineer' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Russell Dias — Software Engineer',
    description: 'Growth-focused software engineer working across product and infrastructure.',
    images: ['/og.png'],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={clsx(manrope.variable, plexMono.variable, 'relative isolate min-h-screen')}>
        <a href="#main-content" className="skip-link">Skip to content</a>
        <CursorPattern />
        <Header />
        <GoogleAnalytics />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
