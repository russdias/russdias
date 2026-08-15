import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

export default function Contact() {
  return (
    <section className="site-width py-20 sm:py-28" id="contact">
      <div className="relative overflow-hidden rounded-[1.5rem] border hairline bg-[#151012] p-7 text-white shadow-[0_32px_90px_rgba(0,0,0,.2)] sm:p-12 lg:p-16">
        <div className="absolute -right-24 -top-28 h-80 w-80 rounded-full bg-[#1f8b66]/40 blur-3xl"/>
        <div className="relative grid gap-8 md:grid-cols-[160px_1fr] md:gap-16"><p className="mono text-[10px] font-medium uppercase tracking-[.1em] text-[#a7f3d0]">Contact / 05</p><div><h2 className="max-w-3xl text-4xl font-semibold leading-[1.04] tracking-[-.045em] sm:text-6xl">Let&apos;s make a difficult system feel simple.</h2><p className="mt-6 max-w-xl text-[1.025rem] leading-7 text-white/60">I&apos;m always glad to talk about growth engineering, product infrastructure, developer experience, and the hard problems between them.</p><Link href="mailto:russ.dias@icloud.com" className="interactive-lift mt-9 inline-flex items-center gap-3 rounded-[11px] bg-white px-5 py-3.5 text-sm font-semibold text-[#111214] shadow-[0_12px_30px_rgba(0,0,0,.2)] hover:bg-[#a7f3d0]">russ.dias@icloud.com <ArrowUpRight className="h-4 w-4"/></Link></div></div>
      </div>
    </section>
  );
}
