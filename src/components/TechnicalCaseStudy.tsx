import { Activity, ArrowDown, Check, CircleDot, Network, RotateCcw } from 'lucide-react';
import Image from 'next/image';

const boundaries = [
  {
    id: '01',
    title: 'Product intent',
    copy: 'A product or operational event describes what happened—not how a message should be delivered.',
    property: 'Stable event model',
  },
  {
    id: '02',
    title: 'Safe processing',
    copy: 'Deduplication and idempotent handlers make repeated delivery an expected condition, not an incident.',
    property: 'Retry-safe boundary',
  },
  {
    id: '03',
    title: 'Campaign resolution',
    copy: 'Runtime events are resolved against communication intent before channel-specific work begins.',
    property: 'Intent separated from transport',
  },
  {
    id: '04',
    title: 'Delivery and evidence',
    copy: 'Delivery stages emit enough operational context to trace failures, recover work, and improve reliability.',
    property: 'Observable end to end',
  },
];

const decisions = [
  ['At-least-once delivery', 'Model duplicate events explicitly and make handlers idempotent.'],
  ['Stage-level observability', 'Expose where work is accepted, resolved, queued, delivered, or failed.'],
  ['Shared infrastructure', 'Keep reliability behavior in one platform path instead of rebuilding it per campaign.'],
];

export default function TechnicalCaseStudy() {
  return (
    <article className="overflow-hidden rounded-[1.25rem] border border-white/[.1] bg-[#0f0a0c] shadow-[0_18px_55px_rgba(0,0,0,.16)]" aria-labelledby="event-case-study-title">
      <header className="grid gap-7 border-b border-white/[.08] px-6 py-7 sm:px-9 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <div className="flex items-center gap-2.5"><Image src="/neon-mark.svg" alt="" width={15} height={15} className="h-[15px] w-[15px]"/><span className="mono text-[9px] uppercase tracking-[.12em] text-[#73808d]">Technical case study / 01</span></div>
          <h3 id="event-case-study-title" className="mt-4 max-w-2xl text-2xl font-semibold tracking-[-.035em] text-white sm:text-[2rem]">Designing reliability into lifecycle communication</h3>
        </div>
        <div className="flex items-center gap-2 mono text-[8px] uppercase tracking-[.1em] text-[#665d61]"><CircleDot className="h-3.5 w-3.5 text-[#37c38f]"/>Representative architecture</div>
      </header>

      <div className="grid lg:grid-cols-[.82fr_1.18fr]">
        <div className="border-b border-white/[.08] p-6 sm:p-9 lg:border-b-0 lg:border-r">
          <p className="mono text-[9px] uppercase tracking-[.1em] text-[#756a6e]">The engineering problem</p>
          <p className="mt-4 text-[17px] leading-8 tracking-[-.015em] text-[#c4bcc0]">Customer communication looks simple at the interface. Underneath, it is a distributed-systems problem: events repeat, downstream providers fail, campaigns change, and operators still need to explain what happened.</p>

          <div className="mt-9 border-t border-white/[.08] pt-7">
            <p className="mono text-[9px] uppercase tracking-[.1em] text-[#756a6e]">My scope</p>
            <ul className="mt-4 space-y-3 text-[13px] leading-6 text-[#9f969a]">
              {['Event model and processing boundaries', 'Deduplication and delivery behavior', 'Campaign workflow and operational tooling', 'Monitoring and reliability improvements'].map(item => <li key={item} className="flex gap-3"><Check className="mt-1 h-3.5 w-3.5 shrink-0 text-[#37c38f]"/><span>{item}</span></li>)}
            </ul>
          </div>

          <div className="mt-9 rounded-xl border border-[#37c38f]/20 bg-[#37c38f]/[.055] p-5">
            <Activity className="h-4 w-4 text-[#65dda9]"/>
            <p className="mt-3 mono text-[8px] uppercase tracking-[.1em] text-[#65dda9]">Outcome</p>
            <p className="mt-2 text-[13px] leading-6 text-[#aaa0a4]">A shared foundation for product and operational communication, with reliability behavior designed into the platform path rather than recreated for each campaign.</p>
          </div>
        </div>

        <div>
          <section className="p-6 sm:p-9" aria-labelledby="architecture-heading">
            <div className="flex items-center justify-between gap-4">
              <div><p className="mono text-[9px] uppercase tracking-[.1em] text-[#756a6e]">Architecture</p><h4 id="architecture-heading" className="mt-2 text-lg font-semibold tracking-[-.025em] text-white">Boundaries before components</h4></div>
              <Network className="h-5 w-5 text-[#37c38f]"/>
            </div>

            <div className="case-flow relative mt-7">
              <span className="case-rail absolute bottom-8 left-[19px] top-8 w-px bg-white/[.09]"/>
              <div className="space-y-3">
                {boundaries.map((boundary, idx) => <div key={boundary.id} className="case-boundary relative grid grid-cols-[40px_1fr] gap-3" style={{ animationDelay: `${idx * .15}s` }}>
                  <span className="relative z-10 grid h-10 w-10 place-items-center rounded-full border border-white/[.1] bg-[#171012] mono text-[8px] text-[#65dda9]">{boundary.id}</span>
                  <div className="rounded-xl border border-white/[.07] bg-white/[.025] px-4 py-3.5 transition hover:border-white/[.12] hover:bg-white/[.04]">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between"><p className="text-[13px] font-semibold text-[#e3dcdf]">{boundary.title}</p><span className="mono text-[7px] uppercase tracking-[.08em] text-[#74696d]">{boundary.property}</span></div>
                    <p className="mt-1.5 text-[12px] leading-5 text-[#8f8589]">{boundary.copy}</p>
                  </div>
                </div>)}
              </div>
            </div>
          </section>

          <section className="border-t border-white/[.08]" aria-labelledby="decisions-heading">
            <div className="flex items-center gap-2 px-6 py-4 sm:px-9"><RotateCcw className="h-3.5 w-3.5 text-[#37c38f]"/><h4 id="decisions-heading" className="mono text-[9px] uppercase tracking-[.1em] text-[#756a6e]">Decisions and trade-offs</h4></div>
            <div className="divide-y divide-white/[.07] border-t border-white/[.07]">
              {decisions.map(([decision, rationale], idx) => <div key={decision} className="grid gap-2 px-6 py-4 sm:grid-cols-[155px_1fr] sm:px-9"><span className="flex items-center gap-2 text-[11px] font-medium text-[#d6ced1]"><span className="mono text-[7px] text-[#37c38f]">0{idx + 1}</span>{decision}</span><p className="text-[12px] leading-5 text-[#867c80]">{rationale}</p></div>)}
            </div>
          </section>
        </div>
      </div>

      <footer className="flex flex-col gap-3 border-t border-white/[.08] px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-9">
        <p className="mono text-[8px] uppercase tracking-[.08em] text-[#63595d]">Internal implementation details intentionally summarized</p>
        <span className="inline-flex items-center gap-2 mono text-[8px] uppercase tracking-[.08em] text-[#8c8185]">Intent <ArrowDown className="h-3 w-3 -rotate-90 text-[#37c38f]"/> Safety <ArrowDown className="h-3 w-3 -rotate-90 text-[#37c38f]"/> Evidence</span>
      </footer>
    </article>
  );
}
