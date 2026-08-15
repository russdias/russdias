'use client';

import { useState, type CSSProperties } from 'react';
import { Demo, useAutoplay } from './Demo';

interface Receipt {
  key: number;
  event: number;
  duplicate: boolean;
}

const seed: Receipt[] = [
  { key: 1, event: 1, duplicate: false },
  { key: 2, event: 2, duplicate: false },
  { key: 3, event: 2, duplicate: true },
];
const VISIBLE = 5;

export default function EventsModel() {
  const [receipts, setReceipts] = useState(seed);

  const add = (duplicate: boolean) =>
    setReceipts((all) => {
      const last = all[all.length - 1];
      const event = duplicate ? last.event : last.event + 1;
      return [...all, { key: last.key + 1, event, duplicate }];
    });

  // Every third receipt repeats the one before it.
  const auto = useAutoplay(() => add(receipts.length % 3 === 2), 1500);
  const send = (duplicate: boolean) => {
    auto.stop();
    add(duplicate);
  };

  const delivered = receipts.filter((r) => !r.duplicate).length;

  return (
    <Demo
      auto={auto}
      hint="Send the same event twice and see what happens."
      status={`${receipts.length} received, ${delivered} delivered.`}
      controls={
        <>
          <button
            type="button"
            className="btn btn-solid"
            onClick={() => send(false)}
          >
            Send an event
          </button>
          <button
            type="button"
            className="btn btn-line"
            onClick={() => send(true)}
          >
            Repeat the last one
          </button>
        </>
      }
    >
      <div className="grid grid-cols-[4.5rem_1fr_5.5rem] gap-x-4 text-sm text-muted">
        <span>Received</span>
        <span className="pl-[60%]">
          <span className="inline-block -translate-x-1/2 whitespace-nowrap">
            Seen before?
          </span>
        </span>
        <span>Outcome</span>
      </div>
      <ol className="mt-3" style={{ height: `${VISIBLE * 3}rem` }}>
        {receipts.slice(-VISIBLE).map((r) => (
          <li
            key={r.key}
            className="grid h-12 grid-cols-[4.5rem_1fr_5.5rem] items-center gap-x-4 text-[0.9375rem]"
          >
            <span>Event {r.event}</span>
            <span className="relative h-full">
              <span className="absolute inset-x-0 top-1/2 h-px bg-rule" />
              <span className="absolute inset-y-0 left-[60%] w-px bg-ink" />
              <span
                className={`event-dot absolute top-1/2 h-4 w-4 -translate-y-1/2 rounded-full ${r.duplicate ? 'border-2 border-muted bg-raised' : 'bg-green'}`}
                style={
                  {
                    '--stop': r.duplicate
                      ? 'calc(60% - 1.5rem)'
                      : 'calc(100% - 1rem)',
                  } as CSSProperties
                }
              />
            </span>
            <span
              className={`event-result ${r.duplicate ? 'text-muted' : 'text-green'}`}
            >
              {r.duplicate ? 'Dropped' : 'Delivered'}
            </span>
          </li>
        ))}
      </ol>
    </Demo>
  );
}
