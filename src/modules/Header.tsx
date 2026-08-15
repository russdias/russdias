'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const items = [
  { title: 'Systems', href: '/#systems', id: 'systems' },
  { title: 'Experience', href: '/#experience', id: 'experience' },
  { title: 'Open source', href: '/open-source', id: 'open-source' },
];

const sectionIds = ['systems', 'experience', 'approach', 'contact'];

export default function Header() {
  const pathname = usePathname();
  const [section, setSection] = useState('');

  useEffect(() => {
    if (pathname !== '/') return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const marker = window.innerHeight * 0.34;
      let current = '';
      for (const id of sectionIds) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= marker) current = id;
      }
      setSection(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  const active = pathname === '/' ? section : pathname.slice(1);

  return (
    <header className="sticky top-0 z-50 border-b bg-page">
      <nav
        className="frame pad flex h-16 items-center justify-between gap-4"
        aria-label="Main navigation"
      >
        <Link
          href="/"
          className="py-2 font-semibold tracking-tight"
          aria-label="Russell Dias, home"
        >
          Russell<span className="hidden sm:inline"> Dias</span>
        </Link>
        <div className="flex items-center gap-4 text-[0.9375rem] text-muted sm:gap-7">
          {items.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              aria-current={
                active === item.id
                  ? item.id === 'open-source'
                    ? 'page'
                    : 'location'
                  : undefined
              }
              className="whitespace-nowrap py-2 transition-colors hover:text-ink aria-[current]:text-ink"
            >
              {item.title}
            </Link>
          ))}
          <Link
            href="mailto:russ.dias@icloud.com"
            className="btn btn-solid hidden h-9 px-4 sm:inline-flex"
          >
            Contact
          </Link>
        </div>
      </nav>
    </header>
  );
}
