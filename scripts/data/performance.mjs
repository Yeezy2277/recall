// Web performance interview questions.
export const performance = [
  {
    slug: "perf-core-web-vitals", topic: "web-performance", kind: "technical", difficulty: "medium",
    prompt: "What are the Core Web Vitals?",
    tags: ["cwv", "metrics"],
    shortAnswer: "LCP (Largest Contentful Paint — loading, target <2.5s), INP (Interaction to Next Paint — responsiveness, <200ms; replaced FID), CLS (Cumulative Layout Shift — visual stability, <0.1). Google's user-centric UX metrics; also SEO signals.",
    answer: `Google's user-centric UX metrics (also ranking signals):
- **LCP** — Largest Contentful Paint: time to render the biggest above-the-fold element (**loading**). Good: **< 2.5s**.
- **INP** — Interaction to Next Paint: responsiveness across all interactions (**replaced FID** in 2024). Good: **< 200ms**.
- **CLS** — Cumulative Layout Shift: how much content jumps (**visual stability**). Good: **< 0.1**.

Fix LCP with faster server/CDN, preloading the hero, less render-blocking; INP with less main-thread work; CLS with size attributes on images/ads and reserving space.`,
    related: ["perf-crp", "perf-cls-fix"],
  },
  {
    slug: "perf-crp", topic: "web-performance", kind: "technical", difficulty: "medium",
    prompt: "Explain the critical rendering path and render-blocking resources.",
    tags: ["rendering", "loading"],
    shortAnswer: "Browser: HTML→DOM, CSS→CSSOM, combine into render tree, layout, paint. CSS and synchronous JS in <head> are render-blocking — the browser can't paint until they're processed. Minimize/inline critical CSS, defer/async JS, and reduce the bytes on the path.",
    answer: `The steps to first paint: **HTML → DOM**, **CSS → CSSOM**, combine → **render tree** → **layout** → **paint**.

Render-blocking:
- **CSS** blocks rendering (no paint until CSSOM is ready) — keep it small, inline **critical CSS**, load the rest async.
- **Synchronous \`<script>\`** blocks parsing — use **\`defer\`** (runs after parse, in order) or **\`async\`** (runs ASAP, unordered).

Goal: minimize bytes and round-trips on the critical path.`,
    related: ["perf-core-web-vitals", "perf-code-splitting"],
  },
  {
    slug: "perf-code-splitting", topic: "web-performance", kind: "technical", difficulty: "medium",
    prompt: "How do you reduce JS bundle size?",
    tags: ["bundle", "code-splitting"],
    shortAnswer: "Code-split by route/component (dynamic import + Suspense), tree-shake (ESM, avoid side-effectful imports), lazy-load heavy deps, analyze with a bundle analyzer, and prefer lighter libraries. Ship less JS = faster TTI/INP.",
    answer: `Levers:
- **Code-splitting** — \`import()\` / \`React.lazy\` so routes/heavy components load on demand.
- **Tree-shaking** — use ESM and import only what you need (\`import { x } from 'lib'\`, not the whole lib); avoid packages with side effects.
- **Lighter deps** — swap heavy libs (moment → date-fns/Intl); check with a **bundle analyzer**.
- **Defer non-critical** JS.

Less JS shipped and parsed → better **TTI and INP** (main-thread work is the usual culprit).`,
    related: ["perf-crp", "react-lazy-suspense", "js-modules"],
  },
  {
    slug: "perf-image-opt", topic: "web-performance", kind: "technical", difficulty: "easy",
    prompt: "How do you optimize images for the web?",
    tags: ["images", "loading"],
    shortAnswer: "Serve modern formats (WebP/AVIF), responsive srcset/sizes, correct dimensions (width/height to avoid CLS), lazy-load below the fold (loading=lazy), and use a CDN/image pipeline (like next/image). Images are usually the biggest bytes + the LCP element.",
    answer: `Images are typically the **heaviest bytes** and often the **LCP** element:
- **Modern formats** — WebP/AVIF over JPEG/PNG.
- **Responsive** — \`srcset\`/\`sizes\` so mobile doesn't download desktop images.
- **Set \`width\`/\`height\`** (or aspect-ratio) to reserve space → no **CLS**.
- **Lazy-load** below-the-fold (\`loading="lazy"\`); **prioritize** the LCP image (eager/preload).
- Use an **image pipeline/CDN** (e.g. \`next/image\`) for automatic resizing/format negotiation.`,
    related: ["perf-cls-fix", "perf-core-web-vitals"],
  },
  {
    slug: "perf-cls-fix", topic: "web-performance", kind: "technical", difficulty: "easy",
    prompt: "What causes layout shift (CLS) and how do you prevent it?",
    tags: ["cls", "stability"],
    shortAnswer: "Content that loads and pushes other content: images/embeds without dimensions, injected banners/ads, web fonts swapping (FOUT), late-loading content above existing content. Fix: reserve space (width/height, min-height, aspect-ratio), font-display strategy, don't insert content above the fold dynamically.",
    answer: `CLS comes from elements **shifting after paint**:
- images/iframes/embeds **without dimensions** → reserve with \`width/height\` or \`aspect-ratio\`;
- **injected content** (ads, banners) above existing content → reserve a slot;
- **web-font swap** (FOUT) → \`font-display\` + preload, or size-adjust;
- async content pushing layout → skeletons with fixed size.

Rule: **reserve the space** before the content arrives.`,
    related: ["perf-image-opt", "perf-fonts"],
  },
  {
    slug: "perf-reflow-repaint", topic: "web-performance", kind: "technical", difficulty: "medium",
    prompt: "Reflow vs repaint, and layout thrashing.",
    tags: ["rendering", "dom"],
    shortAnswer: "Reflow (layout) = recomputing geometry — expensive. Repaint = redrawing pixels without geometry change — cheaper. Layout thrashing = interleaving DOM writes and layout reads in a loop, forcing sync reflows repeatedly. Fix: batch reads then writes; animate transform/opacity (compositor-only, no reflow).",
    answer: `- **Reflow (layout)** — the browser recomputes element geometry; **expensive**, cascades.
- **Repaint** — redraw pixels without geometry change (e.g. color); cheaper.
- **Composite** — GPU moves layers (transform/opacity); cheapest.

**Layout thrashing:** reading a layout property (\`offsetHeight\`) after a write forces a **synchronous reflow**; doing it in a loop is death. Fix: **batch reads, then writes** (or use \`requestAnimationFrame\`). Animate **\`transform\`/\`opacity\`** (compositor-only) instead of \`top\`/\`left\`/\`width\`.`,
    related: ["perf-jank", "pulse-decoupled"],
  },
  {
    slug: "perf-jank", topic: "web-performance", kind: "technical", difficulty: "medium",
    prompt: "How do you keep the UI at 60fps / avoid jank?",
    tags: ["rendering", "60fps"],
    shortAnswer: "You have ~16ms per frame. Keep long tasks off the main thread: break up work (chunking/scheduler), offload heavy compute to Web Workers, animate on the compositor (transform/opacity), virtualize long lists, and decouple high-frequency work from React (canvas + rAF, like Pulse).",
    answer: `Budget: **~16.7ms/frame** for 60fps. Sources of jank = long main-thread tasks.
- **Break up long tasks** (yield to the browser; \`scheduler.postTask\`/\`requestIdleCallback\`).
- **Web Workers** for heavy compute off the main thread.
- **Compositor animations** (transform/opacity), not layout-triggering props.
- **Virtualize** long lists (render only visible rows).
- **Decouple hot paths from React** — canvas + \`requestAnimationFrame\` (exactly how Pulse hits 60fps).`,
    related: ["perf-reflow-repaint", "perf-virtualization", "pulse-decoupled"],
  },
  {
    slug: "perf-virtualization", topic: "web-performance", kind: "technical", difficulty: "medium",
    prompt: "What is list virtualization (windowing)?",
    tags: ["lists", "rendering"],
    shortAnswer: "Render only the rows currently visible (plus a small buffer) instead of thousands of DOM nodes, translating a spacer as you scroll. Keeps DOM small and scrolling smooth for large lists/tables/feeds (react-window/virtual).",
    answer: `For large lists, rendering every row creates thousands of DOM nodes → slow layout and memory. **Virtualization** renders only the **visible window** (plus a small overscan buffer), using a sized spacer so the scrollbar is correct, and swaps rows in/out as you scroll.

Keeps the DOM tiny and scrolling smooth. Libraries: \`react-window\`, \`@tanstack/virtual\`. Trade-off: complexity, and \`Ctrl+F\`/SEO don't see off-screen rows.`,
    related: ["perf-jank"],
  },
  {
    slug: "perf-caching-http", topic: "web-performance", kind: "technical", difficulty: "medium",
    prompt: "How does browser/HTTP caching work for performance?",
    tags: ["caching", "http"],
    shortAnswer: "Cache-Control (max-age, immutable) + fingerprinted filenames = long-cache static assets safely. ETag/Last-Modified enable cheap revalidation (304). CDN edge caching serves close to users. stale-while-revalidate serves fast + refreshes in the background.",
    answer: `- **\`Cache-Control\`** — \`max-age\`, \`immutable\` for **fingerprinted** assets (\`app.abc123.js\`) so they cache forever and bust on content change.
- **Validation** — \`ETag\`/\`Last-Modified\` → conditional requests return **304** (no re-download).
- **\`stale-while-revalidate\`** — serve cached instantly, refresh in the background.
- **CDN** — cache at the edge near users.

For HTML, short cache + revalidation (or ISR). This is the same freshness-vs-latency dial as app-level caching.`,
    related: ["sd-cdn", "sd-cache-invalidation"],
  },
  {
    slug: "perf-measure", topic: "web-performance", kind: "technical", difficulty: "easy",
    prompt: "How do you measure and diagnose a performance problem?",
    tags: ["measuring", "tooling"],
    shortAnswer: "Measure before optimizing: Lighthouse/PageSpeed for scores + opportunities, DevTools Performance panel for main-thread/long tasks, the Network waterfall for loading, and field data (CrUX/RUM) for real users. Find the actual bottleneck, then fix it — don't guess.",
    answer: `**Measure first** — never optimize on a hunch:
- **Lighthouse / PageSpeed** — scores + concrete opportunities (lab data).
- **DevTools Performance panel** — flame chart of main-thread work, **long tasks**, layout/paint.
- **Network panel** — the loading **waterfall** (what's blocking, what's big).
- **Field data (RUM / CrUX)** — real users, real devices/networks (lab ≠ field).

Find the **actual bottleneck**, fix it, re-measure. (My portfolio scores 100 Perf on Lumen via this loop.)`,
    related: ["perf-core-web-vitals", "cicd-observability"],
  },
  {
    slug: "perf-fonts", topic: "web-performance", kind: "technical", difficulty: "easy",
    prompt: "How do you optimize web font loading?",
    tags: ["fonts", "loading"],
    shortAnswer: "Preload key fonts, use font-display: swap (show fallback immediately, avoid invisible text), subset to needed glyphs, self-host or use woff2, and match fallback metrics (size-adjust) to reduce the swap shift. Fonts cause FOIT/FOUT and CLS if unmanaged.",
    answer: `Fonts cause invisible text (**FOIT**) or a flash/shift (**FOUT** → CLS):
- **\`font-display: swap\`** — render fallback immediately, swap when the font loads.
- **Preload** the critical font (\`<link rel="preload" as="font">\`).
- **woff2** + **subset** to the glyphs you use.
- **Self-host** (or use \`next/font\`) to avoid a third-party round-trip.
- Reduce swap shift by **matching fallback metrics** (\`size-adjust\`/\`ascent-override\`).`,
    related: ["perf-cls-fix"],
  },
  {
    slug: "perf-preload-prefetch", topic: "web-performance", kind: "technical", difficulty: "medium",
    prompt: "preload vs prefetch vs preconnect.",
    tags: ["loading", "hints"],
    shortAnswer: "preload: fetch a resource needed for the CURRENT page with high priority (critical font/hero). prefetch: fetch a resource likely needed for a FUTURE navigation, low priority. preconnect: warm up a connection (DNS+TLS) to an origin you'll use soon. dns-prefetch: just DNS.",
    answer: `Resource hints:
- **\`preload\`** — "I need this **now**" — fetch a critical resource for the current page at high priority (hero image, key font).
- **\`prefetch\`** — "I'll probably need this **next**" — low-priority fetch for a likely future navigation.
- **\`preconnect\`** — warm up **DNS + TCP + TLS** to an origin you're about to hit (API, CDN).
- **\`dns-prefetch\`** — just resolve DNS early (cheaper, weaker).

Use sparingly — over-preloading contends with critical resources.`,
    related: ["perf-crp"],
  },
  {
    slug: "perf-ssr-rendering", topic: "web-performance", kind: "technical", difficulty: "medium",
    prompt: "SSR vs SSG vs ISR vs CSR — performance trade-offs.",
    tags: ["rendering", "nextjs"],
    shortAnswer: "CSR: fast deploy, slow first paint + SEO cost (blank HTML). SSR: fresh HTML per request, TTFB cost. SSG: prebuilt HTML, fastest + cacheable, but stale until rebuild. ISR: SSG + background revalidation = fast AND fresh. Choose by freshness needs vs latency.",
    answer: `- **CSR** — ship JS, render in browser. Fast to deploy but **slow first paint** and empty HTML (bad SEO/social). (Fixed my Pulse/Girder with a static shell.)
- **SSR** — HTML per request; always fresh, but **TTFB** cost and server load.
- **SSG** — prebuilt at build time; **fastest**, CDN-cacheable, but **stale** until rebuild.
- **ISR** — SSG + **background revalidation** → static speed *and* freshness (my Lumen setup, + webhook for instant).

Pick by the freshness-vs-latency trade-off; **RSC** further cuts client JS by rendering on the server.`,
    related: ["react-server-components", "lumen-isr-webhook", "sd-cache-invalidation"],
  },
];
