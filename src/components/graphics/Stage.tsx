'use client';

import { useEffect, useRef } from 'react';
import type { SceneId } from './scenes';

/**
 * A 3D graphic. The renderer loads only when the graphic is about to scroll
 * into view and is released once it is far away, so few run at any time.
 */
export default function Stage({
  scene,
  label,
  className = '',
}: {
  scene: SceneId;
  label?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    let near = false;
    let unmount: (() => void) | null = null;

    const views = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        if (!near) {
          unmount?.();
          unmount = null;
          return;
        }
        import('./engine')
          .then(({ mountStage }) => {
            if (near && !unmount) unmount = mountStage(host, scene);
          })
          // Without WebGL the page simply keeps its black background.
          .catch(() => {});
      },
      { rootMargin: '400px 0px' },
    );
    views.observe(host);
    return () => {
      near = false;
      views.disconnect();
      unmount?.();
    };
  }, [scene]);

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      {...(label
        ? { role: 'img', 'aria-label': label }
        : { 'aria-hidden': true })}
    />
  );
}
