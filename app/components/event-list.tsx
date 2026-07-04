import Image from 'next/image';
import * as React from 'react';
import Markdoc from '@markdoc/markdoc';

type Event = {
  slug: string;
  entry: {
    location: string;
    address: string;
    date: string;
    time: string;
    description: string | null;
    image: string | null;
  };
};

type EventListProps = {
  events: Event[];
};

const EVENT_STANDIN_IMAGE = '/uploads/event-standin.webp';

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

function formatDate(date: string) {
  return dateFormatter.format(new Date(`${date}T00:00:00Z`));
}

function MarkdownDescription({ children }: { children: string | null }) {
  if (!children) {
    return <>{'\u00a0'}</>;
  }

  const ast = Markdoc.parse(children);
  const content = Markdoc.transform(ast);

  return <>{Markdoc.renderers.react(content, React)}</>;
}

export function EventList({ events }: EventListProps) {
  if (!events.length) {
    return <p className="m-0">No events have been announced yet.</p>;
  }

  return (
    <div className="grid gap-x-6 gap-y-4 min-[1236px]:grid-cols-2">
      {events.map(({ slug, entry }) => {
        const image = entry.image || EVENT_STANDIN_IMAGE;

        return (
          <article
            className="grid gap-5 rounded-lg bg-main-gray p-[clamp(1rem,3vw,1.5rem)] text-site-black min-[760px]:grid-cols-[minmax(12rem,0.8fr)_minmax(0,1fr)] min-[760px]:items-start"
            key={slug}
          >
            <div className="grid gap-4">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-md">
                <Image
                  className="object-contain object-top"
                  src={image}
                  alt=""
                  fill
                  sizes="(min-width: 1536px) 30vw, (min-width: 760px) 36vw, 100vw"
                />
              </div>
            </div>
            <div className="grid content-start gap-6">
              <h2 className="m-0 font-(family-name:--font-bebas-neue) text-[clamp(2.5rem,7vw,4rem)] leading-[0.95] font-normal text-site-black">
                {entry.location}
              </h2>
              <dl className="m-0 grid gap-5">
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
                {entry.description ? (
                  <div className="grid gap-2 text-lg leading-snug text-site-black [&_a]:text-accent-red [&_a]:underline [&_li]:ml-5 [&_p]:m-0 [&_ul]:m-0 [&_ul]:list-disc [&_ul]:p-0">
                    <MarkdownDescription>{entry.description}</MarkdownDescription>
                  </div>
                ) : null}
              </dl>
            </div>
          </article>
        );
      })}
    </div>
  );
}
