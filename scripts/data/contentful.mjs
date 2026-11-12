// Contentful: the questions partner agencies and Contentful-heavy teams ask.
// Platform limits change by plan and over time; numbers here are defaults to
// re-check in the docs before quoting them as exact.
export const contentful = [
  {
    slug: "cf-why", topic: "contentful", kind: "behavioral", difficulty: "easy",
    prompt: "Why do you want Contentful work? / Why a Contentful partner?",
    tags: ["contentful", "motivation", "positioning"],
    shortAnswer: "Because the hard part of a headless project is what sits around the CMS, and that's what I've built: a PlateJS rich-text editor shipped as a Contentful app, an event-driven feeds pipeline on webhooks, content-model migrations and editor tooling. I'm Contentful Certified, and the public rebuilds (Lumen, RTE, Toolkit, Wire) show the patterns.",
    answer: `**Pitch (30 seconds):**
> "Most teams can fetch entries into Next.js. The hard part is around the CMS: editors who need custom tooling, content models that change safely in production, and systems that react to publishing. At Paris Match I built the newsroom's rich-text editor as a Contentful app and most of the webhook-driven feeds platform. I'm Contentful Certified, and I've rebuilt those patterns in public: Lumen, the RTE, the Editorial Toolkit and Wire."

**For a partner agency, add:** "I can work on client delivery and on the custom apps and integrations that make a project stand out, and certified engineers count for your partner standing." (Partner programmes generally weigh certified staff; ask them.)

**Proof to point at:** \`rte-architecture\`, \`toolkit-locations\`, \`lumen-migrations\`, \`wire-architecture\`, \`exp-paris-feedback-loop\`.

> ⚠️ Scope honestly: the editor and the feeds platform were yours; the rest of Paris Match's Contentful platform was a team's.`,
    related: ["exp-media-client", "rte-architecture", "toolkit-locations", "wire-architecture", "cf-apps"],
  },
  {
    slug: "cf-apis", topic: "contentful", kind: "technical", difficulty: "medium",
    prompt: "Contentful has several APIs. Which do you use when?",
    tags: ["contentful", "api", "caching"],
    shortAnswer: "CDA (cdn.contentful.com) for published content, cached at the CDN. CPA (preview.contentful.com) for drafts in preview, never in public builds. CMA (api.contentful.com) for writes: migrations, seeds, apps, sync jobs. GraphQL Content API when the front end wants exactly the fields it renders (watch the query complexity limit). Images API for transforms; Sync API for bulk or incremental export.",
    answer: `| API | Use | Notes |
|---|---|---|
| **CDA** (Delivery, REST) | Published content for the site | CDN-cached; \`include\` resolves linked entries (up to 10 levels); cached requests are effectively unlimited, uncached ones are rate limited |
| **CPA** (Preview) | Drafts in preview / draft mode | Separate token; keep it server-side and out of production builds |
| **CMA** (Management) | Writes: migrations, seeds, apps, integrations | Much lower rate limit; batch and retry on 429 |
| **GraphQL Content API** | Typed queries for exactly what a page renders | Delivery and preview; has a **query complexity** limit, so deep nested collections need \`limit\`s |
| **Images API** | Resize, crop, format (\`fm=webp/avif\`), focal point | Pair with \`next/image\` loader |
| **Sync API** | Initial full sync, then deltas | Search indexes, static exports, mirrors |

**How I choose:** REST CDA with generated types when content is reference-heavy and cached hard; GraphQL when pages need many content types and over-fetching hurts. Writes always go through CMA scripts that live in git.

> Numbers (rate limits, complexity) depend on plan: say "default" and check the docs before quoting.`,
    related: ["cf-modeling", "cf-scale", "cf-preview"],
  },
  {
    slug: "cf-modeling", topic: "contentful", kind: "technical", difficulty: "hard",
    prompt: "How do you model content in Contentful?",
    tags: ["contentful", "content-modeling", "architecture"],
    shortAnswer: "Model the content, not the page layout: entities (Article, Author, Topic) as content types, reusable sections as small component types referenced from a page. References for structured reuse; rich-text embeds for things placed inside prose. Validations on every field, field-level localization with fallbacks, and few deep reference chains. Changes go through migrations.",
    answer: `**Principles**
1. **Content, not layout.** "Article" and "Author" outlive any redesign; "HomepageHeroLeftV2" doesn't. Pages compose reusable **section** types through a references field, so editors build pages without a developer.
2. **References vs rich text.** Use a reference field when the relation is structured (an article's author and topic). Use an **embedded entry in rich text** when its position in the prose matters (a gallery between paragraphs).
3. **Validations everywhere:** required, unique slug, regex, allowed content types on references, size limits. Editors get errors in the UI, not a broken page.
4. **Localization:** field-level, only on fields that differ by locale, with a **fallback chain**. Entry-per-locale only when markets have different structure.
5. **Shallow graphs.** Every reference level costs payload and \`include\` depth. Two or three levels is comfortable.
6. **Content types have limits** (fields per type, entry size, reference depth): one more reason to keep types small.

**Process:** sketch the model with editors, prototype in a sandbox environment, write it as a migration, review it like code (\`cf-environments\`).

**Example from my work:** Lumen's article model with rich text, author and topic references; the RTE's embeds for articles, media and paywall markers.`,
    related: ["cf-environments", "rte-round-trip", "lumen-migrations", "cf-apis"],
  },
  {
    slug: "cf-environments", topic: "contentful", kind: "technical", difficulty: "hard",
    prompt: "How do you change a content model in production without breaking the site or the editors?",
    tags: ["contentful", "migrations", "ci"],
    shortAnswer: "Model changes are code: migration scripts in git, run in CI. Clone master into a new environment, run the migrations there, test the front end against it, then point the master alias at it (blue-green), keeping the old one for rollback. Make changes expand-then-contract: add the new field, backfill, ship code that reads it, and remove the old field only later.",
    answer: `**Tools:** environments (full copies of a space's content and model), **environment aliases** (\`master\` points at a real environment), the **contentful-migration** library, and CMA scripts for backfills.

**Flow:**
1. Write the migration (\`createContentType\`, \`editField\`, \`transformEntries\`) in git, reviewed like code.
2. CI clones \`master\` into \`release-YYYY-MM-DD\`, runs all pending migrations (tracked in a version entry so each runs once), runs the front end's tests against it.
3. Swap the \`master\` alias to the new environment. Rollback = swap back.

**Expand-then-contract** for breaking changes:
- Add the new field next to the old one; backfill with \`transformEntries\`.
- Ship front-end code that reads the new field and falls back to the old one.
- Remove the old field in a later release, once nothing reads it.

**Editors:** content created between the clone and the swap can be lost. Schedule a short content freeze, or migrate in place for additive changes only.

**My example:** Lumen keeps its content-model migrations in the repo and runs them by version (\`lumen-migrations\`); Anakatech's prize migration followed the same expand-then-contract idea on a database (\`exp-anakatech-prize-migration\`).`,
    related: ["lumen-migrations", "exp-anakatech-prize-migration", "cf-modeling"],
  },
  {
    slug: "cf-preview", topic: "contentful", kind: "technical", difficulty: "medium",
    prompt: "How do preview and publishing work with Next.js and Contentful?",
    tags: ["contentful", "nextjs", "preview", "caching"],
    shortAnswer: "Production pages read the CDA and are cached (static or ISR with tags). Preview turns on Next.js draft mode through a secret-checked route, and in draft mode the same loaders read the CPA with no caching. Contentful's Live Preview SDK adds inspector mode and live updates in the side panel. On publish, a signed webhook revalidates only the affected tags or paths.",
    answer: `**Production:** loaders call the CDA; pages are static or ISR, tagged by entry or content type (\`revalidateTag('article:slug')\`).

**Preview:**
1. Contentful's preview URL hits \`/api/draft?secret=…&slug=…\`. The route compares the secret in constant time and enables \`draftMode()\`.
2. Loaders check draft mode: CPA token, \`cache: 'no-store'\`.
3. **Live Preview SDK** (\`@contentful/live-preview\`): inspector mode (click a field on the page to open it in the editor) and live updates as the editor types.

**Publishing:** a Contentful webhook on publish/unpublish calls \`/api/revalidate\`. Verify it (shared secret or the signed-request header), map the entry to tags, revalidate. Lumen does this (\`lumen-isr-webhook\`).

**Pitfalls:**
- Draft content leaking into the static build (CPA token in the build env). Keep it runtime-only.
- Revalidating only the changed entry: an Author update also has to reach every article that shows that author. Tag by the referenced entries too.
- Webhooks that write back to Contentful can loop (\`exp-paris-feedback-loop\`).`,
    related: ["lumen-isr-webhook", "exp-paris-feedback-loop", "cf-apis"],
  },
  {
    slug: "cf-apps", topic: "contentful", kind: "technical", difficulty: "medium",
    prompt: "When would you build a Contentful app, and how is one put together?",
    tags: ["contentful", "app-framework", "editor-tooling"],
    shortAnswer: "When editors need something the default UI can't do: a custom field editor (my PlateJS rich-text editor), a sidebar check (reading time, SEO, content size), a full-page tool, or a dialog picker. An app is a React bundle rendered in Contentful's iframe locations, talking to the entry through the App SDK, styled with Forma 36, hosted by Contentful or by you, plus optional backend parts (App Functions or your own service) for secrets and events.",
    answer: `**Locations:** entry field (replace one field's editor), entry sidebar, entry editor (a whole tab), page (full-screen tool), dialog (pickers), home, and app configuration (install screen with parameters).

**Building blocks:**
- **App SDK:** read and write the entry's fields, open dialogs, react to changes, call the CMA with the user's permissions.
- **Forma 36:** Contentful's component library, so the app looks native.
- **Hosting:** upload the bundle to Contentful, or host it yourself.
- **Backend:** App Functions or your own service for anything needing a secret or reacting to events; never put tokens in the bundle.

**What I built:**
- **Paris Match:** the newsroom's PlateJS rich-text editor as an entry-field app, with tables, embeds, pickers and size validation.
- **Public:** the RTE (round-trip-tested transform to Contentful's rich-text JSON) and the Editorial Toolkit (seven tools across four locations against a mock CMS).

**Design rules:** the app must never corrupt content (round-trip tests between your editor model and Contentful's document JSON), must work with keyboard, and must degrade to a clear message if the SDK call fails.`,
    related: ["rte-architecture", "rte-round-trip", "toolkit-locations", "cf-why"],
  },
  {
    slug: "cf-scale", topic: "contentful", kind: "technical", difficulty: "hard",
    prompt: "What breaks first when a Contentful project grows, and what do you do about it?",
    tags: ["contentful", "scaling", "rate-limits", "webhooks"],
    shortAnswer: "Rate limits (CMA writes in bulk jobs, uncached CDA calls in builds), payload size from deep references, build times from fetching everything, and webhook storms when one publish fans out. Fixes: queue and throttle CMA writes with retry on 429, cache CDA and use ISR with tags, select fields and cap include depth, the Sync API for bulk, and filter plus dedupe webhooks before a queue.",
    answer: `| Symptom | Cause | Fix |
|---|---|---|
| 429s in migrations or imports | CMA's low per-second limit | Queue with a concurrency cap, honour \`X-Contentful-RateLimit-Reset\`, retry with backoff |
| Slow or 429 builds | Uncached CDA calls per page | Fetch once and share, ISR with tags instead of full rebuilds, Sync API for bulk |
| Huge responses | Deep references with \`include=10\` | \`select\` fields, lower \`include\`, split queries, or GraphQL with limits |
| GraphQL errors on big pages | Query complexity limit | \`limit\` on every collection, split queries |
| Webhook storms, loops | One publish triggers many events; writes trigger more webhooks | Filter by topic and content type, dedupe per entry and version, ignore your own writes (\`exp-paris-feedback-loop\`, \`wire-idempotency\`) |
| Editors slowed down | Huge content types, unvalidated fields | Smaller types, validations, custom apps (\`cf-apps\`) |

**Shape of the answer in an interview:** name the limit, how you'd detect it (429 rates, build duration, payload size in logs), the fix, and an example: Wire's receiver filters and dedupes before the queue and the worker writes only changed feeds.`,
    related: ["wire-idempotency", "exp-paris-feedback-loop", "cf-apis", "wire-architecture"],
  },
];
