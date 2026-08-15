import Link from 'next/link';
import React from 'react';

interface Props { title: string; link: string; icon: React.ReactNode; active?: boolean; }
export default function HeaderItem({ title, link, icon, active = false }: Props) {
  return <Link href={link} aria-current={active ? 'page' : undefined} className={`rounded-[10px] px-2 py-2 text-xs font-medium transition sm:px-3 ${active ? 'bg-white/[.08] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,.035)]' : 'text-white/50 hover:bg-white/[.05] hover:text-white'}`}><span className="sm:hidden">{icon}</span><span className="hidden sm:inline">{title}</span><span className="sr-only sm:hidden">{title}</span></Link>;
}
