---
name: media
description: Picks one specific audio or video item from languages/media-library.md that fits the current module and level, and walks the user through the 6-step protocol (cold listen → transcript → mining C1 or cognate phrases → shadowing → retelling). Use for /media or when the user wants something to listen to or watch in English, French or German.
argument-hint: "[EN|FR|DE] [topic]"
---

# /media — one item, worked properly

Arguments: `$1` track, `$2` optional topic (default: the next open module's topic in
`languages/roadmap.md`).

1. Read the track's rung table in `languages/media-library.md`; pick the rung that
   matches "Level now" (FR/DE at A1 when nothing is done; EN at C1).
2. Recommend **one** item: the resource, the kind of episode to look for (topic,
   length 5–25 min), and why it fits the module. If you can't confirm a specific
   episode exists, say "search the archive for …" rather than inventing a title.
   Use the web only if a search tool is available and the user wants a concrete link.
3. Give the protocol from the library, tailored:
   - what to listen for (the module's grammar or C1 phrase types),
   - which 30–60 s segment type to shadow,
   - 3 retelling prompts.
4. When the user comes back with notes or mined phrases: correct them, add the
   missing pattern explanations, and offer `/anki-export`.
5. If a resource looks gone, say so and pick the next one on the same rung; suggest
   editing `media-library.md`.
