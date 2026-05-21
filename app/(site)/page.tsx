import { DONATE_URL } from '../links';

export default function Homepage() {
  return (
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
  );
}
