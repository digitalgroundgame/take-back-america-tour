import Image from 'next/image';

type Event = {
  slug: string;
  entry: {
    location: string;
    address: string;
    date: string;
    time: string;
    image: string | null;
  };
};

type EventListProps = {
  events: Event[];
};

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

function formatDate(date: string) {
  return dateFormatter.format(new Date(`${date}T00:00:00Z`));
}

export function EventList({ events }: EventListProps) {
  if (!events.length) {
    return <p className="event-list__empty">No events have been announced yet.</p>;
  }

  return (
    <div className="event-list">
      {events.map(({ slug, entry }) => (
        <article className="event-card" key={slug}>
          {entry.image ? (
            <Image
              className="event-card__image"
              src={entry.image}
              alt=""
              width={720}
              height={405}
            />
          ) : null}
          <div className="event-card__content">
            <h2>{entry.location}</h2>
            <dl className="event-card__details">
              <div>
                <dt>Date</dt>
                <dd>{formatDate(entry.date)}</dd>
              </div>
              <div>
                <dt>Time</dt>
                <dd>{entry.time}</dd>
              </div>
              <div>
                <dt>Address</dt>
                <dd>{entry.address}</dd>
              </div>
            </dl>
          </div>
        </article>
      ))}
    </div>
  );
}
