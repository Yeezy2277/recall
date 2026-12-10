---
name: media
description: Picks one listening or video item from Recall's media ladder that fits the current module and level, and walks through the six-step protocol (cold listen → transcript → mining → shadowing → retelling → cards). Use for /media or when the user wants something to listen to or watch in English, French or German.
argument-hint: "[EN|FR|DE] [topic]"
---

# /media — one item, worked properly

1. Current module: `npm run lang -- status <track>`. The ladder and protocol are in
   `scripts/data/languages/media.mjs` (`media`, `mediaProtocol`); the module page in
   Recall shows the same two picks (`mediaFor` in `src/core/languages.ts`).
2. Recommend **one** item: the resource, what kind of episode to look for (topic,
   5–25 min) and why it fits the module. Don't invent episode titles; say "search its
   archive for …" unless a web search confirms a specific one.
3. Tailor the protocol: what to listen for (the module's grammar, or C1 phrase types
   for EN), which kind of 30–60 s segment to shadow, three retelling prompts.
4. When the user brings back mined phrases: correct them, explain the patterns, and
   write the useful ones as cards (format in `CLAUDE.md`; `dialogue` for chunks,
   `en-upgrade` for EN collocations). Run `npm run validate`, then
   `npm run lang -- step <ID> ears`.
5. A resource that looks gone: say so, pick the next on the same rung, and propose the
   edit to `media.mjs`.
