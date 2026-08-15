export type SystemId = 'events' | 'limits' | 'permissions' | 'provisioning';

export interface System {
  id: SystemId;
  headline: string;
  /** What was at stake, and what made it hard. */
  problem: string;
  owned: string;
  /** The calls that shaped the design: [decision, reason]. */
  decisions: [string, string][];
  stack: string;
}

export const systems: System[] = [
  {
    id: 'events',
    headline: 'Notifications that hold up when events repeat',
    problem:
      'Customers need to hear about what happens in their product and their account. But the same event can arrive twice, providers fail, and campaigns change. None of that should reach the inbox.',
    owned:
      'I designed and operated the platform: the event model, delivery path, deduplication, campaign workflow, and monitoring.',
    decisions: [
      [
        'Expect duplicates',
        'Delivery is at least once, so every handler is safe to run twice. A repeated event is routine, not an incident.',
      ],
      [
        'Make every stage visible',
        'You can see where a message was accepted, matched, queued, delivered, or failed, then recover it from there.',
      ],
      [
        'Solve reliability once',
        'Retries, deduplication, and monitoring live in the shared path. Every new campaign inherits them.',
      ],
    ],
    stack: 'Go, Redis, PostgreSQL, Databricks',
  },
  {
    id: 'limits',
    headline: 'Spending limits that speak up before the bill does',
    problem:
      'With usage-based pricing, the worst way to learn what you spent is the invoice. Customers set a monthly limit and get a warning while there is still time to act.',
    owned:
      'I helped decide what shipped first, then built the backend model, public APIs, notification worker, frontend integration, and launch measurement.',
    decisions: [
      [
        'Correct before clever',
        'A warning that disagrees with the bill costs more trust than no warning at all.',
      ],
      [
        'One meaning per threshold',
        'The API, the worker, and the interface share a single definition of “close to the limit”.',
      ],
    ],
    stack: 'React, TypeScript, Go, billing systems',
  },
  {
    id: 'permissions',
    headline: 'Tighter access, without locking anyone out',
    problem:
      'Teams wanted to control who can do what in each project and environment. The model was half the job. The other half was moving existing customers onto it with their access intact.',
    owned:
      'I took it from customer requirements to a staged rollout: the role model, the admin interfaces, and the migration tooling.',
    decisions: [
      [
        'Closed by default',
        'If access was not granted, it is denied. A gap in the rules fails safe.',
      ],
      [
        'Carry existing access over',
        'Migration tooling kept what people already had, so the new model did not arrive as an outage.',
      ],
      [
        'Keep a way back',
        'The rollout went out in stages, with controls to roll it back.',
      ],
    ],
    stack: 'React, TypeScript, Go, PostgreSQL',
  },
  {
    id: 'provisioning',
    headline: 'Partner databases that are safe to retry',
    problem:
      'Partners create, upgrade, and recover managed databases from inside their own product. One request crosses identity, billing, and ownership, and it can fail between any two of them.',
    owned:
      'I owned the design and core implementation of the paid path, across identity, billing, APIs, resource ownership, and recovery.',
    decisions: [
      [
        'Retries resume, never repeat',
        'A second attempt picks up where the first one stopped. It does not create a second database.',
      ],
      [
        'Prove ownership first',
        'The system verifies who a resource belongs to before anything about it changes.',
      ],
      [
        'Build for the next partner',
        'The boundary is reusable, not shaped around a single integration.',
      ],
    ],
    stack: 'TypeScript, Node.js, REST APIs, PostgreSQL',
  },
];
