// High-frequency System Design interview questions (frontend-leaning + fundamentals).
export const systemDesign = [
  {
    slug: "sd-approach", topic: "system-design", kind: "technical", difficulty: "medium",
    prompt: "How do you approach a system design interview?",
    tags: ["process"],
    shortAnswer: "1) Clarify requirements + scope (functional, non-functional, scale). 2) Estimate load. 3) Sketch the high-level design + API + data model. 4) Deep-dive a component. 5) Address bottlenecks (caching, scaling, failure). Drive the trade-offs out loud.",
    answer: `A repeatable frame:
1. **Clarify** — functional requirements, non-functional (latency, availability), and **scale** (users, RPS, data size). Never design before scoping.
2. **Estimate** — rough QPS, storage, bandwidth.
3. **High-level design** — boxes + arrows, the **API**, the **data model**.
4. **Deep-dive** — pick one component and detail it.
5. **Bottlenecks & trade-offs** — caching, scaling, single points of failure, consistency.

Interviewers score **communication and trade-off reasoning**, not a "correct" answer.`,
    related: ["sd-scaling", "sd-api-design"],
  },
  {
    slug: "sd-scaling", topic: "system-design", kind: "technical", difficulty: "medium",
    prompt: "Vertical vs horizontal scaling — and why stateless matters.",
    tags: ["scaling"],
    shortAnswer: "Vertical = bigger machine (simple, but a ceiling + single point of failure). Horizontal = more machines behind a load balancer (elastic, resilient). Horizontal needs STATELESS app servers so any node can handle any request — push state to a DB/cache/session store.",
    answer: `- **Vertical** — a bigger box. Easy but has a hardware ceiling and is a single point of failure.
- **Horizontal** — more boxes behind a **load balancer**. Elastic and fault-tolerant, but requires the app to be **stateless**: session/state lives in a shared store (DB, Redis), so any instance can serve any request.

Statelessness is what makes autoscaling and serverless work — the same reason I use stateless JWT sessions and a per-request DB client.`,
    related: ["sd-load-balancer", "sd-auth-scale", "depot-two-auth"],
  },
  {
    slug: "sd-load-balancer", topic: "system-design", kind: "technical", difficulty: "easy",
    prompt: "What does a load balancer do?",
    tags: ["scaling", "networking"],
    shortAnswer: "Distributes traffic across many servers (round-robin, least-connections, IP-hash), health-checks and removes dead nodes, and terminates TLS. Enables horizontal scaling and high availability — no single server is a bottleneck or SPOF.",
    answer: `A load balancer spreads incoming requests across a pool of servers via a strategy (**round-robin, least-connections, IP/consistent hash**), **health-checks** nodes and stops routing to unhealthy ones, and often **terminates TLS**.

It's the front door that makes **horizontal scaling** and **high availability** possible; pair with **sticky sessions** only if you must (better: stateless servers).`,
    related: ["sd-scaling"],
  },
  {
    slug: "sd-sql-nosql", topic: "system-design", kind: "technical", difficulty: "medium",
    prompt: "SQL vs NoSQL — how do you choose?",
    tags: ["database"],
    shortAnswer: "SQL: relational, strong consistency, joins, transactions (ACID) — great for structured, related data. NoSQL: flexible schema, horizontal scale, denormalized for specific access patterns (document/key-value/wide-column/graph). Choose by data shape + access patterns + consistency needs.",
    answer: `- **SQL** (Postgres/MySQL) — relations, **joins**, **transactions (ACID)**, strong consistency; the default for structured, interrelated data.
- **NoSQL** — trades joins/schema for **horizontal scale** and shape-specific access: document (Mongo), key-value (Redis/Dynamo), wide-column (Cassandra), graph (Neo4j).

Choose by **access patterns** and consistency needs, not hype. Modern Postgres (JSONB, partitioning) covers a lot of "NoSQL" use cases — which is why Depot uses Postgres with a JSONB body.`,
    related: ["sd-indexing", "depot-lazy-db"],
  },
  {
    slug: "sd-indexing", topic: "system-design", kind: "technical", difficulty: "medium",
    prompt: "What is a database index and its trade-off?",
    tags: ["database", "performance"],
    shortAnswer: "A secondary data structure (usually a B-tree) that makes lookups/sorts on a column fast (O(log n) vs full scan). Cost: extra storage and slower writes (every insert/update maintains the index). Index the columns you filter/sort/join on — not everything.",
    answer: `An index (typically a **B-tree**) lets the DB find rows by a column without scanning the whole table — turning \`O(n)\` into \`O(log n)\`.

Trade-off: **writes get slower** and you use more storage, because every insert/update must maintain the index. So index columns used in \`WHERE\`/\`ORDER BY\`/\`JOIN\`, use **composite** indexes for multi-column filters, and don't over-index. (Depot indexes \`(collection_id, status)\` for the delivery query.)`,
    related: ["sd-sql-nosql"],
  },
  {
    slug: "sd-replication-sharding", topic: "system-design", kind: "technical", difficulty: "hard",
    prompt: "Replication vs sharding.",
    tags: ["database", "scaling"],
    shortAnswer: "Replication = copies of the same data (a primary for writes + read replicas) → read scale + availability, but replica lag (eventual consistency on reads). Sharding = split data across nodes by a key → write/storage scale, but cross-shard queries and rebalancing are hard.",
    answer: `- **Replication** — multiple copies: a **primary** takes writes, **replicas** serve reads. Scales **reads** and adds failover, but replicas can **lag** (stale reads).
- **Sharding (partitioning)** — split the dataset across nodes by a **shard key**. Scales **writes/storage**, but cross-shard joins/transactions are painful and a bad key causes **hotspots**; rebalancing is hard.

Usually add replication first; shard only when a single primary can't hold the write/storage load.`,
    related: ["sd-scaling", "sd-consistency"],
  },
  {
    slug: "sd-cap", topic: "system-design", kind: "technical", difficulty: "hard",
    prompt: "Explain the CAP theorem.",
    tags: ["distributed"],
    shortAnswer: "In a network partition you must choose Consistency OR Availability (you can't have both). CP systems reject requests to stay consistent; AP systems stay up but may serve stale data. Partition tolerance isn't optional in a distributed system — so it's really C vs A during a partition.",
    answer: `Under a **network partition**, a distributed system can guarantee either:
- **Consistency** — every read sees the latest write (reject/block otherwise) → **CP**, or
- **Availability** — every request gets a response, possibly **stale** → **AP**.

Partitions **will** happen, so the real choice is **C vs A during a partition**. Most real systems tune per-operation (e.g. strong for payments, eventual for feeds). Related: PACELC adds latency-vs-consistency when there's *no* partition.`,
    related: ["sd-consistency", "sd-replication-sharding"],
  },
  {
    slug: "sd-consistency", topic: "system-design", kind: "technical", difficulty: "medium",
    prompt: "Strong vs eventual consistency.",
    tags: ["distributed"],
    shortAnswer: "Strong: a read always reflects the latest write (simpler to reason about, costs latency/availability). Eventual: replicas converge over time; reads may be briefly stale (higher availability/throughput). Pick per use-case — money = strong, likes/feed = eventual.",
    answer: `- **Strong** — after a write completes, all reads see it. Easiest mental model; costs coordination (latency) and availability under partition.
- **Eventual** — replicas **converge** over time; reads can be briefly **stale**. Scales and stays available, but the app must tolerate staleness.

Choose by consequence: financial balance → strong; like counts, feeds, caches → eventual is fine. (My ISR + webhook setup is deliberately eventual with a fast-invalidation path.)`,
    related: ["sd-cap", "sd-cache-invalidation"],
  },
  {
    slug: "sd-message-queue", topic: "system-design", kind: "technical", difficulty: "medium",
    prompt: "Why use a message queue?",
    tags: ["async", "architecture"],
    shortAnswer: "To decouple producers from consumers and process work asynchronously: absorb spikes (buffer), retry failures, smooth load, and scale consumers independently. E.g. accept a request fast, enqueue heavy work (email, image processing), respond immediately.",
    answer: `A queue (SQS/RabbitMQ/Kafka) sits between producer and consumer to enable **async processing**:
- **Decoupling** — services don't call each other synchronously.
- **Buffering** — absorb traffic spikes; consumers work at their own pace.
- **Reliability** — retries, dead-letter queues for poison messages.
- **Independent scaling** of workers.

Pattern: API accepts a request, **enqueues** the heavy job (email, thumbnailing, webhooks), and returns immediately. Design consumers to be **idempotent** (messages can redeliver).`,
    related: ["sd-idempotency"],
  },
  {
    slug: "sd-idempotency", topic: "system-design", kind: "technical", difficulty: "medium",
    prompt: "What is idempotency and why does it matter?",
    tags: ["reliability", "api"],
    shortAnswer: "An operation is idempotent if doing it multiple times = doing it once. Critical because networks retry (queues, clients, load balancers). Use idempotency keys for payments/creates, and make webhook/queue handlers safe to replay.",
    answer: `**Idempotent** = repeating the request has the **same effect as doing it once**. GET/PUT/DELETE are naturally idempotent; POST usually isn't.

It matters because **retries are everywhere** (client timeouts, queues redelivering, load balancers). Techniques:
- **Idempotency keys** — client sends a unique key; server dedupes (payments, order creation).
- **Upserts** / \`ON CONFLICT DO NOTHING\` — my seed scripts use this so re-running is safe.
- Design webhook/queue consumers to tolerate **replay**.`,
    related: ["sd-message-queue", "lumen-isr-webhook"],
  },
  {
    slug: "sd-api-design", topic: "system-design", kind: "technical", difficulty: "medium",
    prompt: "What makes a good REST API? (pagination, versioning, errors)",
    tags: ["api", "rest"],
    shortAnswer: "Resource-oriented URLs + correct HTTP verbs/status codes, a consistent response/error envelope, cursor pagination for large lists, versioning (/v1), idempotent writes where possible, and auth + rate limiting. Predictability beats cleverness.",
    answer: `Principles:
- **Resource URLs + verbs**: \`GET /articles\`, \`POST /articles\`, \`PATCH /articles/:id\`; use correct **status codes**.
- **Consistent envelope** for success and errors (\`{ data }\` / \`{ error: { message, code } }\` — exactly what Depot does).
- **Pagination** — **cursor-based** for large/changing lists (offset drifts as data changes).
- **Versioning** — \`/v1\` so you can evolve without breaking clients.
- **Idempotency, auth, rate limiting** on writes/public endpoints.

Depot's delivery API applies all of these (\`/api/v1/:collection?limit&offset\`, token auth, per-token CORS, rate limit).`,
    related: ["sd-rate-limit", "depot-cors", "sd-idempotency"],
  },
  {
    slug: "sd-auth-scale", topic: "system-design", kind: "technical", difficulty: "medium",
    prompt: "Sessions vs JWTs at scale — trade-offs.",
    tags: ["auth", "scaling"],
    shortAnswer: "Server sessions: easy to revoke, but need a shared session store (sticky/central) — stateful. JWTs: stateless, self-contained, no lookup — great for horizontal scale, but hard to revoke before expiry. Mitigate with short TTL + refresh tokens / a denylist.",
    answer: `- **Server sessions** — a session id cookie + server-side store. **Easy revocation**, but the store must be shared across instances (stateful) — Redis/central DB.
- **JWTs** — signed, **self-contained** claims; **stateless** (no lookup), ideal for horizontal scale and microservices. Downside: **can't revoke** before expiry.

Mitigate JWT revocation with **short TTLs + refresh tokens**, or a small **denylist**. (Depot uses stateless JWT sessions for admin + hashed tokens for delivery — right tool per surface.)`,
    related: ["sd-scaling", "depot-two-auth"],
  },
  {
    slug: "sd-cdn", topic: "system-design", kind: "technical", difficulty: "easy",
    prompt: "What is a CDN and what belongs on it?",
    tags: ["caching", "performance"],
    shortAnswer: "A geographically distributed cache of edge servers close to users. Serve static assets (JS/CSS/images), and cacheable HTML (SSG/ISR) from the edge → lower latency, less origin load. Cache-Control + purge/revalidation control freshness.",
    answer: `A **CDN** caches content on **edge servers near users**, cutting latency and offloading the origin.

Put on it: static assets (JS/CSS/fonts/images), and **cacheable HTML** (static generation / ISR). Control it with **\`Cache-Control\`** headers, and invalidate via **purge** or on-demand **revalidation** (my Lumen ISR + Contentful webhook is exactly this at the framework level). Dynamic, per-user content bypasses or uses short/edge caching.`,
    related: ["sd-cache-invalidation", "sd-realtime"],
  },
  {
    slug: "sd-realtime", topic: "system-design", kind: "technical", difficulty: "medium",
    prompt: "WebSockets vs SSE vs polling — how do you push real-time updates?",
    tags: ["realtime", "networking"],
    shortAnswer: "Polling: client asks repeatedly (simple, wasteful). Long-polling: hold the request until data. SSE: server→client stream over HTTP (one-way, auto-reconnect, simple). WebSockets: full-duplex, low-latency (chat, games, live cursors). Pick by directionality + scale.",
    answer: `- **Polling** — client re-requests on an interval; simple but wasteful and laggy.
- **SSE (Server-Sent Events)** — a one-way server→client stream over plain HTTP; auto-reconnect, easy to scale, great for notifications/feeds.
- **WebSockets** — **full-duplex**, low-latency; needed for chat, multiplayer, live collaboration. Costs stateful connections (sticky/scaling considerations).

Choose by **direction** (one-way → SSE) and **latency/interactivity** (bidirectional → WS). At EvionRP I built real-time systems (economy, messaging, maps) on a live game client; Pulse demonstrates the client rendering side (canvas + rAF).`,
    related: ["sd-scaling", "pulse-decoupled"],
  },
];
