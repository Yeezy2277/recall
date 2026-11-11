// Podium: multi-tenant promo back office (github.com/Yeezy2277/podium).
// The public project that mirrors Anakatech patterns in a neutral domain.
export const podium = [
  {
    slug: "podium-overview", topic: "my-repos", kind: "repo", difficulty: "medium",
    prompt: "Walk me through Podium.",
    tags: ["podium", "nestjs", "prisma", "architecture"],
    shortAnswer: "A multi-tenant back office for e-commerce leaderboard promotions. Monorepo: NestJS + Prisma API, React/MUI admin, and a shared package with Zod schemas, time-zone and money helpers used by both. Pure domain rules (access, lifecycle) are unit-tested without a DB; Nest is the delivery layer. Deployed as one Vercel project: static admin plus Nest as a function on /api, Neon Postgres.",
    answer: `**Domain:** a retailer (tenant) runs "top N spenders win prizes" campaigns across its brands (stores).

**Layout:**
- \`packages/shared\`: Zod \`CampaignInput\` (same validation in the form and the API), \`localToUtc\`/\`utcToLocal\` (Intl only), money in minor units.
- \`apps/api\`: NestJS + Prisma. \`src/domain\` holds **pure** rules (access, lifecycle) with unit tests; services orchestrate Prisma and the scheduler; a global filter maps domain errors to 400/403/404/409.
- \`apps/admin\`: React + MUI DataGrid (server-side paging/sorting), TanStack Query, demo "sign in as" for four roles.

**Deploy:** one Vercel project: the admin is static, \`/api/*\` rewrites to a function that boots Nest once per instance. Neon Postgres, Prisma migrations, CI with a Postgres service container.

> Why it exists: it's the public, NDA-free version of what I do at Anakatech: multi-tenant scoping, scheduled lifecycles, admin time zones, minor units, normalized prizes, reports without N+1.`,
    related: ["podium-access", "podium-lifecycle", "podium-timezones", "exp-anakatech"],
  },
  {
    slug: "podium-access", topic: "my-repos", kind: "repo", difficulty: "medium",
    prompt: "How does Podium enforce multi-tenant access?",
    tags: ["podium", "security", "multi-tenant"],
    shortAnswer: "A guard resolves every request into an Actor (tenant, role, concrete brand ids). Every read starts from visibleTo(actor). A brand manager sees a campaign touching any of their brands but edits only if it touches nothing else. Viewers are refused by the API. Another tenant's id is a 404, not a 403, so ids don't leak.",
    answer: `- **Actor resolution, once per request:** a guard verifies the signed token and loads the user. For an OWNER \`brandIds\` = every brand of the tenant; otherwise only assigned brands. Controllers get \`@CurrentActor()\`, never raw user ids.
- **Reads:** every query starts from \`visibleTo(actor)\`: \`tenantId\` plus, for non-owners, \`brands: { some: { brandId: { in: actor.brandIds } } }\`.
- **Writes:** \`assertCanEditCampaign\`: viewers refused; a brand manager may edit only if **all** campaign brands are theirs. Seeing ≠ editing: one store's manager shouldn't change a promo running in a store they don't run.
- **Cross-tenant:** \`findFirst\` with the visibility filter → not found → **404**, the same as a nonexistent id, so the API never confirms another tenant's ids exist.
- **Defense in depth:** the UI hides buttons, but every rule is enforced server-side and covered by tests; I verified on production that a viewer gets 403, a manager 403 on a shared campaign, another tenant 404.`,
    related: ["podium-overview", "exp-anakatech"],
  },
  {
    slug: "podium-lifecycle", topic: "my-repos", kind: "repo", difficulty: "hard",
    prompt: "How do Podium campaigns start and end on time, safely?",
    tags: ["podium", "scheduling", "idempotency", "concurrency"],
    shortAnswer: "One pending delayed message (QStash Not-Before) per campaign for its next transition; when it fires it applies the transition and queues the next. Each task carries the campaign's scheduleVersion, bumped on any schedule edit, so obsolete tasks become no-ops. The update is conditional on status + scheduleVersion, so duplicate deliveries apply once. Early deliveries re-queue; a daily sweep is the safety net.",
    answer: `**States:** DRAFT → SCHEDULED → LIVE → ENDED, or CANCELLED.

**Scheduling:** \`nextTransition(c)\` returns the single next step. Scheduling queues **one** delayed QStash message for it; when that message fires, the handler applies the transition and queues the following one. Never a backlog of timers to reconcile (the same idea as a Redis task scheduler keyed per entity).

**Delivery is at-least-once, possibly late, early or obsolete.** \`decideTask\`:
- \`task.scheduleVersion !== campaign.scheduleVersion\` → **stale** (the campaign was edited after queuing). Without this, an extended campaign could be ended at its old end time.
- campaign isn't awaiting that transition → stale (already applied: a duplicate is harmless).
- too early (clock skew) → re-queue just after the real time (different dedup id, so QStash doesn't swallow it).
- else apply, with \`UPDATE … WHERE status = ? AND scheduleVersion = ?\`: two concurrent deliveries → at most one wins.

**Rules by state:** start in the past is refused; brands, prizes and min order **lock 1 hour before start** and while live; a live campaign may only be renamed or have its end moved. Optimistic locking (\`version\`) catches two admins editing at once → 409.

**Safety net:** a daily cron sweep applies anything overdue (even SCHEDULED → LIVE → ENDED in one pass).`,
    related: ["podium-overview", "wire-idempotency", "sd-idempotency"],
  },
  {
    slug: "podium-timezones", topic: "my-repos", kind: "repo", difficulty: "medium",
    prompt: "How does Podium handle time zones and money?",
    tags: ["podium", "time-zones", "money"],
    shortAnswer: "Each admin has a time zone. They type wall-clock times; the API converts to UTC exactly once (Intl-based, DST-aware, tested); every screen renders back in the viewer's zone. Money is integer minor units + ISO currency, parsed from decimal strings; campaigns can't mix currencies; prizes are one row per place, validated as a gapless 1..N sequence.",
    answer: `**Time:** the form sends \`startsAtLocal\` + \`timeZone\`. \`localToUtc\` uses \`Intl.DateTimeFormat\` offsets with a second pass to handle DST. Storage and queries are UTC; display formats in the **viewer's** zone. An owner in New York and a manager in São Paulo see the same instant on their own clocks. Verified: saving a campaign and reopening it shows exactly the time typed (no drift).

**Money:** \`parseMoney("19.99","USD") = 1999\` from the string, never \`19.99 * 100\`. Currency precision from Intl (JPY 0, USD 2, KWD 3). A campaign spanning USD and JPY brands is refused (form and API), because a prize amount would be meaningless.

**Prizes:** one row per place, \`@@unique([campaignId, place])\`; Zod requires places 1..N without gaps. A normalized model instead of a packed string, the same change I made at Anakatech.

> Same story as the Brazilian time-zone work at Anakatech: store UTC, convert at the edges, one source of truth for "whose clock".`,
    related: ["exp-anakatech-brazil-tz", "exp-anakatech-prize-migration", "podium-overview"],
  },
  {
    slug: "podium-leaderboard", topic: "my-repos", kind: "repo", difficulty: "medium",
    prompt: "How is Podium's leaderboard computed, and why that way?",
    tags: ["podium", "sql", "performance"],
    shortAnswer: "One aggregate query in Postgres: orders joined to the campaign's brands, filtered by window and minimum order, grouped by customer, ranked with RANK() OVER (ORDER BY score DESC), paginated with LIMIT/OFFSET; a separate COUNT(DISTINCT) for the total. Ties share a place. No loading orders into memory, no N+1.",
    answer: `\`\`\`sql
SELECT o."customerId", cu."displayName",
       SUM(o."amountMinor") AS score, COUNT(*) AS orders,
       RANK() OVER (ORDER BY SUM(o."amountMinor") DESC) AS rank
FROM "Order" o
JOIN "CampaignBrand" cb ON cb."brandId" = o."brandId" AND cb."campaignId" = $1
JOIN "Customer" cu ON cu.id = o."customerId"
WHERE o."placedAt" >= $start AND o."placedAt" < $end AND o."amountMinor" >= $min
GROUP BY o."customerId", cu."displayName"
ORDER BY score DESC, o."customerId"
LIMIT $n OFFSET $m
\`\`\`
- Ranking where the data is; the app never loads orders.
- \`RANK()\` gives ties the same place; prizes attach by rank.
- Deterministic tie-break (\`customerId\`) keeps pagination stable.
- Indexes: \`Order(brandId, placedAt)\`, \`CampaignBrand(brandId)\`.
- Written with Prisma's tagged \`$queryRaw\`: parameters are bound, no string concatenation.

**At scale:** a materialized score table updated per order (or a Redis sorted set) and keyset pagination instead of OFFSET.`,
    related: ["sd-indexing", "podium-overview"],
  },
  {
    slug: "podium-bugs", topic: "my-repos", kind: "repo", difficulty: "easy",
    prompt: "What went wrong while building Podium?",
    tags: ["podium", "debugging", "story"],
    shortAnswer: "Two quick ones: (1) after signing in the admin bounced back to /login because the route's session check was evaluated once when App rendered, not when the route rendered; fixed with a RequireSession component. (2) In production demo sign-in was 403: I added a /api/health endpoint reporting flags (booleans only) and saw the env var simply wasn't in the running deployment yet; also made flag parsing tolerant of quotes and whitespace.",
    answer: `1. **Login redirect loop.** \`<Route element={session.get() ? <Shell/> : <Navigate/>}/>\` was evaluated when \`App\` rendered. After sign-in the token existed, but \`App\` hadn't re-rendered, so the stale element redirected back. Fix: a \`RequireSession\` component that reads the session **when the route renders**. Lesson: route elements are values captured at render time.
2. **"Works locally, 403 in prod."** Rather than guess, I added \`GET /api/health\` (db reachability and latency, which modes are on, flags only, never values). It showed the variable wasn't visible to the running deployment (the redeploy hadn't finished). I also made boolean env parsing tolerant (\`"true"\`, \` true \`, \`1\`), because dashboards make quoted values easy.

> Good answer to "how do you debug production issues": make the system tell you its state, safely, instead of guessing.`,
    related: ["beh-stuck", "podium-overview"],
  },
];
