import SystemSection from '@/components/SystemSection';
import { systems } from '@/lib/systems';

export default function Work() {
  return (
    <section id="systems" className="border-b">
      <div className="frame pad py-16 sm:py-24">
        <h2 className="statement max-w-[27em]">
          <strong>Four systems from my time at Neon.</strong> Here is what made
          each one hard, what I decided, and a working model you can try to
          break. The models are simplified, not production internals.
        </h2>
      </div>
      {systems.map((system) => (
        <SystemSection key={system.id} system={system} />
      ))}
    </section>
  );
}
