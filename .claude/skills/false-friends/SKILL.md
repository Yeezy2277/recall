---
name: false-friends
description: False friends and meaning shifts between French or German and EN / ES-PT / RU — a table with the etymological reason for each, a mini-test, and false-friend cards written into Recall. Use for /false-friends or when the user asks which lookalikes to watch on a topic.
argument-hint: "[FR|DE] [topic]"
---

# /false-friends — the translator's filter

`$1` FR or DE, `$2` topic (default: the current module's topic). Start from the
cheatsheet sections `false-friends-fr` / `false-friends-de`
(`scripts/data/languages/cheatsheet.mjs`), then add topic-specific pairs. Only real
pairs: if unsure a pair is false, leave it out.

1. Table, 8–12 rows: Word | Looks like (EN / ES / PT / RU) | Actually means | The word
   you wanted | Why (etymology). Mark partial friends "partial".
2. Three short sentences that use the traps correctly.
3. Mini-test, 6 items, answers hidden: 3 × "what does this mean?", 3 × "say it in
   FR/DE" where the lookalike is wrong. Wait, correct.

## Save to Recall

Every pair the user got wrong, plus the 3–5 most dangerous ones, as
`cardType: "false-friend"` cards (format in `CLAUDE.md`), with an `etymologyBridge`
whose rows say which language is the true friend and which misleads (see
`fr-a1-02-actuellement`). Skip pairs that already have a card (search the card files
by the word). Run `npm run validate`.
