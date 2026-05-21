import Image from 'next/image';
import Link from 'next/link';

const navItems = [
  { href: '/creators', label: 'OUR CREATORS' },
  { href: '/events', label: 'EVENTS' },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="site-header__brand" href="/" aria-label="Take Back America Tour home">
        <Image
          src="/logo.png"
          alt="Take Back America Tour"
          width={315}
          height={139}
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
