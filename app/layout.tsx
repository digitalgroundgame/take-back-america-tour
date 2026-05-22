import type { ReactNode } from 'react';
import { Bebas_Neue } from 'next/font/google';
import { GoogleAnalytics } from '@next/third-parties/google';
import './styles.css';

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
