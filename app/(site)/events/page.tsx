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
    <section className="events-page" aria-labelledby="events-heading">
      <h1 id="events-heading">Events</h1>
      <EventList events={events} />
    </section>
  );
}
