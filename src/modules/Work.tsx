import SystemSection from '@/components/SystemSection';
import TechnicalCaseStudy from '@/components/TechnicalCaseStudy';
import { systems } from '@/lib/systems';

export default function Work() {
  const [events, ...rest] = systems;
  return (
    <section id="systems">
      <div className="border-b">
        <div className="frame pad py-20 sm:py-28">
          <h2 className="statement max-w-[26em]">
            <strong>Four systems I helped build at Neon.</strong> Each has a
            small demo that shows the hard part. They are simplified: the idea
            is real, the internals are not.
          </h2>
        </div>
      </div>
      <SystemSection system={events} />
      <TechnicalCaseStudy />
      {rest.map((system) => (
        <SystemSection key={system.id} system={system} />
      ))}
    </section>
  );
}
