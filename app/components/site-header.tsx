'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaInstagram, FaThreads, FaXTwitter } from 'react-icons/fa6';
import { DONATE_URL } from '../links';

type NavItem =
  | { href: string; label: string; type: 'link' }
  | { label: string; type: 'placeholder' };

const navItems: NavItem[] = [
  { href: '/creators', label: 'CREATORS', type: 'link' },
  { href: '/events', label: 'EVENTS', type: 'link' },
  { href: '/volunteer', label: 'VOLUNTEER', type: 'link' },
  { href: '/merch', label: 'MERCH', type: 'link' },
];

const socialItems = [
  { label: 'X', icon: FaXTwitter },
  { label: 'Threads', icon: FaThreads },
  { label: 'Instagram', icon: FaInstagram },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="site-header__left">
        <nav className="site-header__nav" aria-label="Primary navigation">
          {navItems.map(item =>
            item.type === 'link' ? (
              <Link
                aria-current={pathname === item.href ? 'page' : undefined}
                className={pathname === item.href ? 'site-header__nav-link--active' : undefined}
                key={item.label}
                href={item.href}
              >
                {item.label}
              </Link>
            ) : (
              <span aria-disabled="true" key={item.label}>
                {item.label}
              </span>
            )
          )}
        </nav>
      </div>
      <Link className="site-header__brand" href="/" aria-label="Take Back America Tour home">
        <Image
          src="/logo.png"
          alt="Take Back America Tour"
          width={315}
          height={139}
          priority
        />
      </Link>
      <div className="site-header__actions">
        <div className="site-header__social" aria-label="Social media">
          {socialItems.map(({ label, icon: Icon }) => (
            <button className="site-header__icon-button" key={label} type="button" aria-label={label}>
              <Icon aria-hidden="true" size={20} />
            </button>
          ))}
        </div>
        <a className="site-header__action site-header__action--donate" href={DONATE_URL}>
          Donate
        </a>
        <a className="site-header__action" href="mailto:takebackamericatour@gmail.com">
          Contact
        </a>
      </div>
    </header>
  );
}
