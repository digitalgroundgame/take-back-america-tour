import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { Bebas_Neue } from 'next/font/google';
import { GoogleAnalytics } from '@next/third-parties/google';
import './styles.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:4000';
const defaultOgImage = {
  url: '/hero/take-back-america-hero.webp',
  width: 2560,
  height: 1440,
  alt: 'Take Back America Tour',
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Take Back America Tour',
    template: '%s | Take Back America Tour',
  },
  description:
    'Support the creators and on-the-ground work bringing the Take Back America Tour to communities across the country.',
  icons: {
    icon: '/favicon.png',
    apple: '/favicon.png',
  },
  openGraph: {
    title: 'Take Back America Tour',
    description:
      'Support the creators and on-the-ground work bringing the Take Back America Tour to communities across the country.',
    type: 'website',
    images: [defaultOgImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Take Back America Tour',
    description:
      'Support the creators and on-the-ground work bringing the Take Back America Tour to communities across the country.',
    images: [defaultOgImage],
  },
};

const bebasNeue = Bebas_Neue({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-bebas-neue',
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html className={bebasNeue.variable} lang="en">
      <body>{children}</body>
      <GoogleAnalytics gaId="G-CRWVVLM530" />
    </html>
  );
}
