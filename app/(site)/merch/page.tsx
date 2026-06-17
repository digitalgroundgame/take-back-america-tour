import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Merch',
};

export default function MerchPage() {
  return (
    <section
      className="mx-auto grid w-full max-w-[calc(92.5rem+(2*clamp(1rem,4vw,3rem)))] gap-[clamp(2rem,5vw,3rem)] px-[clamp(1rem,4vw,3rem)]"
      aria-labelledby="merch-heading"
    >
      <h1
        className="mt-[-1.25rem] mb-0 font-(family-name:--font-bebas-neue) text-[clamp(4rem,14vw,8rem)] leading-[0.95] font-normal text-main-gray"
        id="merch-heading"
      >
        Merch
      </h1>
    </section>
  );
}
