// Wire: the public rebuild of the Paris Match feeds pipeline (github.com/Yeezy2277/wire).
// Be able to walk through these without the code open.
export const wire = [
  {
    slug: "wire-architecture", topic: "my-repos", kind: "repo", difficulty: "medium",
    prompt: "Walk me through Wire's architecture.",
    tags: ["wire", "architecture", "event-driven"],
    shortAnswer: "Contentful webhook → receiver (secret check, filter, Redis SET NX dedup, enqueue) → QStash → worker (verify QStash JWT, fetch published posts from the CDA, rebuild all feeds with a pure builder, sha256 each file, write only changed ones to Redis) → /feeds/* served with ETag and CDN caching. Core is framework-free behind three ports: Kv, Queue, ContentSource.",
    answer: `**The flow:**
1. **Receiver** \`/api/webhooks/contentful\`: constant-time check of \`x-webhook-secret\`, parse topic + payload with Zod, **filter** (only publish/unpublish/archive/delete, feed content types, right environment), **dedup** with \`SET NX EX 300\` on \`entryId:action:version\`, enqueue, return 200 fast.
2. **Queue**: Upstash QStash, an HTTP push queue. It POSTs the job to the worker and retries on non-2xx: **at-least-once**.
3. **Worker** \`/api/worker\`: verifies the QStash JWT (signature, issuer, URL, expiry, body hash), fetches all published posts from the Contentful Delivery API, runs the **pure builder**, hashes each file, writes only changed ones.
4. **Readers** \`/feeds/*\`: served from Redis with a strong ETag (304s) and \`s-maxage=300, stale-while-revalidate\`.

**Design choice:** \`src/core\` has no framework imports. It talks to the world through **three ports**: \`Kv\`, \`Queue\`, \`ContentSource\`. Demo mode swaps in memory/inline/sample adapters; prod uses Upstash/QStash/Contentful. Swapping QStash for Pub/Sub (what the original used) is an adapter.

> Mapping to the original at Paris Match: Cloud Run receiver → route handler; Pub/Sub → QStash; worker on Cloud Functions/GKE → route handler; GCS + CDN → Redis + Vercel edge cache.`,
    related: ["wire-why-queue", "wire-idempotency", "exp-paris-feedback-loop"],
  },
  {
    slug: "wire-why-queue", topic: "my-repos", kind: "repo", difficulty: "medium",
    prompt: "Why put a queue between the webhook and the feed generation? Why not just do the work in the webhook?",
    tags: ["wire", "queues", "trade-offs"],
    shortAnswer: "Webhooks want a fast 2xx; generation can be slow and can fail. A queue gives quick acks, retries with backoff, and isolation: a slow CDA call or a burst of publishes never times out the webhook or makes Contentful retry. Cost: more moving parts and at-least-once delivery, so the worker must be idempotent.",
    answer: `**Why:**
- **Fast ack.** Contentful expects a quick response; if the handler times out, Contentful retries, and now you have duplicate work *and* a slow path.
- **Retries with backoff.** If the CDA or the store hiccups, QStash redelivers. Without a queue, a failed run is just lost.
- **Isolation.** A burst of 50 publishes doesn't mean 50 concurrent heavy requests holding webhook connections open.

**The price:**
- More moving parts (one more service, signature verification on the worker).
- **At-least-once** delivery: the same job can arrive twice, so the worker *must* be idempotent.

**When I wouldn't:** if the work is tiny and fast (e.g. revalidating one page), do it inline; a queue would be overhead.

> Interview phrasing: "Decouple acknowledgement from processing, and pay for it with idempotency."`,
    related: ["wire-architecture", "wire-idempotency", "sd-message-queue"],
  },
  {
    slug: "wire-idempotency", topic: "my-repos", kind: "repo", difficulty: "hard",
    prompt: "How does Wire stay correct with retries, duplicate deliveries and webhook loops?",
    tags: ["wire", "idempotency", "dedup"],
    shortAnswer: "Three layers. Filter at the edge (autosaves, other types, other envs never queue). Dedup window: SET NX EX on entryId:action:version, plus QStash's dedup id. Idempotent worker: rebuild everything from current state with a deterministic builder, hash each file, write only changed bytes, so any number of runs converge to the same output.",
    answer: `**1. Filter at the edge.** Most webhook traffic is noise: autosaves fire constantly. Only publish-state changes of feed content types in the right environment get queued.

**2. Dedup window.** Key = \`entryId:action:version\`, set atomically with \`SET key NX EX 300\`. Two concurrent deliveries can't both win. A genuine republish has a **new version**, so it's never swallowed. QStash's \`Upstash-Deduplication-Id\` is a second layer.

**3. Idempotent worker.** It doesn't patch feeds incrementally. Each run:
- fetches the **current** published state,
- rebuilds every feed with a **pure, deterministic** builder (same input → same bytes; sorted with a tie-break on id),
- hashes each file (sha256) and writes **only** files whose hash changed.

So retries, out-of-order jobs and republishes that change nothing all **converge**. The demo shows it: a republish with no content change → "nothing changed, 12 files left as they were".

**The loop at Paris Match:** a sync job wrote back to Contentful, which fired the webhook that started it. These three layers are the general fix: drop self-caused events at the edge, dedup, and make writes no-ops when nothing changed.

> Bug I hit while deploying: demo sample dates were relative to each serverless instance's boot time, so a new instance produced different bytes and every rebuild looked like a full change. Fix: anchor dates to an epoch stored once in Redis. Good "a bug you found" story: determinism has to hold across instances, not just within one.

> **Bug found going live (the better story):** QStash rejected ':' in the deduplication id, so every enqueue failed. The receiver had already set its Redis dedup marker, so Contentful's retry was dropped as a "duplicate": dedup turned a transient failure into a **lost event**. The log showed it plainly (\`deduped … publish:v7\` with no worker run). Fix: sanitize ids for QStash, and **release the marker when enqueueing fails** so the retry gets through; regression tests for both. Lesson: a dedup marker must only mean "handed off successfully", so set it and enqueue as one unit, or undo it on failure.`,
    related: ["exp-paris-feedback-loop", "sd-idempotency", "wire-why-queue"],
  },
  {
    slug: "wire-security", topic: "my-repos", kind: "repo", difficulty: "medium",
    prompt: "How are Wire's endpoints protected?",
    tags: ["wire", "security", "webhooks"],
    shortAnswer: "Receiver: shared secret header compared in constant time; a live pipeline refuses to run without one. Worker: QStash JWT verified for signature (current or next key, for rotation), issuer, target URL, time window and a sha256 of the exact body. Read endpoints are public but read-only and cached. Inputs validated with Zod.",
    answer: `- **Receiver:** \`x-webhook-secret\` compared with \`timingSafeEqual\` (no timing leak). If \`WEBHOOK_SECRET\` is missing in live mode, it returns 500 rather than accept unauthenticated traffic.
- **Worker:** verifies the \`Upstash-Signature\` JWT (HS256): signature with the **current or next** signing key (so key rotation doesn't drop messages), \`iss = Upstash\`, \`sub\` = this worker's URL (a token for another endpoint can't be replayed here), \`exp\`/\`nbf\`, and \`body\` = sha256 of the raw body (tampering detected).
- **Validation:** Zod on the webhook payload and on the job.
- **Reads:** \`/feeds/*\` is public by design, read-only, served from the store, never triggers work.
- **Demo endpoint** only exists when running on sample content.

> Next step I'd add: Contentful's signed requests (HMAC of method, path, headers and body) instead of a shared header secret.`,
    related: ["wire-architecture", "cicd-secrets"],
  },
  {
    slug: "wire-scale", topic: "my-repos", kind: "repo", difficulty: "hard",
    prompt: "Wire rebuilds every feed on every event. How would that scale to a real newsroom?",
    tags: ["wire", "scaling", "system-design"],
    shortAnswer: "Fine to hundreds of posts: one CDA call and some string building. At newsroom scale: debounce bursts into one rebuild per window, rebuild only feeds the changed entry belongs to, page through the CDA, move files to object storage behind a CDN, and add a periodic full rebuild as the safety net.",
    answer: `**Today:** one CDA request (≤200 posts) and string building: milliseconds. Full rebuild is the simplest way to be correct.

**At newsroom scale (thousands of posts, publishes every minute):**
1. **Coalesce bursts:** debounce jobs per window (e.g. a 30s delay with the same dedup id), so ten quick edits → one rebuild.
2. **Targeted rebuilds:** compute which feeds an entry belongs to (its tags, partners, the main feed) and rebuild only those; keep a periodic full rebuild as a safety net against drift.
3. **Paginate the CDA** or use the Sync API for deltas.
4. **Storage:** feeds in object storage (S3/GCS/R2) behind a CDN instead of Redis values; purge the CDN path on write.
5. **Concurrency:** a lease or single consumer per feed so two workers don't race on the same file (today it's last-writer-wins on identical bytes, harmless).
6. **Observability:** event log → metrics (queue lag, rebuild time, changed files) and alerts on failed jobs.

> Shows you know the trade-off: start with the simple correct design, and know the exact steps to evolve it.`,
    related: ["wire-idempotency", "sd-scaling", "sd-cdn"],
  },
];
