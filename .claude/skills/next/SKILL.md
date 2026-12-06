---
name: next
description: Course navigator for the languages module. Finds the first open module of a track (EN, FR or DE) in languages/roadmap.md and teaches it as a structured lesson with practice and one media pick; with "done" it closes the module, updates the status table and offers notes and Anki cards. Use when the user says /next, "next lesson", "what's next in French/German/English", or reports a module finished.
argument-hint: "[EN|FR|DE] [done]"
---

# /next — course navigator

Follow the module rules in the repo `CLAUDE.md` ("Languages module"). One target
language per session.

## Arguments

- `$1` track: `EN`, `FR` or `DE`. If missing, read the status table in
  `languages/roadmap.md` and ask which track (one question, three buttons); if the
  user only runs one track today per `/plan today`, suggest that one.
- `$2` optional `done`.

## Without `done`: run the next module

1. Read `languages/roadmap.md`. Find the first line in the track's section that starts
   with `- [ ]`.
2. If it is an `AUDIT` line, say so and run the `/audit` procedure for that track
   and range instead of a lesson (read `.claude/skills/audit/SKILL.md`).
3. Otherwise read the module line (id, topic, bridge) and check
   `languages/notes/` for an existing note with the same id (a module already in
   progress): continue from where it stops instead of restarting.
4. Teach the module in this order. Keep each part short; the user works, you don't
   lecture.
   1. **Goal** — one sentence: what the user can say or understand after this module.
   2. **Why it works this way** — the etymological or structural explanation
      (cite `languages/cheatsheet.md` sections; FR via ES/PT B1 and EN, DE via EN and
      RU cases, EN via register and collocation logic).
   3. **Core material** — the forms, a compact table, 8–15 example sentences in the
      target language. For FR/DE run the method of `/cognates-lesson`; for grammar
      modules, of `/grammar-drill`; for EN, of `/en-upgrade vocab`.
   4. **False friends and sound traps** — mandatory for FR/DE (3–5 items relevant
      to the topic, from the cheatsheet or `/false-friends`); for EN, the Russian
      speaker traps relevant to the topic.
   5. **Practice** — 5 tasks without answers, graded: recognize → transform →
      produce → translate from RU → free production (speak it, 30–60 s). Wait for the
      user's answers, then correct with the reason for each correction.
   6. **Ears and mouth** — one item from `languages/media-library.md` that fits the
      level and topic, with the 6-step protocol, plus one shadowing or
      `/pronunciation` task.
   7. **Done when** — repeat the module's completion criterion from the
      "How a module works" table.
5. End with: "When you've done the practice and the media item, run `/next <LANG> done`."

## With `done`: close the module

1. Find the first open non-AUDIT line of the track; confirm its id with the user only
   if the conversation was about a different module.
2. Change `- [ ]` to `- [x]` on that line and append ` — done YYYY-MM-DD` (today's
   date).
3. Update the status table row: `Done` + 1, `Next` = the next open line's id (an
   AUDIT id is fine). Update `Level now` only when the band's last module is done and
   the band's audit scored ≥ 80 %.
4. If the next open line is an AUDIT line, say the audit is next.
5. Offer `/anki-export <LANG> <module topic>` to save the note and cards, unless a
   note for this id already exists in `languages/notes/`.
6. Do not commit; the user commits roadmap and notes together.
