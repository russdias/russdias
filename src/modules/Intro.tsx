import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Intro() {
  return (
    <section className="site-width pb-20 pt-24 sm:pb-28 sm:pt-28" id="about">
      <div className="hero-grid relative overflow-hidden rounded-[1.5rem] border border-white/[.07] bg-[#120c0e] p-6 text-white shadow-[0_32px_100px_rgba(0,0,0,.32)] ring-1 ring-black/20 sm:p-10 lg:p-14">
        <div className="pointer-events-none absolute -right-32 -top-40 h-[34rem] w-[34rem] rounded-full bg-[#1f8b66]/35 blur-[120px]"/>
        <div className="pointer-events-none absolute bottom-0 left-[35%] h-56 w-56 rounded-full bg-[#ff9c92]/10 blur-[90px]"/>
        <div className="relative grid gap-14 lg:grid-cols-[1fr_310px] lg:gap-20">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 border-l-2 border-[#a7f3d0] pl-3 mono text-[10px] font-medium uppercase tracking-[.1em] text-white/55 sm:mb-8">Software engineer · Amsterdam</div>
            <h1 className="text-balance max-w-4xl text-[2.9rem] font-semibold leading-[.98] tracking-[-.052em] sm:text-7xl lg:text-[5.25rem]">Engineering the systems behind <span className="text-[#a7f3d0]">product growth.</span></h1>
            <p className="mt-7 max-w-2xl text-[1.075rem] leading-8 text-white/70 sm:mt-8">I turn complex product and platform problems into clear, reliable experiences—from onboarding and lifecycle communication to monetization, APIs, and data systems.</p>
            <p className="mt-4 max-w-2xl leading-7 text-white/45">Currently building Neon and Lakebase at Databricks, after Neon&apos;s acquisition.</p>
            <div className="mt-9 flex flex-wrap gap-3"><Link href="#systems" className="interactive-lift inline-flex items-center gap-3 rounded-[11px] bg-white px-5 py-3 text-sm font-semibold text-[#111214] shadow-[0_12px_30px_rgba(0,0,0,.2)] hover:bg-[#a7f3d0]">Explore systems <ArrowDown className="h-4 w-4"/></Link><Link href="/open-source" className="interactive-lift inline-flex items-center gap-3 rounded-[11px] border border-white/15 bg-white/[.04] px-5 py-3 text-sm font-medium text-white hover:border-white/25 hover:bg-white/10">Open source <ArrowUpRight className="h-4 w-4"/></Link></div>
          </div>
          <aside className="h-fit self-end border-t border-white/15 pt-6 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-white/80"><MapPin className="h-3.5 w-3.5 text-[#a7f3d0]"/> Amsterdam, Netherlands</div>
              <div className="flex items-center gap-3" aria-label="Databricks and Neon"><Image src="/databricks-mark.png" alt="Databricks" width={24} height={24} className="h-6 w-6"/><span className="h-4 w-px bg-white/10"/><Image src="/neon-mark.svg" alt="Neon" width={22} height={22} className="h-[22px] w-[22px]"/></div>
            </div>
            <dl className="mt-5 space-y-5 text-sm"><div><dt className="mono text-[10px] uppercase tracking-[.08em] text-white/35">Current</dt><dd className="mt-1.5 font-medium">Databricks · Neon &amp; Lakebase</dd></div><div><dt className="mono text-[10px] uppercase tracking-[.08em] text-white/35">Focus</dt><dd className="mt-1.5 leading-6 text-white/60">Growth engineering, product systems, developer experience</dd></div><div><dt className="mono text-[10px] uppercase tracking-[.08em] text-white/35">Core stack</dt><dd className="mt-1.5 leading-6 text-white/60">TypeScript, React, Go, Node.js, PostgreSQL</dd></div></dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
