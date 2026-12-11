# Recall

A private interview-prep deck: deep dives on my portfolio repos, STAR stories,
technical banks and market notes, with spaced repetition. Content lives in
Contentful; review progress lives in Postgres (Neon), cached in the browser. Password-gated and not
indexed; not part of the public portfolio.

## What it does

- **Today**: how many cards are due, how many new ones are left for the day,
  progress per topic, and search (press `/`).
- **Roadmap** (`/roadmap`): about 50 skills from fundamentals to senior
  across seven tracks (foundations, algorithms, frontend, backend, system
  design, AI engineering, career), each a node with prerequisites. A written
  node has lessons (read, then check yourself), practice problems, and a
  five-question test to skip it: Claude grades free-text answers against
  reference answers (`ANTHROPIC_API_KEY`), or you grade yourself without it;
  four of five counts the node as known. Learning a lesson starts its cards in
  review; lesson cards never appear as cold new cards. Today shows the next
  lesson first. Structure in `scripts/data/roadmap/index.mjs`, one content
  file per node in `scripts/data/roadmap/nodes/`, validated by
  `src/core/roadmap.ts` (unknown references and cycles fail the tests).
- **Study first, then recall**: a card you've never seen opens with the
  answer visible. "Got it" brings it back as a question ten minutes later;
  "I already knew this" skips ahead three days. After that it's a normal
  review: the prompt first, say the answer out loud, reveal it (`Space`),
  rate it `1`–`4` (Again, Hard, Good, Easy). The next card is prefetched.
- **Drill a topic**: every card in one topic, new ones included, for the day
  before an interview.
- **Cards**: a ruled "in short" index card, the full answer, related cards,
  previous and next within the topic.
- **Progress** syncs through the server, so phone and laptop agree; export
  and import stay for backups.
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
  Postgres ◀─ /api/progress ◀─ localStorage cache ◀── src/core/schedule ┘ (client)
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
- **Progress**: a box, due date and history per card. Postgres holds the
  shared copy (`card_progress`, plus an append-only `review_log` of every
  rating), localStorage is the browser's cache read through
  `useSyncExternalStore`. A rating applies locally at once and is then sent
  with its log entry; the first load sends the whole cache and adopts the
  merge, card by card, newer rating wins (so an old browser-only history
  moves to the server by itself). Writes need the gate cookie and a
  same-origin request. Neon in production (`DATABASE_URL`, migrations run
  before the build), PGlite in `.data/` locally and in memory in tests;
  a deploy without a database keeps working browser-only.
- **Gate**: middleware checks an HMAC-signed cookie; the password is compared in
  constant time. Env is validated at startup (pairs, placeholders), every
  response carries security headers and `X-Robots-Tag: noindex`.
- `GET /api/health` reports booleans and the card count, never values.
- **Interface language**: English and Russian. Every page is prerendered once
  per language under `src/app/[locale]/`; the middleware rewrites each page
  request to the language from the `recall-locale` cookie (the EN/RU switch in
  the header), else `Accept-Language`, else English, so URLs carry no prefix
  and pages stay static. Strings live in typed dictionaries (`src/i18n/en.ts`
  is the source, `ru.ts` must match its shape or the typecheck fails), with
  Russian plurals through `Intl.PluralRules`. Only the interface is
  translated: cards, lessons and the syllabus stay in the language they were
  written in.

### Scheduling

| Box | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| Next review | 10 min | 1 d | 3 d | 7 d | 16 d | 35 d | 90 d |

Good moves a card up one box, Easy two, Hard keeps it and halves the wait,
Again sends it to box 0. From box 3 a card counts as learned. Ten new cards a
day by default; "Learn more" doubles that for the day.

## Design

Index-card catalogue. Hanken Grotesk for text (200 vs 800 weights for
contrast) and Martian Mono for counters, catalogue codes and keys. Hanken has
no Cyrillic, so Russian falls through, glyph by glyph, to Onest, a grotesque
of the same build. Warm card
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

Progress database: set `DATABASE_URL` (Neon) and run `npm run db:migrate`;
on Vercel it runs before every build. After changing `src/db/schema.ts`:

```bash
npm i --no-save drizzle-kit@0.31.11   # kept out of the lockfile
npm run db:generate -- --name <change>
```

Checks: `npm run typecheck`, `npm test`, `npm run validate`, `npm run build`.

## Adding cards

Write them in `scripts/data/<area>.mjs`, register the file in
`scripts/data/index.mjs`, run `npm run validate`, then `npm run seed`. The site
picks them up within five minutes.

## Languages

Besides interview prep, Recall carries five language tracks, each an area of
its own in the header: **English C1+**, **Français** and **Deutsch** (full exam-aligned
paths to C1), plus **Español** and **Português** (a lighter A2 → B2 grammar/lexicon
catch-up track, Latin American Spanish and Brazilian Portuguese, no official exam),
and **Roadmap & Schedule** across all five.

- **Aligned to real exams**: French to DELF A1–B2 and DALF C1, German to
  Goethe-Zertifikat A1–B2 and Goethe C1 / TestDaF, English to Cambridge
  B2 First (the path starts at B1+), then C1 Advanced with IELTS 8.0 and
  Staff-level interview work. Every module names the
  exam skills it trains (CO/CE/PE/PO, Lesen/Hören/Schreiben/Sprechen, the Cambridge
  papers) and a can-do statement.
- **A sequential path** (`/lang/fr`): modules in a fixed order, a checkpoint halfway
  through each level, and a **mock exam that closes it**, scored by the exam's own
  rule (DELF 50/100 with at least 5/25 per part; Goethe 60/100, every module at 60%
  from B1; B2 First and CAE 60% ≈ Grade C). A module is locked until the one before it is done,
  so the next level opens only after its mock passes. Each module page has its steps to
  tick (lesson, practice, ears, mouth, cards), its cards and two media picks for its
  level.
- **Lessons**: each module's lesson is pre-written in `scripts/data/languages/lessons/<lang>.mjs`
  and reviewed in a PR like any card: the why behind the rules, a word table, traps,
  five practice tasks (recognize → transform → produce → translate → speak) and the
  module's cards, which join the dataset and go through validate → seed → Review.
  Every task uses only words taught in that lesson or an earlier module. Lessons are
  written a level ahead (French A1 is done). A module without one falls back to
  Claude (`ANTHROPIC_API_KEY`) writing it on request, stored once in Neon
  (`language_lessons`). Either way Claude checks the practice answers and explains
  each mistake; without a key you mark yourself against the key. The speak task
  takes dictation through the browser's speech recognition. Lesson and practice
  tick their steps themselves.
- **Checkpoints and mock exams in the app**: Claude sets the paper from the covered
  modules' lessons and cards (ten tasks for a checkpoint; all parts in the official
  format for a mock), stored once per attempt in Neon (`language_attempts`) with the
  draft answers, so a reload loses nothing. Listening is read aloud by the browser at
  most as often as the exam allows, its transcript hidden until the part is marked;
  writing counts words against the task's range; speaking is dictated, and only the
  transcript is marked, not pronunciation. Claude marks each part against the exam's
  criteria with a reason per answer (choices are marked in the app), and the last part
  records the score by the module's own rule. If marking fails you can reveal the key
  and mark yourself. The Claude Code commands stay on the page as an alternative.
- **Language cards** are ordinary Recall cards with optional metadata (`domain`,
  `cefrLevel`, `moduleId`, `cardType`, an etymology bridge, a phonetics hint, a
  B2 → C1+ upgrade). Review renders the bridge, false-friend warnings, the upgrade
  ladder and a Listen button (browser speech synthesis). Each language has its own
  review queue and daily new-card budget; the interview queue never sees them.
- **Progress** (steps, completion, checkpoint and exam scores) lives in Neon next to review
  progress, via `/api/languages`, and syncs the same way.
- **Claude Code skills** (optional, for the terminal) in `.claude/skills/` (`/next`, `/plan`, `/audit`,
  `/delf-mock`, `/goethe-mock`, `/cae-mock`, `/en-upgrade`, `/etymology-map`, …) teach a module, write its
  cards into `scripts/data/languages/cards/`, and record progress through
  `npm run lang` (a small client of the same API). Pronunciation checks run
  Whisper locally: `python3 scripts/transcribe.py <file> --lang fr`.

The first lesson: `npm run dev`, open `/lang/fr` and start FR-A1-01.
