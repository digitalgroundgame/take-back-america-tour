import Image from "next/image";
import { DONATE_URL } from "../links";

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
          sizes="(min-width: 1480px) 1480px, 100vw"
        />
      </section>
    </div>
  );
}
