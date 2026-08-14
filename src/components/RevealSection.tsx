'use client';

import { useEffect, useRef, type ReactNode } from 'react';

export default function RevealSection({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    document.documentElement.classList.add('motion-ready');

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        element.classList.add('is-visible');
        observer.disconnect();
      }
    }, { threshold: .08, rootMargin: '0px 0px -6% 0px' });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref} className="reveal-section">{children}</div>;
}
