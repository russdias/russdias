'use client';

import HeaderItem from '@/components/HeaderItem';
import { headerItemData } from '@/lib/constants';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const sectionIds = ['about', 'experience', 'systems'];

export default function Header() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState(pathname === '/open-source' ? 'open-source' : 'about');

  useEffect(() => {
    if (pathname !== '/') {
      setActiveSection(pathname === '/open-source' ? 'open-source' : '');
      return;
    }

    let frame: number | null = null;
    const update = () => {
      const marker = window.scrollY + window.innerHeight * .34;
      let current = sectionIds[0];
      sectionIds.forEach(id => {
        const section = document.getElementById(id);
        if (section && section.offsetTop <= marker) current = id;
      });
      setActiveSection(current);
      frame = null;
    };
    const onScroll = () => {
      if (frame === null) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav className="mx-auto flex h-14 w-full max-w-[1160px] items-center justify-between rounded-2xl border border-white/[.08] bg-[#151012]/90 px-2.5 text-white shadow-[0_14px_50px_rgba(0,0,0,.3)] ring-1 ring-black/10 backdrop-blur-2xl sm:px-3" aria-label="Main navigation">
        <Link href="/" className="flex items-center gap-3" aria-label="Russell Dias, home">
          <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-white text-[9px] font-bold text-[#0b0d11] shadow-[0_5px_18px_rgba(255,255,255,.08)]">RD</span>
          <span className="hidden text-sm font-semibold tracking-[-.02em] sm:block">Russell Dias</span>
        </Link>
        <div className="flex items-center gap-0.5">{headerItemData.map(item => {
          const target = item.link === '/open-source' ? 'open-source' : item.link.split('#')[1];
          return <HeaderItem key={item.title} {...item} active={activeSection === target}/>;
        })}<Link href="mailto:russ.dias@icloud.com" className="ml-1 rounded-[10px] bg-[#37c38f] px-3 py-2.5 text-xs font-semibold text-[#06100c] shadow-[0_8px_24px_rgba(55,195,143,.15)] transition hover:-translate-y-0.5 hover:bg-[#a7f3d0] sm:px-4">Contact</Link></div>
      </nav>
    </header>
  );
}
