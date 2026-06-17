import Image from 'next/image';

type Creator = {
  slug: string;
  entry: {
    photo: string | null;
    name: string;
    biography: string | null;
    visible: boolean;
    instagram: string | null;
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
    return <p className="creator-list__empty">No creators have been added yet.</p>;
  }

  return (
    <div className="creator-list">
      {creators.map(({ slug, entry }) => (
        <article className="creator-card" key={slug}>
           {entry.photo ? (
             <Image
               className="creator-card__photo"
               src={entry.photo}
               alt=""
               width={640}
               height={640}
             />
           ) : (
             <div className="creator-card__photo creator-card__photo--missing" />
           )}
           <div className="creator-card__content">
             <h2>{entry.name}</h2>
             <ul className="creator-card__links" aria-label={`${entry.name} links`}>
               {creatorLinks.map(([key, label]) =>
                 entry[key] ? (
                   <li key={key}>
                     <a href={entry[key]} rel="noopener noreferrer" target="_blank">
                       {label}
                     </a>
                   </li>
                 ) : null
               )}
             </ul>
             {entry.biography && <p className="creator-card__bio">{entry.biography}</p>}
           </div>
         </article>
      ))}
    </div>
  );
}
