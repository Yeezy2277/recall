# Recall

Private interview-prep app (Next.js + Contentful). The portfolio rules in the
parent `CLAUDE.md` apply to the app code. This file adds the languages module.

## Languages module

English B1+ → C1+, French A1 → C1 and German A1 → C1, built into Recall as full
exam-aligned areas next to interview prep (spec: `languages/PRD_LANGUAGES.md`),
plus Español and Português — A2 → B2 personal grammar/lexicon catch-up tracks
(Latin American Spanish, Brazilian Portuguese; no official exam, no `EXAM-*`
items, self-check `AUDIT` only). Same patterns as the rest of the app: data in
`scripts/data`, Zod in `src/core`, progress in Neon through an API route,
cards through validate → seed → Contentful.

| Where | What |
|---|---|
| `scripts/data/languages/syllabus.mjs` | the path. FR/DE/EN aligned to exams: FR → DELF A1–B2 / DALF C1, DE → Goethe A1–B2 / Goethe C1 + TestDaF, EN → Cambridge B2 First (+ IELTS 6.5), then C1 Advanced + IELTS 8.0 + interview work (358 modules, 29 checkpoints, 16 mock exams). ES and PT (A2 → B2, 52 modules each, 4 checkpoints each, no exam) are a lighter review track. Every module has `skills` and a `canDo`; ids like `FR-A1-03`, `DE-AUDIT-2`, `FR-EXAM-B1`, `ES-A1-01`, never renamed once published. A new module takes the next free number on its track (`FR-A1-41`) and its place in the list sets the order; the app shows the place (`A1·02`) |
| `languages/COVERAGE_PLAN.md`, `languages/coverage/<track>.md` | the plan to full exam coverage, and per track the map from each exam/inventory item to its modules |
| `scripts/data/languages/cards/{en,fr,de}.mjs` | language cards; part of the main dataset (`scripts/data/index.mjs`) |
| `scripts/data/languages/cheatsheet.mjs`, `media.mjs` | the comparative cheatsheet (sections by id) and the media ladder |
| `src/core/content.ts` | card schema incl. the optional language fields; `domain` absent = interview |
| `src/core/languages.ts` | syllabus validation, statuses (locked → available → in-progress → completed), checkpoints, exam scoring (`scoreExam`: total + per-part floor), schedule |
| `language_modules` table, `/api/languages` | progress: step ticks, completion, checkpoint and exam scores (later change wins) |
| `scripts/data/languages/lessons/{en,fr,de}.mjs`, `lessons/<lang>/<level>.mjs` | pre-written lessons, one per module, one file per level; their cards join the dataset. A module without one falls back to Claude writing it |
| `src/core/tutor.ts`, `language_lessons` / `language_practice`, `/api/languages/lesson` and `/practice` | the fallback: Claude writes a module's lesson once (prompt carries the rules below), stored in Neon; Claude grades the five practice tasks of any lesson, or the learner self-marks without a key |
| `src/core/assess.ts`, `language_attempts`, `/api/languages/attempt` | checkpoints and mocks taken in the app: Claude sets the paper (formats per track and level, from the mock skills) once per attempt, marks each part; choices are marked in the core; the score goes through `recordAudit` / `scoreExam` |
| `scripts/languages.mjs` (`npm run lang -- …`) | the skills' way to read and record progress, through the API |
| `/lang`, `/lang/<en/fr/de>`, `/lang/<track>/<module>` | Roadmap & Schedule, each track's path, a module's steps and cards |
| `/review?domain=fr` | a language's own review queue and daily new-card budget |
| `scripts/transcribe.py`, `languages/audio/` | local Whisper check; recordings are git-ignored |
| `.claude/skills/*` | `/next /plan /en-upgrade /etymology-map /grammar-drill /decode-text /false-friends /media /voice-prep /pronunciation /audit`, and the mocks that close a level: `/delf-mock /goethe-mock /cae-mock` |

### Interface strings (EN / RU)

The UI is in English and Russian. A new interface string goes into
`src/i18n/en.ts` and `src/i18n/ru.ts` (same key; the type makes `ru` match
`en`), and is read with `useT()` in client components or `dict(locale)` /
`i18n(params)` in server pages under `src/app/[locale]/`. Counts go through a
function with Russian plurals (`plural()` in `src/core/locale.ts`); intervals
through `formatInterval(ms, locale)`. Card content, lessons and the syllabus
are not translated.

### Writing a language card

Append to `scripts/data/languages/cards/<lang>.mjs`, then `npm run validate` (it
checks the module exists on that track and the metadata is complete):

```js
{
  slug: "fr-a1-02-nation",            // <module-id-lowercase>-<word>, unique
  topic: "lang-fr",                   // lang-en | lang-fr | lang-de
  kind: "technical", difficulty: "easy",
  domain: "fr", cefrLevel: "A1", moduleId: "FR-A1-02",
  cardType: "etymology",              // etymology | grammar | false-friend | en-upgrade | dialogue | pronunciation
  prompt: "…",                        // plain text, no markdown; quote words with «»
  shortAnswer: "…", answer: `…`,      // markdown
  etymologyBridge: { root, ru, en, es_pt, phoneticRule },  // optional rows; omit, never invent
  phoneticsHint: "…",                 // optional
  upgrade: { b2, c1, context },       // required for en-upgrade
  say: "…",                           // target-language text for the Listen button
  tags: ["…"],
}
```

New cards show locally at once (`npm run dev`); production gets them after
`npm run seed` (Contentful; the language fields need `npm run migrate:languages`
once) and the data file goes through a PR like any card.

### Writing a lesson

Append to `scripts/data/languages/lessons/<lang>/<level>.mjs` (a new level file
is imported in `lessons/<lang>.mjs` in syllabus order), then `npm run validate`
(one per module; five tasks in the order recognize, transform, produce,
translate, speak; 4–10 cards; checked by the `Lesson` schema in
`src/core/tutor.ts` at build):

```js
{
  moduleId: "FR-A1-05",
  videos: [{ id, title, channel, start? }],  // 1–3 YouTube candidates, best first; `npm run find:videos`, then `npm run check:videos`
  goal: "…",                  // one line, markdown
  body: `…`,                  // the lesson: the why, tables, a "words of the lesson" table
  traps: `…`,                 // false friends and Russian-speaker sound traps
  tasks: [{ kind: "recognize", prompt: "…", reference: "…", points: ["…"] }, …],
  cards: [{ slug: "fr-a1-05-…", cardType, prompt, shortAnswer, answer, say?, phoneticsHint?, etymologyBridge?, tags? }],
}
```

Cards get `topic`, `domain`, `cefrLevel`, `moduleId`, `difficulty` from the
module. **Build only on what was taught**: every word a task needs is in this
lesson's body or an earlier module's; at A1-01 the learner knows nothing.
The exam-format task is scaled to what the learner can do now.

### Rules for every language session

- **One target language per session**; the others are bridges only.
- **Explanation language**: EN in English; in the B2 stage (`EN-B2-*`) plain English
  with a one-line Russian contrast where the rule differs from Russian (articles,
  tenses). FR/DE in Russian through B1, then in the
  target language from B2; examples always in the target language.
- **Bridges**: FR through ES/PT (B1 vocabulary only) and EN's Latinate layer; DE
  through EN and Russian cases. Every rule gets its why (PIE, Latin,
  Proto-Germanic, a sound law), never "just memorize".
- **Every FR/DE lesson has a traps block**: false friends and Russian-speaker sound traps.
- **Practice comes without answers**: wait for the attempt, then correct with the reason.
- **Etymology must be real**: `*` on reconstructions, "disputed" when it is, no
  invented cognates, inherited vs borrowed kept apart.
- **Progress is recorded only through Recall** (`npm run lang`, or the app). Never edit
  the database or invent progress; if the app is unreachable, say so.
- **English about the user's career** comes from the interview cards; upgrade the
  language, never the claims.
- Don't commit on the user's behalf; card files go through a branch and PR.
