import WorkItem from '@/components/WorkItem';
import TechnicalCaseStudy from '@/components/TechnicalCaseStudy';
import Image from 'next/image';

const systems = [
  {
    company: 'Neon',
    title: 'Event-driven notification platform',
    context: 'Shared infrastructure that turns product and operational events into useful, timely customer communication.',
    contribution: 'Designed and operated the event model, delivery path, deduplication, campaign workflow, monitoring, and reliability improvements.',
    considerations: ['At-least-once delivery', 'Idempotent processing', 'Observability across stages'],
    stack: ['Go', 'Redis', 'PostgreSQL', 'Databricks'],
    diagram: 'events' as const,
  },
  {
    company: 'Neon',
    title: 'Usage and spending controls',
    context: 'Customer-facing controls for configuring monthly spending limits and receiving proactive usage warnings.',
    contribution: 'Helped shape the release boundary and built the backend model, public APIs, notification worker, frontend integration, and launch measurement.',
    considerations: ['Billing correctness', 'Clear threshold semantics', 'Consistent state across surfaces'],
    stack: ['React', 'TypeScript', 'Go', 'Billing systems'],
    diagram: 'limits' as const,
  },
  {
    company: 'Neon',
    title: 'Project-scoped access control',
    context: 'A permissions model for teams that need different levels of access across projects and environments.',
    contribution: 'Worked from customer and product requirements through the role model, administrative interfaces, migration tooling, and staged rollout.',
    considerations: ['Closed-by-default authorization', 'Existing-access preservation', 'Rollout and rollback controls'],
    stack: ['React', 'TypeScript', 'Go', 'PostgreSQL'],
    diagram: 'permissions' as const,
  },
  {
    company: 'Neon',
    title: 'External resource provisioning',
    context: 'A partner-facing flow for creating, upgrading, and recovering managed database resources through an external platform.',
    contribution: 'Owned the paid-path design and core implementation across identity, billing, APIs, resource ownership, and recovery behavior.',
    considerations: ['Retry safety and idempotency', 'Ownership verification', 'Reusable partner boundaries'],
    stack: ['TypeScript', 'Node.js', 'REST APIs', 'PostgreSQL'],
    diagram: 'provisioning' as const,
  },
];

export default function Work() {
  return (
    <section className="site-width section-grid" id="systems">
      <div><p className="section-label">Selected systems</p></div>
      <div>
        <h2 className="max-w-3xl text-[2.15rem] font-semibold leading-tight tracking-[-.04em] sm:text-5xl">Systems designed for real product constraints.</h2>
        <div className="mt-5 flex max-w-3xl flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"><p className="max-w-2xl leading-7 text-[#9aa3af]">Selected work across lifecycle growth, monetization, product experience, and platform engineering. Each case study focuses on the problem, my contribution, and the tradeoffs that shaped the system.</p><span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/[.08] bg-white/[.025] px-3 py-1.5 mono text-[8px] uppercase tracking-[.1em] text-[#74808e]"><Image src="/neon-mark.svg" alt="" width={12} height={12} className="h-3 w-3"/>Neon · 04 systems</span></div>
        <div className="mt-12 space-y-8">
          <WorkItem {...systems[0]} idx={0}/>
          <TechnicalCaseStudy />
          {systems.slice(1).map((system, idx) => <WorkItem key={system.title} {...system} idx={idx + 1}/>) }
        </div>
      </div>
    </section>
  );
}
