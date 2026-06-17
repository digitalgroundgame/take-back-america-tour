import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Volunteer',
};

export default function VolunteerPage() {
  return (
    <section className="grid gap-[clamp(2rem,5vw,3rem)]" aria-labelledby="volunteer-heading">
      <h1
        className="mt-[-1.25rem] mb-0 font-(family-name:--font-bebas-neue) text-[clamp(4rem,14vw,8rem)] leading-[0.95] font-normal text-main-gray"
        id="volunteer-heading"
      >
        Volunteer
      </h1>
    </section>
  );
}
