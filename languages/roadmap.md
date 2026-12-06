# Languages roadmap

One tracker for three tracks. `/next <LANG>` always takes the first open `[ ]`
line of that track; `/next <LANG> done` closes it and updates the status table.
An `AUDIT` line is a checkpoint: `/next` runs `/audit` there instead of a lesson.

## Status

<!-- Updated by /next … done and /audit. Counts exclude AUDIT lines. -->

| Track | Level now | Done | Total | Next | Last audit |
|---|---|---|---|---|---|
| EN | B2 | 0 | 24 | EN-C1-01 | — |
| FR | — | 0 | 40 | FR-A1-01 | — |
| DE | — | 0 | 40 | DE-A1-01 | — |

- Started: 2026-12-07 (week 1)
- Last deload week: —
- Next deload week: week 8 (every 7–8 weeks, see `/plan`)

## How a module works

| | EN (C1 track) | FR / DE (A1 → C1) |
|---|---|---|
| Time | ~2 h over a week, 20–30 min a day | ~4–6 h, 3–4 sessions (≈ 2 modules per 10 h week at A1–A2, 1 at B2–C1) |
| Core | `/next EN` lesson + `/en-upgrade` on real interview material | `/next FR` lesson (`/cognates-lesson`, `/grammar-drill`, `/false-friends` inside) |
| Ears & mouth | one `/media EN` item, one spoken take | one `/media` item, `/pronunciation` or `/voice-prep` at least once |
| Done when | the target phrases come out unprompted in a spoken answer | the 5 tasks are solved without the key, a 1-minute monologue on the topic is recorded |
| Output | note + Anki CSV via `/anki-export` | note + Anki CSV via `/anki-export` |

Level bands map to modules as: A1 = 01–08, A2 = 09–16, B1 = 17–24, B2 = 25–32,
C1 = 33–40. The "Level now" column changes when the last module of a band is done
**and** its audit scored ≥ 80 %.

---

## EN · B2 → C1+ (professional and fluent)

### Block 1 · Precision vocabulary
- [ ] EN-C1-01 · De-clichéing verbs: make/do/get/tell → streamline, walk through, elaborate on, surface
- [ ] EN-C1-02 · Engineering collocations: tight coupling, sustained load, critical path, hard constraint
- [ ] EN-C1-03 · Discourse markers and signposting: having said that, by the same token, to put it into perspective
- [ ] EN-C1-04 · Hedging and modality: certainty scales, softening without sounding unsure
- [ ] EN-AUDIT-1 · `/audit EN` (EN-C1-01…04)

### Block 2 · Interview core
- [ ] EN-C1-05 · The 60-second pitch without Russian syntax (articles, word order, no "I am working since")
- [ ] EN-C1-06 · STAR → Staff-level STAR: scope, trade-off, measurable result, what I'd do differently
- [ ] EN-C1-07 · Thinking aloud in system design: framing, assumptions, back-of-envelope, trade-offs
- [ ] EN-C1-08 · Defending a decision and disagreeing politely ("I see it differently, and here's why")
- [ ] EN-AUDIT-2 · `/audit EN` (EN-C1-05…08)

### Block 3 · Async and stakeholder English
- [ ] EN-C1-09 · Slack and PR descriptions: bottom line first, async-friendly, no filler
- [ ] EN-C1-10 · Code review tone: nits, blocking concerns, suggestions, praise that isn't empty
- [ ] EN-C1-11 · Calls with PMs and stakeholders: framing trade-offs, saying no, pushing back on scope
- [ ] EN-C1-12 · Incidents and postmortems: blameless language, timelines, remediation
- [ ] EN-AUDIT-3 · `/audit EN` (EN-C1-09…12)

### Block 4 · Contracts and rates
- [ ] EN-C1-13 · Rate negotiation: anchoring, ranges, conditional offers ("if…, then I could…")
- [ ] EN-C1-14 · B2B contract vocabulary: SOW, retainer, net 30, IP assignment, termination notice
- [ ] EN-C1-15 · Handling objections and pushback without conceding by reflex
- [ ] EN-C1-16 · Closing and follow-up emails: recap, next steps, deadlines
- [ ] EN-AUDIT-4 · `/audit EN` (EN-C1-13…16)

### Block 5 · Naturalness
- [ ] EN-C1-17 · Phrasal verbs of engineering: roll out, spin up, phase out, iron out, back out of
- [ ] EN-C1-18 · Idioms that land in a tech room (and the dated ones to drop)
- [ ] EN-C1-19 · Connected speech: linking, weak forms, sentence stress, chunking
- [ ] EN-C1-20 · Fillers → strategic pauses; replacing "like / so / actually / basically"
- [ ] EN-AUDIT-5 · `/audit EN` (EN-C1-17…20)

### Block 6 · Executive presence
- [ ] EN-C1-21 · Storytelling arcs: stakes, tension, turn, resolution
- [ ] EN-C1-22 · Executive summaries: BLUF, three-sentence updates, numbers that carry the point
- [ ] EN-C1-23 · Grammar for nuance: inversion, cleft sentences, mixed conditionals
- [ ] EN-C1-24 · Capstone: full mock loop (pitch, behavioral, design, rate talk)
- [ ] EN-AUDIT-6 · `/audit EN` (EN-C1-21…24)

---

## FR · A1 → C1 (bridges: ES/PT B1 for grammar, EN for abstract vocabulary)

### A1
- [ ] FR-A1-01 · Sound system: nasal vowels, silent finals, liaison, the French [y] and [ʁ] · bridge: PT nasals
- [ ] FR-A1-02 · Cognate engine I: -ción/-ção → -tion, -dad/-dade → -té, -mente → -ment · bridge: ES/PT/EN
- [ ] FR-A1-03 · être / avoir, subject pronouns, gender and articles · bridge: ES ser/estar collapse into être
- [ ] FR-A1-04 · Present of -er verbs, negation ne … pas · bridge: ES -ar
- [ ] FR-AUDIT-1 · `/audit FR` (FR-A1-01…04)
- [ ] FR-A1-05 · Numbers, dates, time; soixante-dix and quatre-vingts as vigesimal relics
- [ ] FR-A1-06 · Questions: intonation, est-ce que, inversion, qu'est-ce que
- [ ] FR-A1-07 · aller / faire / venir; futur proche and passé récent · bridge: ES ir a + inf.
- [ ] FR-A1-08 · Partitive du / de la / des, contractions au / du (no ES/PT equivalent)
- [ ] FR-AUDIT-2 · `/audit FR` (FR-A1-05…08)

### A2
- [ ] FR-A2-09 · Passé composé with avoir; past participles · bridge: PT/ES compound past
- [ ] FR-A2-10 · Passé composé with être; agreement of the participle
- [ ] FR-A2-11 · Imparfait vs passé composé · bridge: ES imperfecto / pretérito
- [ ] FR-A2-12 · Object pronouns le / la / lui / leur and their order
- [ ] FR-AUDIT-3 · `/audit FR` (FR-A2-09…12)
- [ ] FR-A2-13 · y and en (Latin ibi / inde) — the pronouns ES/PT lost
- [ ] FR-A2-14 · Reflexive verbs; daily routine
- [ ] FR-A2-15 · Futur simple = infinitive + avoir (Latin cantare habeo) · bridge: ES/PT future
- [ ] FR-A2-16 · Comparatives, superlatives, adverbs in -ment (Latin mente)
- [ ] FR-AUDIT-4 · `/audit FR` (FR-A2-13…16)

### B1
- [ ] FR-B1-17 · Conditionnel présent: politeness and hypotheses
- [ ] FR-B1-18 · Relative pronouns qui / que / dont / où
- [ ] FR-B1-19 · Subjonctif présent I: triggers (il faut que, vouloir que) · bridge: ES subjuntivo
- [ ] FR-B1-20 · Vulgar Latin sound laws: ca → cha, lost intervocalic consonants, s + cons. → é- / ^
- [ ] FR-AUDIT-5 · `/audit FR` (FR-B1-17…20)
- [ ] FR-B1-21 · Plus-que-parfait; si-clauses types 1–2
- [ ] FR-B1-22 · Connectors: cependant, pourtant, donc, alors que, puisque
- [ ] FR-B1-23 · Giving opinions; subjonctif after negated opinion verbs
- [ ] FR-B1-24 · Work and tech French: entretien, déploiement, mise en production, retour d'expérience
- [ ] FR-AUDIT-6 · `/audit FR` (FR-B1-21…24)

### B2
- [ ] FR-B2-25 · Subjonctif II: bien que, quoique, avant que; passé du subjonctif
- [ ] FR-B2-26 · Passive voice, se faire + infinitive, on
- [ ] FR-B2-27 · Gérondif and participe présent
- [ ] FR-B2-28 · Reported speech and concordance des temps
- [ ] FR-AUDIT-7 · `/audit FR` (FR-B2-25…28)
- [ ] FR-B2-29 · Si-clauses type 3, conditionnel passé
- [ ] FR-B2-30 · Nominalization through the Latinate layer of EN (amélioration, mise en œuvre)
- [ ] FR-B2-31 · Register: tu / vous, formal emails and letters
- [ ] FR-B2-32 · Spoken French: dropped ne, ça, on, chunks, verlan basics
- [ ] FR-AUDIT-8 · `/audit FR` (FR-B2-29…32)

### C1
- [ ] FR-C1-33 · Passé simple and literary tenses (recognition)
- [ ] FR-C1-34 · Argument structure: thèse / antithèse / synthèse, nuanced connectors
- [ ] FR-C1-35 · Idioms and expressions imagées
- [ ] FR-C1-36 · Mise en relief: c'est … qui, ce que …, c'est; pronoun clusters
- [ ] FR-AUDIT-9 · `/audit FR` (FR-C1-33…36)
- [ ] FR-C1-37 · Learned vs popular doublets: hôtel / hôpital, frêle / fragile, chose / cause
- [ ] FR-C1-38 · Press reading: Le Monde editorials, summarizing and arguing back
- [ ] FR-C1-39 · Professional French: meetings, negotiation, disagreeing with tact
- [ ] FR-C1-40 · Capstone: 10-minute talk on a project + Q&A
- [ ] FR-AUDIT-10 · `/audit FR` (FR-C1-37…40)

---

## DE · A1 → C1 (bridges: EN for the Germanic core, RU for cases)

### A1
- [ ] DE-A1-01 · Sound system: umlauts, ich-/ach-Laut, final devoicing (like RU), word stress
- [ ] DE-A1-02 · Cognate engine I: Grimm's law + the second consonant shift (water → Wasser, apple → Apfel)
- [ ] DE-A1-03 · sein / haben, pronouns, three genders and der / die / das · bridge: RU three genders
- [ ] DE-A1-04 · Present tense, verb-second (V2) word order
- [ ] DE-AUDIT-1 · `/audit DE` (DE-A1-01…04)
- [ ] DE-A1-05 · Numbers (einundzwanzig order), dates, time
- [ ] DE-A1-06 · W-questions, yes/no questions, nicht vs kein
- [ ] DE-A1-07 · Accusative · bridge: RU винительный
- [ ] DE-A1-08 · Modal verbs and the sentence bracket (Satzklammer)
- [ ] DE-AUDIT-2 · `/audit DE` (DE-A1-05…08)

### A2
- [ ] DE-A2-09 · Perfekt with haben: ge- … -t / ge- … -en
- [ ] DE-A2-10 · Perfekt with sein; Ablaut I (singen–sang–gesungen ↔ sing–sang–sung)
- [ ] DE-A2-11 · Dative and dative prepositions · bridge: RU дательный / предложный
- [ ] DE-A2-12 · Two-way prepositions: wo? (Dat.) vs wohin? (Akk.) · bridge: RU в чём / во что
- [ ] DE-AUDIT-3 · `/audit DE` (DE-A2-09…12)
- [ ] DE-A2-13 · Separable and inseparable prefixes ↔ EN phrasal verbs (aufstehen / get up)
- [ ] DE-A2-14 · Subordinate clauses: weil, dass, wenn — verb at the end
- [ ] DE-A2-15 · Reflexive verbs; Präteritum of sein / haben / modals
- [ ] DE-A2-16 · Adjective endings I: after the definite article
- [ ] DE-AUDIT-4 · `/audit DE` (DE-A2-13…16)

### B1
- [ ] DE-B1-17 · Adjective endings II: indefinite and zero article
- [ ] DE-B1-18 · Genitive and genitive prepositions · bridge: RU родительный
- [ ] DE-B1-19 · Relative clauses
- [ ] DE-B1-20 · Konjunktiv II: würde, wäre, hätte — politeness and wishes
- [ ] DE-AUDIT-5 · `/audit DE` (DE-B1-17…20)
- [ ] DE-B1-21 · Strong-verb Ablaut series, systematically (7 classes)
- [ ] DE-B1-22 · Passive with werden (Vorgangspassiv)
- [ ] DE-B1-23 · Word formation: -ung, -heit, -keit, -schaft ↔ -ing, -hood, -ship; compounds
- [ ] DE-B1-24 · Work and tech German: Vorstellungsgespräch, Bereitstellung, Rückmeldung
- [ ] DE-AUDIT-6 · `/audit DE` (DE-B1-21…24)

### B2
- [ ] DE-B2-25 · Infinitive clauses: zu, um … zu, ohne … zu, statt … zu
- [ ] DE-B2-26 · Konjunktiv I: reported speech in the news
- [ ] DE-B2-27 · Passive alternatives: sich lassen, sein + zu, Zustandspassiv
- [ ] DE-B2-28 · n-declension; Plusquamperfekt
- [ ] DE-AUDIT-7 · `/audit DE` (DE-B2-25…28)
- [ ] DE-B2-29 · Modal particles: doch, mal, ja, eben, halt
- [ ] DE-B2-30 · Funktionsverbgefüge: in Frage kommen, zur Verfügung stellen
- [ ] DE-B2-31 · Connectors: obwohl, trotzdem, je … desto, zwar … aber
- [ ] DE-B2-32 · Register: Sie / du, formal emails, Amtsdeutsch
- [ ] DE-AUDIT-8 · `/audit DE` (DE-B2-29…32)

### C1
- [ ] DE-C1-33 · Nominal style and extended participle attributes (der von uns entwickelte Ansatz)
- [ ] DE-C1-34 · Konjunktiv II past; complex conditionals
- [ ] DE-C1-35 · Idioms and Redewendungen
- [ ] DE-C1-36 · Prefix semantics: ver-, zer-, ent-, er-, be-
- [ ] DE-AUDIT-9 · `/audit DE` (DE-C1-33…36)
- [ ] DE-C1-37 · Latin and French loans in German; doublets (Pfalz / palace, Pforte / port)
- [ ] DE-C1-38 · Press reading: Die Zeit / FAZ, summarizing and arguing back
- [ ] DE-C1-39 · Professional German: meetings, negotiation, disagreeing with tact
- [ ] DE-C1-40 · Capstone: 10-minute talk on a project + Q&A
- [ ] DE-AUDIT-10 · `/audit DE` (DE-C1-37…40)

---

## Audit log

<!-- /audit appends one line per run: date · track · range · score · weak spots -->
