import Image from 'next/image';
import { DONATE_URL } from '../links';

export default function Homepage() {
  return (
    <div className="home-page">
      <section className="home-hero" aria-label="Take Back America Tour">
        <Image
          src="/hero/take-back-america-hero.webp"
          alt="Take Back America Tour"
          width={2560}
          height={1440}
          priority
          sizes="100vw"
        />
      </section>

      <section className="donate-section" aria-labelledby="donate-heading">
        <p className="donate-section__eyebrow">Fuel the Tour</p>
        <h1 id="donate-heading">Help Take Back America</h1>
        <p>
          Support the creators, next stops, and on-the-ground work bringing this
          tour to communities across the country.
        </p>
        <a className="button button--donate" href={DONATE_URL}>
          Donate Now
        </a>
      </section>

      <Image
        className="home-page__flag"
        src="/brand/flag.svg"
        alt=""
        width={377}
        height={199}
      />
    </div>
  );
}
