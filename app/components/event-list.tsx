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
    return <p className="m-0">No events have been announced yet.</p>;
  }

  return (
    <div className="grid gap-6 min-[600px]:grid-cols-2">
      {events.map(({ slug, entry }) => (
        <article
          className="grid gap-5 rounded-lg bg-main-gray p-[clamp(1rem,3vw,1.5rem)] text-site-black"
          key={slug}
        >
          {entry.image ? (
            <Image
              className="block aspect-video w-full rounded-md object-cover"
              src={entry.image}
              alt=""
              width={720}
              height={405}
            />
          ) : null}
          <div className="grid gap-4">
            <h2 className="m-0 font-(family-name:--font-bebas-neue) text-[clamp(2.5rem,7vw,4rem)] leading-[0.95] font-normal text-site-black">
              {entry.location}
            </h2>
            <dl className="m-0 grid gap-4">
              <div className="grid gap-[0.15rem]">
                <dt className="font-(family-name:--font-bebas-neue) text-[1.35rem] leading-none text-accent-red">
                  Date
                </dt>
                <dd className="m-0 text-site-black">{formatDate(entry.date)}</dd>
              </div>
              <div className="grid gap-[0.15rem]">
                <dt className="font-(family-name:--font-bebas-neue) text-[1.35rem] leading-none text-accent-red">
                  Time
                </dt>
                <dd className="m-0 text-site-black">{entry.time}</dd>
              </div>
              <div className="grid gap-[0.15rem]">
                <dt className="font-(family-name:--font-bebas-neue) text-[1.35rem] leading-none text-accent-red">
                  Address
                </dt>
                <dd className="m-0 text-site-black">{entry.address}</dd>
              </div>
            </dl>
          </div>
        </article>
      ))}
    </div>
  );
}
