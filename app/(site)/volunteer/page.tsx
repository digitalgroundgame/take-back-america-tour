import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Volunteer',
};

export default function VolunteerPage() {
  return (
    <section className="events-page" aria-labelledby="volunteer-heading">
      <h1 id="volunteer-heading">Volunteer</h1>
    </section>
  );
}
