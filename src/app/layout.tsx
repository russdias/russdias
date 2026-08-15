import GoogleAnalytics from '@/components/GoogleAnalytics';
import Header from '@/modules/Header';
import { GeistMono } from 'geist/font/mono';
import { GeistSans } from 'geist/font/sans';
import type { Metadata } from 'next';
import { ReactNode } from 'react';
import './global.css';

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : 'http://localhost:3000'),
  ),
  title: 'Russell Dias — Software Engineer',
  description:
    'Software engineer at Databricks working on Neon and Lakebase. Billing limits, access control, notifications, and provisioning, from customer requirements to staged rollout.',
  openGraph: {
    title: 'Russell Dias — Software Engineer',
    description:
      'I build the parts of a product that have to be right. Software engineer on Neon and Lakebase at Databricks.',
    type: 'website',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'Russell Dias, Software Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Russell Dias — Software Engineer',
    description:
      'I build the parts of a product that have to be right. Software engineer on Neon and Lakebase at Databricks.',
    images: ['/og.png'],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <a
          href="#main-content"
          className="fixed left-4 top-4 z-[100] -translate-y-24 bg-ink px-4 py-2 font-medium text-black focus:translate-y-0"
        >
          Skip to content
        </a>
        <Header />
        <GoogleAnalytics />
        {children}
      </body>
    </html>
  );
}
