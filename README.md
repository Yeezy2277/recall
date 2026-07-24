# Recall — private interview-prep knowledge base

A personal, **Contentful-driven** system for interview prep: repo deep-dives,
behavioral **STAR** stories, and technical banks (JS/TS/React/CI-CD/system design) —
with a related-question graph and a spaced-repetition **review mode**.

Private by design (password-gated). Not part of the public portfolio.

## Stack

- **Next.js 15** (App Router) + TypeScript
- **Contentful** for content (`prepTopic` + `prepQuestion`, read-only via CDA)
- A **password gate** (Next middleware + HMAC-signed cookie) — no third-party auth
- **Review state in localStorage** (confidence + last-seen) — so the app never
  needs a management token at runtime and there's no write path to secure

## Content model

```
prepTopic  ── (topic) ──<  prepQuestion  >── (related) ──  prepQuestion
```

- **prepTopic**: an epic (React, Behavioral, My Repos, …)
- **prepQuestion**: `prompt`, `shortAnswer` (cheat-sheet), `answer` (markdown, with
  code fences / STAR headings), `kind` (technical/behavioral/repo), `tags`,
  and `related` — the "click to drill into a related card" graph.

Namespaced `prep*` so it lives in the **same Contentful space** as the portfolio
(no second space needed on the free tier); the app reads only these two types.

## Setup

```bash
cp .env.example .env      # fill Contentful + APP_PASSWORD + APP_SECRET
npm install
npm run migrate           # creates prepTopic / prepQuestion in your space
npm run seed              # seeds topics + starter cards (repo deep-dives, STAR, banks)
npm run dev               # http://localhost:3000  → /login
```

- `APP_PASSWORD` unlocks the app; `APP_SECRET` (`openssl rand -base64 32`) signs the cookie.
- On Vercel, set the same env vars. The middleware gate keeps it private on any plan.

## Using it

- **Home** — topics + a "review next" queue (lowest-confidence / never-seen first).
- **Topic** — all cards in an area.
- **Card** — prompt, TL;DR, deep answer, related cards, and a confidence rating.
- **Review** (`/review`) — flip-card mode: say your answer out loud, reveal, rate recall.

Add new cards anytime in Contentful (or extend `scripts/seed.mjs`) — no redeploy
needed (ISR, 60s).
