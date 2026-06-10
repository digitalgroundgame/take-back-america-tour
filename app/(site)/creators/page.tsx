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
    <section className="creators-page" aria-labelledby="creators-heading">
      <h1 id="creators-heading">Creators</h1>
      <CreatorList creators={creators} />
    </section>
  );
}
