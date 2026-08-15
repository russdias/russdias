import Image from 'next/image';

const roles = [
  {
    company: 'Databricks',
    logo: '/databricks-mark.png',
    role: 'Software Engineer, Neon & Lakebase',
    status: 'Now',
    copy: 'Growth and product engineering for two Postgres products. I work on onboarding, customer lifecycle, and monetization, and on the platform services that carry them.',
  },
  {
    company: 'Neon',
    logo: '/neon-mark.svg',
    role: 'Software Engineer, Growth & Console',
    status: 'Until its acquisition by Databricks',
    copy: 'I helped build the four systems above, along with frontend foundations for the Console. The work ran from customer-facing features to the shared services underneath.',
  },
  {
    company: 'Independent & early-stage teams',
    role: 'Full-stack Engineer',
    status: 'Earlier',
    copy: 'Web and mobile products for small teams in healthcare, customer operations, analytics, and municipal services. Small teams meant owning the whole thing, from schema to screen.',
  },
];

export default function Experience() {
  return (
    <section id="experience" className="border-b">
      <div className="frame">
        <h2 className="heading pad pb-12 pt-16 sm:pt-24">Experience</h2>
        {roles.map((role) => (
          <article key={role.company} className="grid border-t lg:grid-cols-12">
            <div className="pad flex gap-4 pt-8 sm:pt-10 lg:col-span-5 lg:pb-10">
              {role.logo && (
                <Image
                  src={role.logo}
                  alt=""
                  width={24}
                  height={24}
                  className="mt-0.5 h-6 w-6 shrink-0 brightness-200 grayscale"
                />
              )}
              <div>
                <h3 className="title">{role.company}</h3>
                <p className="mt-1 text-muted">{role.role}</p>
                <p className="text-muted">{role.status}</p>
              </div>
            </div>
            <p className="pad max-w-[42em] pb-8 pt-5 text-muted sm:pb-10 lg:col-span-7 lg:pt-10">
              {role.copy}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
