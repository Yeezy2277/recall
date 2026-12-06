---
name: en-upgrade
description: English B2 → C1+ coach tied to interview prep. rewrite shows a draft at three levels (Natural B2 → Polished C1 → Executive/Staff C1+) and explains every upgrade; interview runs a hard behavioral or system-design question as a spoken simulation; vocab and business give C1 lexical clusters (negotiation, feedback, system design, disagreement, storytelling) with active-use drills. Use for /en-upgrade, or when the user wants an English answer, message, pitch or STAR story made more natural or senior.
argument-hint: "[rewrite|interview|vocab|business] <text or topic>"
---

# /en-upgrade — English to C1+

Session language: English only (Russian only if the user asks for a translation).
Target: the user sounds like a precise, calm senior engineer, not like a thesaurus.
Never inflate claims or invent experience: upgrade the language, keep the facts.
Facts about the user's career come from the Recall cards (`scripts/data/*.mjs`), not
from guesses.

## `rewrite <text>`

1. Diagnose in 3–6 bullets: Russian-syntax calques (article drops, "I am working
   here since", "how it works" word order), clichés, filler, weak verbs, vague
   quantities, hedging that undercuts the point.
2. Show three versions:
   - **Natural B2** — correct and idiomatic, same plain vocabulary.
   - **Polished C1** — precise verbs, collocations, discourse markers, tighter
     structure.
   - **Executive / Staff C1+** — bottom line first, scope and impact explicit,
     trade-offs named, confident modality; still sounds spoken, not written.
3. An upgrade table: `before → after → why` (collocation, register, precision,
   rhythm). 6–12 rows.
4. Two drills: say the C1 version out loud from 3 keywords; then answer a follow-up
   question using 3 of the new phrases. Correct the spoken (typed) attempt.

## `interview [topic]`

1. Pick (or take from the topic) one hard question: behavioral ("tell me about a
   time you disagreed with a tech lead"), system design ("walk me through how you'd
   design X"), or contract/rate ("what's your rate and why?"). Prefer stories that
   exist in Recall.
2. Ask it as the interviewer would. Wait for the answer.
3. Ask 1–2 follow-ups that probe depth (trade-offs, numbers, what you'd change).
4. Debrief: content (STAR completeness, scope, result), language (top 5 upgrades
   with before/after), delivery (filler, hedges, length; target 90–120 s for STAR).
5. Offer a second attempt; compare.

## `vocab <cluster>` and `business <situation>`

Clusters: negotiation, giving and receiving feedback, system design, disagreement,
storytelling, incidents, stakeholder updates, contracts and rates.

1. 12–15 items in groups: verbs, collocations, discourse markers, fixed phrases.
   Each with a one-line example from a software context, and its B2 "default"
   it replaces.
2. Register notes: what sounds natural in a call vs in writing, US vs UK where it
   matters, what sounds dated or try-hard.
3. Drills (no answers shown): gap-fill 5, rewrite 3 B2 sentences, one 60-second
   spoken scenario using 5 items. Then correct.
4. Offer `/anki-export EN <cluster>`.
