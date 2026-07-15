import Image from 'next/image';

type Creator = {
  slug: string;
  entry: {
    photo: string | null;
    name: string;
    founder: boolean;
    biography: string | null;
    visible: boolean;
    instagram: string | null;
    bluesky: string | null;
    facebook: string | null;
    x: string | null;
    tiktok: string | null;
    youtube: string | null;
    discord: string | null;
    twitch: string | null;
    threads: string | null;
    website: string | null;
  };
};

type CreatorListProps = {
  creators: Creator[];
};

const creatorLinks = [
  ['instagram', 'Instagram'],
  ['bluesky', 'Bluesky'],
  ['facebook', 'Facebook'],
  ['x', 'X'],
  ['tiktok', 'TikTok'],
  ['youtube', 'YouTube'],
  ['discord', 'Discord'],
  ['twitch', 'Twitch'],
  ['threads', 'Threads'],
  ['website', 'Website'],
] as const;

export function CreatorList({ creators }: CreatorListProps) {
  if (!creators.length) {
    return <p className="m-0">No creators have been added yet.</p>;
  }

  return (
    <div className="grid gap-8 min-[600px]:grid-cols-2 min-[900px]:grid-cols-3">
      {creators.map(({ slug, entry }) => (
        <article className="flex h-full flex-col gap-4" key={slug}>
           {entry.photo ? (
             <Image
               className="block aspect-square w-full object-cover grayscale"
               src={entry.photo}
               alt=""
               width={640}
               height={640}
             />
           ) : (
             <div className="aspect-square w-full bg-main-gray grayscale" />
           )}
           <div className="flex flex-1 flex-col gap-3">
             <h2 className="m-0 font-(family-name:--font-bebas-neue) text-[clamp(2.5rem,7vw,4rem)] leading-[0.95] font-normal text-main-gray">
               {entry.name}
               {entry.founder && (
                 <span className="block text-[0.7em] leading-none text-main-red">
                   TBA Founder
                 </span>
               )}
             </h2>
             <ul className="m-0 flex list-none flex-wrap gap-y-2 gap-x-4 p-0" aria-label={`${entry.name} links`}>
               {creatorLinks.map(([key, label]) =>
                 entry[key] ? (
                   <li key={key}>
                     <a
                       className="font-(family-name:--font-bebas-neue) text-[1.35rem] leading-none text-main-gray no-underline hover:text-main-red focus-visible:text-main-red"
                       href={entry[key]}
                       rel="noopener noreferrer"
                       target="_blank"
                     >
                       {label}
                     </a>
                   </li>
                 ) : null
               )}
             </ul>
             {entry.biography && <p className="m-0 text-sm">{entry.biography}</p>}
           </div>
         </article>
      ))}
    </div>
  );
}
