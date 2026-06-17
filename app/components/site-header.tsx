"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaInstagram, FaThreads, FaXTwitter } from "react-icons/fa6";
import { DONATE_URL } from "../links";

type NavItem =
  | { href: string; label: string; type: "link" }
  | { label: string; type: "placeholder" };

const navItems: NavItem[] = [
  { href: "/creators", label: "CREATORS", type: "link" },
  { href: "/events", label: "EVENTS", type: "link" },
  { href: "/volunteer", label: "VOLUNTEER", type: "link" },
  { href: "/merch", label: "MERCH", type: "link" },
];

const socialItems = [
  { label: "X", icon: FaXTwitter },
  { label: "Threads", icon: FaThreads },
  { label: "Instagram", icon: FaInstagram },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="mx-auto grid min-h-34 w-full max-w-[calc(92.5rem+(2*clamp(1rem,4vw,3rem)))] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-8 bg-site-black px-[clamp(1rem,4vw,3rem)] py-[0.35rem] max-[980px]:min-h-auto max-[980px]:grid-cols-1 max-[980px]:justify-items-center max-[980px]:gap-[0.9rem] max-[980px]:pt-4 max-[980px]:pb-[1.15rem]">
      <div className="flex min-w-0 items-center justify-start gap-[clamp(0.8rem,2vw,1.5rem)] max-[520px]:flex-col max-[520px]:gap-[0.65rem] max-[980px]:flex-wrap max-[980px]:justify-center">
        <nav
          className="flex flex-wrap items-center justify-start gap-[clamp(0.8rem,2vw,1.5rem)] max-[520px]:gap-y-3 max-[520px]:gap-x-4 max-[980px]:justify-center"
          aria-label="Primary navigation"
        >
          {navItems.map((item) =>
            item.type === "link" ? (
              <Link
                aria-current={pathname === item.href ? "page" : undefined}
                className={`font-(family-name:--font-bebas-neue) text-[clamp(1.35rem,1.9vw,1.95rem)] leading-none font-extrabold no-underline hover:text-accent-red focus-visible:text-accent-red ${
                  pathname === item.href ? "text-accent-red" : "text-main-gray"
                }`}
                key={item.label}
                href={item.href}
              >
                {item.label}
              </Link>
            ) : (
              <span
                className="font-(family-name:--font-bebas-neue) text-[clamp(1.15rem,1.7vw,1.55rem)] leading-none font-extrabold text-main-gray"
                aria-disabled="true"
                key={item.label}
              >
                {item.label}
              </span>
            ),
          )}
        </nav>
      </div>
      <Link
        className="inline-flex flex-none items-center justify-self-center max-[980px]:order-[-1]"
        href="/"
        aria-label="Take Back America Tour home"
      >
        <Image
          className="block h-auto w-[clamp(7.75rem,15vw,10.5rem)]"
          src="/logo.png"
          alt="Take Back America Tour"
          width={315}
          height={139}
          priority
        />
      </Link>
      <div className="flex min-w-0 items-center justify-end gap-[clamp(0.8rem,2vw,1.5rem)] max-[520px]:flex-wrap max-[980px]:justify-center">
        <div className="flex items-center gap-1.5" aria-label="Social media">
          {socialItems.map(({ label, icon: Icon }) => (
            <button
              className="inline-flex size-8 items-center justify-center border-0 bg-site-black p-0 text-main-gray hover:text-accent-red focus-visible:text-accent-red"
              key={label}
              type="button"
              aria-label={label}
            >
              <Icon aria-hidden="true" size={20} />
            </button>
          ))}
        </div>
        <a
          className="inline-flex min-h-10 items-center justify-center border border-accent-red bg-accent-red px-3 pt-2 pb-1.5 font-(family-name:--font-bebas-neue) text-[clamp(1.15rem,1.7vw,1.55rem)] leading-none font-extrabold text-main-gray no-underline hover:border-main-red hover:bg-main-red hover:text-main-gray focus-visible:border-main-red focus-visible:bg-main-red focus-visible:text-main-gray"
          href={DONATE_URL}
        >
          Donate
        </a>
        <a
          className="inline-flex min-h-10 items-center justify-center border border-main-gray px-3 pt-2 pb-1.5 font-(family-name:--font-bebas-neue) text-[clamp(1.15rem,1.7vw,1.55rem)] leading-none font-extrabold text-main-gray no-underline hover:text-accent-red focus-visible:text-accent-red"
          href="mailto:takebackamericatour@gmail.com"
        >
          Contact
        </a>
      </div>
    </header>
  );
}
