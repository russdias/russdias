import Stage from '@/components/graphics/Stage';

const boundaries = [
  {
    title: 'Capture the event',
    copy: 'An event says what happened, not how to send a message about it.',
  },
  {
    title: 'Drop the repeats',
    copy: 'Events will arrive twice. Deduplication makes that normal, not an incident.',
  },
  {
    title: 'Match the campaign',
    copy: 'Each event is matched to what we want to say before any channel gets involved.',
  },
  {
    title: 'Deliver and record',
    copy: 'Every stage leaves enough of a trail to trace a failure and recover the work.',
  },
];

const decisions = [
  [
    'At-least-once delivery',
    'I accepted that events can repeat, and made every handler safe to run twice.',
  ],
  [
    'Stage-level observability',
    'You can see where each message was accepted, matched, queued, delivered, or failed.',
  ],
  [
    'Shared infrastructure',
    'Reliability lives in the platform, not in each campaign.',
  ],
];

export default function TechnicalCaseStudy() {
  return (
    <article className="border-b">
      <div className="frame">
        <h3 className="statement pad max-w-[30em] py-14 sm:py-20">
          <strong>Inside the notification platform.</strong> Sending a message
          looks simple. Underneath, events repeat, providers fail, campaigns
          change, and someone still has to explain what happened.
        </h3>
        <Stage
          scene="fibres"
          label="Events stream in from the left as light. Repeats burn out at a gate, and the rest are sorted into three delivery channels."
          className="h-[260px] sm:h-[460px]"
        />
        <ol className="grid border-t sm:grid-cols-2 lg:grid-cols-4">
          {boundaries.map((boundary, i) => (
            <li
              key={boundary.title}
              className={`p-5 sm:p-8 ${i > 0 ? 'border-t' : ''} ${i === 1 ? 'sm:border-t-0' : ''} ${i % 2 ? 'sm:border-l' : ''} lg:border-t-0 ${i === 2 ? 'lg:border-l' : ''}`}
            >
              <span className="font-mono text-sm text-green">{i + 1}</span>
              <h4 className="title mt-6">{boundary.title}</h4>
              <p className="mt-2 text-[0.9375rem] text-muted">
                {boundary.copy}
              </p>
            </li>
          ))}
        </ol>
        <div className="grid border-t lg:grid-cols-2">
          <p className="pad max-w-[36em] py-10 text-muted">
            Every campaign shares one delivery path, so retries, deduplication,
            and monitoring are built once instead of once per campaign.
          </p>
          <dl className="border-t lg:border-l lg:border-t-0">
            {decisions.map(([decision, rationale]) => (
              <div
                key={decision}
                className="pad grid gap-1 border-b py-5 last:border-b-0 sm:grid-cols-[12rem_1fr] sm:gap-6"
              >
                <dt>{decision}</dt>
                <dd className="text-[0.9375rem] text-muted">{rationale}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </article>
  );
}
