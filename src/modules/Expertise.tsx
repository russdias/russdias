import Stage from '@/components/graphics/Stage';
import type { SceneId } from '@/components/graphics/scenes';

const principles: { scene: SceneId; title: string; copy: string }[] = [
  {
    scene: 'graph',
    title: 'I start with the model',
    copy: 'Before picking components or endpoints, I work out the entities, states, and failure modes. A clear model makes the code simpler.',
  },
  {
    scene: 'layers',
    title: 'I work on both sides of the API',
    copy: 'Interface decisions get easier when you can see the constraints of the service behind them. It works the other way too.',
  },
  {
    scene: 'rollout',
    title: 'I plan the rollout with the feature',
    copy: 'Migrations, monitoring, rollback, and ownership are part of the design. Shipping safely matters as much as finishing the code.',
  },
  {
    scene: 'signals',
    title: 'I keep going after launch',
    copy: 'I instrument funnels, watch reliability, and use what production shows to decide what to improve next.',
  },
];

export default function Expertise() {
  return (
    <section id="approach" className="border-b">
      <div className="frame">
        <h2 className="statement pad max-w-[28em] py-20 sm:py-28">
          <strong>How I work.</strong> Four habits I rely on when a problem is
          ambiguous or crosses several layers of the stack.
        </h2>
        <div className="grid md:grid-cols-2">
          {principles.map((principle, i) => (
            <article
              key={principle.title}
              className={`border-t ${i % 2 ? 'md:border-l' : ''}`}
            >
              <Stage scene={principle.scene} className="h-64 sm:h-80" />
              <div className="pad pb-10 sm:pb-14">
                <h3 className="title">{principle.title}</h3>
                <p className="mt-3 max-w-[34em] text-muted">{principle.copy}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
