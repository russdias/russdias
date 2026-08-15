'use client';

import { useEffect, useRef, useState } from 'react';
import { Demo, useAutoplay } from './Demo';

const steps = ['Verify identity', 'Sync the plan', 'Create the database'];
const STEP_MS = 800;

type Phase = 'idle' | 'running' | 'dropped' | 'done';

const copy: Record<Phase, string> = {
  idle: 'Waiting for a request.',
  running: 'Working on it.',
  dropped: 'The connection dropped after step two.',
  done: 'Finished on the retry, with one database created.',
};

export default function ProvisioningModel() {
  const [complete, setComplete] = useState(0);
  const [phase, setPhase] = useState<Phase>('idle');
  const timers = useRef<number[]>([]);

  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };
  useEffect(() => clear, []);

  const after = (ms: number, fn: () => void) =>
    timers.current.push(window.setTimeout(fn, ms));

  // The first attempt always fails after step two; the retry resumes there.
  const act = () => {
    if (phase === 'running') return;
    clear();
    if (phase === 'done') {
      setComplete(0);
      setPhase('idle');
    } else if (phase === 'idle') {
      setPhase('running');
      after(50, () => setComplete(1));
      after(STEP_MS, () => setComplete(2));
      after(STEP_MS * 2, () => setPhase('dropped'));
    } else if (phase === 'dropped') {
      setPhase('running');
      after(50, () => setComplete(3));
      after(STEP_MS, () => setPhase('done'));
    }
  };

  const auto = useAutoplay(act, 2600);

  const label = {
    idle: 'Send the request',
    running: 'Sending',
    dropped: 'Retry the request',
    done: 'Start over',
  }[phase];

  return (
    <Demo
      auto={auto}
      hint="The first request always fails. Try the retry."
      status={copy[phase]}
      controls={
        <button
          type="button"
          className="btn btn-solid aria-disabled:opacity-60"
          aria-disabled={phase === 'running'}
          onClick={() => {
            auto.stop();
            act();
          }}
        >
          {label}
        </button>
      }
    >
      <ol className="flex flex-col-reverse gap-2">
        {steps.map((step, i) => {
          const done = complete > i;
          return (
            <li
              key={step}
              className="relative h-20 overflow-hidden border border-edge sm:h-24"
              style={{ width: `${100 - i * 14}%` }}
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 origin-left border-b-2 border-green bg-rule transition-transform duration-700 ease-out"
                style={{ transform: `scaleX(${done ? 1 : 0})` }}
              />
              <span
                className={`relative flex h-full items-end justify-between gap-3 p-4 font-medium leading-tight transition-colors duration-500 ${done ? 'text-ink' : 'text-muted'}`}
              >
                {step}
                {done && (
                  <span className="text-sm font-normal text-green">Done</span>
                )}
              </span>
            </li>
          );
        })}
      </ol>
    </Demo>
  );
}
