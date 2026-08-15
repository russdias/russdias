const principles = [
  { title: 'Start with the model', copy: 'Before choosing components or endpoints, I try to understand the entities, boundaries, states, and failure modes. A clear model usually makes the implementation simpler.' },
  { title: 'Keep product and systems close', copy: 'I like working across the interface and the service behind it. Decisions in one layer are often easier when the constraints of the other are visible.' },
  { title: 'Design the rollout, not only the feature', copy: 'Migrations, observability, rollback paths, and operational ownership are part of the design. Shipping safely matters as much as reaching code complete.' },
  { title: 'Measure beyond launch', copy: 'For growth work, delivery is the start. I instrument funnels, watch product behavior and reliability, and use production evidence to decide what to improve next.' },
];

export default function Expertise() {
  return (
    <section className="site-width section-grid" id="approach">
      <div><p className="section-label">Approach</p></div>
      <div>
        <h2 className="text-[2.15rem] font-semibold leading-tight tracking-[-.04em] sm:text-5xl">How I approach engineering</h2>
        <p className="mt-4 max-w-2xl leading-7 text-[#9aa3af]">A few principles I return to when the problem is ambiguous, crosses several layers of the stack, or needs to move safely into production.</p>
        <div className="mt-10 grid gap-px overflow-hidden rounded-[1rem] border hairline bg-[#302225] shadow-[0_28px_80px_rgba(0,0,0,.16)] sm:grid-cols-2">{principles.map((principle, idx) => <article key={principle.title} className={`group relative min-h-[230px] overflow-hidden p-7 transition duration-300 hover:bg-[#18201d] sm:min-h-[260px] sm:p-8 ${idx === 0 ? 'bg-[#13221c]' : idx === 3 ? 'bg-[#18372b]' : 'bg-[#151012]'}`}><span className="pointer-events-none absolute right-6 top-4 mono text-6xl font-semibold tracking-[-.08em] text-white/[.025]">0{idx + 1}</span><span className="mono text-[10px] font-medium text-[#65dda9]">/ 0{idx + 1}</span><h3 className="mt-14 text-[1.3rem] font-semibold leading-snug tracking-[-.025em] sm:mt-20">{principle.title}</h3><p className="mt-3 text-[15px] leading-7 text-[#929daa]">{principle.copy}</p></article>)}</div>
      </div>
    </section>
  );
}
