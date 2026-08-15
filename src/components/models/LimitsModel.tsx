'use client';

import { useState } from 'react';
import { Demo, useAutoplay } from './Demo';

const MAX = 2000;
const BARS = 50;
const euro = (n: number) => `€${n.toLocaleString('en-US')}`;
const fromRight = (n: number) => ({ right: `${100 - (n / MAX) * 100}%` });

export default function LimitsModel() {
  const [limit, setLimit] = useState(1400);
  const [usage, setUsage] = useState(860);
  const warning = limit * 0.8;

  // Usage climbs past the limit, holds briefly, then a new month begins.
  const auto = useAutoplay(
    () => setUsage((u) => (u >= limit + 240 ? 0 : u + 20)),
    110,
  );

  const [status, tone] =
    usage >= limit
      ? ['The limit is reached.', 'bg-red']
      : usage >= warning
        ? ['The 80% warning goes out.', 'bg-amber']
        : ['No warning yet.', 'bg-green'];

  return (
    <Demo
      auto={auto}
      hint="Drag usage towards the limit."
      status={`${Math.round((usage / limit) * 100)}% used. ${status}`}
    >
      <div className="relative py-8 text-sm" aria-hidden="true">
        <div className="flex h-28 gap-[3px] sm:gap-1">
          {Array.from({ length: BARS }, (_, i) => (
            <span
              key={i}
              className={`flex-1 transition-colors duration-150 ${i < (usage / MAX) * BARS ? tone : 'bg-rule'}`}
            />
          ))}
        </div>
        <div
          className="absolute bottom-8 top-0 border-r border-ink pr-2 leading-none"
          style={fromRight(limit)}
        >
          Limit
        </div>
        <div
          className="absolute bottom-0 top-8 flex items-end whitespace-nowrap border-r border-dashed border-ink pr-2 leading-none text-muted"
          style={fromRight(warning)}
        >
          Warning
        </div>
      </div>
      <div className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
        <label className="block text-[0.9375rem]">
          <span className="flex justify-between">
            <span className="text-muted">Usage this month</span>
            <span className="font-mono">{euro(usage)}</span>
          </span>
          <input
            type="range"
            className="slider"
            min={0}
            max={MAX}
            step={20}
            value={usage}
            aria-valuetext={euro(usage)}
            onChange={(e) => {
              auto.stop();
              setUsage(Number(e.target.value));
            }}
          />
        </label>
        <label className="block text-[0.9375rem]">
          <span className="flex justify-between">
            <span className="text-muted">Spending limit</span>
            <span className="font-mono">{euro(limit)}</span>
          </span>
          <input
            type="range"
            className="slider"
            min={600}
            max={MAX}
            step={50}
            value={limit}
            aria-valuetext={euro(limit)}
            onChange={(e) => {
              auto.stop();
              setLimit(Number(e.target.value));
            }}
          />
        </label>
      </div>
    </Demo>
  );
}
