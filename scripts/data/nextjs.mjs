// Next.js interview cards: rendering, caching, routers, performance, auth,
// Redux. Versions move fast: the notes say which Next.js version a behaviour
// belongs to; check the release notes before quoting a default as current.
export const nextjs = [
  {
    slug: "next-rendering-modes", topic: "nextjs", kind: "technical", difficulty: "medium",
    prompt: "SSR, SSG, ISR and CSR in Next.js: what's the difference and when do you use each?",
    tags: ["nextjs", "ssr", "ssg", "isr", "rendering"],
    shortAnswer: "SSG renders at build time (fastest, same for everyone). ISR is SSG that regenerates in the background after a revalidate window or on demand. SSR renders on every request (fresh or per-user data, slower TTFB). CSR renders in the browser after load (dashboards behind a login). In the App Router these aren't separate APIs: a route is static unless it reads request data or opts out of caching, and revalidate turns static into ISR.",
    answer: `| Mode | When it renders | Use for |
|---|---|---|
| **SSG** | At build | Marketing pages, docs, articles that rarely change |
| **ISR** | At build, then in the background after \`revalidate\` seconds or on demand (\`revalidatePath\`/\`revalidateTag\`) | CMS content: fast like static, fresh within minutes or right after publish |
| **SSR** | Every request | Per-user or per-request data, search results, prices |
| **CSR** | In the browser | Logged-in dashboards, highly interactive tools |

**Pages Router:** \`getStaticProps\` (+ \`revalidate\` for ISR), \`getStaticPaths\`, \`getServerSideProps\`.
**App Router:** a route is **static** by default; it becomes **dynamic** when it uses \`cookies()\`, \`headers()\`, \`searchParams\` or uncached fetches. \`export const revalidate = 300\` makes it ISR; \`generateStaticParams\` prebuilds dynamic segments.

**My examples:** Lumen renders articles statically and revalidates them when Contentful sends a webhook (\`lumen-isr-webhook\`). Recall prerenders 500+ card pages with \`generateStaticParams\` and refreshes every five minutes.

> Pick by data freshness and personalisation, then measure TTFB and LCP.`,
    related: ["next-caching", "lumen-isr-webhook", "perf-ssr-rendering", "react-server-components"],
  },
  {
    slug: "next-caching", topic: "nextjs", kind: "technical", difficulty: "hard",
    prompt: "How does caching work in the Next.js App Router, and how do you invalidate it?",
    tags: ["nextjs", "caching", "revalidation"],
    shortAnswer: "Four layers: request memoization (same fetch in one render runs once), the Data Cache (fetch results across requests), the Full Route Cache (rendered HTML and RSC payload of static routes), and the client Router Cache. Invalidate with revalidate windows, revalidatePath or revalidateTag (tag fetches, then revalidate the tag from a webhook or server action). Next.js 15 stopped caching fetch and GET route handlers by default; you opt in.",
    answer: `**Layers**
1. **Request memoization:** identical \`fetch\` calls during one render run once. React \`cache()\` does the same for non-fetch functions (DB queries).
2. **Data Cache:** \`fetch(url, { next: { revalidate: 300, tags: ["articles"] } })\` keeps results across requests and deploys.
3. **Full Route Cache:** static routes are stored as HTML + RSC payload.
4. **Router Cache (client):** visited and prefetched segments in the browser for back/forward and instant navigation.

**Invalidation**
- Time: \`revalidate\` on the route or the fetch.
- On demand: \`revalidateTag("articles")\` or \`revalidatePath("/blog/[slug]", "page")\` from a webhook route or a server action.
- Opt out: \`cache: "no-store"\`, or reading request data (makes the route dynamic).

**Version notes:** Next.js 15 changed defaults: \`fetch\` and GET route handlers are **not** cached unless you ask. Newer versions add a \`"use cache"\` directive with \`cacheLife\`/\`cacheTag\`. Check which version the team runs.

**Pitfalls:** SDKs that don't use \`fetch\` bypass the Data Cache (I hit this in Recall with the Contentful SDK and switched to fetch); tag by the *referenced* entries too, so updating an author refreshes every article that shows them.`,
    related: ["next-rendering-modes", "cf-preview", "lumen-isr-webhook"],
  },
  {
    slug: "next-app-vs-pages", topic: "nextjs", kind: "technical", difficulty: "medium",
    prompt: "App Router vs Pages Router: what changed, and how would you migrate an existing app?",
    tags: ["nextjs", "app-router", "migration"],
    shortAnswer: "The App Router is built on React Server Components: components run on the server by default, layouts nest and persist, data is fetched in components instead of getServerSideProps, and server actions handle mutations. Migrate incrementally: both routers can live in one app, so move route by route, starting with leaf pages, keep client state in small 'use client' islands, and replace getStaticProps/getServerSideProps with fetches plus revalidate.",
    answer: `**What changed**
- **Server Components by default;** \`"use client"\` marks interactive leaves. Less JS shipped.
- **Nested layouts** that persist across navigation; \`loading.tsx\`/\`error.tsx\` per segment; streaming with \`<Suspense>\`.
- **Data fetching in components** (async server components) instead of \`getServerSideProps\`/\`getStaticProps\`.
- **Mutations** with server actions; **API routes** become route handlers (\`route.ts\`).
- **Metadata API** instead of \`next/head\`.

**Migration plan**
1. Upgrade Next.js, keep \`pages/\` working.
2. Add \`app/\` with the root layout; move global providers (Redux, theme) into a client \`Providers\` component.
3. Move routes one at a time, starting with simple leaves; replace data functions with server fetches + \`revalidate\`.
4. Push interactivity down: keep pages as server components and wrap only the interactive parts.
5. Watch out for libraries that need the browser (they go behind \`"use client"\` or dynamic import with \`ssr: false\`).

> I've done the same kind of step-by-step migration on a large codebase (EvionRP to Feature-Sliced Design) without stopping feature work: same principle.`,
    related: ["next-rendering-modes", "react-server-components", "exp-evionrp-structure", "next-redux"],
  },
  {
    slug: "next-performance", topic: "nextjs", kind: "technical", difficulty: "medium",
    prompt: "How do you make a Next.js app fast?",
    tags: ["nextjs", "performance", "core-web-vitals"],
    shortAnswer: "Measure first (Lighthouse, Web Vitals, the bundle analyzer). Then: render statically or with ISR where data allows, keep components on the server so less JS ships, stream slow parts behind Suspense, next/image with sizes and priority only for the LCP image, next/font to avoid layout shift, dynamic import for heavy client widgets, fetch in parallel, and cache data deliberately.",
    answer: `**Measure:** Lighthouse and real-user Web Vitals (LCP, INP, CLS), \`@next/bundle-analyzer\` for what ships.

**Server and data**
- Static or ISR wherever personalisation isn't needed.
- \`Promise.all\` instead of waterfalls; stream slow sections behind \`<Suspense>\`.
- Cache and tag data; avoid making a whole route dynamic for one cookie read.

**Client**
- Server Components by default, small \`"use client"\` leaves: the biggest JS win.
- \`next/dynamic\` for heavy widgets (charts, editors, maps).
- Memoise only measured hotspots; virtualise long lists.

**Assets**
- \`next/image\` with explicit \`sizes\`, \`priority\` only on the LCP image.
- \`next/font\` (self-hosted, no layout shift).
- Third-party scripts with \`next/script\` and a deliberate strategy.

**My examples:** Recall went from fetching every card on each page to prerendered pages with server-only markdown, first-load JS about 110 kB. Pulse paints at 60 fps by keeping the hot path outside React's render cycle.`,
    related: ["perf-ssr-rendering", "next-rendering-modes", "pulse-decoupled"],
  },
  {
    slug: "next-auth-jwt", topic: "nextjs", kind: "technical", difficulty: "hard",
    prompt: "How would you handle authentication with JWT in a Next.js app?",
    tags: ["nextjs", "auth", "jwt", "security"],
    shortAnswer: "Keep the token in an httpOnly, Secure, SameSite cookie, not localStorage. Verify it on the server: in middleware for a cheap redirect gate (with jose on the edge), and again in every server action and route handler that touches data, because middleware isn't an authorization layer. Short-lived access token plus a refresh token or a server session; check roles and tenant scope on the server.",
    answer: `**Storage:** httpOnly + Secure + SameSite=Lax cookie. localStorage is readable by any XSS.

**Where to verify**
- **Middleware:** fast gate and redirect to login (edge-friendly libraries such as \`jose\`).
- **Server components, server actions, route handlers:** verify again and check permissions. Middleware can be skipped by misconfigured matchers and isn't where authorization belongs.

**Tokens:** short-lived access token (minutes), refresh token rotated and revocable, or a server-side session if you need instant revocation. Sign with a strong secret or asymmetric keys; check \`exp\`, \`aud\`, \`iss\`.

**Other checks:** CSRF (SameSite plus same-origin checks for mutations; server actions check origin), role and tenant scoping on the server (the UI hiding a button is not protection), constant-time comparison of secrets.

**My examples:** the NestJS BFF at Anakatech uses JWT with Passport; Depot uses a signed httpOnly JWT session for admins; Recall and Docket gate everything in middleware with an HMAC cookie and still validate inputs in each action.`,
    related: ["depot-two-auth", "next-middleware-actions"],
  },
  {
    slug: "next-middleware-actions", topic: "nextjs", kind: "technical", difficulty: "medium",
    prompt: "Middleware, route handlers and server actions: what is each for, and what are the pitfalls?",
    tags: ["nextjs", "middleware", "server-actions", "route-handlers"],
    shortAnswer: "Middleware runs before routing: redirects, rewrites, auth gates, headers, geo or A/B splits; keep it light. Route handlers are HTTP endpoints for webhooks, public APIs and third parties. Server actions are functions called from forms and client code for your own mutations. Pitfalls: treating middleware as authorization, trusting server-action input without validation, and forgetting that a server action is a public endpoint.",
    answer: `| | Use for | Watch out |
|---|---|---|
| **Middleware** | Auth redirect, locale, rewrites, headers | Runs on every matched request: keep it fast; not an authorization layer. (Newer Next.js versions renamed the file; check the version.) |
| **Route handlers** (\`route.ts\`) | Webhooks, public or partner APIs, file downloads | Verify signatures; one error format; rate limits |
| **Server actions** | Your own form and UI mutations | They are public POST endpoints: validate input (Zod), check auth and ownership inside, return errors instead of throwing to the UI |

**After a mutation:** \`revalidatePath\`/\`revalidateTag\`, or \`redirect\`.

**My example:** Docket's forms are server actions that validate with Zod and return a message the form shows; the Contentful webhook in Lumen is a route handler that checks a secret before revalidating.`,
    related: ["next-auth-jwt", "next-caching", "lumen-isr-webhook"],
  },
  {
    slug: "next-redux", topic: "nextjs", kind: "technical", difficulty: "medium",
    prompt: "Where does Redux fit in a modern React or Next.js app?",
    tags: ["redux", "state-management", "nextjs"],
    shortAnswer: "Use Redux Toolkit for client state that many parts of the app share and change (complex UI state, workflows, undo, offline queues); keep server data in RTK Query or TanStack Query instead of hand-written thunks. Normalise collections with createEntityAdapter, derive with memoised selectors, and let Immer handle immutability. In the App Router, create the store per request inside a client provider so users never share state.",
    answer: `**When Redux:** state shared across distant components, frequent updates, complex transitions, devtools/time travel helpful. **When not:** server data (use RTK Query or TanStack Query), local component state, URL state (filters, pagination).

**Modern Redux**
- Redux Toolkit: \`createSlice\`, \`configureStore\`; Immer makes "mutating" reducers immutable. (Immutable.js was the older way to enforce immutability; RTK makes it mostly unnecessary.)
- Normalised collections with \`createEntityAdapter\`; memoised selectors (\`createSelector\`) so components re-render only when their slice changes.
- RTK Query for fetching, caching and invalidation by tags.

**Next.js App Router**
- The store lives in a \`"use client"\` provider and is created **per request** (\`useRef\` or a factory), never a module-level singleton on the server.
- Server components don't use the store; pass server data in as props or hydrate the store once from them.

**Typical pitfalls:** storing derived data, one huge slice re-rendering everything, putting server cache into Redux by hand.`,
    related: ["next-app-vs-pages", "react-server-components"],
  },
  {
    slug: "next-my-experience", topic: "nextjs", kind: "behavioral", difficulty: "medium",
    prompt: "Walk me through how you've used Next.js.",
    tags: ["nextjs", "experience", "proxify"],
    shortAnswer: "Next.js in every role since 2020 except EvionRP (a game UI rendered through CEF), with Redux throughout. Name one concrete thing per role (what rendered how, and why), then the public examples you can open on a call: Lumen (static pages revalidated by Contentful webhooks), Recall (500+ prerendered pages, cached fetch), Docket (server actions, Postgres, cron).",
    answer: `**Structure:** role, what the app was, how pages rendered and why, one problem you solved.

**Fill in from memory (keep it true and concrete):**
- **Anakatech (2026–):** [which parts run on Next.js; how data reaches the MUI grids; anything about SSR or caching].
- **Paris Match (2025–2026):** [which app or site was Next.js; how it read Contentful; preview or revalidation].
- **Sberbank (2022–2023):** [the analytics dashboards: SSR or client; the component library in Next].
- **Internetica (2020–2022):** [the marketplace web app; Pages Router era: getStaticProps/getServerSideProps].

**Public, open them on screen:**
- **Lumen:** typed App Router publication on Contentful; static pages revalidated by authenticated webhooks; scheduled audit; migrations.
- **Recall:** \`generateStaticParams\` for 500+ pages, fetch with a revalidate window instead of an SDK, markdown rendered only on the server.
- **Docket:** server actions with Zod, Postgres (Neon/PGlite), a cron route, Claude calls with structured output.

> Say "since 2020" and name the projects; don't round up years. EvionRP was React without Next.js; say so if asked.`,
    related: ["next-rendering-modes", "next-caching", "lumen-isr-webhook", "exp-pitch"],
  },
];
