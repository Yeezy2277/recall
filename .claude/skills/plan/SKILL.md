---
name: plan
description: Builds the weekly or daily study schedule for the languages module (DE mornings, EN C1 during the workday, FR evenings, Sunday review and live practice) from languages/roadmap.md, with the 50/50 screen-vs-ears rule and a deload week every 7–8 weeks. Use when the user says /plan, asks what to study this week or today, or wants a schedule for one language.
argument-hint: "[week|today|EN|FR|DE]"
---

# /plan — schedule producer

## Inputs

- `languages/roadmap.md`: the status table (next module per track, start date, last
  and next deload week).
- Today's date. Week 1 starts on the roadmap's "Started" date; compute the current
  week number from it.
- `$1`: `week` (default), `today`, or a track (`EN` / `FR` / `DE`) for a plan of that
  track only for the coming week.

## Fixed load

| Slot | Track | Time | Content |
|---|---|---|---|
| Morning, Mon–Sat | DE | 1.5 h | module work (lesson → drills → media) |
| Workday, Mon–Fri | EN | 20–30 min | one `/en-upgrade` task on real material (a Slack message, a PR, a STAR story from Recall) |
| Evening, Mon–Sat | FR | 1.5 h | module work |
| Sunday | all | 2–3 h | hardest topic of the week, `/audit` if due, one live conversation (Tandem / HelloTalk / tutor) |

The 10 h/week budget per new language is the ceiling, not the target: six 1.5 h
sessions = 9 h plus Sunday. When a day is lost, drop the session; never double up
the next day.

## Rules

- **50/50**: at most half of each session at a screen. Mark each block `🖥` (screen:
  reading, exercises, notes) or `🎧` (ears/mouth: listening, shadowing, speaking,
  recording). Every session needs at least one `🎧` block of 30+ min.
- **One language per session**: DE and FR never share a block.
- **Deload every 7–8 weeks**: if the current week is a deload week (from the status
  block, or 7–8 weeks after the last one), plan half the time, only review, media
  and conversation, no new modules. After a deload, set "Last deload week" and "Next
  deload week" in `roadmap.md`.
- **Audits**: if a track's next open line is an AUDIT, schedule it on Sunday.
- **Pace check**: at A1–A2 a module takes ~2 sessions, at B1 ~3, at B2–C1 ~4. If a
  track is more than 2 modules behind that pace, say so and propose the smallest fix
  (fewer media items, not more hours).

## Output

- `week`: a table, Mon–Sun × slots, each cell = module id + concrete task
  (`/next DE` "DE-A1-03 part 1: genders", `/media FR` "Journal en français facile,
  today's episode", etc.), `🖥`/`🎧` marks, then a 3-line summary: modules expected to
  close this week, audits due, deload status.
- `today`: three blocks (morning DE, workday EN, evening FR) or Sunday's block, each
  with the exact command to start it.
- `EN` / `FR` / `DE`: the same week table for that track only.

Do not write the plan to a file unless asked.
