export const c1 = [
  // ------------------------------------------------------------------ EN-C1-01
  {
    moduleId: "EN-C1-01",
    goal: "Replace a vague make/do/get/tell verb with the precise C1 verb a sentence actually needs.",
    body: `## The verb that does nothing

*Make, do, get, tell, say* carry almost no meaning of their own — they're safe
defaults, which is exactly why B1/B2 English leans on them. C1 is marked by the
opposite habit: picking a verb that already contains the meaning, so the rest
of the sentence can be shorter.

| Vague | Precise C1 | Example |
|---|---|---|
| make better | **streamline, refine, overhaul** | *We streamlined the deploy pipeline.* |
| make worse | **undermine, exacerbate** | *The patch exacerbated the latency issue.* |
| do a presentation | **walk through, deliver** | *I'll walk the team through the design.* |
| get better / worse | **improve / deteriorate** | *Throughput deteriorated under load.* |
| tell someone about | **brief, elaborate on** | *Let me elaborate on the trade-off.* |
| show | **surface, highlight, demonstrate** | *The dashboard surfaces the error rate.* |
| talk about | **address, delve into, touch on** | *We'll address that in the Q&A.* |

CAE Part 1 (multiple-choice cloze) often tests exactly this: four words that are
near-synonyms, only one of which collocates with the noun in the gap.

## Why this isn't just "bigger words"

A precise verb lets you drop a whole adverb or clause. *Make it work better* →
*refine it*; *do it do it really well* → *master it*. Precision is compression,
not decoration — a C1 text is shorter and clearer, not longer.`,
    traps: `- Calquing a Russian do-everything verb (*сделать, провести*) straight into *do* or *make*: *do a presentation* sounds like a translation; native English says **deliver** or **give** a presentation.
- Overusing *get* where Russian's *получить* is flexible: *get better* is fine casually, but a C1 register wants **improve**.
- Reaching for *say* in formal reporting where English prefers **state, note, mention**: *The report says that…* → *The report states that…*
- Stacking an adverb onto a weak verb instead of choosing a stronger one: *do it very carefully* → **execute it carefully**, or better, a verb that already implies care.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Pick the C1 verb that collocates, not just one that's close in meaning: 1) The team will (make / deliver) a walkthrough of the new API. 2) Latency (got / deteriorated) sharply after the migration. 3) Let me (tell / elaborate on) the rollback plan.",
        reference: "1) deliver a walkthrough; 2) deteriorated sharply; 3) elaborate on the rollback plan — each is the collocation a native text would actually use.",
        points: ["deliver, not make, with a walkthrough/presentation", "deteriorate for a worsening metric", "elaborate on, not tell, before a noun phrase"],
      },
      {
        kind: "transform",
        prompt: "Replace the vague verb with a precise C1 one, keeping the meaning: 1) We did a big refactor of the auth service. 2) The new index made the queries better. 3) I'll tell you about the incident tomorrow.",
        reference: "1) *We overhauled the auth service.* 2) *The new index improved the queries.* 3) *I'll brief you on the incident tomorrow.*",
        points: ["overhaul for a large refactor", "improve rather than made better", "brief someone on, not tell about"],
      },
      {
        kind: "produce",
        prompt: "Write 3 sentences about a real piece of work, each replacing make/do/get/tell with a precise verb from the table or one you know of similar register.",
        reference: "For example: *We streamlined the onboarding flow. Load times deteriorated under the new config. I briefed the on-call engineer before handing off.*",
        points: ["at least three distinct precise verbs", "each collocates naturally with its object", "no leftover make/do/get/tell doing the real work"],
      },
      {
        kind: "translate",
        prompt: "Translate, choosing the precise verb: «Мы сделали презентацию нового API. Производительность стала хуже после обновления. Я расскажу подробнее об этом на звонке.»",
        reference: "*We delivered a presentation on the new API. Performance deteriorated after the update. I'll elaborate on that on the call.*",
        points: ["deliver a presentation, not make", "deteriorated for performance getting worse", "elaborate on for giving more detail"],
      },
      {
        kind: "speak",
        prompt: "In 30–40 seconds, describe a recent change you made at work, using at least four precise verbs from this lesson (streamline, overhaul, deteriorate, improve, brief, elaborate on, surface, address).",
        reference: "For example: *We overhauled the caching layer last sprint. Response times had deteriorated under peak load, so I briefed the team on a redesign, and the new version improved p99 latency by half. I addressed the rollout risk by shipping it behind a flag.*",
        points: ["four or more precise verbs used naturally", "each fits its object/collocation", "no filler make/do/get carrying the main meaning"],
      },
    ],
    cards: [
      { slug: "en-c1-01-deliver-not-make", cardType: "grammar", prompt: "Why does «deliver a presentation» sound more native than «make a presentation»?", shortAnswer: "«Deliver» is the verb that actually collocates with «presentation» in formal English; «make» is a generic default that reads as translated.", answer: "English collocations are fixed pairings, not freely combinable: you *deliver* a presentation, *give* a talk, *make* a decision. Precision at C1 means knowing which generic verb each noun actually pairs with, rather than defaulting to *make* or *do* for everything." },
      { slug: "en-c1-01-deteriorate", cardType: "grammar", prompt: "What's the C1 upgrade of «get worse» for a metric like latency or error rate?", shortAnswer: "Deteriorate.", answer: "*Deteriorate* is the standard verb for a metric or condition worsening over time; it's shorter and more precise than *get worse*, and it's the register CAE Reading and Use of English texts use for this exact meaning." },
      { slug: "en-c1-01-brief-vs-tell", cardType: "grammar", prompt: "What's the difference in register between «tell someone about X» and «brief someone on X»?", shortAnswer: "«Tell about» is neutral/casual; «brief on» is the formal, work-register version used for structured updates.", answer: "*Brief* implies a planned, structured transfer of information — the kind you'd give before a meeting or incident response — while *tell* is unmarked and works for anything from gossip to instructions. Use *brief on* when the content matters and the setting is professional." },
      { slug: "en-c1-01-streamline-overhaul", cardType: "grammar", prompt: "What's the difference between «streamline» and «overhaul» when talking about a process or codebase?", shortAnswer: "«Streamline» removes friction from something that mostly works; «overhaul» replaces or rebuilds it substantially.", answer: "*Streamline the deploy pipeline* suggests cutting steps and making it faster, keeping the core approach. *Overhaul the auth service* suggests a structural rebuild. Choosing between them signals how big a change you actually mean — useful precision in a status update or a design doc." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-02
  {
    moduleId: "EN-C1-02",
    goal: "Choose the word that collocates in an academic or engineering context, not just one that's close in meaning.",
    body: `## Collocation, not synonymy

Two words can mean almost the same thing and still not be interchangeable in a
sentence. English *risk* pairs with **pose** or **run**, not *make* or *do*:
*the change poses a risk*, not *the change makes a risk*. This is what CAE Part
1 tests directly — four near-synonyms, one collocates, three don't.

| Collocation | Not this | Context |
|---|---|---|
| **pose a risk / threat** | make a risk | *The outage poses a reputational risk.* |
| **run a risk** | take a risk (of something specific) | *We run the risk of data loss.* |
| **tight coupling** | strong coupling | *The modules suffer from tight coupling.* |
| **sustained load** | continuous load | *The service held up under sustained load.* |
| **draw a conclusion** | make a conclusion | *We can draw one conclusion from this data.* |
| **reach a consensus** | make a consensus | *The team reached a consensus on the schema.* |
| **conduct an investigation** | make an investigation | *We conducted a root-cause investigation.* |
| **have an impact on** | make an impact on (also fine, but weaker fit in writing) | *The change had a measurable impact on latency.* |

## Learning collocations instead of words

Don't memorise *risk* alone — memorise *pose a risk*, *run a risk*, *mitigate a
risk* as single chunks. Engineering and academic English is built from a
relatively small set of these verb-noun pairs; knowing them is most of what
separates a C1 text from a B2 one that's merely grammatically correct.`,
    traps: `- Defaulting to *make* with any abstract noun: *make a risk, make an impact, make a conclusion* — all wrong collocations, even though *make* is grammatical.
- Russian *сделать вывод* calques directly into *make a conclusion*; the correct pairing is **draw a conclusion**.
- *Strong coupling* is a reasonable guess from *strong* = intense, but the fixed engineering term is **tight coupling** (and its opposite, **loose coupling**).
- *Continuous load* is understandable but not the term engineers use for "load sustained over time without dropping" — that's **sustained load**.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Choose the word that collocates: 1) The outage (poses / makes) a reputational risk. 2) We (drew / made) the conclusion that the cache was stale. 3) The two services suffer from (tight / strong) coupling.",
        reference: "1) poses; 2) drew; 3) tight — each is the fixed collocation, regardless of what sounds equally logical.",
        points: ["pose a risk, not make", "draw a conclusion, not make", "tight coupling, not strong coupling"],
      },
      {
        kind: "transform",
        prompt: "Fix the collocation error: 1) This change makes a risk of downtime. 2) We made a consensus after the retro. 3) The team made an investigation into the incident.",
        reference: "1) *This change poses a risk of downtime.* 2) *We reached a consensus after the retro.* 3) *The team conducted an investigation into the incident.*",
        points: ["pose, not make, a risk", "reach, not make, a consensus", "conduct, not make, an investigation"],
      },
      {
        kind: "produce",
        prompt: "Write 3 sentences about a technical topic you know, each using one collocation from the table (pose a risk, draw a conclusion, sustained load, tight/loose coupling, reach a consensus, conduct an investigation).",
        reference: "For example: *Tight coupling between the billing and auth services posed a risk during the migration. Under sustained load, the queue backed up. We conducted an investigation and drew one clear conclusion: the retry logic was the cause.*",
        points: ["three correct collocations, not near-misses", "each fits naturally in its sentence", "no make/do substituted for the fixed verb"],
      },
      {
        kind: "translate",
        prompt: "Translate, using the right collocations: «Эта зависимость создаёт риск сбоя. Мы провели расследование и сделали один вывод. Команда достигла консенсуса по архитектуре.»",
        reference: "*This dependency poses a risk of failure. We conducted an investigation and drew one conclusion. The team reached a consensus on the architecture.*",
        points: ["poses a risk, not creates/makes", "conducted an investigation, drew a conclusion", "reached a consensus"],
      },
      {
        kind: "speak",
        prompt: "In 30–40 seconds, describe a technical risk or decision from your own work, using at least three collocations from this lesson.",
        reference: "For example: *We had a dependency that posed a real risk under sustained load. After an incident, we conducted an investigation and drew the conclusion that the coupling was too tight. The team reached a consensus to split the service.*",
        points: ["three or more correct collocations", "natural flow, not a list of phrases", "no make/do substituted for a fixed verb"],
      },
    ],
    cards: [
      { slug: "en-c1-02-pose-a-risk", cardType: "grammar", prompt: "What's the fixed collocation for «create a risk» in formal and engineering English?", shortAnswer: "Pose a risk (or run a risk, for the party exposed to it).", answer: "*Pose* is the verb a risk, threat or challenge collocates with when something external creates it: *the bug poses a risk*. *Run a risk* is used from the exposed party's side: *we run the risk of data loss*. *Make a risk* is not idiomatic English despite being grammatical." },
      { slug: "en-c1-02-draw-a-conclusion", cardType: "grammar", prompt: "Why is «draw a conclusion» correct and «make a conclusion» wrong, even though both are grammatical?", shortAnswer: "English fixes this collocation as «draw», not «make» — it's a convention, not a logical rule.", answer: "Collocations are arbitrary pairings fixed by usage, not derivable from grammar or logic — which is exactly why they have to be learned as chunks. «Draw a conclusion» is the only acceptable form in standard English; «make a conclusion» reads as a direct, ungrammatical-sounding calque from languages that use their equivalent of «make» here." },
      { slug: "en-c1-02-tight-loose-coupling", cardType: "grammar", prompt: "What's the engineering term for two modules that depend on each other's internals too much — and its opposite?", shortAnswer: "Tight coupling; the opposite is loose coupling.", answer: "«Tight coupling» means two components are hard to change independently because they depend on each other's internals; «loose coupling» is the design goal — components that interact through a stable interface and can change independently. «Strong coupling» is understandable but not the standard term." },
      { slug: "en-c1-02-sustained-load", cardType: "grammar", prompt: "What's the standard engineering phrase for load that continues at a high level over time, as opposed to a brief spike?", shortAnswer: "Sustained load.", answer: "«Sustained load» specifically contrasts with a short spike: it's the term used in load-testing reports and incident postmortems for load that the system had to handle continuously, not momentarily. «Continuous load» is understandable English but not the fixed term engineers reach for." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-03
  {
    moduleId: "EN-C1-03",
    goal: "Use high-register phrasal verbs (roll out, phase out, iron out, account for, bear out) correctly in writing and speech.",
    body: `## Phrasal verbs aren't just casual

B1/B2 learners often treat phrasal verbs as informal and avoid them in writing.
At C1, a specific set of phrasal verbs *is* the formal, professional register —
CAE Part 2's open cloze regularly tests them because native writers reach for
them automatically.

| Phrasal verb | Meaning | Example |
|---|---|---|
| **roll out** | release gradually to users | *We're rolling out the feature to 10% of traffic.* |
| **phase out** | remove gradually over time | *The old API will be phased out by Q3.* |
| **iron out** | resolve small remaining problems | *We ironed out the last edge cases before launch.* |
| **account for** | explain, or make up a proportion of | *The cache miss accounts for most of the latency.* |
| **bear out** | confirm, prove to be true | *The post-launch metrics bore out our hypothesis.* |
| **scale back** | reduce the size or scope of | *We scaled back the migration to just one region.* |
| **fall through** | fail to happen as planned | *The vendor deal fell through at the last minute.* |

## Why they resist literal translation

*Account for* doesn't mean "to make an account" — it means to explain
something's cause, or to represent a share of a total. Russian has no single
verb that does both; this is exactly why phrasal verbs have to be learned as
whole units with their own meaning, not decoded word by word.`,
    traps: `- Treating phrasal verbs as inherently casual and avoiding them in a formal report — the ones in this lesson belong in a postmortem or a design doc exactly as they are.
- Decoding *account for* literally ("account" = счёт) instead of learning it as "explain" or "make up a share of": *Cache misses account for 80% of the latency* has nothing to do with accounting.
- Confusing *bear out* (confirm) with *bear with* (be patient) — unrelated meanings that share one word.
- Using *roll out* and *phase out* backwards: *roll out* is introducing something new; *phase out* is removing something old. They're opposites, not synonyms.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Choose the correct phrasal verb: 1) The legacy endpoint will be (rolled out / phased out) by year end. 2) Database latency (accounts for / bears out) most of the response time. 3) We (ironed out / scaled back) the remaining bugs before the release.",
        reference: "1) phased out; 2) accounts for; 3) ironed out — each matches the meaning: removing gradually, explaining a proportion, resolving small issues.",
        points: ["phase out = remove gradually", "account for = explain/make up a share", "iron out = resolve small remaining problems"],
      },
      {
        kind: "transform",
        prompt: "Rewrite using a phrasal verb from the lesson: 1) We will remove the old dashboard gradually over the next quarter. 2) The results confirmed what we expected. 3) We reduced the scope of the rollout to one team.",
        reference: "1) *We will phase out the old dashboard over the next quarter.* 2) *The results bore out what we expected.* 3) *We scaled back the rollout to one team.*",
        points: ["phase out for gradual removal", "bear out (past: bore out) for confirming", "scale back for reducing scope"],
      },
      {
        kind: "produce",
        prompt: "Write 3 sentences about a real or hypothetical project update, each using a different phrasal verb from this lesson.",
        reference: "For example: *We're rolling out the new onboarding flow to 20% of users this week. Early metrics bear out our assumption that it reduces drop-off. We'll iron out the remaining edge cases before a full rollout.*",
        points: ["three distinct phrasal verbs, correctly used", "meaning matches the verb (not swapped)", "reads naturally in a project-update register"],
      },
      {
        kind: "translate",
        prompt: "Translate, using phrasal verbs from this lesson: «Старый API постепенно выведут из эксплуатации. Данные подтвердили нашу гипотезу. Мы устранили последние проблемы перед релизом.»",
        reference: "*The old API will be phased out. The data bore out our hypothesis. We ironed out the last issues before the release.*",
        points: ["phased out for gradual removal", "bore out for confirming a hypothesis", "ironed out for resolving final issues"],
      },
      {
        kind: "speak",
        prompt: "In 30–40 seconds, give a short status update on a real or imagined project, using at least three phrasal verbs from this lesson.",
        reference: "For example: *We rolled out the new caching layer last week. Early numbers bear out what we expected — latency's down. One vendor integration fell through, so we scaled back that part of the plan, but we're ironing out the last details on the rest.*",
        points: ["three or more phrasal verbs used correctly", "meanings match their verbs", "sounds like a natural status update, not a list"],
      },
    ],
    cards: [
      { slug: "en-c1-03-roll-out-vs-phase-out", cardType: "grammar", prompt: "What's the difference between «roll out» and «phase out»?", shortAnswer: "«Roll out» introduces something new gradually; «phase out» removes something old gradually. They're opposites.", answer: "Both describe a gradual process, but in opposite directions: a feature is *rolled out* to more users over time, while a deprecated system is *phased out* of use over time. Mixing them up is a common and noticeable error at this level." },
      { slug: "en-c1-03-account-for", cardType: "grammar", prompt: "What does «account for» mean in «cache misses account for 80% of the latency»?", shortAnswer: "Make up, or represent, that share of the total.", answer: "«Account for» has two related senses: to explain a cause (*what accounts for the slowdown?*), and to represent a proportion of a total (*it accounts for 80% of the cost*). Neither sense relates to literal accounting, which is why decoding it word-by-word fails." },
      { slug: "en-c1-03-bear-out", cardType: "grammar", prompt: "What does «the data bore out our hypothesis» mean?", shortAnswer: "The data confirmed the hypothesis was correct.", answer: "«Bear out» means to confirm or prove something true, usually with evidence: *the results bore out what we expected*. Don't confuse it with the unrelated «bear with» (be patient with someone) — they share a verb but nothing else." },
      { slug: "en-c1-03-iron-out", cardType: "grammar", prompt: "When would you say you «ironed out» a problem rather than «fixed» it?", shortAnswer: "When it's one of several small, remaining issues being resolved before something is finished or shipped.", answer: "«Iron out» specifically suggests smoothing over the last minor wrinkles in something that's otherwise ready — *iron out the edge cases before launch* — rather than a single, major fix. It carries a sense of finishing touches, not the main repair." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-04
  {
    moduleId: "EN-C1-04",
    goal: "Build the correct derived form of a word from its root, using Latinate prefixes and suffixes.",
    body: `## Word families from one root

CAE Part 3 gives you a root word and a gap, and asks for the right derived
form: a noun, adjective, verb or negative. C1 means recognising the pattern
fast, not guessing.

| Root | Noun | Adjective | Verb | Negative |
|---|---|---|---|---|
| depend | depend**ence** | depend**ent** | depend (on) | in**depend**ent |
| reli- | reli**ance** | reli**able** | rely (on) | un**reli**able |
| sustain | sustain**ability** | sustain**able** | sustain | un**sustain**able |
| scale | scal**ability** | scal**able** | scale | un**scal**able |
| access | access | access**ible** | access | in**access**ible |
| secure | secur**ity** | secure | secure | in**secure** |
| maintain | maint**enance** | maintain**able** | maintain | un**maintain**able |

## Prefixes that negate, by root type

- **un-**: the default for most adjectives and past participles (*unreliable,
  unsustainable, undocumented*).
- **in- / im-**: Latinate roots, often before a vowel or *p/b/m* (*inaccessible,
  impossible, immeasurable*).
- **dis-**: reversal or absence (*disconnect, disagree, discontinue*).
- **ir- / il-**: before *r* / *l* (*irreversible, illegible*).

There's no single rule that predicts which prefix a given root takes — this is
memorised per word family, which is exactly why a table like this one earns its
place over a rule you'd have to guess from.`,
    traps: `- Guessing *-ity* on every noun (it's common, but *dependence, reliance, maintenance* don't take it) — each root has its own fixed suffix.
- Choosing the wrong negative prefix: *unaccessible* (should be **inaccessible**), *inreliable* (should be **unreliable**) — there's no shortcut, these are memorised per word.
- Confusing *dependent* (adjective: *dependent on*) with *dependant* (noun, chiefly British: a person who depends on you) — same sound, different word and spelling.
- Over-suffixing: adding *-able* to a noun that's already an adjective, or stacking two suffixes where English only uses one (*reliabil-ity-able* and similar errors).`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Choose the correct derived form: 1) The system's (dependence / dependency) on a single vendor is a risk. 2) The new design is far more (scalable / scaleable). 3) The service was (unaccessible / inaccessible) for an hour.",
        reference: "1) dependency is also acceptable (dependence is the more formal noun); 2) scalable; 3) inaccessible — each is the standard derived form.",
        points: ["dependence/dependency as the noun form", "scalable, one word, no extra e", "inaccessible, not unaccessible"],
      },
      {
        kind: "transform",
        prompt: "Fill the gap with the correct form of the root given: 1) The architecture lacks ___ (SUSTAIN). 2) This component is completely ___ (RELY) under load. 3) The outage made the service ___ (ACCESS) for all users.",
        reference: "1) sustainability; 2) unreliable (negative adjective); 3) inaccessible.",
        points: ["sustainability as the noun", "unreliable as the negative adjective", "inaccessible as the negative adjective"],
      },
      {
        kind: "produce",
        prompt: "Write 3 sentences about a system or process you know, each using a different derived form from the table (noun, adjective, or negative).",
        reference: "For example: *The service's scalability was tested under Black Friday load. Our monitoring is unreliable above a certain request rate. We improved the accessibility of the admin panel.*",
        points: ["three distinct correctly-formed derivations", "each fits its grammatical slot (noun/adjective)", "no invented or malformed words"],
      },
      {
        kind: "translate",
        prompt: "Translate, choosing the right derived form: «Масштабируемость этой архитектуры под вопросом. Сервис был недоступен час. Зависимость от одного поставщика — это риск.»",
        reference: "*The scalability of this architecture is in question. The service was inaccessible for an hour. Dependence/dependency on a single vendor is a risk.*",
        points: ["scalability as the noun", "inaccessible as the negative adjective", "dependence or dependency as the noun"],
      },
      {
        kind: "speak",
        prompt: "In 30–40 seconds, describe a system's strengths or weaknesses using at least three derived forms from this lesson's table (e.g. scalability, reliability, dependency, sustainability, accessibility).",
        reference: "For example: *The system's scalability is solid — it handles ten times normal load. Its biggest weakness is reliability: a single dependency on one external service makes it fragile. We're working on sustainability, since the current setup needs constant manual maintenance.*",
        points: ["three or more correctly formed derivations", "each used in its correct grammatical slot", "sounds like a natural technical assessment"],
      },
    ],
    cards: [
      { slug: "en-c1-04-dependence-vs-dependent", cardType: "grammar", prompt: "What's the difference between «dependence», «dependency» and «dependent»?", shortAnswer: "«Dependence»/«dependency» are nouns (the state or thing depended on); «dependent» is the adjective.", answer: "*Dependence* is the abstract state (*our dependence on this vendor*); *dependency* is often used for the concrete thing depended on, especially in software (*a circular dependency*); *dependent* is the adjective (*dependent on a single point of failure*). All three share the root but fill different grammatical slots." },
      { slug: "en-c1-04-inaccessible", cardType: "grammar", prompt: "Why is it «inaccessible», not «unaccessible»?", shortAnswer: "Latinate roots like «access» usually take the in-/im- negative prefix, not un-.", answer: "There's no rule that predicts this perfectly, but a strong tendency holds: words from Latin roots (access, secure, possible) tend to take *in-/im-*, while native or heavily anglicised words tend to take *un-* (unreliable, unsustainable). *Inaccessible* is the fixed, correct form; *unaccessible* is a common but incorrect guess." },
      { slug: "en-c1-04-scalability", cardType: "grammar", prompt: "What's the noun form of «scalable», and what does it mean in an engineering context?", shortAnswer: "Scalability — a system's ability to handle growing load by adding resources.", answer: "*Scalability* names the property itself, as opposed to *scaling* (the act of doing it) or *scale* (the root). In a design doc you'd write *we need to improve the scalability of this service*, not *the scaling* or *the scale*, when talking about the underlying capability." },
      { slug: "en-c1-04-maintenance-not-maintainance", cardType: "grammar", prompt: "How do you spell the noun form of «maintain», and what common misspelling should you avoid?", shortAnswer: "Maintenance — not «maintainance», a common but incorrect spelling that keeps the verb's -ain-.", answer: "The noun drops the verb's spelling pattern entirely: *maintain* → *maintenance*, not *maintainance*. This is one of the more frequently misspelled C1 derivations because the pronunciation doesn't obviously suggest the correct letters." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-37
  {
    moduleId: "EN-C1-37",
    goal: "Fill a grammar-word gap (preposition, determiner, linker) correctly in a C1 text, the way CAE Part 2 tests it.",
    body: `## The words that carry no meaning of their own

CAE Part 2's open cloze removes grammar words, not content words — prepositions,
determiners, conjunctions, linking adverbs. These are the hardest gaps because
you can't guess from meaning; you have to know the fixed pattern.

| Category | Examples | Typical trap |
|---|---|---|
| **Preposition after a verb/adjective** | depend **on**, responsible **for**, aware **of**, consist **of** | each verb/adjective fixes its own preposition; there's no general rule |
| **Determiner** | **the** first time, **a** number of, **no** sooner had… | article choice interacts with the whole clause, not just the noun |
| **Linking adverb** | **however**, **nonetheless**, **furthermore**, **whereas** | each signals a specific logical relation (contrast, addition, concession) — picking the wrong one changes the logic |
| **Relative/linking word** | **which**, **whereby**, **in that**, **given that** | formal written English uses *whereby* and *in that* far more than speech does |

## A worked example

*The system is designed ___ (1) a way that failures are isolated, ___ (2)
means that one service going down does not bring ___ (3) the rest of the
platform. ___ (4), this isolation comes at the cost of extra operational
complexity.*

Answers: (1) **in**, (2) **which**, (3) **down**, (4) **However** — each gap
tests a different fixed pattern: preposition after "designed", a relative
pronoun, a phrasal-verb particle, and a contrastive linker.`,
    traps: `- Translating a preposition literally from Russian: *depend from* (influenced by *зависеть от*) instead of **depend on**.
- Confusing contrastive linkers: *however* needs a full stop or semicolon before it (it's not a conjunction); *although* joins two clauses directly. Mixing their punctuation is a very visible error.
- Dropping the article where English keeps it in a fixed phrase: ~~a number~~ of users → **a** number of users is correct and needed; omitting it is the error.
- Using *whereby* or *in that* in casual speech, where they sound stiff — save them for formal writing; in speech, *where* or *because* usually fits better.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Choose the correct grammar word: 1) The outage was (depend on / due to) a misconfigured load balancer. 2) The service failed, (which / whereby) triggered an automatic rollback. 3) (However / Although) the fix was quick, the root cause took days to find.",
        reference: "1) due to; 2) which (relative pronoun referring back to the whole clause); 3) Although (joins the two clauses directly; However would need a full stop first).",
        points: ["due to for a cause", "which referring to the preceding clause", "although joining two clauses in one sentence"],
      },
      {
        kind: "transform",
        prompt: "Fix the grammar-word error: 1) This behaviour depends from the configuration. 2) The team is responsible of the migration. 3) However the deploy failed, we recovered within minutes.",
        reference: "1) *This behaviour depends on the configuration.* 2) *The team is responsible for the migration.* 3) *Although the deploy failed, we recovered within minutes.* (or: *The deploy failed. However, we recovered within minutes.*)",
        points: ["depend on, not depend from", "responsible for, not responsible of", "although joins clauses; however needs its own clause boundary"],
      },
      {
        kind: "produce",
        prompt: "Write 2 sentences about a technical situation, each correctly using one fixed preposition pattern (depend on, responsible for, aware of, consist of) and one using a linking adverb (however, nonetheless, furthermore).",
        reference: "For example: *The rollout is responsible for most of this week's alerts. The fix is ready; however, we're waiting on a review before shipping it.*",
        points: ["one correctly used fixed preposition pattern", "one correctly punctuated linking adverb", "both sentences read naturally"],
      },
      {
        kind: "translate",
        prompt: "Translate, choosing the correct grammar words: «Это поведение зависит от конфигурации. Команда отвечает за миграцию. Однако исправление заняло больше времени, чем планировалось.»",
        reference: "*This behaviour depends on the configuration. The team is responsible for the migration. However, the fix took longer than planned.*",
        points: ["depends on, not depends from", "responsible for, not responsible of", "however with correct punctuation (comma, own clause)"],
      },
      {
        kind: "speak",
        prompt: "In 30–40 seconds, describe a technical decision or incident, correctly using at least two fixed preposition patterns and one linking adverb from this lesson.",
        reference: "For example: *The outage was due to a misconfigured cache. The on-call engineer was responsible for triage, and the system depends on a single region, which made the recovery slower. Nonetheless, we were back up within the hour.*",
        points: ["two or more correctly used fixed prepositions", "one correctly used linking adverb", "sounds fluent, not like a list of grammar points"],
      },
    ],
    cards: [
      { slug: "en-c1-37-depend-on", cardType: "grammar", prompt: "What's the fixed preposition after «depend», and what's the common Russian-speaker error?", shortAnswer: "«Depend on» — the error is «depend from», calqued from «зависеть от».", answer: "English fixes «depend» with «on», not «from», regardless of what the equivalent preposition is in the learner's own language. This is one of the highest-frequency preposition errors from Russian speakers specifically, because «от» usually maps to «from» elsewhere." },
      { slug: "en-c1-37-however-punctuation", cardType: "grammar", prompt: "Why is «However the fix was quick, the cause took days» punctuated incorrectly?", shortAnswer: "«However» is a linking adverb, not a conjunction — it needs its own clause boundary (a full stop or semicolon before it), not a comma joining two clauses directly.", answer: "«Although» can join two clauses directly in one sentence (*Although X, Y*), but «however» cannot — it must start its own sentence or clause after a full stop or semicolon: *The fix was quick. However, the cause took days.* Treating them as interchangeable is a very common and visible punctuation error at this level." },
      { slug: "en-c1-37-responsible-for", cardType: "grammar", prompt: "What's the fixed preposition after «responsible», and what's a common error?", shortAnswer: "«Responsible for» — not «responsible of».", answer: "«Responsible» always takes «for» when naming what someone is accountable for (*responsible for the migration*). «Responsible of» is not standard English, though it may feel natural if the learner's language uses a genitive-style construction here." },
      { slug: "en-c1-37-whereby", cardType: "grammar", prompt: "What does «whereby» mean, and in what register is it used?", shortAnswer: "«By which» — a formal, written-register relative word, rarely used in speech.", answer: "*Whereby* introduces a clause explaining the method or means by which something happens: *a system whereby failures are isolated automatically*. It's a hallmark of formal written English (reports, proposals, legal text) and sounds stiff in casual conversation, where *where* or a simple relative clause usually fits better." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-05
  {
    moduleId: "EN-C1-05",
    goal: "Rephrase a sentence with a given key word, keeping the exact meaning, the way CAE Part 4 and a mid-answer recovery both need.",
    body: `## Why this skill matters beyond the exam

CAE Part 4 gives you a sentence, a key word, and a gap to fill so the new
sentence means the same thing. It looks like a pure exam trick, but it trains
something genuinely useful: the ability to say the same thing a different way
when your first phrasing runs into trouble mid-sentence in a live conversation
or interview.

| Original | Key word | Transformation |
|---|---|---|
| *It's possible that the deploy caused the outage.* | **MIGHT** | *The deploy **might have caused** the outage.* |
| *I didn't expect the migration to take this long.* | **TOOK** | *The migration **took longer than I had expected**.* |
| *We stopped using the old API because it was unreliable.* | **UNRELIABILITY** | *We stopped using the old API **because of its unreliability**.* |
| *As soon as we shipped the fix, the errors stopped.* | **NO SOONER** | *No sooner **had we shipped** the fix **than** the errors stopped.* |
| *It's essential that someone reviews this before merging.* | **NEEDS** | *This **needs to be reviewed** by someone before merging.* |

## The underlying moves

Most transformations use one of a handful of mechanisms: switching active ↔
passive, a verb ↔ its noun form (*unreliable → unreliability*), a modal for
certainty (*might have*), or a fronted structure for emphasis (*no sooner…
than*). Learn the mechanism, not the individual sentence.`,
    traps: `- Changing the meaning while keeping the key word — the exam (and real speech) only works if the paraphrase is exactly equivalent, not approximately so.
- Forgetting the grammar that a fronted structure forces: *No sooner had we shipped* needs inversion (*had we*, not *we had*) because the sentence starts with a negative adverbial.
- Reaching for the noun form of a verb but keeping the wrong preposition: *because of its unreliability* (not *because its unreliability*, not *due to it is unreliable*).
- Treating this as a memorisation exercise instead of a live-speech skill: in an interview, the same move — "let me put that another way" — rescues an answer that's going wrong mid-sentence.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Which rephrasing keeps the exact same meaning as «It's possible the deploy caused the outage»? A) The deploy caused the outage. B) The deploy might have caused the outage. C) The deploy will cause the outage.",
        reference: "B — it preserves the uncertainty («it's possible») that A and C both lose.",
        points: ["recognizing that certainty/uncertainty must be preserved exactly"],
      },
      {
        kind: "transform",
        prompt: "Rephrase using the key word given, keeping the exact meaning: 1) The service was down for an hour. (KEPT) 2) We didn't realise the bug existed until a user reported it. (UNTIL) 3) It's essential that someone reviews this PR. (NEEDS)",
        reference: "1) *The service kept being down for an hour* is weak — better: *The service remained down for an hour* (KEPT doesn't fit naturally here; a stronger fit: *The outage kept the service down for an hour*). 2) *We didn't realise the bug existed until a user reported it* → *It wasn't until a user reported it that we realised the bug existed.* 3) *This PR needs to be reviewed by someone.*",
        points: ["exact meaning preserved, not approximated", "correct grammar for the forced structure", "natural-sounding result, not a literal patchwork"],
      },
      {
        kind: "produce",
        prompt: "Take one true sentence about your own work and rephrase it two different ways, keeping the exact meaning each time (e.g. active↔passive, verb↔noun, adding a modal for certainty).",
        reference: "For example: *We fixed the bug before the release.* → *The bug was fixed before the release.* → *The bug got fixed in time for the release.*",
        points: ["both rephrasings preserve the exact original meaning", "each uses a different mechanism (passive, modal, etc.)", "both sound natural, not forced"],
      },
      {
        kind: "translate",
        prompt: "Translate, then rephrase your translation a second way with the same meaning: «Возможно, миграция вызвала эту ошибку.»",
        reference: "*The migration might have caused this bug.* Rephrased: *It's possible that the migration caused this bug.*",
        points: ["first version correctly uses might have for past possibility", "second version preserves the same level of certainty"],
      },
      {
        kind: "speak",
        prompt: "Start explaining a technical decision, then deliberately rephrase your own sentence mid-way using 'or, to put it another way' — practising the live recovery this skill trains for, in 30–40 seconds total.",
        reference: "For example: *We chose this architecture because it scales well under— or, to put it another way, it lets us add capacity without redesigning the system — load.*",
        points: ["uses a natural mid-sentence rephrasing phrase", "the rephrase keeps the same meaning as the original attempt", "recovers smoothly rather than trailing off"],
      },
    ],
    cards: [
      { slug: "en-c1-05-no-sooner", cardType: "grammar", prompt: "How do you rephrase «As soon as we shipped the fix, the errors stopped» using «NO SOONER»?", shortAnswer: "No sooner had we shipped the fix than the errors stopped.", answer: "«No sooner» at the start of a sentence forces subject-auxiliary inversion (*had we*, not *we had*) and pairs with «than», not «when» — both are fixed parts of this formal structure, which is common in written English but rare in speech." },
      { slug: "en-c1-05-might-have", cardType: "grammar", prompt: "How do you express past possibility — «it's possible that X happened» — with a modal instead?", shortAnswer: "Might have + past participle: «X might have happened».", answer: "«Might have caused», «could have caused», and «may have caused» all express retrospective possibility, with slightly different certainty (may > might ≈ could, informally). This is the standard C1 way to hedge a claim about a past cause without committing to it as fact." },
      { slug: "en-c1-05-verb-to-noun", cardType: "grammar", prompt: "What's the move for rephrasing «because it was unreliable» using the noun form?", shortAnswer: "Because of its unreliability.", answer: "Converting an adjective clause to a noun phrase (*because it was unreliable* → *because of its unreliability*) is one of the most common CAE Part 4 mechanisms, and also a hallmark of formal written register generally — nominalisation compresses a clause into a phrase." },
      { slug: "en-c1-05-rephrase-live", cardType: "dialogue", prompt: "In a live interview, your sentence is heading somewhere wrong. What's a natural way to redirect mid-sentence without losing fluency?", shortAnswer: "«Or, to put it another way, …» / «Actually, let me rephrase that — …»", answer: "Native speakers rephrase mid-sentence constantly; it reads as normal, confident speech, not as a mistake, as long as it's done with a recognised phrase rather than a silent restart. This is the real-world payoff of key-word-transformation practice: the same mental move, used live." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-38
  {
    moduleId: "EN-C1-38",
    goal: "Report claims impersonally using the advanced passive and reporting structures formal and academic English prefers.",
    body: `## Reporting without a named source

Formal and academic English often reports a claim without saying exactly who
holds it — either because the source is a consensus, unclear, or deliberately
left vague for diplomacy.

| Structure | Example | Use |
|---|---|---|
| **it is thought that…** | *It is thought that the outage began with a config change.* | a claim believed but not fully confirmed |
| **S is said to have + V3** | *The vendor is said to have known about the bug for weeks.* | reporting a claim about someone's past action, source unnamed |
| **there is believed to be…** | *There is believed to be a race condition in the scheduler.* | reporting the existence of something, impersonally |
| **S is thought/believed/reported to + V** | *The fix is believed to resolve the issue.* | a claim about a current state, unnamed source |
| **it is widely acknowledged that…** | *It is widely acknowledged that the migration was rushed.* | a claim treated as consensus |

## Why it matters at work, not just in essays

*The team made a mistake* assigns blame directly; *it is thought that human
error contributed to the outage* reports the same idea in the blameless,
impersonal register a postmortem needs. This isn't evasiveness — it's the
standard register for reporting causes without naming individuals.`,
    traps: `- Using the wrong participle after *is said/thought/believed to have*: it needs the past participle (**have known**, not *have know* or *have knew*).
- Confusing *it is thought that + clause* with *S is thought to + infinitive* — both exist but have different structures; mixing them (*the team is thought that…*) is ungrammatical.
- Overusing this register in casual speech, where it sounds evasive or pompous — save it for formal writing and reports, not everyday conversation.
- Dropping *there* in *there is believed to be*: *is believed to be a race condition* on its own is missing the existential subject.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Choose the correct structure: 1) The vendor (is said to have known / is said to know) about the issue for weeks. 2) (It is / There is) believed to be a memory leak in the worker process. 3) The root cause (is thought / thinks) to be a race condition.",
        reference: "1) is said to have known (past participle, reporting a past state); 2) There is; 3) is thought.",
        points: ["have known, not have know, after said to", "there is believed to be, not it is believed to be, for existence", "is thought (passive), not thinks"],
      },
      {
        kind: "transform",
        prompt: "Rewrite impersonally, in a postmortem register: 1) We think a config change caused the outage. 2) People believe there's a race condition in the scheduler. 3) Everyone agrees the migration was rushed.",
        reference: "1) *It is thought that a config change caused the outage.* 2) *There is believed to be a race condition in the scheduler.* 3) *It is widely acknowledged that the migration was rushed.*",
        points: ["it is thought that for a believed cause", "there is believed to be for an existence claim", "it is widely acknowledged that for consensus"],
      },
      {
        kind: "produce",
        prompt: "Write 3 sentences for an incident postmortem, each using a different impersonal reporting structure from this lesson, without naming any individual.",
        reference: "For example: *It is thought that a misconfigured retry caused the cascading failure. There is believed to be a related issue in the queue consumer. The root cause is reported to have been present since the last major release.*",
        points: ["three distinct impersonal structures used correctly", "no individual blamed by name", "reads like a real postmortem, not a translated list"],
      },
      {
        kind: "translate",
        prompt: "Translate into the impersonal register: «Считается, что причиной сбоя стала ошибка конфигурации. Есть предположение, что в планировщике существует состояние гонки.»",
        reference: "*It is thought that the outage was caused by a configuration error. There is believed to be a race condition in the scheduler.*",
        points: ["it is thought that for the believed cause", "there is believed to be for the existence claim"],
      },
      {
        kind: "speak",
        prompt: "In 30–40 seconds, summarise a real or imagined incident in the impersonal reporting register, using at least two structures from this lesson.",
        reference: "For example: *It is thought that the deploy at 9am triggered the outage. There is believed to be an edge case in the retry logic that only surfaces under high load, and the fix is reported to have resolved it in staging.*",
        points: ["two or more correctly used impersonal structures", "no individual blamed by name", "sounds like a natural spoken summary of a postmortem"],
      },
    ],
    cards: [
      { slug: "en-c1-38-is-said-to-have", cardType: "grammar", prompt: "What's the correct form after «the vendor is said to have…» for reporting a past state?", shortAnswer: "The past participle: «is said to have known», not «to have know/knew».", answer: "«Is said/thought/believed to have + past participle» reports a claim about someone's past action or state without naming the source. The verb after «have» must be the past participle form (known, caused, happened), the same rule as any other present-perfect-shaped structure." },
      { slug: "en-c1-38-there-is-believed-to-be", cardType: "grammar", prompt: "Why does «there is believed to be a race condition» need «there», not «it»?", shortAnswer: "The sentence is reporting the existence of something, which needs the existential subject «there», not «it».", answer: "«There is a race condition» is the base existence claim; adding the impersonal reporting layer gives «there is believed to be a race condition». «It is believed to be» would need something for «it» to refer back to, which isn't present here — dropping «there» breaks the structure." },
      { slug: "en-c1-38-blameless-register", cardType: "grammar", prompt: "Why would a postmortem write «it is thought that human error contributed to the outage» instead of «the engineer made a mistake»?", shortAnswer: "The impersonal structure reports the cause without naming or blaming an individual — the standard register for blameless postmortems.", answer: "Blameless postmortem culture (a real engineering practice) focuses on systemic causes rather than individual blame, and the impersonal reporting structures in this lesson are the grammatical tool for that register: they report a claim about causation without assigning it to a named person." },
      { slug: "en-c1-38-widely-acknowledged", cardType: "grammar", prompt: "What does «it is widely acknowledged that the migration was rushed» signal that «everyone agrees» doesn't, in a formal report?", shortAnswer: "A more measured, written-register tone appropriate for a formal document, without changing the actual claim.", answer: "«Everyone agrees» is casual and slightly hyperbolic; «it is widely acknowledged that» makes the same consensus claim in the controlled, slightly distanced register a formal report or retrospective document uses — useful precisely because it sounds considered rather than emphatic." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-39
  {
    moduleId: "EN-C1-39",
    goal: "Avoid repeating a verb or noun phrase by using ellipsis and substitution the way fluent English does.",
    body: `## Fluent English doesn't repeat itself

Where Russian often repeats the full verb or noun phrase, English drops it or
replaces it with a short substitute — doing this naturally is one of the clearer
markers of fluency.

| Tool | Example | What it replaces |
|---|---|---|
| **so** (after think/hope/expect/believe) | *Will the fix work? — I think so.* | *I think the fix will work.* |
| **not** (negative substitute) | *Will it break again? — I hope not.* | *I hope it won't break again.* |
| **do so** (formal verb substitute) | *You may deploy now, and I'd recommend doing so.* | *…recommend deploying now.* |
| **one(s)** | *We need a faster server. — Let's get a bigger one.* | *…a bigger server.* |
| **auxiliary ellipsis** | *She reviewed the PR and so did I.* | *…and I reviewed the PR too.* |
| **neither/nor + inversion** | *The old API didn't scale, and neither did the new one.* | *…and the new one didn't scale either.* |

## Why this matters more at C1

At B1/B2, repeating the full phrase is simply correct, if a little heavy. At
C1, fluent writing and speech is expected to vary and compress — this is part
of what separates "correct" from "native-sounding."`,
    traps: `- Repeating the full clause where *so/not* would be natural: *Will the migration succeed? I think the migration will succeed* sounds foreign; native speech drops to *I think so*.
- Forgetting that *so* after *think/hope/expect* only substitutes a positive clause — for a negative one, most verbs switch to **not** (*I hope not*), except *think*, which can take either *I don't think so* or *I think not* (more formal).
- Misusing *one(s)* when the noun isn't countable or has already changed category: *one* substitutes a countable noun, not a whole idea.
- Forgetting the inversion after *neither/nor*: *neither did the new one* needs the auxiliary before the subject, not after.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Choose the natural, fluent option: 1) Will the fix work? — I (think so / think the fix will work). 2) The old service didn't scale, and (the new one didn't either / neither did the new one) — both work, but which is more compact? 3) You can redeploy, and I'd recommend (doing so / to redeploy).",
        reference: "1) I think so; 2) neither did the new one (more compact, uses inversion); 3) doing so.",
        points: ["think so as the natural substitute", "neither did as the more compact, fluent form", "doing so as the formal verb substitute"],
      },
      {
        kind: "transform",
        prompt: "Rewrite using ellipsis or substitution to avoid repetition: 1) Will the deploy go smoothly? I hope the deploy goes smoothly. 2) We need a faster cache. Let's get a faster cache that's distributed. 3) She approved the design, and I approved the design too.",
        reference: "1) *I hope so.* 2) *Let's get a distributed one.* 3) *She approved the design, and so did I.*",
        points: ["I hope so replacing the repeated clause", "a distributed one replacing the repeated noun", "so did I replacing the repeated verb phrase"],
      },
      {
        kind: "produce",
        prompt: "Write 3 short exchanges (question + answer, or two linked sentences) about work topics, each using a different substitution tool from this lesson (so, not, do so, one(s), neither/nor + inversion).",
        reference: "For example: *Will the review finish today? — I hope so. You could merge early, but I wouldn't recommend doing so. The staging server crashed, and so did the backup one.*",
        points: ["three distinct substitution tools used correctly", "each avoids a real repetition", "reads naturally, not forced"],
      },
      {
        kind: "translate",
        prompt: "Translate, using ellipsis/substitution where natural: «Думаю, да. Старый сервис не масштабировался, и новый тоже не масштабировался. Вы можете задеплоить сейчас, и я бы рекомендовал это сделать.»",
        reference: "*I think so. The old service didn't scale, and neither did the new one. You can deploy now, and I'd recommend doing so.*",
        points: ["I think so instead of repeating the clause", "neither did the new one with inversion", "doing so instead of repeating deploy now"],
      },
      {
        kind: "speak",
        prompt: "In 30–40 seconds, discuss a hypothetical technical decision in a short back-and-forth style, using at least two substitution tools from this lesson (so, not, do so, one(s), neither/nor).",
        reference: "For example: *Will this approach scale? I think so — we tested it under load. Should we roll it out everywhere at once? I wouldn't recommend doing so; I'd start with one region and expand from there, since the last team that tried a full rollout, and the team before them, neither one had a smooth time.*",
        points: ["two or more substitution tools used naturally", "avoids real repetition where fluent English would", "sounds like natural spoken English, not a translated script"],
      },
    ],
    cards: [
      { slug: "en-c1-39-think-so", cardType: "grammar", prompt: "How do you answer «Will the fix work?» without repeating the whole clause?", shortAnswer: "I think so. (Or, for a negative view: I don't think so / I think not.)", answer: "«So» after verbs like think, hope, expect, believe substitutes an entire preceding clause. This is one of the most frequent ellipsis patterns in spoken English, and its absence — repeating the full clause every time — is one of the clearest non-native markers at an otherwise advanced level." },
      { slug: "en-c1-39-neither-did", cardType: "grammar", prompt: "How do you say «the new service also didn't scale» more compactly, referring back to a previous negative statement?", shortAnswer: "…and neither did the new one. (Auxiliary before subject: did the new one, not the new one did.)", answer: "«Neither/nor + auxiliary + subject» is an inverted structure that adds a second negative fact referring back to a first one: *The old service didn't scale, and neither did the new one*. The inversion (auxiliary before subject) is obligatory here, unlike in a normal statement." },
      { slug: "en-c1-39-do-so", cardType: "grammar", prompt: "What does «do so» replace in «you may deploy now, and I'd recommend doing so»?", shortAnswer: "The whole verb phrase «deploy now» — «do so» is a formal substitute for a repeated action.", answer: "«Do so» (and its forms doing so, did so, done so) is a slightly formal substitute for a verb phrase already mentioned, common in written and professional registers. It avoids the heaviness of repeating the full verb phrase a second time in the same sentence or nearby." },
      { slug: "en-c1-39-one-substitution", cardType: "grammar", prompt: "In «we need a faster server — let's get a bigger one», what does «one» stand for?", shortAnswer: "«Server» — «one» substitutes a previously mentioned countable noun.", answer: "«One» (plural «ones») substitutes a countable noun already in context, avoiding its repetition: *a bigger one* = *a bigger server*. It only works for countable nouns — an uncountable noun like «equipment» can't be replaced this way." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-40
  {
    moduleId: "EN-C1-40",
    goal: "Express fine shades of necessity, probability and criticism with advanced modal structures.",
    body: `## Modals carry precision that plain verbs don't

C1 English distinguishes shades of meaning that B1/B2 often flattens into one
modal. These four pairs are the ones that cause the most confusion.

| Structure | Meaning | Example |
|---|---|---|
| **needn't have + V3** | you did it, but it wasn't necessary | *You needn't have stayed late — the deploy went fine without you.* |
| **didn't need to + V** | it wasn't necessary (neutral on whether you did it) | *I didn't need to restart the service; it recovered on its own.* |
| **might well + V** | a fairly strong possibility | *The fix might well solve the issue, but let's monitor it.* |
| **should have + V3** | criticism of a past action (it didn't happen, or shouldn't have) | *We should have tested this under load before shipping.* |
| **be bound to + V** | near-certainty about the future, based on a pattern | *If we skip code review, bugs are bound to slip through.* |
| **can't have + V3** | near-certain it didn't happen | *She can't have seen the alert — she would have responded.* |

## The needn't have / didn't need to distinction

This is the single most tested pair: *needn't have* always implies the action
*did* happen and, looking back, was unnecessary. *Didn't need to* is neutral —
it just states the lack of necessity, without confirming whether the action
happened.`,
    traps: `- Confusing *needn't have* (action happened, turned out unnecessary) with *didn't need to* (neutral) — these are not interchangeable despite both translating to one Russian construction.
- Using *should have* only for criticism and missing that it can also simply mean "it was expected but didn't happen," with no blame implied, depending on tone.
- Forgetting *bound to* needs *to be*, not *to do*: *bugs are bound to slip through*, not *bugs bound to slip through*.
- Mixing up *can't have* (near-certain something didn't happen) with *mustn't have*, which isn't standard English for this meaning at all — *can't have* is the only correct form.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Choose the correct modal: 1) You (needn't have / didn't need to) rolled back manually — it auto-recovered. 2) If we skip tests, bugs (are bound to / must) slip through. 3) She (can't have / mustn't have) seen the page — she'd have replied immediately.",
        reference: "1) needn't have (you did roll back; it was unnecessary); 2) are bound to; 3) can't have.",
        points: ["needn't have for an unnecessary action that happened", "bound to for near-certainty about the future", "can't have for near-certainty something didn't happen"],
      },
      {
        kind: "transform",
        prompt: "Rewrite using the modal given: 1) It wasn't necessary for me to restart the server; I'm not sure if I did. (DIDN'T NEED TO) 2) It's very likely this will cause problems later. (BOUND TO) 3) We were wrong not to load-test this before the launch. (SHOULD HAVE)",
        reference: "1) *I didn't need to restart the server.* 2) *This is bound to cause problems later.* 3) *We should have load-tested this before the launch.*",
        points: ["didn't need to, neutral on whether it happened", "bound to for strong future likelihood", "should have for past criticism"],
      },
      {
        kind: "produce",
        prompt: "Write 3 sentences about real or imagined work situations, each using a different modal from this lesson's table.",
        reference: "For example: *We needn't have escalated the incident — it resolved on its own within minutes. Given the current growth rate, we're bound to hit the connection limit within a month. The team should have flagged the risk earlier.*",
        points: ["three distinct modals, each matching its correct meaning", "needn't have implies the action happened", "should have correctly implies hindsight/criticism"],
      },
      {
        kind: "translate",
        prompt: "Translate, choosing the precise modal: «Не нужно было перезапускать вручную — всё восстановилось само. Нам следовало протестировать это заранее. Это точно вызовет проблемы.»",
        reference: "*You/We needn't have restarted it manually — it recovered on its own. We should have tested this in advance. This is bound to cause problems.*",
        points: ["needn't have, implying the restart happened", "should have for hindsight criticism", "bound to for strong future certainty"],
      },
      {
        kind: "speak",
        prompt: "In 30–40 seconds, reflect on a past technical decision (real or imagined), using at least three modals from this lesson, including should have.",
        reference: "For example: *Looking back, we should have load-tested the new service before launch — it's bound to struggle once traffic doubles. We needn't have rushed the release; a week's delay would have cost us nothing. Honestly, I can't have been the only one who noticed the risk.*",
        points: ["three or more modals used with correct, distinct meanings", "should have correctly signals hindsight", "sounds like natural spoken reflection"],
      },
    ],
    cards: [
      { slug: "en-c1-40-needn't-have-vs-didn't-need-to", cardType: "grammar", prompt: "What's the difference between «you needn't have called» and «you didn't need to call»?", shortAnswer: "«Needn't have called» means the call happened and, in hindsight, was unnecessary; «didn't need to call» is neutral about whether the call happened.", answer: "This is the single highest-value distinction in advanced modals: «needn't have + V3» always confirms the action took place and frames it, retrospectively, as needless. «Didn't need to + V» simply states the lack of necessity without confirming the outcome — you might have called anyway, or not." },
      { slug: "en-c1-40-bound-to", cardType: "grammar", prompt: "What does «bugs are bound to slip through» express, and what's the common form error?", shortAnswer: "Strong, pattern-based certainty about the future. Error: «bound to do» without «are/is» — it needs to be + bound to.", answer: "«Be bound to» expresses near-certainty based on an established pattern or logic (*if you skip tests, bugs are bound to slip through*), stronger than «likely to» but short of «will definitely». The verb «be» is obligatory: «bugs bound to slip through» on its own is not a complete, correct sentence." },
      { slug: "en-c1-40-should-have-criticism", cardType: "grammar", prompt: "Does «we should have tested this earlier» always imply blame?", shortAnswer: "Usually some degree of hindsight-based criticism, but the tone can range from neutral regret to direct blame depending on context and delivery.", answer: "«Should have + V3» inherently looks back and judges that a different action would have been better — the core meaning is retrospective criticism or regret. In a blameless postmortem, it's often softened with impersonal structures (*it is thought that earlier testing might have caught this*) rather than dropped outright." },
      { slug: "en-c1-40-cant-have", cardType: "grammar", prompt: "What does «she can't have seen the alert» mean, and why not «mustn't have»?", shortAnswer: "Near-certainty that she did NOT see it. «Mustn't have» isn't standard English for this meaning — «can't have» is the only correct form.", answer: "«Can't have + V3» is the negative counterpart to «must have + V3» (near-certainty something did happen): if you're near-certain something did happen, use «must have»; if near-certain it did NOT happen, use «can't have», never «mustn't have», which doesn't carry this meaning in standard English." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-06
  {
    moduleId: "EN-C1-06",
    goal: "Recognise idiomatic meaning in a text, and use a few idioms naturally in a tech-room context without overdoing it.",
    body: `## Two different skills: recognising vs. using

CAE Reading tests recognising idioms in context — you don't need to produce
them to pass that. Speaking well benefits from using a *small* number
naturally. Overusing idioms sounds try-hard; using none at C1 sounds stiff.

| Idiom | Meaning | Still current in tech rooms? |
|---|---|---|
| **move the needle** | make a measurable difference | yes — very common |
| **low-hanging fruit** | easy wins, tackled first | yes — very common |
| **boil the ocean** | attempt something far too large in scope | yes, especially in planning discussions |
| **kick the can down the road** | postpone a problem instead of solving it | yes |
| **a quick win** | a small, fast, visible improvement | yes |
| **bandwidth** (figurative) | available time/capacity for a person | yes, very common |
| **synergy** | combined effect greater than the parts | **dated** — now often used ironically |
| **think outside the box** | be creative, unconventional | **dated/cliché** — avoid in a C1+ register |
| **move fast and break things** | prioritise speed over caution | yes, but understood as a specific (often contested) philosophy, not neutral |

## The dated ones specifically

*Synergy* and *think outside the box* were corporate buzzwords of the 1990s–2000s
and now read as cliché or are used sarcastically. A C1+ speaker should recognise
them in older texts but avoid producing them unironically.`,
    traps: `- Using *think outside the box* or *synergy* earnestly — native listeners at a senior level will register this as dated or naive, even though it's grammatically perfect.
- Overloading a short answer with three or four idioms in a row — this reads as performative, not fluent; one well-placed idiom beats several.
- Taking an idiom literally when reading: *boil the ocean* has nothing to do with water; decode the whole fixed phrase, never word by word.
- Using *bandwidth* for actual network capacity and figurative "available time" in the same conversation without the context making clear which is meant.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "What does each idiom mean in context? 1) \"Let's not boil the ocean — ship the smallest version first.\" 2) \"That's low-hanging fruit; let's fix it this sprint.\" 3) \"I don't have the bandwidth to review this today.\"",
        reference: "1) don't attempt something too large in scope; 2) an easy win; 3) don't have the available time/capacity.",
        points: ["boil the ocean = too large a scope", "low-hanging fruit = an easy win", "bandwidth (figurative) = available time"],
      },
      {
        kind: "transform",
        prompt: "Replace the dated phrase with a C1+-appropriate alternative: 1) We need to think outside the box on this one. 2) There's real synergy between these two teams.",
        reference: "1) *We need a genuinely different approach here* / *Let's not default to the obvious fix.* 2) *These two teams complement each other well* / *Combining these teams' work multiplies the impact.*",
        points: ["avoids the dated cliché", "preserves the original intended meaning", "sounds like current professional English"],
      },
      {
        kind: "produce",
        prompt: "Write 2 sentences using idioms from the 'still current' column naturally, in a realistic work context — not forced or stacked.",
        reference: "For example: *Let's grab the low-hanging fruit first and leave the bigger refactor for next quarter. I don't have the bandwidth to take that on right now.*",
        points: ["one or two idioms, not more, used naturally", "fits a believable work context", "no dated idioms included"],
      },
      {
        kind: "translate",
        prompt: "Translate into natural English, using one idiom from the current list where appropriate: «Не нужно пытаться сделать всё сразу — давай сначала возьмём простые задачи.»",
        reference: "*Let's not boil the ocean — let's grab the low-hanging fruit first.*",
        points: ["correctly uses boil the ocean or an equivalent current idiom", "preserves the original meaning", "sounds natural, not literal"],
      },
      {
        kind: "speak",
        prompt: "In 30–40 seconds, discuss a hypothetical project plan, using exactly one or two idioms from the current list — not more.",
        reference: "For example: *I'd rather we didn't boil the ocean here — let's start with the low-hanging fruit, ship that, and see what actually moves the needle before committing to the bigger rewrite.*",
        points: ["one to two idioms used naturally, not stacked", "no dated idioms (synergy, think outside the box)", "sounds like a natural planning conversation"],
      },
    ],
    cards: [
      { slug: "en-c1-06-boil-the-ocean", cardType: "grammar", prompt: "What does «let's not boil the ocean» mean in a planning discussion?", shortAnswer: "Don't attempt something with far too large a scope — start smaller.", answer: "«Boil the ocean» describes an attempt to solve a problem so comprehensively that it becomes impractical. In planning discussions it's a common, still-current way to push back on over-scoping: *let's not boil the ocean — ship the smallest version first.*" },
      { slug: "en-c1-06-low-hanging-fruit", cardType: "grammar", prompt: "What does «low-hanging fruit» mean, and why is the metaphor apt?", shortAnswer: "Easy wins — the fruit that's easiest to reach and pick first.", answer: "The image is of literal fruit on a tree: what's low and easy to reach gets picked first, before the harder-to-reach fruit higher up. In a work context, it names the tasks that give good value for minimal effort — the ones to tackle before the harder, more valuable work." },
      { slug: "en-c1-06-dated-synergy", cardType: "grammar", prompt: "Why should a C1+ speaker avoid using «synergy» and «think outside the box» earnestly?", shortAnswer: "Both are dated corporate buzzwords now, often read as cliché or used ironically by native speakers.", answer: "These phrases peaked in corporate usage decades ago and have since become markers of dated or naive business speech; senior native speakers often use them sarcastically rather than literally now. A C1+ learner should recognise them in older texts but choose plainer, more current language when speaking." },
      { slug: "en-c1-06-bandwidth-figurative", cardType: "grammar", prompt: "What does «I don't have the bandwidth for this today» mean, and how is this different from its literal meaning?", shortAnswer: "Figuratively, it means «I don't have the available time or mental capacity». Literally, bandwidth is network data-transfer capacity.", answer: "The figurative use borrows the idea of a limited capacity for information flow and applies it to a person's time and attention — extremely common in tech-industry speech. Context almost always disambiguates it from the literal networking sense." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-41
  {
    moduleId: "EN-C1-41",
    goal: "Handle the four CAE Advanced reading tasks — multiple choice, cross-text matching, gapped text, multiple matching — within the time limit.",
    body: `## Four tasks, four different reading skills

CAE Reading Parts 5–8 don't test the same skill four times — each part needs a
different strategy, and running out of time usually comes from using the wrong
one for the text in front of you.

| Part | Task | Strategy |
|---|---|---|
| **5** | Multiple choice on a long text | Read the question stems first, then scan for the paragraph that answers each — don't read the whole text linearly first. |
| **6** (sometimes) | Cross-text multiple matching | Skim all texts' topics first; questions ask which text does X, so you're comparing across texts, not reading one deeply. |
| **7** | Gapped text (sentences removed) | Track pronouns, time markers and logical connectors at the start of each missing sentence — they point to what came just before. |
| **8** | Multiple matching (questions to sections/people) | Read the questions first; they're usually paraphrased, not verbatim — scan for the paraphrase, not the exact wording. |

## Time discipline

In the real exam, these four parts share about 45 minutes with the Use of
English section. A rough split: 2–3 minutes reading question stems before
touching the text, then no more than 8–10 minutes per part. If one answer
isn't coming, mark a best guess and move on — a single hard question isn't
worth losing time on the rest.`,
    traps: `- Reading the whole long text linearly before looking at the questions — this is the single biggest time-waster; always read the questions (or gapped sentences) first.
- In gapped text, picking a sentence that *sounds* right in isolation instead of checking it against the specific pronoun/connector clues in the surrounding text — the task is testing cohesion, not general plausibility.
- In multiple matching, expecting the question to use the text's exact words — C1 reading tests recognising a paraphrase, which is the actual skill being assessed.
- Spending too long on one difficult item and running out of time for the rest — a guess now beats a blank answer after time runs out.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "For gapped-text strategy: a missing sentence needs to go before a paragraph that starts with 'This approach, however, had one major flaw.' What kind of sentence are you looking for?",
        reference: "A sentence that introduces or names 'this approach' positively or neutrally — 'however' signals a contrast is coming, so the missing sentence must set up what's being contrasted.",
        points: ["recognizing that however signals the missing sentence sets up a contrast", "the missing sentence must introduce 'this approach' by name or clear reference"],
      },
      {
        kind: "transform",
        prompt: "Rewrite this exam-question-style paraphrase as the kind of plain statement a text might actually contain: 'Which section suggests that early feedback can prevent costly mistakes later?'",
        reference: "The text itself likely doesn't use 'prevent costly mistakes' verbatim — it might say something like 'catching problems early saved the team weeks of rework,' which the question paraphrases.",
        points: ["recognizes that the exam question paraphrases rather than quotes", "identifies plausible original wording the paraphrase could map to"],
      },
      {
        kind: "produce",
        prompt: "Describe, in 3–4 sentences, your personal time-budget plan for the four CAE reading parts (how many minutes per part, and in what order you'll tackle them).",
        reference: "For example: *I'll do Part 7 (gapped text) first since it's most mechanical for me, budgeting 8 minutes. Then Part 5 (multiple choice), reading the stems first, 10 minutes. Part 8 (multiple matching) next, 10 minutes, scanning for paraphrases. I'll leave Part 6 for last since cross-text comparison takes me longest, with whatever time remains.*",
        points: ["a concrete time budget per part", "an explicit reading order and rationale", "reflects the strategy differences covered in this lesson"],
      },
      {
        kind: "translate",
        prompt: "Translate this reading-strategy note into English: «Сначала прочитай вопросы, потом ищи ответ в тексте — не читай весь текст подряд с начала.»",
        reference: "*Read the questions first, then look for the answer in the text — don't read the whole text straight through from the beginning.*",
        points: ["accurately conveys the read-questions-first strategy", "natural English phrasing"],
      },
      {
        kind: "speak",
        prompt: "In 30–40 seconds, explain to a study partner why reading a long exam text linearly, start to finish, before looking at the questions is usually the wrong strategy.",
        reference: "For example: *If you read the whole text first, you spend time absorbing details you don't need and forget others by the time you reach the questions. It's faster to read the questions first, so you know exactly what to scan for, and go straight to the relevant paragraph instead of re-reading everything.*",
        points: ["explains the time-cost problem with linear reading", "proposes the question-first strategy as the alternative", "sounds like natural spoken advice, not a list"],
      },
    ],
    cards: [
      { slug: "en-c1-41-gapped-text-strategy", cardType: "grammar", prompt: "What's the single best clue for solving a CAE gapped-text item?", shortAnswer: "Pronouns, time markers and connectors right after the gap — they refer back to the missing sentence.", answer: "Each paragraph after a gap almost always starts with something that links back to the missing sentence: a pronoun with no other referent, a time marker ('by then', 'two years later'), or a connector ('however', 'as a result'). Reading the paragraph after the gap for these clues is far faster than judging whether a candidate sentence 'sounds right' on its own." },
      { slug: "en-c1-41-questions-first", cardType: "grammar", prompt: "Why should you read the questions before reading a long CAE Part 5 text?", shortAnswer: "It tells you exactly what to scan for, so you don't waste time absorbing details the questions never ask about.", answer: "Reading the text linearly first means processing everything equally, including irrelevant detail, then having to re-read for the actual answers. Reading the question stems first turns the task into a targeted scan, which is both faster and more accurate under time pressure." },
      { slug: "en-c1-41-multiple-matching-paraphrase", cardType: "grammar", prompt: "In CAE multiple matching, should you expect a question to use the text's exact wording?", shortAnswer: "No — the question is usually a paraphrase; the actual skill tested is recognising the same idea in different words.", answer: "Multiple-matching questions deliberately avoid the text's exact phrasing to test comprehension rather than word-spotting. Scanning for an exact phrase from the question is a common beginner mistake; the better strategy is to understand the question's meaning and look for a paragraph expressing that idea, however it's worded." },
      { slug: "en-c1-41-time-discipline", cardType: "grammar", prompt: "What should you do if you're stuck on one CAE reading question and time is limited?", shortAnswer: "Make a best guess and move on — don't let one hard question cost you the rest of the section.", answer: "Every CAE reading item is worth roughly the same; spending five extra minutes on one question you're unsure about costs far more than it could gain, if it means leaving later questions unanswered. Mark a reasoned guess and keep moving — you can return to it only if time remains at the end." },
    ],
  },
];
