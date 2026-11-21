# Recall

A private interview-prep deck: deep dives on my portfolio repos, STAR stories,
technical banks and market notes, with spaced repetition. Content lives in
Contentful; review progress lives in the browser. Password-gated and not
indexed; not part of the public portfolio.

## What it does

- **Today**: how many cards are due, how many new ones are left for the day,
  progress per topic, and search (press `/`).
- **Review**: the prompt first; say the answer out loud, reveal it (`Space`),
  rate it `1`–`4` (Again, Hard, Good, Easy). The next card is already prefetched.
- **Drill a topic**: every card in one topic, new ones included, for the day
  before an interview.
- **Cards**: a ruled "in short" index card, the full answer, related cards,
  previous and next within the topic.
- **Progress export/import** moves the review state between devices.
- **Drills** (optional): cards for upcoming judging stints and talks, pulled
  from the prep plans in Docket (`GET /api/drills`, bearer token). Set
  `DOCKET_URL` and `DOCKET_DRILLS_TOKEN`; without them, or when Docket is
  down, Recall simply has no Drills topic.

## How it works

```
scripts/data/*.mjs ──seed──▶ Contentful (prepTopic, prepQuestion)
        │                          │ CDA via fetch, cached 5 min
        └── fallback (no config) ──┴──▶ src/core/content (Zod) ──▶ static pages
                                                                     │
                                  localStorage ◀── src/core/schedule ┘ (client)
```

- **Pure core** (`src/core`): Leitner-box scheduling, the review queue, search
  and content parsing. No React, no Next; unit-tested.
- **Content**: two Delivery API calls (topics, questions) with plain `fetch`,
  so Next's data cache holds them between requests; links are resolved by id.
  Every entry goes through a Zod schema; a broken one is skipped with a reason.
  All card, topic and review pages are prerendered (`generateStaticParams`) and
  refreshed every five minutes. Markdown renders on the server only.
- **Zero config**: without Contentful credentials the app reads the same dataset
  the seed writes, so `npm run dev`, CI and tests need no secrets.
- **Progress**: a box, due date and history per card in localStorage, read
  through `useSyncExternalStore` (no effect-synced state). The old 1–5
  confidence format migrates automatically.
- **Gate**: middleware checks an HMAC-signed cookie; the password is compared in
  constant time. Env is validated at startup (pairs, placeholders), every
  response carries security headers and `X-Robots-Tag: noindex`.
- `GET /api/health` reports booleans and the card count, never values.

### Scheduling

| Box | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| Next review | 10 min | 1 d | 3 d | 7 d | 16 d | 35 d | 90 d |

Good moves a card up one box, Easy two, Hard keeps it and halves the wait,
Again sends it to box 0. From box 3 a card counts as learned. Ten new cards a
day by default; "Learn more" doubles that for the day.

## Design

Index-card catalogue. Hanken Grotesk for text (200 vs 800 weights for
contrast) and Martian Mono for counters, catalogue codes and keys. Warm card
stock in light mode, a graphite desk in dark; vermilion from an index card's
red rule is the accent. Signature: the TL;DR is a ruled index card, and topics
carry two-letter catalogue codes.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000, sample data from scripts/data
```

With Contentful:

```bash
cp .env.example .env  # fill Contentful, APP_PASSWORD, APP_SECRET
npm run migrate       # creates prepTopic / prepQuestion
npm run seed          # upserts the dataset (add -- --prune to remove orphans)
```

Checks: `npm run typecheck`, `npm test`, `npm run validate`, `npm run build`.

## Adding cards

Write them in `scripts/data/<area>.mjs`, register the file in
`scripts/data/index.mjs`, run `npm run validate`, then `npm run seed`. The site
picks them up within five minutes.
