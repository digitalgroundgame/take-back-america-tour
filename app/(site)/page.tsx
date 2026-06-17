import Image from "next/image";

export default function Homepage() {
  return (
    <div className="grid gap-[clamp(2rem,5vw,4rem)]">
      <section
        className="justify-self-center mt-[calc(-1*clamp(1.25rem,4vw,3rem))] ml-[calc(-1*clamp(1rem,4vw,3rem))] w-[calc(100%+(2*clamp(1rem,4vw,3rem)))] max-w-[1115px]"
        aria-label="Take Back America Tour"
      >
        <Image
          className="block h-auto w-full"
          src="/hero/take-back-america-hero.webp"
          alt="Take Back America Tour"
          width={2560}
          height={1440}
          priority
          sizes="(min-width: 1115px) 1115px, 100vw"
        />
      </section>
    </div>
  );
}
