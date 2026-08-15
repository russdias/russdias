import Image from 'next/image';

const roles = [
  {
    company: 'Databricks',
    role: 'Software Engineer · Neon & Lakebase',
    status: 'Now',
    copy: 'Growth and product engineering for the Neon product and Lakebase inside Databricks. I work across lifecycle experiences, onboarding, monetization, and the platform services that support them.',
    areas: ['Growth engineering', 'Neon product', 'Lakebase'],
    note: 'Continuing the Neon product inside Databricks',
    current: true,
  },
  {
    company: 'Neon',
    role: 'Software Engineer · Growth & Console',
    status: 'Previously',
    copy: 'Built customer-facing experiences and shared growth systems across the Console and platform, including lifecycle communication, access control, billing safeguards, partner integrations, and frontend foundations.',
    areas: ['Lifecycle systems', 'React & TypeScript', 'Go & PostgreSQL'],
    note: 'Acquired by Databricks',
  },
  {
    company: 'Independent & early-stage teams',
    role: 'Full-stack Engineer',
    status: 'Earlier',
    copy: 'Built web and mobile products for teams working in healthcare, customer operations, technology evaluation, forms and analytics, and municipal services.',
    areas: ['Web applications', 'Mobile products', 'Cloud services'],
    note: 'Healthcare, developer tooling and B2B software',
  },
];

export default function Experience() {
  return (
    <section className="site-width section-grid" id="experience">
      <div><p className="section-label">Experience</p></div>
      <div>
        <h2 className="max-w-2xl text-[2.15rem] font-semibold leading-tight tracking-[-.04em] sm:text-5xl">Product engineering, end to end.</h2>
        <p className="mt-4 max-w-2xl leading-7 text-[#9d9599]">I work across customer-facing growth, product infrastructure, and the systems that connect them—taking ideas from early framing through production operation.</p>

        <div className="mt-12 border-y border-white/[.1]">
          {roles.map(role => (
            <article key={role.company} className="group relative grid gap-6 border-b border-white/[.08] py-9 transition-colors last:border-0 md:grid-cols-[105px_235px_1fr] md:gap-8 md:py-11 lg:grid-cols-[110px_260px_1fr] lg:gap-10">
              <span className={`absolute inset-y-7 -left-4 w-px origin-center scale-y-0 transition-transform duration-300 group-hover:scale-y-100 md:-left-6 ${role.current ? 'bg-[#65dda9]' : 'bg-white/20'}`} aria-hidden="true"/>
              <div>
                <span className={`inline-flex rounded-full border px-2.5 py-1 mono text-[8px] uppercase tracking-[.1em] ${role.current ? 'border-[#65dda9]/20 bg-[#65dda9]/[.06] text-[#65dda9]' : 'border-white/[.06] bg-white/[.02] text-[#70656a]'}`}>{role.status}</span>
              </div>

              <div>
                <div className="flex items-center gap-2.5">
                  {role.current && <span className="flex shrink-0 items-center gap-1.5"><Image src="/databricks-mark.png" alt="" width={22} height={22} className="h-[22px] w-[22px]"/><Image src="/neon-mark.svg" alt="" width={19} height={19} className="h-[19px] w-[19px]"/></span>}
                  {role.company === 'Neon' && <Image src="/neon-mark.svg" alt="" width={20} height={20} className="h-5 w-5 shrink-0"/>}
                  <h3 className="text-xl font-semibold tracking-[-.025em] text-white transition-colors group-hover:text-[#a7f3d0]">{role.company}</h3>
                </div>
                <p className="mt-2 text-[13px] leading-5 text-[#8f8589]">{role.role}</p>
                <p className="mt-5 max-w-[220px] text-[11px] leading-5 text-[#675c60]">{role.note}</p>
              </div>

              <div>
                <p className="max-w-2xl text-[15px] leading-7 text-[#b1a9ad]">{role.copy}</p>
                <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2" aria-label="Areas of work">
                  {role.areas.map(area => <li key={area} className="mono text-[9px] text-[#74696d] transition-colors group-hover:text-[#8f9aa8]">{area}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
