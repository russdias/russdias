import { Github } from 'lucide-react';
import Link from 'next/link';

export default function OpenSourceIntro() {
  return (
    <section className="site-width pb-20 pt-28 sm:pb-28 sm:pt-32">
      <div className="hero-grid relative overflow-hidden rounded-[1.5rem] bg-[#120c0e] p-7 text-white sm:p-12 lg:p-16">
        <div className="absolute -right-24 -top-28 h-80 w-80 rounded-full bg-[#1f8b66]/40 blur-3xl"/>
        <div className="relative"><span className="grid h-11 w-11 place-items-center rounded-[11px] bg-white"><Github className="h-5 w-5 text-[#111214]"/></span><h1 className="mt-10 max-w-4xl text-5xl font-semibold leading-[1] tracking-[-.05em] sm:text-7xl">Open-source projects and small experiments.</h1><p className="mt-7 max-w-2xl text-[1.075rem] leading-8 text-white/60">A collection of utilities, learning projects, and tools I&apos;ve published over the years. Most are intentionally small and focused on one idea.</p><Link href="https://github.com/russelldias98" target="_blank" className="mt-8 inline-block text-sm font-semibold text-[#a7f3d0] hover:text-white">View GitHub profile ↗</Link></div>
      </div>
    </section>
  );
}
