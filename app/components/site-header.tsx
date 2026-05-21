import Image from 'next/image';
import Link from 'next/link';

const navItems = [
  { href: '/creators', label: 'OUR CREATORS' },
  { href: '/next-stops', label: 'NEXT STOPS' },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="site-header__brand" href="/" aria-label="Take Back America Tour home">
        <Image
          src="/take-back-america-tour-logo.png"
          alt="Take Back America Tour"
          width={345}
          height={354}
          priority
        />
      </Link>
      <nav className="site-header__nav" aria-label="Primary navigation">
        {navItems.map(item => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
