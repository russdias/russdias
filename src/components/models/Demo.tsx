'use client';

import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';

/**
 * Calls `step` every `ms` while the demo is on screen, until the visitor
 * pauses it or takes over. Starts paused for reduced motion.
 */
export function useAutoplay(step: () => void, ms: number) {
  const ref = useRef<HTMLDivElement>(null);
  const latest = useRef(step);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    latest.current = step;
  });

  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      setPlaying(true);
    if (!ref.current) return;
    const views = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.4 },
    );
    views.observe(ref.current);
    return () => views.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !visible) return;
    const id = window.setInterval(() => latest.current(), ms);
    return () => window.clearInterval(id);
  }, [playing, visible, ms]);

  return { ref, playing, setPlaying, stop: () => setPlaying(false) };
}

export function Demo({
  auto,
  hint,
  status,
  children,
  controls,
}: {
  auto: ReturnType<typeof useAutoplay>;
  hint: string;
  status: string;
  children: ReactNode;
  controls?: ReactNode;
}) {
  const Icon = auto.playing ? Pause : Play;
  return (
    <div ref={auto.ref}>
      <div className="mb-8 flex items-center justify-between gap-4">
        <p className="text-[0.9375rem] text-muted">{hint}</p>
        <button
          type="button"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-edge transition-colors hover:border-ink"
          aria-label={auto.playing ? 'Pause demo' : 'Play demo'}
          onClick={() => auto.setPlaying(!auto.playing)}
        >
          <Icon className="h-4 w-4 fill-current" aria-hidden="true" />
        </button>
      </div>
      {children}
      {/* Announce only what the visitor caused, not the autoplay. */}
      <p
        className="mt-6 min-h-[3.5rem] text-xl font-medium leading-snug tracking-tight sm:min-h-0"
        aria-live={auto.playing ? 'off' : 'polite'}
      >
        {status}
      </p>
      {controls && <div className="mt-6 flex flex-wrap gap-3">{controls}</div>}
    </div>
  );
}
