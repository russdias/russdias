import Stage from '@/components/graphics/Stage';
import Link from 'next/link';

const facts = [
  ['Now', 'Neon and Lakebase at Databricks'],
  ['Before', 'Growth and Console at Neon'],
  ['Works in', 'Go, TypeScript, React, PostgreSQL'],
  ['Based in', 'Amsterdam'],
];

export default function Intro() {
  return (
    <section id="about" className="relative border-b">
      <Stage scene="terrain" className="!absolute inset-0" />
      <div className="frame relative flex min-h-[calc(100svh-4rem)] flex-col justify-between lg:max-h-[60rem]">
        <div className="pad pb-[15rem] pt-14 sm:pb-[14rem] sm:pt-24">
          <h1 className="display max-w-[13ch] sm:max-w-[17ch] xl:max-w-[26ch]">
            I build the parts of a product that have to be right.
          </h1>
          <p className="mt-7 max-w-[33em] text-lg leading-relaxed text-muted">
            Billing limits. Access control. Notifications. Database
            provisioning. I’m Russell Dias, a software engineer at Databricks,
            and I take systems like these from customer requirements to staged
            rollout, on both sides of the API.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="#systems" className="btn btn-solid">
              See the work
            </Link>
            <Link
              href="mailto:russ.dias@icloud.com"
              className="btn btn-line bg-page"
            >
              Email me
            </Link>
          </div>
        </div>
        <dl className="grid grid-cols-2 border-t bg-page lg:grid-cols-4">
          {facts.map(([term, value], i) => (
            <div
              key={term}
              className={`px-5 py-5 text-[0.9375rem] leading-snug sm:px-8 ${i === 0 ? 'lg:pl-12' : ''} ${i % 2 ? 'border-l' : ''} ${i > 1 ? 'border-t lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''}`}
            >
              <dt className="text-muted">{term}</dt>
              <dd className="mt-1">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
