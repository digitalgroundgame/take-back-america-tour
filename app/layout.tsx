import type { ReactNode } from 'react';
import { Bebas_Neue } from 'next/font/google';
import { SiteHeader } from './components/site-header';
import './styles.css';

const bebasNeue = Bebas_Neue({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-bebas-neue',
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html className={bebasNeue.variable} lang="en">
      <body>
        <SiteHeader />
        <main>{children}</main>
      </body>
    </html>
  );
}
