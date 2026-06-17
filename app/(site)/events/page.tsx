import type { Metadata } from 'next';
import { EventList } from '../../components/event-list';
import { reader } from '../../lib/reader';

export const metadata: Metadata = {
  title: 'Events',
};

export default async function EventsPage() {
  const events = await reader.collections.events.all();

  events.sort((a, b) => {
    const dateCompare = b.entry.date.localeCompare(a.entry.date);

    if (dateCompare !== 0) return dateCompare;

    return b.entry.time.localeCompare(a.entry.time);
  });

  return (
    <section
      className="mx-auto grid w-full max-w-[calc(92.5rem+(2*clamp(1rem,4vw,3rem)))] gap-[clamp(2rem,5vw,3rem)] px-[clamp(1rem,4vw,3rem)]"
      aria-labelledby="events-heading"
    >
      <h1
        className="mt-[-1.25rem] mb-0 font-(family-name:--font-bebas-neue) text-[clamp(4rem,14vw,8rem)] leading-[0.95] font-normal text-main-gray"
        id="events-heading"
      >
        Events
      </h1>
      <EventList events={events} />
    </section>
  );
}
