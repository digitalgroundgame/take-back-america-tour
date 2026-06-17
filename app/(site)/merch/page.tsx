import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Merch',
};

export default function MerchPage() {
  return (
    <section className="events-page" aria-labelledby="merch-heading">
      <h1 id="merch-heading">Merch</h1>
    </section>
  );
}
