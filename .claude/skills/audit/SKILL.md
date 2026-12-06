---
name: audit
description: Checkpoint every 4 modules of a track — computes completion of languages/roadmap.md, then runs a 10-task mixed test on the material covered since the last audit, scores it and logs the result. Use for /audit, when /next reaches an AUDIT line, or when the user wants to check progress in EN, FR or DE.
argument-hint: "[EN|FR|DE]"
---

# /audit — prove it before moving on

Argument: `$1` track (ask if missing).

## 1. Numbers

From `languages/roadmap.md`, for the track:
- modules done / total (exclude AUDIT lines), as a percentage;
- per level band: done / total;
- the range under audit: the 4 modules before the first open AUDIT line (or, if
  none is open, the last 4 done);
- weeks since "Started" and the pace vs plan (`/plan` pace rule).

## 2. Test: 10 tasks, no answers shown

Built from the audited modules and any notes in `languages/notes/` with their ids
(use "My mistakes" sections first). Mix:

| # | FR / DE | EN |
|---|---|---|
| 1–2 | cognate decoding: meaning of unseen words via a law | upgrade 2 B2 sentences to C1 |
| 3–4 | grammar transformation | grammar for nuance (inversion, conditionals, modality) |
| 5–6 | translate from RU | collocations / phrasal verbs gap-fill |
| 7 | false friend trap | register: rewrite for Slack vs for an exec |
| 8 | short reading (60–80 words) + 1 question | discourse markers in a paragraph |
| 9 | listening substitute: dictation-style sentence the user types from memory after reading it once | STAR answer outline under 90 s |
| 10 | spoken: 60 s monologue on a module topic (typed or recorded) | spoken: 60 s answer to an interview question |

Ask all 10 at once, numbered. Wait for the answers.

## 3. Score and decide

- Score each 0 / 0.5 / 1 with a one-line reason. Total in %.
- ≥ 80 %: pass. Mark the AUDIT line `- [x] … — YYYY-MM-DD · NN %`, set "Last audit"
  in the status table, and if the band is complete update "Level now".
- 60–79 %: pass with a repair list: 2–3 targeted `/grammar-drill` or
  `/false-friends` runs to schedule this week (mark the line done).
- < 60 %: do not mark it done; prescribe a review of the weakest 1–2 modules and a
  re-audit next Sunday.
- Append one line to "## Audit log" at the end of the roadmap:
  `YYYY-MM-DD · FR · FR-A1-01…04 · 85 % · weak: partitive, nasal vowels`.
