import type { ReactNode } from 'react';
import { SiteHeader } from '../components/site-header';

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-[calc(92.5rem+(2*clamp(1rem,4vw,3rem)))] px-[clamp(1rem,4vw,3rem)] pt-[clamp(1.25rem,4vw,3rem)] pb-[clamp(3rem,8vw,6rem)] text-xl leading-7 text-main-gray">
        {children}
      </main>
    </>
  );
}
