import { Github } from 'lucide-react';
import Link from 'next/link';

export default function OpenSourceIntro() {
  return (
    <section className="site-width pb-20 pt-24 sm:pb-28 sm:pt-28">
      <div className="hero-grid relative overflow-hidden rounded-[1.5rem] border border-white/[.06] bg-[#120c0e] p-7 text-white shadow-[0_32px_100px_rgba(0,0,0,.28)] sm:p-12 lg:p-16">
        <div className="absolute -right-24 -top-28 h-80 w-80 rounded-full bg-[#1f8b66]/40 blur-3xl"/>
        <div className="relative"><span className="grid h-11 w-11 place-items-center rounded-[11px] bg-white"><Github className="h-5 w-5 text-[#111214]"/></span><h1 className="mt-10 max-w-4xl text-[2.9rem] font-semibold leading-[1] tracking-[-.05em] sm:text-7xl">Open-source tools, utilities, and experiments.</h1><p className="mt-7 max-w-2xl text-[1.075rem] leading-8 text-white/60">A selection of things I&apos;ve built to explore an idea, solve a practical problem, or make a workflow easier. Most are intentionally small and focused.</p><Link href="https://github.com/russelldias98" target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center rounded-lg border border-[#a7f3d0]/20 bg-[#a7f3d0]/[.06] px-4 py-2.5 text-sm font-semibold text-[#a7f3d0] transition hover:-translate-y-0.5 hover:bg-[#a7f3d0]/[.12] hover:text-white">View GitHub profile ↗</Link></div>
      </div>
    </section>
  );
}
