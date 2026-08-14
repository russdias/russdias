'use client';

import { useEffect, useRef } from 'react';

export default function CursorPattern() {
  const frame = useRef<number | null>(null);
  const point = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) return;

    const root = document.documentElement;

    const paint = () => {
      root.style.setProperty('--cursor-x', `${point.current.x}px`);
      root.style.setProperty('--cursor-y', `${point.current.y}px`);
      root.style.setProperty('--cursor-pattern-opacity', '1');
      frame.current = null;
    };

    const onPointerMove = (event: PointerEvent) => {
      point.current = { x: event.clientX, y: event.clientY };
      if (frame.current === null) frame.current = window.requestAnimationFrame(paint);
    };

    const onPointerLeave = () => root.style.setProperty('--cursor-pattern-opacity', '0');

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onPointerLeave);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.documentElement.removeEventListener('mouseleave', onPointerLeave);
      if (frame.current !== null) window.cancelAnimationFrame(frame.current);
      root.style.removeProperty('--cursor-pattern-opacity');
    };
  }, []);

  return <div className="cursor-pattern" aria-hidden="true"/>;
}
