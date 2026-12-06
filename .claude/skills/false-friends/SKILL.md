---
name: false-friends
description: Table of false friends and meaning shifts for French or German against EN, ES/PT and RU, each with the etymological reason, followed by a mini-test. Use for /false-friends or when the user asks which lookalike words to watch out for on a topic.
argument-hint: "[FR|DE] [topic]"
---

# /false-friends — the translator's filter

Arguments: `$1` FR or DE, `$2` topic (default: the current module's topic).
Start from `languages/cheatsheet.md` §4, then add topic-specific items. Only real
pairs: if unsure a pair is false, leave it out.

## Output

1. **Table**, 8–12 rows:

   | Word | Looks like (EN / ES / PT / RU) | Actually means | The word you wanted | Why (etymology) |
   |---|---|---|---|---|

   Include partial friends (overlap in one sense only) and mark them "partial".
2. **Three memory hooks** — short, vivid sentences that use the trap correctly.
3. **Mini-test** — 6 items, answers not shown:
   - 3 × "what does this sentence mean?"
   - 3 × "say this in FR/DE" where the lookalike is the wrong choice.
   Wait for the answers, then correct.
4. Offer `/anki-export <LANG> false friends <topic>`.
