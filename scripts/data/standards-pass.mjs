// The November 2026 standards pass across the portfolio repos: what changed,
// the real bugs it surfaced, and the design system behind the redesign.
export const standardsPass = [
  {
    slug: "wire-standards", topic: "my-repos", kind: "repo", difficulty: "medium",
    prompt: "What did you change when you hardened Wire, and what did it uncover?",
    tags: ["wire", "reliability", "bug-story"],
    shortAnswer: "Env is parsed with Zod at startup, so a half-configured service refuses to boot instead of silently falling back to demo mode. Every route answers errors in one envelope with a request id. The worker now reads all feeds with one MGET and writes them in one MULTI/EXEC. It uncovered a bug: a correctly signed but non-JSON body made the worker throw, and QStash would have retried that 5xx forever.",
    answer: `**Fail fast on config:** a Contentful space id without its token used to fall back to sample content without a word; a QStash token without a signing key only failed per delivery. Now a Zod schema checks pairs and live-mode requirements at boot and lists every problem, never a value.

**One error shape:** \`{ error, message, details?, requestId }\` plus an \`x-request-id\` header. Internal errors are logged under the id and never echo the exception text to the caller.

**Two round trips per rebuild:** one \`MGET\` for every existing feed, then one \`MULTI/EXEC\` with the changed files, deletions and the index. Fewer round trips, and readers never see half a rebuild. The capped event log (LPUSH + LTRIM) runs in one transaction too.

**The bug:** after the signature check, the worker did \`JSON.parse(raw)\`. A malformed body threw, the route returned 500, and QStash retries non-2xx. A job that can never succeed now returns 2xx with \`dropped: true\`; a route test covers it.`,
    related: ["wire-architecture", "wire-idempotency"],
  },
  {
    slug: "podium-standards", topic: "my-repos", kind: "repo", difficulty: "medium",
    prompt: "What bugs did you find in Podium when you reviewed it against your own standards?",
    tags: ["podium", "react", "bug-story"],
    shortAnswer: "Three real ones. Prize rows used the array index as React key, so removing place 1 shifted typed amounts onto the wrong rows. The edit form copied server data into state in an effect, so a refetch wiped what the user was typing. And if QStash was down after a campaign saved, the API returned 500 for a save that had committed. Each has a fix and a test.",
    answer: `**Index keys:** prizes are an editable list. With \`key={i}\`, deleting the first row made React reuse the inputs, so amounts and error messages moved to the wrong place. Rows now carry a client id; a component test types three amounts, removes the first and checks the rest stayed put.

**Effect-synced form:** \`useEffect(() => setDraft(fromCampaign(data)), [data])\` overwrote the draft on every refetch. The editor now mounts once per loaded version (\`key={id + version}\`) with a lazy initial state, and saves with the version it started from, so a concurrent save is a 409 instead of a silent overwrite.

**Side effect after commit:** scheduling the next transition ran after the DB transaction. A queue outage threw and the editor saw "failed" for a save that had landed. Now it logs; the daily sweep applies any missed transition.

**Also:** env validated with Zod before Nest boots, one catch-all error filter with request ids, prize rows mapped instead of returning raw Prisma rows, and integration tests (tenant 404, role 403, stale version 409) against a seeded Postgres in CI.`,
    related: ["podium-lifecycle", "podium-access", "react-keys"],
  },
  {
    slug: "portfolio-design-a11y", topic: "my-repos", kind: "repo", difficulty: "easy",
    prompt: "How do you approach visual design and accessibility in your own projects?",
    tags: ["design", "accessibility", "process"],
    shortAnswer: "Each project gets an identity from its subject, written down as tokens: a blueprint and title block for the BIM viewer, a printed review with drop caps for the CMS, navy and gold with podium places for the promo back office. Accessibility is checked, not assumed: axe in both themes on every screen, which found real contrast failures (MUI's default amber chip at 3.1:1, an error colour at 1.9:1 in light mode) and keyboard-unreachable scroll areas.",
    answer: `**Identity per project:** fonts, palette and one signature detail chosen from what the app is about, kept as CSS variables or theme tokens at the top of the stylesheet, and listed in one table so no two projects look like the same template. Showcase pages get atmosphere; work tools keep it in the frame (header, sign-in) and leave data areas quiet.

**Accessibility as a check, not a promise:** landmarks and a skip link, labelled inputs, \`aria-pressed\` on toggles, live regions only where updates matter (a 4 Hz event feed is deliberately not one). Then axe-core in light and dark at desktop and phone widths.

**What the audits found:** MUI's default info and warning chips put white text at 3.9:1 and 3.1:1; an error colour hardcoded for dark mode was 1.9:1 on the light theme; scrollable code blocks and tables weren't reachable by keyboard; a decorative background grid caused a horizontal scroll on phones. All fixed and re-checked.

**Real screenshots over mockups:** the portfolio cards use screenshots captured from the live apps, so what you see is what you get.`,
    related: ["a11y-contrast", "a11y-testing", "girder-review-queue"],
  },
];
