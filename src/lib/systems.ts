export type SystemId = 'events' | 'limits' | 'permissions' | 'provisioning';

export interface System {
  id: SystemId;
  /** Short name, used in the index. */
  title: string;
  headline: string;
  context: string;
  contribution: string;
  considerations: string[];
  stack: string;
}

export const systems: System[] = [
  {
    id: 'events',
    title: 'Event-driven notification platform',
    headline: 'A notification platform that expects duplicates.',
    context:
      'It turns product and operational events into timely customer messages, even when the same event arrives twice.',
    contribution:
      'I designed and operated it: the event model, delivery path, deduplication, campaign workflow, and monitoring.',
    considerations: [
      'At-least-once delivery',
      'Idempotent processing',
      'Observability across stages',
    ],
    stack: 'Go, Redis, PostgreSQL, Databricks',
  },
  {
    id: 'limits',
    title: 'Usage and spending controls',
    headline: 'Spending limits that warn before they bite.',
    context:
      'Customers set a monthly limit and get a warning as their usage approaches it.',
    contribution:
      'I helped decide what shipped first, then built the backend model, public APIs, notification worker, frontend integration, and launch measurement.',
    considerations: [
      'Billing correctness',
      'Clear threshold semantics',
      'Consistent state across surfaces',
    ],
    stack: 'React, TypeScript, Go, billing systems',
  },
  {
    id: 'permissions',
    title: 'Project-scoped access control',
    headline: 'Access that stops at the project.',
    context:
      'Teams give people different levels of access to each project and environment. Anything not granted stays closed.',
    contribution:
      'I took it from customer requirements to a staged rollout: the role model, the admin interfaces, and migration tooling that preserved existing access.',
    considerations: [
      'Closed-by-default authorization',
      'Existing-access preservation',
      'Rollout and rollback controls',
    ],
    stack: 'React, TypeScript, Go, PostgreSQL',
  },
  {
    id: 'provisioning',
    title: 'External resource provisioning',
    headline: 'Databases created from a partner’s platform.',
    context:
      'Partners create, upgrade, and recover managed databases from their own product. A failed request is safe to retry.',
    contribution:
      'I owned the design and core implementation of the paid path, across identity, billing, APIs, resource ownership, and recovery.',
    considerations: [
      'Retry safety and idempotency',
      'Ownership verification',
      'Reusable partner boundaries',
    ],
    stack: 'TypeScript, Node.js, REST APIs, PostgreSQL',
  },
];
