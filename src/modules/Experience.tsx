import Image from 'next/image';

const roles = [
  {
    company: 'Databricks',
    logo: '/databricks-mark.png',
    role: 'Software Engineer, Neon & Lakebase',
    status: 'Now',
    copy: 'I work on growth and product engineering for Neon and Lakebase: onboarding, customer lifecycle, monetization, and the platform services behind them.',
  },
  {
    company: 'Neon',
    logo: '/neon-mark.svg',
    role: 'Software Engineer, Growth & Console',
    status: 'Until its acquisition by Databricks',
    copy: 'I built customer-facing features and shared growth systems across the Console and platform: lifecycle messaging, access control, billing safeguards, partner integrations, and frontend foundations.',
  },
  {
    company: 'Independent & early-stage teams',
    role: 'Full-stack Engineer',
    status: 'Earlier',
    copy: 'I built web and mobile products for teams in healthcare, customer operations, technology evaluation, forms and analytics, and municipal services.',
  },
];

export default function Experience() {
  return (
    <section id="experience" className="border-b">
      <div className="frame">
        <h2 className="statement pad max-w-[28em] py-20 sm:py-28">
          <strong>From product features to platform systems.</strong> I work
          where the customer-facing side meets the services that keep it
          running.
        </h2>
        {roles.map((role) => (
          <article key={role.company} className="grid border-t lg:grid-cols-2">
            <div className="pad flex gap-4 pt-8 sm:pt-10 lg:pb-10">
              {role.logo && (
                <Image
                  src={role.logo}
                  alt=""
                  width={24}
                  height={24}
                  className="mt-0.5 h-6 w-6 shrink-0"
                />
              )}
              <div>
                <h3 className="title">{role.company}</h3>
                <p className="mt-1 text-muted">{role.role}</p>
                <p className="text-muted">{role.status}</p>
              </div>
            </div>
            <p className="pad pb-8 pt-5 text-muted sm:pb-10 lg:border-l lg:pt-10">
              {role.copy}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
