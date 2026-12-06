# Media library

A ladder per language. `/media` picks one item that fits the current module and
level; it never hands out a whole list. Availability changes: if a source is gone,
`/media` says so and proposes the next one on the same rung.

## Protocol (every item, every language)

1. **Listen cold** (no subtitles): write down the gist in 2–3 sentences in the target language.
2. **Listen with transcript / subtitles** in the target language (never RU).
3. **Mine** 8–12 phrases: for EN, C1 collocations and discourse markers; for FR/DE, cognates and the grammar of the current module.
4. **Shadow** one 30–60 s segment three times; record the third take into `languages/audio/` for `/pronunciation`.
5. **Retell** in 1–2 minutes out loud, using at least 5 mined phrases.
6. Mined phrases go to `/anki-export`.

Screen vs ears: steps 1, 4 and 5 count as "ears and mouth" for the 50/50 rule in `/plan`.

---

## EN · B2 → C1+

| Rung | Resource | Format | Use it for |
|---|---|---|---|
| B2+ | Software Engineering Daily, The Changelog | podcast | engineering vocabulary in natural speech |
| B2+ | Syntax.fm | podcast | front-end talk, informal register, phrasal verbs |
| C1 | Lenny's Podcast | podcast / YouTube | product and stakeholder language, framing trade-offs |
| C1 | ByteByteGo, Hussein Nasser | YouTube | system design explanations to imitate |
| C1 | Acquired, Hard Fork | podcast | storytelling, business vocabulary |
| C1 | The Economist (podcasts, "The Intelligence") | podcast | dense, precise British register |
| C1+ | Hidden Brain, Freakonomics Radio | podcast | narrative arcs, explaining ideas to a lay audience |
| C1+ | Conference talks (QCon, Strange Loop archive, GOTO) | YouTube | Staff-level presentations, Q&A handling |
| Writing | Staff Engineer (W. Larson), The Pragmatic Engineer newsletter | text | executive and engineering prose to mine |

## FR · A1 → C1

| Rung | Resource | Format | Use it for |
|---|---|---|---|
| A1 | Coffee Break French (season 1) | podcast | first sounds, guided explanations |
| A1 | TV5Monde Apprendre (A1 lessons) | web | graded video with exercises |
| A1–A2 | Easy French (street interviews, slow episodes) | YouTube | real speech with FR + EN subtitles |
| A2 | Français Authentique | podcast / YouTube | slow, clear monologues |
| A2–B1 | Journal en français facile (RFI) | podcast | daily news, 10 minutes, transcript available |
| B1 | innerFrench | podcast / YouTube | natural speech at B1, cultural topics |
| B1–B2 | Transfert (Slate.fr) | podcast | personal stories, colloquial register |
| B2 | Le Monde, Le Dessous des cartes | YouTube | explainers, geopolitics vocabulary |
| B2–C1 | France Culture (La Méthode scientifique, Les Pieds sur terre) | podcast | academic and documentary French |
| C1 | France Inter morning interviews | radio / podcast | fast debate, interruptions, register shifts |
| Reading | 1jour1actu (A2), Le Monde (C1) | text | graded to native |

## DE · A1 → C1

| Rung | Resource | Format | Use it for |
|---|---|---|---|
| A1 | Nicos Weg (Deutsche Welle) | web / YouTube | structured A1–B1 course with video |
| A1 | Coffee Break German (season 1) | podcast | guided first steps |
| A1–A2 | Easy German (Super Easy German episodes) | YouTube | street interviews with DE + EN subtitles |
| A2 | Slow German (Annik Rubens) | podcast | slow monologues with transcripts |
| A2–B1 | Langsam gesprochene Nachrichten (DW) | podcast | slow daily news with transcript |
| B1 | logo! (ZDF), Tagesschau in 100 Sekunden | video | short news, Konjunktiv I in the wild |
| B1–B2 | Easy German Podcast | podcast | natural conversation, modal particles |
| B2 | Auf den Punkt (DW), MrWissen2go | podcast / YouTube | explainers, argument structure |
| B2–C1 | Was jetzt? (Die Zeit) | podcast | daily news at native speed |
| C1 | Deutschlandfunk (Hintergrund, Forschung aktuell) | radio / podcast | nominal style, formal register |
| Reading | nachrichtenleicht.de (A2), Die Zeit (C1) | text | graded to native |

---

## Live practice

| Need | Where |
|---|---|
| Tandem partners | Tandem, HelloTalk (opening messages come from `/voice-prep`) |
| Paid conversation | italki / Preply community tutors (conversation, not courses) |
| AI voice drills | Gemini Live, ChatGPT Voice (prompts come from `/pronunciation` and `/voice-prep`) |
| EN mock interviews | peers on Pramp-style platforms, or `/en-upgrade interview` rehearsed out loud |
