import { EventList } from '../../components/event-list';
import { reader } from '../../reader';

export default async function EventsPage() {
  const events = await reader.collections.events.all();

  events.sort((a, b) => {
    const dateCompare = a.entry.date.localeCompare(b.entry.date);

    if (dateCompare !== 0) return dateCompare;

    return a.entry.time.localeCompare(b.entry.time);
  });

  return (
    <section className="events-page" aria-labelledby="events-heading">
      <p className="events-page__eyebrow">Next Stops</p>
      <h1 id="events-heading">Events</h1>
      <EventList events={events} />
    </section>
  );
}
