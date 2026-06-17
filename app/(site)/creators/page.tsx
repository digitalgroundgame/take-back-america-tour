import type { Metadata } from 'next';
import { CreatorList } from '../../components/creator-list';
import { reader } from '../../lib/reader';

export const metadata: Metadata = {
  title: 'Creators',
};

export default async function CreatorsPage() {
  const creators = (await reader.collections.creators.all()).filter(
    (c) => c.entry.visible !== false,
  );

  creators.sort((a, b) => a.entry.name.localeCompare(b.entry.name));

  return (
    <section className="grid gap-[clamp(2rem,5vw,3rem)]" aria-labelledby="creators-heading">
      <h1
        className="mt-[-1.25rem] mb-0 font-(family-name:--font-bebas-neue) text-[clamp(4rem,14vw,8rem)] leading-[0.95] font-normal text-main-gray"
        id="creators-heading"
      >
        Creators
      </h1>
      <CreatorList creators={creators} />
    </section>
  );
}
