import Stage from '@/components/graphics/Stage';
import { systems } from '@/lib/systems';
import Link from 'next/link';

export default function Intro() {
  return (
    <section id="about" className="relative border-b">
      <Stage scene="terrain" className="!absolute inset-0" />
      <div className="frame relative flex min-h-[calc(100svh-4rem)] flex-col justify-between lg:max-h-[60rem]">
        <div className="pad pb-[22rem] pt-16 sm:pb-[24rem] sm:pt-20">
          <h1 className="display max-w-[12ch] sm:max-w-[20ch]">
            I build the systems behind product growth.
          </h1>
          <p className="mt-7 max-w-[36em] text-lg leading-relaxed text-muted">
            I’m Russell Dias, a software engineer in Amsterdam working on Neon
            and Lakebase at Databricks. I take work from first requirements to
            production: the data model, the API, the interface, and the
            measurement after launch. Mostly in TypeScript, React, Go, and
            PostgreSQL.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="#systems" className="btn btn-solid">
              See the work
            </Link>
            <Link
              href="mailto:russ.dias@icloud.com"
              className="btn btn-line bg-black"
            >
              Email me
            </Link>
          </div>
        </div>
        <nav
          aria-label="Selected systems"
          className="grid grid-cols-2 border-t bg-black lg:grid-cols-4"
        >
          {systems.map((system, i) => (
            <Link
              key={system.id}
              href={`#${system.id}`}
              className={`p-5 text-[0.9375rem] leading-snug text-muted -outline-offset-2 transition-colors hover:bg-raised hover:text-ink sm:px-8 ${i % 2 ? 'border-l' : ''} ${i > 1 ? 'border-t lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''}`}
            >
              {system.title}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
