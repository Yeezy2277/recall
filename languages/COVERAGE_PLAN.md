# Full exam coverage: plan and progress

Working plan for taking the languages module from 116 modules to full coverage
of DELF A1–DALF C1, Goethe A1–C1 / TestDaF and Cambridge B2 First, C1 Advanced
and IELTS (6.5 → 8.0), with a video in every lesson. Each session picks the
next unchecked item, works it to the definition of done below, ticks it here
and opens a PR. Update the status tables in the same PR.

Decided on 2026-12-10: build the full syllabus first (every module titled and
mapped to the official inventories), then write lessons level by level; videos
for the remaining lessons come last (phase 4).

## 1. How many modules, and why

Official time estimates (cumulative from zero; they differ by source):

| Level | Cambridge guided learning hours | Goethe-Institut estimate |
|---|---|---|
| A1 | 90–100 h | 60–150 h |
| A2 | 180–200 h | 150–260 h |
| B1 | 350–400 h | 260–490 h |
| B2 | 500–600 h | 450–600 h |
| C1 | 700–800 h | 600–750 h |

A Recall module (lesson 20–30 min, practice, ears, mouth, cards, plus their
review) is about 2–3 hours of work. Modules carry roughly half of a level's
time; media, review, tandem and mocks carry the rest. That gives:

| Level | Modules now (FR / DE) | Target per language |
|---|---|---|
| A1 | 8 | ~20 |
| A2 | 8 | ~20 |
| B1 | 8 | ~32 |
| B2 | 8 | ~32 |
| C1 | 8 | ~36 |
| **Total** | **40** | **~140** |

English (learner starts at B1+): B1+ → B2 First ~24 (now 12), C1 Advanced
~36 (now 24), an IELTS block ~10 (IELTS is one test with its own task types:
Writing Task 1 charts/processes, Task 2, Speaking Parts 1–3, ~11 Reading
question types, four Listening sections) → **~70**.

All tracks: **~350 modules** (116 now), **~340 lessons** still to write.

The counts are targets, not quotas: the real number per level comes out of the
coverage map (section 3). A module exists because an inventory item or an exam
task type needs it.

## 2. Module ids

- Published ids never change (progress in Neon is keyed by them).
- New modules take the **next free number on their track** (`FR-A1-41`,
  `FR-A1-42`, …; DE likewise; EN after `EN-C1-24`), whatever their level.
  Their **place in the syllabus array** sets the order, so a new A1 module
  can sit between `FR-A1-04` and `FR-A1-05`.
- The UI shows the position ("module 5 of 20" in the level), not the number.
- Needed code changes (phase 1): ids with 2–3 digits (`RepoLesson` regex,
  syllabus validation), position-based numbering in the UI, statuses still
  sequential by array order (already the case).

## 3. Coverage map: the sources each level is checked against

| Track | Level | Inventory | Exam format |
|---|---|---|---|
| FR | A1–B2 | CECRL key-content inventory (Eaquals/FEI, `france-education-international.fr/document/cecrl`), *Niveau A1/A2/B1/B2 pour le français* (Beacco) | FEI DELF demo papers and grids (`…/delf-tout-public/niveau-xx/exemples-sujets`) |
| FR | C1 | same inventory, C1 | DALF C1 demo papers (synthesis, essay, oral presentation) |
| DE | A1–B1 | Goethe *Wortliste* (A1 ~650 entries, A2 ~1300, B1 ~2400 to confirm), *Prüfungsziele / Testbeschreibung* | Goethe-Zertifikat Modellsätze |
| DE | B2–C1 | *Profile Deutsch*, Goethe B2/C1 *Prüfungsziele* | Goethe B2/C1 Modellsätze, TestDaF Modellsatz |
| EN | B2 | English Grammar Profile / English Vocabulary Profile (B2) | B2 First sample papers |
| EN | C1 | EGP / EVP (C1), British Council–Eaquals Core Inventory | C1 Advanced sample papers |
| EN | IELTS | band descriptors (Writing, Speaking) | IELTS sample tests (Academic) |

For each level, the map is a table in `languages/coverage/<track>-<level>.md`:
inventory item (theme, function, grammar point, exam task type) → module id.
Done when every item has a module and no module is empty of items.

**ES and PT are a different, lighter kind of track (decided 2026-12-10).** The
learner already speaks conversational Latin American Spanish and Brazilian
Portuguese (A2–B1); grammar and lexicon are the weak point, and no DELE or
Celpe-Bras sitting is planned. So these two tracks are a personal "catch-up"
review, not full exam depth: A2 → B2 only (a brief A1 review first, not
skipped), 52 modules each, self-check `AUDIT` checkpoints only, no `EXAM-*`
items — `trackSummary()`'s "level reached" stays unset for both by design.
Grammar/lexicon scope leans on the Instituto Cervantes *Plan curricular del
Instituto Cervantes* (Spanish, genuinely CEFR-built) and, for Portuguese, the
*Quadro de Referência para o Ensino de Português no Estrangeiro* (QuaREPE,
European-Portuguese-oriented but CEFR-aligned) and Celpe-Bras's own *matriz de
referência* for topic/function coverage, adapted to a Brazilian register. A
full per-item coverage map (as FR/DE/EN have) is not planned for these two,
since there is no official exam to calibrate against — what exists is the
module list itself in `scripts/data/languages/syllabus.mjs`.

## 4. Lesson videos

Data, per lesson in `scripts/data/languages/lessons/<lang>/<level>.mjs`:

```js
videos: [
  { id: "dC6ZGLzdaTs", title: "…", channel: "DW Deutsch lernen", start: 0 }, // first = shown
  { id: "…", title: "…", channel: "…" },                                      // fallbacks
],
```

- Player: click-to-load facade (thumbnail first, iframe only on click) on
  `youtube-nocookie.com`; CSP gains `frame-src https://www.youtube-nocookie.com`
  and `img-src https://i.ytimg.com`; the iframe carries
  `referrerpolicy="strict-origin-when-cross-origin"`, because Recall's
  `Referrer-Policy: same-origin` otherwise breaks embeds (YouTube error 153).
- "Doesn't fit" button: moves to the next candidate; the choice is stored per
  module in Neon. Without candidates left, a link to a YouTube search.
- `npm run check:videos`: every id through YouTube oEmbed (no key) → title and
  channel match, still public and embeddable. Weekly CI run as a safety net.
- Picking: `npm run find:videos -- --track fr --level A1` (key entered once
  with `scripts/set-youtube-key.sh`, hidden input, never committed). It reads
  each trusted channel's uploads playlist through the YouTube Data API v3
  (1 quota unit per 50 videos, cached in git-ignored `.cache/youtube/`), not
  `search.list` (100 units a search, ~100 a day), so every level fits in one
  day's quota. Ranking: the module title's words (with French equivalents)
  in the video title, 3–20 minutes, the module's level; at most two per
  channel, never a video another lesson uses. Then `npm run check:videos`
  and a human read of the titles: off-topic matches are replaced by hand.
  No scraping of YouTube pages.
- Trusted channels (ids in `scripts/find-videos.mjs`; extend as found):
  - DE: DW Deutsch lernen (*Nicos Weg* A1–B1, graded, ideal backbone),
    Easy German, Deutsch mit Marija, Deutsch für Euch (grammar).
  - FR: Français avec Pierre, Easy French, Learn French With Alexa,
    innerFrench (B1+), Comme une Française; added 2026-12-10 from the
    FR-A1-01…08 picks: La prof Elisabeth (short A1/A2 DELF dialogues),
    The perfect French with Dylane, Learn French with Lexie, French with
    Clémence, Français Facile - Easy French (DELF practice).
  - EN: BBC Learning English, Cambridge English, IELTS channels (E2 IELTS,
    IELTS Liz), English with Lucy.

## 5. Phases

### Phase 1: infrastructure
- [x] Lesson video player, `videos` in the lesson schema, CSP and referrer,
      "doesn't fit" stored in Neon, `npm run check:videos` + weekly CI
- [x] Videos for the 8 FR A1 lessons (23 candidates, all pass `check:videos`)
- [x] Ids with 2–3 digits; place numbering in the UI (`A1·05`, checkpoints `✓3`);
      levels may not go backwards; a started module stays open when a new one
      is inserted before it

### Phase 2: full syllabus (titles, skills, can-do, coverage map) — one PR per track
- [x] FR: coverage map A1–C1 (`languages/coverage/fr.md`), syllabus at 142 modules
      (A1 20, A2 21, B1 33, B2 32, C1 36), 13 checkpoints
- [x] DE: coverage map A1–C1 (`languages/coverage/de.md`), syllabus at 145 modules
      (A1 22, A2 23, B1 32, B2 32, C1 36), 13 checkpoints
- [x] EN: coverage map (`languages/coverage/en.md`), syllabus at 71 modules
      (B2 stage 24, C1 blocks 1–4: 37, Block 5 IELTS Academic 8.0: 10)
- [x] Checkpoints re-spaced: FR and DE one per ~10 modules; EN B2 has two, the
      C1 blocks close on their part mocks, the IELTS block on a checkpoint
- [x] An IELTS mock (`/ielts-mock`, closing Block 5 on `EN-EXAM-5`; own format
      from Cambridge's: single-play listening, no Use of English, Task 1/Task 2
      writing, no-partner speaking, band 1-9 scoring)

### Phase 3: lessons, level by level (checked against the demo paper)
Order: what the learner is on first.

| Track | Level | Modules | Lessons written | Videos | Checked vs demo paper |
|---|---|---|---|---|---|
| FR | A1 | 20 | 20 | 8 | yes (20 of 20) |
| DE | A1 | 22 | 15 | 0 | — |
| EN | B2 | 24 | 24 | 24 | cross-checked vs cae-mock skill (2026-12-12) |
| FR | A2 | 21 | 21 | 21 | — |
| DE | A2 | 23 | 0 | 0 | — |
| EN | IELTS (block 5) | 10 | 10 | 10 | cross-checked vs ielts-mock skill (2026-12-12) |
| FR | B1 | 33 | 33 | 33 | — |
| DE | B1 | 32 | 0 | 0 | — |
| EN | C1 (blocks 1–4) | 37 | 37 | 36 | cross-checked vs cae-mock skill (2026-12-12) |
| FR | B2 | 32 | 32 | 30 | — |
| DE | B2 | 32 | 0 | 0 | — |
| FR | C1 | 36 | 36 | 32 | — |
| DE | C1 | 36 | 0 | 0 | — |

"Cross-checked" (2026-12-12) means the in-app mock's part-by-part item counts
(`src/core/assess.ts`'s `FORMATS`/`FULL_FORMATS`) were compared against this
repo's own officially-sourced format reference (`.claude/skills/cae-mock`,
`ielts-mock`), not against a freshly fetched demo paper PDF. It also added a
`full` option to the in-app mock that uses each part's real official size
instead of the one-sitting-shortened default (`src/core/assess.ts`,
`FULL_FORMATS`/`FULL_OVERRIDES`): B2 First/C1 Advanced Use of English and
Reading, and all three IELTS papers that were cut to one section/passage/task.
FR's mock briefs already matched the real DELF/DALF sizes, so no FR table was
needed. A real pass against the live FEI/Cambridge/IELTS sample papers (the
A1 row's actual "yes") is still open for every other row.

Pace: 8–12 checked lessons per session.

Decided 2026-12-10: every lesson is written in advance in Claude Code
sessions (not generated through the API), one PR per batch, so that Claude
API is left for checking knowledge (practice, checkpoints, mocks). Lesson
files are split by level (`lessons/<lang>/<level>.mjs`) to keep them
reviewable.

### Phase 3b: checkpoints and mocks in the app (decided 2026-12-10)
- [x] Checkpoints and mock exams taken in Recall, written and graded by
      Claude: all four parts, listening read aloud by the browser, speaking
      answered by dictation, scores saved per part. The Claude Code skills
      stay as an alternative.

### Phase 4: videos (last, decided 2026-12-10)
Videos for every written lesson, picked from trusted channels, after the
syllabus and lessons, through the YouTube Data API (the user's key,
entered through a hidden-input script). FR A1 has them: 01–08 picked by
hand, 41–52 through `npm run find:videos` and a read of the titles.

## 6. Definition of done, per lesson
- Builds only on what earlier modules taught (word table in the body).
- Five tasks recognize → transform → produce → translate → speak; one in the
  exam's format, scaled to the level.
- Traps block; real etymology (`*` on reconstructions, "disputed" marked).
- 4–10 cards. Videos are added in phase 4, not per lesson.
- `npm run validate`, typecheck, tests and build pass; one look in the browser.
- After merge: `npm run seed` (cards reach Review in production).

## 7. Sources
- Cambridge guided learning hours: https://support.cambridgeenglish.org/hc/en-gb/articles/202838506-Guided-learning-hours
- Goethe-Institut level FAQ: https://www.goethe.de/ins/gb/de/sta/lon/kur/faq.html
- Goethe A1 Wortliste: https://www.goethe.de/pro/relaunch/prf/ca/A1_SD1_Wortliste_02.pdf
- Goethe A2 Prüfungsziele: https://goethe.de/resources/files/pdf29/Pruefungsziele_Testbeschreibung_A2_SD2.pdf
- DELF A1 demo papers: https://www.france-education-international.fr/diplome/delf-tout-public/niveau-a1/exemples-sujets?langue=fr
- CECRL inventory: https://www.france-education-international.fr/document/cecrl
- YouTube error 153 and Referrer-Policy: https://til.simonwillison.net/youtube/fixing-153-embed
