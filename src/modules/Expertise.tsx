'use client';

import Stage from '@/components/graphics/Stage';
import type { SceneId } from '@/components/graphics/scenes';
import { useEffect, useRef, useState } from 'react';

const principles: { scene: SceneId; title: string; copy: string }[] = [
  {
    scene: 'graph',
    title: 'I settle the model before the code',
    copy: 'What counts as a duplicate? What does a limit mean? Who owns this resource? Each system above turned on a question like that. I answer it first, along with the ways it can fail.',
  },
  {
    scene: 'layers',
    title: 'I build both sides of the API',
    copy: 'I write the service and the interface that calls it. Constraints get settled in the design, not discovered in a handoff.',
  },
  {
    scene: 'rollout',
    title: 'I design the rollout with the feature',
    copy: 'Migration, monitoring, rollback, and ownership belong in the first design. By launch day, the way out already exists.',
  },
  {
    scene: 'signals',
    title: 'I stay after launch',
    copy: 'I instrument the funnel, watch reliability, and let what happens in production decide what gets built next.',
  },
];

export default function Expertise() {
  const items = useRef<(HTMLLIElement | null)[]>([]);
  const [active, setActive] = useState(0);

  // The item crossing the middle of the screen picks the graphic beside it.
  useEffect(() => {
    const views = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting)
            setActive(items.current.indexOf(entry.target as HTMLLIElement));
        }),
      { rootMargin: '-50% 0px -50% 0px' },
    );
    items.current.forEach((item) => item && views.observe(item));
    return () => views.disconnect();
  }, []);

  const { scene } = principles[active];

  return (
    <section id="approach" className="border-b">
      <div className="frame grid lg:grid-cols-12">
        <div className="lg:col-span-5 lg:border-r">
          <h2 className="heading pad pb-10 pt-16 sm:pt-24 lg:pb-0">
            How I work
          </h2>
          <ol>
            {principles.map((principle, i) => (
              <li
                key={principle.title}
                ref={(node) => {
                  items.current[i] = node;
                }}
                className={`flex flex-col justify-center border-t transition-opacity duration-500 lg:min-h-[62vh] lg:border-t-0 ${active === i ? '' : 'lg:opacity-40'}`}
              >
                <Stage scene={principle.scene} className="h-64 lg:hidden" />
                <div className="pad py-8">
                  <h3 className="title">{principle.title}</h3>
                  <p className="mt-3 max-w-[32em] text-muted">
                    {principle.copy}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="hidden lg:col-span-7 lg:block">
          <Stage
            key={scene}
            scene={scene}
            className="!sticky top-16 h-[calc(100vh-4rem)]"
          />
        </div>
      </div>
    </section>
  );
}
