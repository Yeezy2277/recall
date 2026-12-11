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

  // ------------------------------------------------------------------ EN-C1-07
  {
    moduleId: "EN-C1-07",
    goal: "Plan and write a C1 essay that weighs two points and reaches a justified view, in 220–260 words.",
    body: `## The shape CAE Part 1 expects

Every CAE Writing Part 1 essay follows the same skeleton, regardless of topic:

1. **Introduction** (1–2 sentences): restate the question's issue, no opinion yet.
2. **Point 1** (one paragraph): the strongest point for one side, with a reason and an example.
3. **Point 2** (one paragraph): the strongest point for the other side (or a second point on the chosen side, if the task gives two notes to use), with a reason and an example.
4. **Balanced evaluation** (closing paragraph): weigh the two points against each other and reach a clear, justified view — not a restatement of both sides with no conclusion.

## Why "balanced" doesn't mean "neutral"

A common C1 error is ending with *"there are good points on both sides"* — this
scores poorly because it evaluates nothing. A balanced essay *acknowledges*
both points fairly, then *judges* which matters more, and says why: *"While
cost is a real concern, the long-term reliability gains outweigh it, because
outages are far more expensive than the migration itself."*

## A worked skeleton (topic: should companies move to microservices?)

- Intro: *Whether to adopt a microservices architecture is a question many
  engineering teams face as they scale.*
- Point 1 (for): *Microservices allow teams to deploy independently…*
- Point 2 (against): *However, the operational complexity of running dozens
  of services should not be underestimated…*
- Evaluation: *On balance, for a team past a certain size, the benefits of
  independent deployment outweigh the added complexity, provided the team
  invests in the tooling to manage it.*`,
    traps: `- Ending with "both sides have good points" and no actual judgment — the task specifically requires a justified opinion, not a summary.
- Writing two paragraphs of roughly equal length but with no connecting language between them — use a contrastive linker (*however, on the other hand, that said*) to signal the pivot.
- Going under 220 or well over 260 words — CAE marks for task achievement partly on hitting the target length; too short under-develops, too long usually means losing focus.
- Choosing two weak points instead of the two strongest ones — a C1 essay is judged on the quality of the argument, not the number of points raised.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Which closing sentence is a stronger C1 evaluation: A) 'Both sides have valid points, and it depends on the situation.' B) 'On balance, the reliability gains outweigh the added complexity, because outages cost far more than the migration itself.'",
        reference: "B — it weighs the two points and reaches a specific, reasoned judgment; A evaluates nothing.",
        points: ["recognizing that a real judgment, with a reason, is required"],
      },
      {
        kind: "transform",
        prompt: "Strengthen this weak evaluation into a proper C1 conclusion: 'In conclusion, there are pros and cons to remote work, and companies should think about what works for them.'",
        reference: "For example: *On balance, remote work's productivity and retention gains outweigh the coordination costs, provided a company invests deliberately in async communication practices.*",
        points: ["reaches a specific, justified conclusion", "names which factor outweighs the other, and why"],
      },
      {
        kind: "produce",
        prompt: "Write a 3-sentence skeleton (intro, point 1, point 2) for an essay on a technical or workplace topic of your choice.",
        reference: "For example: *Whether teams should adopt a four-day work week is increasingly debated. Proponents argue it improves focus and reduces burnout. Critics point out that client-facing teams may struggle to maintain coverage.*",
        points: ["clear introduction stating the issue, no opinion yet", "one point per sentence, each with an implicit reason"],
      },
      {
        kind: "translate",
        prompt: "Translate this essay conclusion into English: «В итоге, преимущества перевешивают издержки, при условии что команда инвестирует в нужные инструменты.»",
        reference: "*On balance, the benefits outweigh the costs, provided the team invests in the right tools.*",
        points: ["on balance / overall as the evaluative opener", "outweigh for comparing the two sides", "provided that for the condition"],
      },
      {
        kind: "speak",
        prompt: "In 30–40 seconds, give a spoken version of a balanced evaluation on a work-related question, reaching a clear, justified conclusion.",
        reference: "For example: *Should we centralize our logging? There's a real cost in migration effort, but the current fragmented setup is already costing us hours in every incident. On balance, I'd say the migration pays for itself within a couple of major incidents.*",
        points: ["states both sides fairly", "reaches a specific, reasoned conclusion, not a shrug"],
      },
    ],
    cards: [
      { slug: "en-c1-07-on-balance", cardType: "grammar", prompt: "What phrase signals a C1 essay's final, weighed judgment, as opposed to just restating both sides?", shortAnswer: "On balance / overall, followed by a specific stance and a reason.", answer: "«On balance» signals that you've weighed competing points and are about to state which outweighs the other — it's the standard opener for a CAE essay's evaluative conclusion, and its absence often correlates with a weak, non-committal ending." },
      { slug: "en-c1-07-outweigh", cardType: "grammar", prompt: "What's the key verb for comparing the weight of two arguments in an essay conclusion?", shortAnswer: "Outweigh — «the benefits outweigh the costs».", answer: "«Outweigh» directly expresses that one factor matters more than another, which is exactly the judgment a balanced evaluation needs to make. It's more precise than «is better than» because it implies a genuine weighing of competing factors, not a simple preference." },
      { slug: "en-c1-07-essay-skeleton", cardType: "grammar", prompt: "What are the four parts of a CAE Writing Part 1 essay?", shortAnswer: "Introduction (no opinion), Point 1, Point 2, balanced evaluation with a clear, justified view.", answer: "This fixed structure is what examiners expect and what makes an essay easy to follow under time pressure: restate the issue, present the strongest point on each side with a reason/example, then weigh them and commit to a specific conclusion." },
      { slug: "en-c1-07-both-sides-trap", cardType: "grammar", prompt: "Why does ending an essay with «both sides have good points» score poorly at C1?", shortAnswer: "It describes the situation without evaluating it — the task explicitly asks for a justified opinion.", answer: "CAE Writing's task-achievement criterion specifically rewards reaching and justifying a position; a conclusion that only restates both sides fails to do the one thing the task requires, no matter how fluent the rest of the essay is." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-08
  {
    moduleId: "EN-C1-08",
    goal: "Concede a point to an opposing argument without giving up your own position.",
    body: `## Why concession matters

Conceding a point first, then returning to your position, is more persuasive
than ignoring the counter-argument — it signals you've considered it
seriously, which makes your own conclusion more credible.

| Structure | Example |
|---|---|
| **admittedly, …** | *Admittedly, the migration will take weeks. Even so, the current system can't scale past this quarter.* |
| **while it is true that…, …** | *While it is true that the new framework has a learning curve, the productivity gains justify it within a month.* |
| **granted, … yet …** | *Granted, rewriting the service is risky. Yet continuing to patch the legacy code is riskier still.* |
| **it would be wrong to deny that…** | *It would be wrong to deny that on-call rotations are stressful; still, the alternative — one person carrying all incidents — is worse.* |
| **there is some truth in the view that…** | *There is some truth in the view that microservices add complexity, but the alternative monolith had become unmaintainable.* |

## The shape: concede, then pivot

Each pattern has two parts: an honest concession, and a pivot word (*even so,
yet, still, but*) that returns to your own point. Dropping the pivot leaves
the concession standing alone, which reads as agreeing with the opposing view
rather than countering it.`,
    traps: `- Conceding a point and never pivoting back — without *even so / yet / still*, the sentence reads as simple agreement, undermining your own argument instead of strengthening it.
- Overusing concession on every point, which makes your essay or argument sound unconvinced of its own conclusion — reserve it for the one or two strongest counter-arguments.
- Using *granted* as a standalone sentence starter without the paired *yet*: *granted, it's risky* on its own is incomplete rhetorically, even if grammatically fine.
- Confusing *admittedly* (conceding a fact) with *arguably* (asserting a debatable claim) — they do different jobs and aren't interchangeable.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Which sentence correctly concedes and then pivots back to a position? A) 'Admittedly, the migration is expensive.' B) 'Admittedly, the migration is expensive, yet the current system's downtime costs more.'",
        reference: "B — it concedes the cost, then pivots back with 'yet' to the stronger counter-point; A concedes without returning to a position.",
        points: ["recognizing that a concession needs a pivot word to be rhetorically complete"],
      },
      {
        kind: "transform",
        prompt: "Add a concession-and-pivot structure to strengthen this flat statement: 'The new process is slower. We should still use it.'",
        reference: "For example: *Granted, the new process is slower. Yet it catches far more bugs before release, which is worth the extra time.*",
        points: ["adds a genuine concession", "pivots back with a contrastive word", "gives a reason for the pivot"],
      },
      {
        kind: "produce",
        prompt: "Write 2 sentences conceding a real counter-argument to a position you hold about work or technology, each using a different structure from this lesson's table.",
        reference: "For example: *Admittedly, code review slows down shipping in the short term. While it is true that pair programming has a real cost in developer hours, the reduction in production bugs more than makes up for it.*",
        points: ["two distinct concession structures used correctly", "each pivots back to a position with a reason"],
      },
      {
        kind: "translate",
        prompt: "Translate, using a concession structure: «Признаю, переход на новую систему займёт время. Но нынешняя система уже не справляется с нагрузкой.»",
        reference: "*Admittedly, migrating to the new system will take time. Even so, the current system can no longer handle the load.*",
        points: ["admittedly for the concession", "even so (or yet/still) for the pivot back"],
      },
      {
        kind: "speak",
        prompt: "In 30–40 seconds, argue for a technical decision while explicitly conceding the strongest counter-argument against it, using at least one structure from this lesson.",
        reference: "For example: *I think we should switch to the new queue system. Granted, the migration will cost us a sprint, and there's real risk in touching something that currently works. Yet the current system is already struggling under load, and that risk will only grow.*",
        points: ["concedes a genuine, specific counter-argument", "pivots back to the position with a clear reason", "sounds persuasive, not evasive"],
      },
    ],
    cards: [
      { slug: "en-c1-08-concede-pivot", cardType: "grammar", prompt: "Why does a concession sentence need a pivot word like «yet» or «even so»?", shortAnswer: "Without it, the concession reads as agreement with the opposing view, not a step toward your own conclusion.", answer: "«Admittedly, X» on its own just states a fact favorable to the other side. Adding «yet Y» or «even so, Y» turns it into a rhetorical move: acknowledging X, then showing why Y still wins — which is what makes concession persuasive rather than self-undermining." },
      { slug: "en-c1-08-admittedly-vs-arguably", cardType: "grammar", prompt: "What's the difference between «admittedly» and «arguably»?", shortAnswer: "«Admittedly» concedes a fact that's true; «arguably» asserts a debatable claim as if defending it.", answer: "«Admittedly, the migration is expensive» concedes an uncontroversial fact. «Arguably, the migration is overdue» puts forward a claim that invites disagreement, framed as reasonable. Confusing the two can make a concession sound like an assertion, or vice versa." },
      { slug: "en-c1-08-granted-yet", cardType: "grammar", prompt: "What's the fixed pairing for «granted» in a concession-and-pivot sentence?", shortAnswer: "Granted, X. Yet Y. — «granted» almost always pairs with «yet» (or «still») for the pivot.", answer: "«Granted» is a strong concession marker that specifically sets up a «yet»/«still» pivot; using it without a clear pivot leaves the sentence rhetorically unfinished, even if each half is grammatical on its own." },
      { slug: "en-c1-08-there-is-some-truth", cardType: "grammar", prompt: "What does «there is some truth in the view that X» signal about how much you agree with X?", shortAnswer: "Partial agreement — enough to take X seriously, not enough to accept it fully.", answer: "This hedge concedes that a view has partial validity without fully endorsing it, which is useful when a counter-argument is reasonable but not strong enough to change your overall position — a more measured concession than «admittedly»." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-42
  {
    moduleId: "EN-C1-42",
    goal: "Use the subjunctive and other formal written structures correctly: insist that he be, were it not for, should you need.",
    body: `## The subjunctive survives in formal English

Russian has no direct equivalent of the English subjunctive, which is why it's
easy to miss — but it's required, not optional, in certain fixed formal
patterns.

| Structure | Form | Example |
|---|---|---|
| **insist / demand / recommend that + subjunctive** | base form, no -s, no "should" needed (though "should" is also acceptable, mainly British) | *We insist that the fix be deployed today.* (not "is deployed") |
| **were it not for…** | inverted, formal conditional | *Were it not for the on-call engineer, the outage would have lasted hours.* |
| **had it not been for…** | past version of the above | *Had it not been for the backup, we would have lost the data.* |
| **should you need…** | inverted conditional, formal/written | *Should you need further details, please contact the on-call team.* |
| **it is essential/vital/important that + subjunctive** | base form | *It is essential that everyone be notified before the change.* |

## Why it's worth learning for writing, not speech

These structures are almost exclusively written and formal — a design doc, an
RFC, a formal email, a contract. Using "were it not for" in casual conversation
sounds stiff; using "if it wasn't for" in a formal proposal sounds too casual.
Match the register to the medium.`,
    traps: `- Conjugating the subjunctive like a normal present tense: *we insist that he submits the report* should be *we insist that he **submit** the report* — no -s, regardless of the subject.
- Confusing *were it not for* (present/general) with *had it not been for* (specifically past) — they're not interchangeable tenses.
- Using *should you need* only in writing and expecting it to sound natural spoken aloud casually — it's correct, just registrally mismatched outside formal contexts.
- Forgetting the inversion in *should you need* and *were it not for* — these only work with the auxiliary/verb fronted; *you should need* and *it were not for* are not the same structure.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Choose the correct subjunctive form: 1) We recommend that the server (is / be) restarted during the maintenance window. 2) (Were it not for / If it wasn't for) the backup, we'd have lost everything — which register fits a formal incident report? 3) (Should you need / If you need) more time, let us know — which is more formal?",
        reference: "1) be; 2) 'Were it not for' is the formal register fit for an incident report; 3) 'Should you need' is the more formal option.",
        points: ["be, not is, after recommend that", "were it not for as the formal register choice", "should you need as the more formal inverted form"],
      },
      {
        kind: "transform",
        prompt: "Rewrite in the correct subjunctive or formal inverted form: 1) It's important that everyone knows about the change. 2) If it wasn't for the monitoring alert, we wouldn't have caught this. 3) If you need help, contact support.",
        reference: "1) *It's important that everyone know about the change.* 2) *Were it not for the monitoring alert, we wouldn't have caught this.* 3) *Should you need help, contact support.*",
        points: ["know, not knows, after it's important that", "were it not for, correctly inverted", "should you need, correctly inverted"],
      },
      {
        kind: "produce",
        prompt: "Write 2 formal sentences for a written document (an RFC, incident report, or formal email), each using a different structure from this lesson.",
        reference: "For example: *We recommend that the migration be scheduled outside business hours. Had it not been for the rollback plan, the incident would have lasted considerably longer.*",
        points: ["two distinct formal structures used correctly", "appropriate written, formal register", "correct subjunctive/inversion grammar"],
      },
      {
        kind: "translate",
        prompt: "Translate into formal written English: «Мы настаиваем, чтобы отчёт был подан сегодня. Если бы не резервная копия, мы бы потеряли все данные.»",
        reference: "*We insist that the report be submitted today. Had it not been for the backup, we would have lost all the data.*",
        points: ["be submitted, subjunctive after insist that", "had it not been for, correctly inverted past form"],
      },
      {
        kind: "speak",
        prompt: "In 30–40 seconds, deliver a short formal statement (as if reading part of a report aloud) using at least two structures from this lesson.",
        reference: "For example: *It is essential that the rollback plan be tested before every major release. Had it not been for last month's near-miss, this requirement might not exist today. Should any team need an exception, they must get sign-off from the lead.*",
        points: ["two or more correctly used formal structures", "subjunctive base forms used correctly", "sounds appropriately formal when read aloud"],
      },
    ],
    cards: [
      { slug: "en-c1-42-subjunctive-base-form", cardType: "grammar", prompt: "What form does the verb take after «insist/recommend/demand that», regardless of subject?", shortAnswer: "The base form (no -s, no tense marking): «that he submit», not «that he submits».", answer: "This is the (mandative) subjunctive, a fossilized grammatical mood that survives in formal English specifically after verbs of insistence, recommendation and necessity. Unlike the regular present tense, the verb never takes -s, even with a third-person singular subject — «insist that she be present», not «is present»." },
      { slug: "en-c1-42-were-it-not-for", cardType: "grammar", prompt: "What does «were it not for the backup, we'd have lost everything» mean, and what's its past-tense counterpart?", shortAnswer: "«If it weren't for the backup...» — a formal inverted conditional. Past version: «had it not been for the backup...»", answer: "«Were it not for X» is a formal, inverted way of saying «if it weren't for X», used for a present/general hypothetical. Its past equivalent, for a specific past event, is «had it not been for X» — the two aren't interchangeable, since they're set to different times." },
      { slug: "en-c1-42-should-you-need", cardType: "grammar", prompt: "What does «should you need further details, please contact us» mean, and what makes it formal?", shortAnswer: "«If you need further details...» — the formality comes from the inverted conditional (should + subject) replacing «if».", answer: "This is a conditional inversion common in formal written English (emails, contracts, documentation): dropping «if» and fronting «should» creates the same conditional meaning in a more formal register. It's grammatically correct but would sound stilted in casual speech." },
      { slug: "en-c1-42-it-is-essential-that", cardType: "grammar", prompt: "After «it is essential/vital/important that», what verb form is required?", shortAnswer: "The subjunctive base form: «that everyone be notified», not «is notified».", answer: "These adjective-led structures trigger the same mandative subjunctive as insist/recommend/demand: the clause after «that» uses the bare infinitive form of the verb, with no -s and no tense marking, regardless of subject." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-09
  {
    moduleId: "EN-C1-09",
    goal: "Put the weight of a sentence where you want it, using inversion, cleft sentences and fronting.",
    body: `## Reordering a sentence for emphasis

Standard word order (subject–verb–object) is neutral. C1 English has several
ways to reorder a sentence specifically to emphasise one part of it.

| Tool | Example | What's emphasised |
|---|---|---|
| **negative inversion** | *Not only did we cut latency, we also reduced cost.* | the surprising double achievement |
| **"it" cleft** | *It was the cache, not the database, that caused the slowdown.* | the specific cause, ruling out an obvious alternative |
| **"what" cleft** | *What surprised us most was how quickly the fix worked.* | the specific element that stands out |
| **fronting an adverbial** | *Only after the third retry did the request succeed.* | the condition under which something happened |
| **fronting for contrast** | *Fast, this solution is not. Reliable, it certainly is.* | an explicit contrast between two qualities |

## Negative inversion specifically

Starting a sentence with a negative adverbial (*not only, never, rarely,
seldom, no sooner, under no circumstances*) forces subject-auxiliary inversion:
*Not only **did we** cut latency* (not *not only we cut*). This is one of the
clearest markers of advanced written English, and one of the most commonly
botched when learners forget the inversion.`,
    traps: `- Forgetting the inversion after a fronted negative adverbial: *Not only we reduced cost* is incorrect; it must be *Not only **did we** reduce cost*.
- Overusing cleft sentences, which makes writing sound artificially dramatic if every sentence is emphasised this way — reserve it for the point that genuinely needs highlighting.
- Using "it was X that Y" when there's no real contrast or correction being made — the cleft implies "X, not something else", so it needs a genuine alternative in context.
- Fronting for contrast (*Fast, this is not*) too often — it's a striking, literary device that reads as overwrought if used more than once in a short text.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Which version correctly uses negative inversion? A) 'Not only we fixed the bug, we also added a test.' B) 'Not only did we fix the bug, we also added a test.'",
        reference: "B — the fronted negative adverbial 'not only' forces subject-auxiliary inversion (did we), which A is missing.",
        points: ["recognizing that a fronted negative adverbial requires inversion"],
      },
      {
        kind: "transform",
        prompt: "Rewrite for emphasis using the device named: 1) The cache caused the slowdown, not the database. (IT CLEFT) 2) We reduced latency. We also cut costs. (NOT ONLY... inversion) 3) The fix worked surprisingly quickly, and that surprised us most. (WHAT CLEFT)",
        reference: "1) *It was the cache, not the database, that caused the slowdown.* 2) *Not only did we reduce latency, we also cut costs.* 3) *What surprised us most was how quickly the fix worked.*",
        points: ["correct it-cleft structure", "correct negative inversion after not only", "correct what-cleft structure"],
      },
      {
        kind: "produce",
        prompt: "Write 2 sentences about a technical achievement, each using a different emphasis device from this lesson's table.",
        reference: "For example: *Not only did the new index speed up queries, it also cut our database costs by a third. What made the biggest difference, surprisingly, was a single missing index.*",
        points: ["two distinct emphasis devices, correctly formed", "each highlights a genuinely notable point", "correct inversion where required"],
      },
      {
        kind: "translate",
        prompt: "Translate, using an emphasis device: «Не только мы сократили задержку, мы ещё и снизили затраты. Именно кэш, а не база данных, вызвал замедление.»",
        reference: "*Not only did we reduce latency, we also cut costs. It was the cache, not the database, that caused the slowdown.*",
        points: ["not only did we, correctly inverted", "it was X, not Y, that... cleft structure"],
      },
      {
        kind: "speak",
        prompt: "In 30–40 seconds, describe a technical result using at least two emphasis devices from this lesson, including one negative inversion.",
        reference: "For example: *Not only did we fix the memory leak, we also improved startup time by a third. What really made the difference was switching the allocator — it was that change, not the code review process, that caught the root cause.*",
        points: ["one correctly formed negative inversion", "one additional emphasis device used correctly", "sounds natural and genuinely emphatic, not forced"],
      },
    ],
    cards: [
      { slug: "en-c1-09-negative-inversion", cardType: "grammar", prompt: "Why does «not only did we cut latency» need «did we», not «we»?", shortAnswer: "A fronted negative adverbial like «not only» forces subject-auxiliary inversion.", answer: "Certain negative or restrictive adverbials, when moved to the front of a sentence for emphasis, force the auxiliary verb before the subject, mirroring question word order: «not only did we…», «never have I…», «rarely does this happen». Leaving out the inversion is a very visible C1-level error." },
      { slug: "en-c1-09-it-cleft", cardType: "grammar", prompt: "What does an «it was X, not Y, that…» cleft sentence do that a plain statement doesn't?", shortAnswer: "It explicitly singles out X as the cause/agent, ruling out an obvious alternative (Y).", answer: "«It was the cache, not the database, that caused the slowdown» does more than state a fact — it corrects an assumption, implying someone might have expected the database to be the cause. Cleft sentences carry this contrastive, corrective force that a plain SVO sentence doesn't." },
      { slug: "en-c1-09-what-cleft", cardType: "grammar", prompt: "What's the structure and function of a «what» cleft sentence like «what surprised us most was how quickly the fix worked»?", shortAnswer: "«What + clause + was/is + the emphasised element» — it highlights that element as the most notable part of the statement.", answer: "The «what» clause acts as the subject, and everything after «was/is» is the emphasised point. This structure is especially useful for building up to a specific, notable detail, since the listener hears «what surprised us most was…» and waits for the payoff." },
      { slug: "en-c1-09-fronting-contrast", cardType: "grammar", prompt: "What effect does fronting an adjective create in «fast, this solution is not — but reliable, it certainly is»?", shortAnswer: "A deliberate, literary-feeling contrast between two qualities, each emphasised by being moved to the front of its clause.", answer: "Moving the adjective to the front of the sentence, ahead of the subject, is a marked, somewhat literary device for contrast. It's striking precisely because it departs from neutral word order — which is also why it should be used sparingly, reserved for a point that genuinely merits the emphasis." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-10
  {
    moduleId: "EN-C1-10",
    goal: "Say exactly how sure you are, using a precise scale of hedging and modality.",
    body: `## Certainty isn't binary

Native C1 English distinguishes many shades between "certain" and "unsure" —
using the right one matters, especially in technical writing where overstating
or understating confidence has real consequences.

| Certainty | Phrases | Example |
|---|---|---|
| **near-certain** | undoubtedly, it is clear that, there is no doubt that | *There is no doubt that the config change caused this.* |
| **strong likelihood** | it is highly likely that, in all likelihood, the evidence suggests | *The evidence suggests the leak started last Tuesday.* |
| **moderate likelihood** | it seems likely that, arguably, presumably | *It seems likely that the retry logic is the culprit.* |
| **genuine uncertainty** | it is unclear whether, it remains to be seen, it's hard to say | *It remains to be seen whether this fix is sufficient.* |
| **deliberate softening** | to some extent, in a sense, it could be argued that | *To some extent, this was a predictable failure mode.* |

## Softening without sounding unsure of yourself

Hedging isn't weakness — it's precision about what you actually know. *"It
seems likely that X caused this"* is more credible than an overconfident *"X
caused this"* when you haven't fully confirmed it, and more useful than a vague
*"maybe X"* that gives no sense of how strong the evidence actually is.`,
    traps: `- Using *maybe* or *I think* for everything, regardless of actual confidence — this flattens a scale that English expresses with real precision, and reads as consistently unsure rather than appropriately calibrated.
- Overstating certainty with *undoubtedly* or *clearly* when the evidence is only moderately suggestive — this damages credibility if later proven wrong, more than a hedge would have.
- Confusing *arguably* (a defensible but debatable claim) with *presumably* (a reasonable assumption, not yet confirmed) — they hedge different things.
- Using "it remains to be seen" for something you could and should just investigate now — this phrase specifically implies waiting for future information, not current laziness.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Which phrase best fits strong but not absolute confidence: 'The evidence (undoubtedly / strongly suggests / might possibly) points to the config change as the cause.'",
        reference: "strongly suggests — it signals solid, but not 100% certain, confidence; 'undoubtedly' overstates it, 'might possibly' understates it.",
        points: ["recognizing the middle-certainty register as the best fit"],
      },
      {
        kind: "transform",
        prompt: "Calibrate the certainty correctly: 1) (You're 95% sure) The outage was caused by the deploy. 2) (You genuinely don't know yet) Whether the fix will hold under load. 3) (You have weak evidence, a guess) The root cause is a race condition.",
        reference: "1) *There is little doubt the outage was caused by the deploy.* 2) *It's unclear whether the fix will hold under load.* 3) *It's possible — though not yet confirmed — that the root cause is a race condition.*",
        points: ["high-certainty phrase for near-certain claim", "genuine-uncertainty phrase for the unknown", "a weak-evidence hedge for the guess"],
      },
      {
        kind: "produce",
        prompt: "Write 3 sentences about a real or imagined technical issue, each pitched at a different certainty level from the table (near-certain, moderate, genuinely uncertain).",
        reference: "For example: *There is no doubt that the service was down for an hour. It seems likely that a dependency timeout was involved. It remains to be seen whether the underlying cause has been fully addressed.*",
        points: ["three distinct certainty levels, correctly matched to phrase", "each sentence's confidence matches a plausible real situation"],
      },
      {
        kind: "translate",
        prompt: "Translate, calibrating certainty precisely: «Нет сомнений, что проблема в конфигурации. Вероятно, дело в тайм-ауте. Пока неясно, сработает ли исправление.»",
        reference: "*There is no doubt that the issue is in the configuration. It's likely a timeout is involved. It's still unclear whether the fix will work.*",
        points: ["no doubt for high certainty", "likely for moderate certainty", "unclear whether for genuine uncertainty"],
      },
      {
        kind: "speak",
        prompt: "In 30–40 seconds, describe your assessment of a technical problem's cause, using at least three different certainty levels from this lesson, matched honestly to how sure you'd actually be.",
        reference: "For example: *There's no doubt the service went down at 9am — the logs are clear on that. It seems likely the cause was the new deploy, since the timing lines up. What's still unclear is whether there's a deeper issue in the retry logic, and it'll take more digging to say for sure.*",
        points: ["three distinct, correctly matched certainty levels", "sounds like an honest, calibrated technical assessment"],
      },
    ],
    cards: [
      { slug: "en-c1-10-certainty-scale", cardType: "grammar", prompt: "What are three phrases for three different levels of certainty about a technical claim, from near-certain to genuinely unsure?", shortAnswer: "Near-certain: «there is no doubt that». Moderate: «it seems likely that». Uncertain: «it's unclear whether».", answer: "English marks a real scale here, not a binary: «undoubtedly/there's no doubt» (near 100%), «it's highly likely» (strong but not certain), «it seems likely/presumably» (moderate), and «it's unclear/it remains to be seen» (genuine uncertainty). Matching the phrase to actual confidence is a mark of precise, credible writing." },
      { slug: "en-c1-10-arguably-vs-presumably", cardType: "grammar", prompt: "What's the difference between «arguably» and «presumably»?", shortAnswer: "«Arguably» introduces a defensible but debatable opinion; «presumably» introduces a reasonable assumption based on available evidence.", answer: "«Arguably the best solution» invites the listener to weigh a claim that's open to disagreement. «Presumably the config was wrong» assumes a likely explanation based on what's known, without claiming it as settled fact. They hedge different things: an opinion versus an inference." },
      { slug: "en-c1-10-it-remains-to-be-seen", cardType: "grammar", prompt: "What does «it remains to be seen whether the fix holds» specifically imply?", shortAnswer: "Genuine uncertainty that only time or further evidence will resolve — not something you could determine right now by investigating.", answer: "This phrase implies the answer depends on future events (continued monitoring, more time passing), not on information already available that you simply haven't checked. Using it for something you could investigate now would misrepresent genuine uncertainty as unavoidable." },
      { slug: "en-c1-10-strongly-suggests", cardType: "grammar", prompt: "Why might «the evidence strongly suggests X» be more credible than «X caused this», when you're not 100% sure?", shortAnswer: "It accurately represents your actual confidence level, which protects credibility if you later learn you were wrong.", answer: "Overstating certainty (stating something as settled fact) risks a credibility cost if it later proves wrong. «Strongly suggests» commits to a real, substantive claim while accurately flagging that it's an inference from evidence, not a confirmed fact — precise rather than evasive." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-11
  {
    moduleId: "EN-C1-11",
    goal: "Make a long text easy to follow, and follow the logic of one, using cohesion devices across paragraphs.",
    body: `## Cohesion vs. coherence

Coherence is whether the ideas make logical sense together; cohesion is the
visible language that signals how they connect. A text can be coherent but
poorly cohesive — correct ideas, with no signposting — and hard to follow as
a result.

| Device | Example | Function |
|---|---|---|
| **discourse markers** | *firstly, moreover, consequently, in contrast* | signal the logical relation between sentences/paragraphs |
| **reference** | *this approach, the former, the latter, such an outcome* | point back to something already mentioned, without repeating it |
| **signposting** | *as mentioned above, we will return to this point, the following section covers…* | explicitly tell the reader where they are in the argument |
| **substitution** (see also EN-C1-39) | *the first solution… the second one* | avoid repeating a full noun phrase |

## A short example of poor vs. good cohesion

**Poor**: *We tried caching. It didn't help much. We tried a new index. That
worked. We tried connection pooling. It also worked.*

**Good**: *We first tried caching, which brought only a marginal improvement.
A new index, by contrast, made a substantial difference — as did connection
pooling, which we added afterwards for the same reason.*

The second version uses *first, by contrast, as did, for the same reason* to
show the *relationship* between the attempts, not just list them.`,
    traps: `- Writing a sequence of true, correct sentences with no discourse markers between them — this is grammatically fine but reads as a list, not an argument.
- Using *the former/the latter* when more than two things have been mentioned — this reference only works cleanly for exactly two.
- Overusing signposting phrases (*as mentioned above*) to the point that they clutter rather than help — use them at genuine structural turns, not every paragraph.
- Choosing the wrong discourse marker for the logical relation: *consequently* implies a result; using it where you mean a contrast (which needs *however/in contrast*) confuses the logic of the text.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Which discourse marker fits: 'The new cache reduced load. ___, response times improved by 40%.' A) However B) Consequently C) In contrast",
        reference: "B) Consequently — it signals a result/consequence, which matches the logical relation between the two sentences.",
        points: ["recognizing that consequently signals a result, not a contrast"],
      },
      {
        kind: "transform",
        prompt: "Rewrite this list of flat sentences into a cohesive paragraph using discourse markers and reference: 'We tried option A. It failed. We tried option B. It worked.'",
        reference: "For example: *We first tried option A, which failed. Option B, by contrast, worked — and for a clear reason: it addressed the actual bottleneck, which A had missed.*",
        points: ["adds at least one discourse marker signaling the logical relation", "uses a reference device instead of repeating the full phrase"],
      },
      {
        kind: "produce",
        prompt: "Write a short paragraph (3–4 sentences) describing two approaches you considered for a technical problem, using at least two cohesion devices from this lesson (a discourse marker, a reference device, or signposting).",
        reference: "For example: *We initially considered a full rewrite of the service. This approach, while thorough, would have taken months. We opted instead for an incremental migration, which, as the following weeks showed, let us ship improvements continuously rather than all at once.*",
        points: ["at least two distinct cohesion devices used correctly", "the paragraph reads as a connected argument, not a list"],
      },
      {
        kind: "translate",
        prompt: "Translate, preserving the cohesion: «Мы сначала попробовали кэширование. Это не сильно помогло. В отличие от этого, новый индекс дал значительный эффект.»",
        reference: "*We first tried caching. This didn't help much. A new index, by contrast, made a significant difference.*",
        points: ["first as a sequencing discourse marker", "by contrast correctly signaling the opposing result", "this as a reference device avoiding repetition"],
      },
      {
        kind: "speak",
        prompt: "In 30–40 seconds, explain a technical decision process with at least two approaches considered, using discourse markers and reference devices to make the logic explicit.",
        reference: "For example: *We first looked at adding more caching, which helped a little but didn't solve the core problem. A proper index, by contrast, addressed the bottleneck directly, and that's the approach we ultimately shipped, for the simple reason that it required no changes to the application code.*",
        points: ["uses discourse markers to signal logical relations between points", "uses reference devices instead of repeating full phrases", "sounds like a coherent explanation, not a list of facts"],
      },
    ],
    cards: [
      { slug: "en-c1-11-cohesion-vs-coherence", cardType: "grammar", prompt: "What's the difference between cohesion and coherence in a piece of writing?", shortAnswer: "Coherence is whether the ideas make sense together; cohesion is the visible language that signals how they connect.", answer: "A text can have fully coherent, logically sound ideas and still be hard to follow if it lacks cohesion — the discourse markers, reference words, and signposting that make the connections between ideas explicit rather than left for the reader to infer." },
      { slug: "en-c1-11-the-former-the-latter", cardType: "grammar", prompt: "When can you correctly use «the former» and «the latter»?", shortAnswer: "Only when exactly two things have just been mentioned — «the former» refers to the first, «the latter» to the second.", answer: "«We considered caching and indexing; the latter proved more effective» works because exactly two options were named. With three or more options, «the former/latter» becomes ambiguous or ungrammatical — use «the first/second/third» or name them again instead." },
      { slug: "en-c1-11-consequently", cardType: "grammar", prompt: "What logical relation does «consequently» signal, and how is it different from «however»?", shortAnswer: "«Consequently» signals a result/cause-effect relation; «however» signals a contrast.", answer: "Choosing the wrong discourse marker misrepresents the logic of a text even when each sentence is individually correct: «the cache filled up. Consequently, requests slowed down» (cause→effect) is a different claim from «however, requests slowed down» (an unexpected contrast)." },
      { slug: "en-c1-11-signposting", cardType: "grammar", prompt: "What's «signposting» in a long piece of writing, and why use it sparingly?", shortAnswer: "Explicit phrases telling the reader where they are in the argument («as mentioned above», «we return to this below»). Overusing it clutters the text.", answer: "Signposting is most useful at genuine structural turns in a long document — introducing a new major section, or explicitly returning to an earlier point. Used in every paragraph, it becomes noise that gets in the way of the actual content rather than helping the reader navigate it." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-43
  {
    moduleId: "EN-C1-43",
    goal: "Read and write the dense noun phrases that characterise the nominal style of academic and formal writing.",
    body: `## Why academic English compresses into noun phrases

Spoken and casual English tends toward verbs: *the system failed because
traffic increased suddenly.* Academic and formal written English often
compresses the same idea into a dense noun phrase: *the sudden increase in
traffic caused system failure.* This "nominal style" packs more information
per sentence, at the cost of being harder to parse on first read.

| Verb-style (spoken) | Nominal style (written/academic) |
|---|---|
| *Traffic increased suddenly, so the system failed.* | *The sudden increase in traffic caused system failure.* |
| *We migrated the database, and this reduced latency.* | *The database migration resulted in a reduction in latency.* |
| *Engineers reviewed the code carefully, which prevented bugs.* | *Careful code review by engineers prevented the introduction of bugs.* |

## Decoding a dense noun phrase

*"The implementation of automated rollback mechanisms following the
investigation of the previous incident"* — strip it back to its core: a noun
(*implementation*), what's being implemented (*automated rollback
mechanisms*), and when (*following the investigation of the previous
incident*, itself another nested noun phrase: *investigation of X*). Reading
academic C1 texts means routinely unpacking nested noun phrases like this one.`,
    traps: `- Writing everything in nominal style, including casual speech or Slack messages, where it sounds stilted and overly formal — this register is for academic/formal writing, not everyday communication.
- Misreading a dense noun phrase by trying to process it word-by-word instead of finding its core noun first, then unpacking the modifiers around it.
- Nominalising a verb incorrectly: *the migration of the database* (correct) vs. *the migrated of the database* (incorrect — only certain derived nouns work this way, not arbitrary past participles).
- Over-nesting noun phrases in your own writing to the point they become genuinely hard to parse even for a native reader — academic style compresses, but good academic writing still avoids excessive nesting.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "What's the core noun and its main modifier in this phrase: 'the implementation of automated rollback mechanisms'?",
        reference: "Core noun: implementation. Main modifier: of automated rollback mechanisms (what is being implemented).",
        points: ["correctly identifies the head noun", "correctly identifies what it's modified by"],
      },
      {
        kind: "transform",
        prompt: "Convert to nominal/academic style: 1) We reviewed the code carefully, and this prevented bugs. 2) The team migrated the service, which reduced costs significantly.",
        reference: "1) *Careful code review prevented the introduction of bugs.* 2) *The service migration resulted in a significant reduction in costs.*",
        points: ["converts the verb phrase into a noun phrase correctly", "preserves the original meaning", "reads as natural academic/formal style"],
      },
      {
        kind: "produce",
        prompt: "Take one true sentence about your own work written in verb style, and convert it into nominal/academic style.",
        reference: "For example: *We automated the deployment process, which reduced errors.* → *The automation of the deployment process resulted in a reduction in errors.*",
        points: ["correctly nominalises at least one verb", "preserves the original meaning", "reads as plausible formal/academic writing"],
      },
      {
        kind: "translate",
        prompt: "Translate into nominal/academic style: «Внедрение автоматического откатa снизило количество инцидентов.»",
        reference: "*The implementation of automated rollback reduced the number of incidents.* (or: *...resulted in a reduction in the number of incidents.*)",
        points: ["correctly uses implementation of as the nominalised form", "reads as natural academic English"],
      },
      {
        kind: "speak",
        prompt: "In 30–40 seconds, describe a technical process first in natural spoken (verb) style, then restate the same content in nominal/academic style, so the contrast is clear.",
        reference: "For example: Spoken: *We noticed traffic spiked suddenly, and that's what crashed the system.* Academic: *The sudden spike in traffic was the cause of the system crash.*",
        points: ["clearly contrasts verb-style and nominal-style versions", "the nominal version is grammatically correct and natural", "both versions preserve the same meaning"],
      },
    ],
    cards: [
      { slug: "en-c1-43-nominal-style", cardType: "grammar", prompt: "What is «nominal style» in academic/formal English?", shortAnswer: "Expressing ideas through dense noun phrases rather than verbs — e.g. «the increase in traffic» instead of «traffic increased».", answer: "Nominal style compresses what would be a clause into a noun phrase, packing more information into fewer words at the cost of being denser to parse. It's a defining feature of academic and formal written registers, and largely absent from casual speech." },
      { slug: "en-c1-43-decoding-dense-noun-phrases", cardType: "grammar", prompt: "What's the fastest way to decode a long, dense noun phrase like «the implementation of automated rollback mechanisms following the investigation»?", shortAnswer: "Find the head (core) noun first, then unpack each modifier around it one at a time.", answer: "Trying to process a dense noun phrase word-by-word in order is slow and error-prone. Finding the head noun (here, «implementation») first, then asking what it modifies and what modifies it, mirrors how the phrase was actually built and decodes it far faster." },
      { slug: "en-c1-43-nominalising-a-verb", cardType: "grammar", prompt: "How do you convert «we migrated the database» into nominal style?", shortAnswer: "«The database migration» or «the migration of the database» — using the derived noun form of the verb.", answer: "Nominalisation uses a noun derived from the verb (migrate → migration, implement → implementation, reduce → reduction) as the sentence's subject or object, which is what lets the whole clause compress into a phrase: «the database migration reduced costs»." },
      { slug: "en-c1-43-register-mismatch", cardType: "grammar", prompt: "Why would heavy nominal style sound wrong in a Slack message, even though it's grammatically correct?", shortAnswer: "It's a formal/academic register, mismatched with the casual, direct register Slack messages use.", answer: "«The implementation of the aforementioned fix resulted in a reduction in error rate» is correct English, but reads as stiff and out of place in a Slack update, where «we shipped the fix and errors dropped» is the expected, natural register. Matching register to medium matters as much as grammatical correctness." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-44
  {
    moduleId: "EN-C1-44",
    goal: "Use academic vocabulary (undermine, constitute, derive, implication) precisely in essays and reports.",
    body: `## Precision over impressiveness

Academic vocabulary isn't about sounding sophisticated — each of these words
does a specific logical job that a simpler word doesn't do as precisely.

| Word | Precise meaning | Example |
|---|---|---|
| **undermine** | weaken something's foundation or credibility, often gradually | *Skipping tests undermines confidence in the release.* |
| **constitute** | count as, amount to, formally make up | *This change constitutes a breaking API change.* |
| **derive** | obtain something by reasoning from something else | *We can derive the root cause from the timeline of events.* |
| **implication** | a consequence that follows logically, often unstated | *The implication of this design is that we can't scale horizontally.* |
| **underpin** | provide the fundamental support or basis for | *This assumption underpins the entire architecture.* |
| **warrant** | justify, make necessary or appropriate | *The severity of the bug warrants an immediate hotfix.* |
| **mitigate** | reduce the severity of something, without eliminating it | *We added retries to mitigate the effect of transient failures.* |

## The difference precision makes

*"This is a big problem"* is vague. *"This undermines the reliability
guarantees we've made to customers"* names exactly what's damaged and how.
Academic vocabulary at its best replaces vague evaluation with a specific
causal or logical claim.`,
    traps: `- Using *constitute* for simple identity or description rather than a formal "counts as" claim: *this constitutes a server* is odd; *this constitutes a breach of the SLA* is the correct kind of use.
- Confusing *derive* (obtain by reasoning) with *drive* (push or cause) — unrelated words that are easy to mis-hear or mis-type for a non-native speaker.
- Using *mitigate* to mean "fix completely" — it specifically means to reduce severity, not eliminate the problem; *mitigate* and *resolve* are not synonyms.
- Reaching for these words everywhere to sound advanced, when a plainer word would communicate more clearly — precision, not density, is the goal.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Choose the correct word: 1) Skipping code review (undermines / underpins) confidence in the release process. 2) This change (constitutes / derives) a breaking API change. 3) We added retries to (mitigate / resolve) the effect of transient failures, though the underlying issue remains.",
        reference: "1) undermines; 2) constitutes; 3) mitigate (since the underlying issue is explicitly not resolved).",
        points: ["undermine for weakening confidence", "constitute for formally counting as something", "mitigate for reducing, not eliminating, severity"],
      },
      {
        kind: "transform",
        prompt: "Replace the vague phrase with a precise academic word: 1) This is a really bad sign for the architecture. 2) We figured out the cause from the logs. 3) This basically means we can't scale past one region.",
        reference: "1) *This undermines confidence in the architecture.* 2) *We derived the cause from the logs.* 3) *The implication is that we can't scale past one region.*",
        points: ["undermine replacing a vague negative claim", "derive replacing figured out, for reasoning from evidence", "implication replacing basically means"],
      },
      {
        kind: "produce",
        prompt: "Write 3 sentences about a technical or work topic, each using a different word from this lesson's table precisely.",
        reference: "For example: *Repeated incidents undermine the team's credibility with stakeholders. The severity of this bug warrants an immediate fix. The implication of this design choice is that we're locked into a single vendor.*",
        points: ["three distinct words, each used with its precise meaning", "no word used loosely where a plainer term would be equally accurate", "reads naturally, not as vocabulary-stuffing"],
      },
      {
        kind: "translate",
        prompt: "Translate precisely: «Это подрывает доверие к процессу. Серьёзность проблемы оправдывает срочное исправление. Подтекст такой, что мы не можем масштабироваться.»",
        reference: "*This undermines confidence in the process. The severity of the issue warrants an urgent fix. The implication is that we can't scale.*",
        points: ["undermines for the trust-damaging claim", "warrants for justifying urgency", "implication for the unstated consequence"],
      },
      {
        kind: "speak",
        prompt: "In 30–40 seconds, assess a technical risk or decision using at least three precise academic words from this lesson.",
        reference: "For example: *This dependency underpins most of our critical paths, so any instability there undermines the whole system's reliability. The implication is that we need a fallback, and the risk warrants prioritising it this quarter — though a fallback would only mitigate the risk, not eliminate it.*",
        points: ["three or more precise academic words used correctly", "each adds real precision over a plainer alternative", "sounds like a genuine technical assessment"],
      },
    ],
    cards: [
      { slug: "en-c1-44-undermine", cardType: "grammar", prompt: "What does «undermine» mean, and what kind of thing typically gets undermined?", shortAnswer: "To weaken something's foundation or credibility, often gradually — confidence, trust, an argument, a position.", answer: "«Undermine» specifically describes a weakening effect on something abstract that depends on a foundation: confidence, credibility, an argument. «Skipping tests undermines confidence in the release» names precisely what's damaged, which «this is bad» doesn't." },
      { slug: "en-c1-44-constitute", cardType: "grammar", prompt: "What does «this change constitutes a breaking API change» mean, more precisely than «this is a breaking change»?", shortAnswer: "It formally counts as, or amounts to, a breaking change by definition — a slightly more formal, definitional claim.", answer: "«Constitute» frames the claim as a matter of correct categorisation (does this count as X, by the definition of X?), which is useful in formal or legal-adjacent contexts: «this constitutes a breach of the SLA» is a stronger, more definitional claim than «this is a problem with the SLA»." },
      { slug: "en-c1-44-mitigate-not-resolve", cardType: "grammar", prompt: "Why is «mitigate the issue» not the same as «resolve the issue»?", shortAnswer: "«Mitigate» reduces severity without eliminating the underlying problem; «resolve» fixes it completely.", answer: "Using «mitigate» precisely signals that a problem still exists in some reduced form — «we added retries to mitigate transient failures» means the failures still happen, just with less impact. Saying «resolve» here would overstate what was actually done." },
      { slug: "en-c1-44-implication", cardType: "grammar", prompt: "What's the difference between «the implication of X» and «the result of X»?", shortAnswer: "«Implication» is a logical consequence that follows from X, often unstated or inferred; «result» is a direct, usually observed outcome.", answer: "«The implication of this design is that we can't scale horizontally» draws out a consequence by reasoning, which might not be immediately obvious or directly observed — as opposed to «the result of this design was a 20% speedup», which reports something that actually happened and was measured." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-12
  {
    moduleId: "EN-C1-12",
    goal: "Write a full IELTS Writing Task 2 essay, 250+ words, in 40 minutes, checked against the band 8 descriptors.",
    body: `## Task 2's four criteria

IELTS Writing Task 2 is marked on four criteria, each 0–9: **Task Response**
(did you fully address the question and support your position?), **Coherence
and Cohesion** (is it logically organised with clear linking?), **Lexical
Resource** (range and precision of vocabulary), **Grammatical Range and
Accuracy** (variety and correctness of structures).

## What separates band 6–7 from band 8

| Criterion | Band 6–7 | Band 8 |
|---|---|---|
| Task Response | addresses the question, position may be unclear in places | fully addresses all parts, with a clear, well-developed position throughout |
| Coherence | generally organised, some mechanical use of linkers | logically sequenced, cohesion used naturally, rarely over- or under-signposted |
| Lexical Resource | adequate range, some errors in word choice | wide range used naturally and precisely, rare errors |
| Grammar | a mix of simple and complex structures, some errors | wide range of structures used flexibly, errors are rare and don't impede communication |

## This module reuses CAE's essay skeleton (EN-C1-07), with two IELTS-specific differences

IELTS Task 2 wants a clear personal position stated early (not withheld until
the conclusion, as some Cambridge tasks allow), and it's marked on four
distinct bands rather than Cambridge's overall holistic score — so a genuine
weakness in grammar, say, is visible as its own number, not averaged away.`,
    traps: `- Writing under 250 words — this directly costs Task Response marks, regardless of quality.
- Stating no clear personal position, or changing it partway through — Task Response specifically rewards a position that's clear and consistent from early in the essay.
- Memorising "advanced" vocabulary that doesn't fit the context naturally — band 8 Lexical Resource rewards natural, precise use, not impressive-sounding but awkward word choice.
- Using only simple sentences for safety — band 8 Grammatical Range specifically requires a variety of complex structures, used with only rare errors, not just correct simple ones.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Which opening states a clearer Task Response position? A) 'This essay will discuss both views on remote work.' B) 'While remote work offers flexibility, I believe its drawbacks for team cohesion ultimately outweigh its benefits.'",
        reference: "B — it states a clear, specific position from the start, which A withholds.",
        points: ["recognizing that IELTS Task 2 rewards an early, clear position"],
      },
      {
        kind: "transform",
        prompt: "Strengthen this weak essay opening to state a clear position: 'There are many views on whether companies should allow remote work. Some people think it's good, others think it's bad.'",
        reference: "For example: *Although remote work offers clear flexibility benefits, I would argue that its long-term costs to team cohesion and mentorship make it, on balance, the wrong default for most companies.*",
        points: ["states a specific, clear position", "acknowledges the other side briefly without losing the stance", "reads as a genuine essay opening, not a generic framing sentence"],
      },
      {
        kind: "produce",
        prompt: "Write a one-sentence thesis statement for an IELTS Task 2 essay on a topic of your choice, stating a clear position from the start.",
        reference: "For example: *While some argue that automation threatens jobs, I believe that, on balance, it creates more opportunity than it destroys, provided governments invest in retraining.*",
        points: ["states a specific, clear, defensible position", "acknowledges the question's complexity without hedging into no position at all"],
      },
      {
        kind: "translate",
        prompt: "Translate into a clear IELTS-style thesis statement: «Хотя автоматизация создаёт риски для рабочих мест, я считаю, что в целом она приносит больше возможностей, чем угроз.»",
        reference: "*While automation poses risks to jobs, I believe that, on balance, it brings more opportunities than threats.*",
        points: ["while, correctly introducing the concession", "on balance, signaling the weighed conclusion", "a clear, specific stated position"],
      },
      {
        kind: "speak",
        prompt: "In 30–40 seconds, state and briefly defend a clear position on a debatable topic, as if opening an IELTS Task 2 essay aloud.",
        reference: "For example: *I'd argue that remote work, on balance, benefits most knowledge workers more than it costs employers — flexibility and reduced commute time tend to outweigh the coordination challenges, provided a company invests properly in async tools and documentation.*",
        points: ["states a clear, specific position early", "gives at least one supporting reason", "sounds like a natural, confident essay opening"],
      },
    ],
    cards: [
      { slug: "en-c1-12-task-response", cardType: "grammar", prompt: "What does IELTS Writing Task 2's «Task Response» criterion specifically reward?", shortAnswer: "Fully addressing all parts of the question with a clear, well-developed, consistent position throughout.", answer: "Task Response isn't just about writing on-topic — it specifically checks whether every part of the prompt is addressed and whether the essay states and maintains one clear position, rather than hedging into vagueness or drifting between positions." },
      { slug: "en-c1-12-band-8-grammar", cardType: "grammar", prompt: "What distinguishes band 8 Grammatical Range and Accuracy from band 6–7?", shortAnswer: "A wide range of complex structures used flexibly, with only rare errors — not just correct simple sentences.", answer: "Band 6–7 can be achieved with a safe mix of mostly simple, correct sentences. Band 8 specifically requires demonstrating a wide range of complex grammatical structures (conditionals, passives, relative clauses, inversion) used naturally, with only occasional slips — safety alone caps the score." },
      { slug: "en-c1-12-word-count", cardType: "grammar", prompt: "Why does writing under 250 words on IELTS Task 2 cost marks even if the content is good?", shortAnswer: "It directly affects Task Response, which expects the question to be fully and sufficiently developed — too short usually means under-development.", answer: "The 250-word minimum isn't arbitrary: it's roughly the length needed to state a position, support it with developed reasons and examples, and reach a conclusion. Falling well short of it signals under-developed content, which Task Response penalizes regardless of how error-free the writing is." },
      { slug: "en-c1-12-position-early", cardType: "grammar", prompt: "Why does IELTS Task 2 reward stating your position early, unlike some other essay traditions?", shortAnswer: "Task Response is marked on having a clear, consistent position throughout — stating it early makes that consistency easier to demonstrate and easier for the examiner to track.", answer: "Some essay traditions build up to a position only in the conclusion. IELTS Task 2 specifically rewards clarity and consistency of position across the whole essay, which is much easier to achieve, and to demonstrate to an examiner reading quickly, when the position is stated from the introduction onward." },
    ],
  },
];
