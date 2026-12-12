export const c1 = [
  // ------------------------------------------------------------------ EN-C1-01
  {
    moduleId: "EN-C1-01",
    videos: [
      { id: "jXK006PVir4", title: "Learn 15 Phrasal Verbs with 'GET' in context: get by, get across, get through... (+ Free PDF & Quiz)", channel: "English with Lucy" },
      { id: "tdS-3oOZvVk", title: "Causative Verbs - HAVE, GET, MAKE, LET, HELP - English Grammar Lesson (+ Free PDF & Quiz)", channel: "English with Lucy" },
      { id: "FBmjH6nh5-k", title: "How to use phrasal verbs type 1, 2, 3 & 4 - 6 Minute Grammar", channel: "BBC Learning English" },
    ],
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
    videos: [
      { id: "Lb8IqyliEIg", title: "Challenge your English! Can you pass this Collocations Test? (A1-C2 Level)", channel: "English with Lucy" },
      { id: "d4e4JxPJDA0", title: "Success at university starts with Cambridge English: Advanced (CAE)", channel: "English with Cambridge" },
      { id: "dOGph4odLNw", title: "Cambridge English: Advanced (CAE) for study at university in the USA", channel: "English with Cambridge" },
    ],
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
    videos: [
      { id: "OgHc5Lzwn2A", title: "41 British House Cleaning Vocabulary Words, Phrases, Phrasal Verbs & Slang!", channel: "English with Lucy" },
      { id: "u0cjcomXtd4", title: "21 Advanced Phrases (C1) to Build Your Vocabulary | Advanced English", channel: "English with Lucy" },
      { id: "Cqm3vyTgJ5U", title: "Stop Saying... English phrasal verbs with Tim", channel: "BBC Learning English" },
    ],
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
    videos: [
      { id: "RPqxNqO8u-A", title: "Prefixes and Suffixes | English Language Learning Tips | Cambridge English", channel: "English with Cambridge" },
      { id: "5FE2AY-UkLQ", title: "6 Minute Vocabulary: Forming words with the suffixes '-ness' and '-ity'", channel: "BBC Learning English" },
      { id: "7MZ_FmZAG7U", title: "6 Minute Vocabulary: Prefixes 'de-', 'dis-' and 'dys-'", channel: "BBC Learning English" },
    ],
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
    videos: [
      { id: "aizd-rWx1Zg", title: "Prepositions: The Grammar Gameshow Episode 19", channel: "BBC Learning English" },
      { id: "BaX7xwa8Vh4", title: "ALL the Grammar you need for ADVANCED (C1 Level) English in 13 minutes", channel: "English with Lucy" },
      { id: "emFaWbE47HA", title: "How to BREAK UP in English (at a C1-C2 ADVANCED level) - British Vocabulary & Grammar Lesson!", channel: "English with Lucy" },
    ],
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
    videos: [
      { id: "LLICoX4j7rc", title: "🤐 Stop Saying... Past habits without 'used to' NOW WITH SUBTITLES", channel: "BBC Learning English" },
      { id: "dh4yzc7pegw", title: "How to introduce yourself in a natural, advanced way. (C1+ English)", channel: "English with Lucy" },
      { id: "xtTFAMF1SUk", title: "🤐 Stop Saying... The future without 'will'", channel: "BBC Learning English" },
    ],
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
    videos: [
      { id: "5nGESyDgmdw", title: "C1 Advanced Speaking test - Raphael and Maude | Cambridge English", channel: "English with Cambridge" },
      { id: "FxgmbG75Pcg", title: "Describe Physical Appearance at C1 LEVEL (Advanced) English!", channel: "English with Lucy" },
      { id: "VdeENKRVf-I", title: "C1 Advanced Adjectives to Enrich and Build your English Vocabulary", channel: "English with Lucy" },
    ],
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
    videos: [
      { id: "MT8_5vC54Xo", title: "❓ ‘Didn’t need to’ and ‘needn’t have’ - improve your English with Learners' Questions", channel: "BBC Learning English" },
      { id: "w7ZZdVlpOeo", title: "ALL Grammar for ADVANCED (C1 Level) English in 12 minutes in 2025", channel: "English with Lucy" },
      { id: "3e7fZTVRW1w", title: "Well, clearly, we need to discuss commas.", channel: "English with Lucy" },
    ],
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
    videos: [
      { id: "9sSD2IFGSLw", title: "If you know these 15 idioms, your English is AMAZING!", channel: "English with Lucy" },
      { id: "uCV7tdSMat0", title: "Cat idioms - Learn English idioms with 👨‍🏫 The Teacher", channel: "BBC Learning English" },
      { id: "XVAQVsAndPk", title: "The Teachers' Room: Using real objects to teach English", channel: "BBC Learning English" },
    ],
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
    videos: [
      { id: "6X4Z_H1rDHQ", title: "IELTS Reading: Where Your Marks Are Actually Leaking", channel: "E2 IELTS" },
      { id: "AN_44WtGy9A", title: "What does 'to kick into the long grass' mean?", channel: "BBC Learning English" },
      { id: "MYs69iizOKE", title: "IELTS General Reading: Band 7 Is Won in Sections 1 and 2", channel: "E2 IELTS" },
    ],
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
    videos: [
      { id: "dEvFafCsSqY", title: "IELTS Writing Task 2: Practice Essay with High-Scoring Vocabulary", channel: "E2 IELTS" },
      { id: "k5igP_H-C90", title: "How to Plan an IELTS Writing Task 2 Essay", channel: "E2 IELTS" },
      { id: "suu0KfL7jzs", title: "IELTS Writing Tips: How to Put Examples in Your Essay", channel: "IELTS Liz" },
    ],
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
    videos: [
      { id: "5OqD-89xZpw", title: "JUST ALREADY STILL YET - English Grammar Lesson (+ Free PDF & Quiz)", channel: "English with Lucy" },
      { id: "8_nhtAwI0dA", title: "The present perfect with 'just', 'already' and 'yet' - 6 Minute Grammar", channel: "BBC Learning English" },
      { id: "aLLTq-l0IeY", title: "IELTS Reading Test - Tips & Strategies for True, False, Not Given", channel: "E2 IELTS" },
    ],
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
    videos: [
      { id: "FANYQp2c0SE", title: "The Band 8 IELTS Formal Letter (And the Semi-Formal Trap)", channel: "E2 IELTS" },
      { id: "hdKYl8Tg_FQ", title: "Formal English and informal English - BBC English Masterclass", channel: "BBC Learning English" },
      { id: "OUwkVFgaL5E", title: "The Subjunctive in English - Complete Advanced English Grammar Lesson", channel: "English with Lucy" },
    ],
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
    videos: [
      { id: "RmQH6B9P8r8", title: "BBC English Masterclass: Inversion 2:  Reduced conditionals and more", channel: "BBC Learning English" },
      { id: "AzNxZGC-Hg0", title: "BBC English Masterclass: Inversion 1: After Negative or Limiting Adverbs", channel: "BBC Learning English" },
      { id: "1-zjor4EIJA", title: "Can YOU pass the HARDEST English listening test? (Only 5 questions!)", channel: "English with Lucy" },
    ],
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
    videos: [
      { id: "B1hl-eRpGmI", title: "A future without doctors? - 6 Minute English", channel: "BBC Learning English" },
      { id: "jFqfgA4mx9U", title: "Introduction to the Cambridge English Scale", channel: "English with Cambridge" },
      { id: "mpxwlItsDA8", title: "Can we live without plastic? ⏲️ 6 Minute English", channel: "BBC Learning English" },
    ],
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
    videos: [
      { id: "nqhg8xeVZUQ", title: "6 Minute Vocabulary: Showing your attitude with discourse markers", channel: "BBC Learning English" },
      { id: "OLp-Bwr1y8A", title: "Prices rise across the world: BBC News Review", channel: "BBC Learning English" },
      { id: "y9Gn6aVRqaI", title: "IELTS Writing Task 2  Essay - Paragraph Length", channel: "IELTS Liz" },
    ],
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
    videos: [
      { id: "FIyFV-t6rB0", title: "E2 IELTS Academic | Writing Task 1 with Jay | Essential Vocabulary", channel: "E2 IELTS" },
      { id: "LEi8Cs2z0Q4", title: "Academic Insights – 9 top tips for... academic writing", channel: "BBC Learning English" },
      { id: "XU5sMqd2eP0", title: "IELTS Academic Writing Task 1 Maps", channel: "E2 IELTS" },
    ],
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
    videos: [
      { id: "YxKALSesXiE", title: "5-Day English Shadowing Challenge | Day 1: Vocabulary", channel: "English with Lucy" },
      { id: "zudrMkqu12g", title: "Better English Conversations: Increase Your Advanced Vocabulary", channel: "English with Lucy" },
      { id: "_HomSxvEl24", title: "Band 9 Phrases and Vocabulary for IELTS Map Labelling", channel: "E2 IELTS" },
    ],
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
    videos: [
      { id: "RuHVPrAWFc8", title: "The Band 8+ IELTS Writing Task 2 Blueprint: 6 Sentence Formulas (2026)", channel: "E2 IELTS" },
      { id: "Zx-JcXsbUqQ", title: "IELTS Writing Task 2: How to Score Band 8+ (Step-by-Step Method)", channel: "E2 IELTS" },
      { id: "FNZ4zuFmap4", title: "IELTS Writing Task 2: Only 5 minutes left and you haven't finished your essay", channel: "IELTS Liz" },
    ],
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

  // ------------------------------------------------------------------ EN-C1-13
  {
    moduleId: "EN-C1-13",
    videos: [
      { id: "pIQ5JssZLew", title: "Business proposals - 42 - English at Work helps you make the perfect proposal", channel: "BBC Learning English" },
      { id: "4Sspc2RQEw0", title: "New proposal for chemical weapons inspectors: BBC News Review", channel: "BBC Learning English" },
      { id: "iS_lu-zlYu8", title: "Reading screens: The future of the written word | IATEFL 2018", channel: "English with Cambridge" },
    ],
    goal: "Write a proposal (RFC or ADR) in the CAE Part 2 proposal format: context, options weighed, one clear recommendation.",
    body: `## The proposal's fixed shape

A CAE Part 2 proposal and an engineering RFC/ADR share the exact same
skeleton, which is why this module doubles as both:

1. **Context** (1 paragraph): the problem or decision that needs making, and
   why it matters now.
2. **Options** (1–2 paragraphs): at least two real alternatives, each with
   its trade-offs stated plainly — not a strawman and a winner.
3. **Recommendation** (1 paragraph): which option, and why, in terms that
   connect back to the context (cost, risk, time, team capability).
4. **Next steps** (optional, 1–2 sentences): what happens if this is approved.

## Why "options" has to be genuine

A proposal that presents one real option and one obviously bad one isn't
evaluating anything — examiners (and engineering reviewers) can tell. Each
option needs at least one real advantage: *"Option A is faster to ship but
locks us into a single vendor; Option B takes longer but keeps our options
open."*

## The recommendation verb bank

| Weak | C1 |
|---|---|
| I think we should... | **I recommend / I would advocate for / the clear choice is...** |
| This is good because... | **this best balances / this is justified because / this addresses X without introducing Y** |
| It could work | **it is the more defensible / sustainable / scalable choice** |

## A worked skeleton (topic: should we adopt a new CI provider?)

- Context: *Our current CI pipeline takes 40 minutes per build, which is
  slowing down iteration across three teams.*
- Option A: *Migrating to Provider X cuts build time by half but requires
  two weeks of migration effort and a new per-seat cost.*
- Option B: *Optimizing our existing pipeline's caching could save 15
  minutes with one engineer-week of effort and no new cost.*
- Recommendation: *I recommend Option B first: it is lower-risk and
  immediately available, and we can revisit Provider X if the gains prove
  insufficient.*`,
    traps: `- Presenting a fake second option that's obviously worse, just to look like you "considered alternatives" — reviewers and examiners read this as padding, not analysis.
- Recommending without connecting the choice back to the stated context (cost, risk, time) — a recommendation needs a *because*, not just a preference.
- Overusing "I think" throughout instead of the C1 recommendation verbs — "I think" repeated five times reads as uncertain, not measured.
- Forgetting next steps entirely when the task or the real-world document calls for them — a proposal without a next action reads as unfinished.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Which recommendation is stronger: A) 'I think Option B is probably better.' B) 'I recommend Option B: it addresses the immediate bottleneck without the migration risk Option A introduces.'",
        reference: "B — it names the option, gives a reason tied to the stated context, and uses a C1 recommendation verb instead of a hedge.",
        points: ["recognizing the reason-tied recommendation as stronger"],
      },
      {
        kind: "transform",
        prompt: "Strengthen this weak recommendation: 'Option A could work, I guess, but Option B might also be fine.'",
        reference: "For example: *I recommend Option A: the faster time-to-market outweighs the added cost, given the deadline pressure described above.*",
        points: ["picks one option decisively", "ties the choice back to a stated factor (cost, time, risk)"],
      },
      {
        kind: "produce",
        prompt: "Write a two-sentence 'options' section for a proposal: a choice between hiring a contractor or training an existing team member for a new project.",
        reference: "For example: *Hiring a contractor delivers results faster but costs more and leaves no lasting in-house expertise. Training an existing engineer costs less long-term but delays the project by several weeks while they ramp up.*",
        points: ["states a genuine trade-off for each option", "no strawman option"],
      },
      {
        kind: "translate",
        prompt: "Translate into English: «Я рекомендую вариант А, потому что он лучше соответствует нашим срокам, несмотря на более высокую стоимость.»",
        reference: "*I recommend Option A, as it better fits our timeline, despite the higher cost.*",
        points: ["recommend as the verb", "despite for the acknowledged trade-off"],
      },
      {
        kind: "speak",
        prompt: "In 40–50 seconds, propose two options for a work decision you've actually faced, and recommend one with a reason.",
        reference: "For example: *We needed to decide between rewriting the service or patching it. A rewrite would fix the architecture properly but take a month; a patch would be done in a week but leave the same problem for later. I recommended the patch, since the deadline didn't allow for a month-long rewrite, and we scheduled the rewrite for the next quarter.*",
        points: ["states two real options with trade-offs", "recommends one with a reason tied to context"],
      },
    ],
    cards: [
      { slug: "en-c1-13-proposal-shape", cardType: "grammar", prompt: "What are the four parts of a CAE/RFC-style proposal?", shortAnswer: "Context, options (with real trade-offs), recommendation, next steps.", answer: "This shape mirrors a real engineering RFC or ADR almost exactly, which is why CAE's proposal format transfers directly to workplace writing: state why the decision matters, weigh genuine alternatives, commit to one, and say what happens next." },
      { slug: "en-c1-13-recommend", cardType: "grammar", prompt: "What's a stronger C1 alternative to «I think we should...» for a recommendation?", shortAnswer: "I recommend / I would advocate for / the clear choice is.", answer: "«I think» signals a personal, somewhat tentative opinion; «I recommend» frames the statement as a professional judgment backed by the analysis above it, which is what a proposal's recommendation section needs to sound like." },
      { slug: "en-c1-13-genuine-options", cardType: "grammar", prompt: "Why does a strawman second option (obviously worse, with no real advantage) weaken a proposal?", shortAnswer: "It fails to show genuine evaluation — both options need at least one real strength.", answer: "A proposal is judged on whether it actually weighs alternatives; an option with no real upside exists only to make the other one look good, which reviewers and examiners read as padding rather than analysis." },
      { slug: "en-c1-13-because-link", cardType: "grammar", prompt: "What must a strong recommendation always connect back to?", shortAnswer: "A factor already named in the context (cost, risk, time, capability).", answer: "A recommendation that doesn't tie back to the stated context reads as a preference, not a judgment — the reader should be able to trace the «why» directly to something established earlier in the proposal." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-14
  {
    moduleId: "EN-C1-14",
    videos: [
      { id: "MDO6myZyc80", title: "C1 Advanced Speaking Test | English Language Learning Tips | Cambridge English", channel: "English with Cambridge" },
      { id: "H1DxgSg91Fk", title: "Climate change report: rich must pay for poor: BBC News Review", channel: "BBC Learning English" },
      { id: "QUWSnjXa4x4", title: "Language as a tool to recover and rebuild", channel: "English with Cambridge" },
    ],
    goal: "Write an incident postmortem report: a neutral timeline, blameless language, and concrete remediation.",
    body: `## Why postmortems have their own register

A postmortem report is read by people who want to know *what happened and
what changes*, not who's at fault. This isn't just politeness — blaming
language makes people defensive and less likely to report issues honestly
next time, which is why "blameless" is now standard practice at most
engineering organizations.

## The fixed shape

1. **Summary** (2–3 sentences): what happened, impact, duration.
2. **Timeline** (bulleted, timestamped): what was observed and done, in order.
3. **Root cause**: the technical and process cause — never a person's name.
4. **Remediation**: concrete, owned, dated action items.

## Blameless language in practice

| Blaming | Blameless |
|---|---|
| John deployed a broken config. | **A configuration change introduced an unvalidated field.** |
| The on-call engineer missed the alert. | **The alert did not page on-call, due to a misconfigured routing rule.** |
| The team should have tested this. | **The deployment process did not include a check that would have caught this.** |

The pattern: name the *system* or *process* that failed, not the *person*
who acted within it. A person using a flawed process isn't the root cause;
the flawed process is.

## A worked timeline fragment

\`\`\`
14:02 UTC — Error rate on checkout-service exceeds 5%, PagerDuty alert fires.
14:06 UTC — On-call engineer acknowledges, begins investigating logs.
14:19 UTC — Root cause identified: a recent config change removed input validation.
14:24 UTC — Config change reverted; error rate returns to baseline within 3 minutes.
\`\`\``,
    traps: `- Naming a person as the cause ("X broke the build") instead of the system or process that let the break happen — this is the single most common postmortem mistake.
- Writing the timeline in vague relative time ("a while later", "soon after") instead of timestamps — a postmortem's value is partly in being precise enough to spot patterns across incidents.
- A remediation list with no owner or date ("we should improve monitoring") — an action item without an owner rarely gets done.
- Using passive voice to hide an actor who should be named as a *system*, not erased entirely ("errors occurred" tells the reader nothing; "the deployment pipeline skipped the validation step" does).`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Which root-cause statement is blameless and useful: A) 'The on-call engineer should have caught this sooner.' B) 'The alerting rule did not route checkout-service errors to on-call, delaying detection by 12 minutes.'",
        reference: "B — it names the specific system failure (a misrouted alert) and quantifies the impact, without blaming a person for not catching what the system failed to surface.",
        points: ["recognizing the system-level, non-blaming cause as stronger"],
      },
      {
        kind: "transform",
        prompt: "Rewrite this blaming sentence into blameless language: 'Sarah pushed a change without running the tests.'",
        reference: "For example: *A change was deployed without the test suite running, because the CI pipeline did not block merges on a failing required check.*",
        points: ["removes the named individual", "names the process gap that allowed it"],
      },
      {
        kind: "produce",
        prompt: "Write a 2-sentence postmortem summary for an incident you've experienced or can imagine: what happened, impact, duration.",
        reference: "For example: *A database connection pool exhausted during a traffic spike, causing checkout requests to time out for 8 minutes. Approximately 3% of checkout attempts failed before the pool size was increased and traffic normalized.*",
        points: ["states what happened and the impact", "gives a duration or quantified scope"],
      },
      {
        kind: "translate",
        prompt: "Translate into English, in blameless register: «Причина — неправильная конфигурация, а не ошибка конкретного человека.»",
        reference: "*The root cause was a misconfiguration, not an individual's mistake.*",
        points: ["root cause as the term", "explicitly frames it as not about an individual"],
      },
      {
        kind: "speak",
        prompt: "In 40–50 seconds, narrate a postmortem-style account of a mistake or incident, using blameless language throughout.",
        reference: "For example: *We had an outage because a deployment script skipped a required migration step. The script didn't fail loudly when the migration was missing, so the issue wasn't caught until users reported errors. We've since added a check that blocks deployment if migrations are out of sync.*",
        points: ["describes the cause without naming or blaming a person", "mentions a concrete remediation"],
      },
    ],
    cards: [
      { slug: "en-c1-14-postmortem-shape", cardType: "grammar", prompt: "What are the four sections of a standard incident postmortem?", shortAnswer: "Summary, timestamped timeline, root cause, remediation (owned, dated).", answer: "This structure lets a reader get the gist from the summary alone, verify the sequence from the timeline, understand the systemic cause, and see exactly what's changing — all without needing to ask a follow-up question." },
      { slug: "en-c1-14-blameless", cardType: "grammar", prompt: "What's the core move of «blameless» postmortem language?", shortAnswer: "Name the system or process that failed, never the person who acted within it.", answer: "A person using a flawed process isn't the root cause — the flawed process is; blameless language keeps the focus on what will actually prevent recurrence, and keeps people willing to report incidents honestly." },
      { slug: "en-c1-14-timestamped", cardType: "grammar", prompt: "Why does a postmortem timeline use exact timestamps instead of relative time («soon after», «a while later»)?", shortAnswer: "Precision makes the timeline useful for spotting patterns and verifying response times.", answer: "«Soon after» can mean anything from seconds to hours; a timestamped timeline lets anyone later verify exactly how long detection, diagnosis and remediation each took, which is often the whole point of the review." },
      { slug: "en-c1-14-remediation-owner", cardType: "grammar", prompt: "What does a weak remediation item lack that a strong one has?", shortAnswer: "An owner and a date — «we should improve X» vs. «X will add Y by [date], owned by [team]».", answer: "An action item without a named owner and a deadline rarely gets done; the remediation section's whole purpose is to turn the postmortem's findings into something that will actually change, not just a wish." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-45
  {
    moduleId: "EN-C1-45",
    videos: [
      { id: "lBHf7LCWhVs", title: "E2 IELTS General Writing Task 1 | Informal Letters | TOP TIPS with Jay!", channel: "E2 IELTS" },
      { id: "aO3Det4ir8U", title: "Writing an email – 18 – English at Work has the words for perfect emails", channel: "BBC Learning English" },
      { id: "gjXVX8ViSps", title: "Beckham's email hacked: BBC News Review", channel: "BBC Learning English" },
    ],
    goal: "Write a CAE Part 2 review (balanced, personal voice) and a formal letter or email in the right register.",
    body: `## Two different tasks, two different voices

CAE Writing Part 2 may ask for a **review** or a **formal letter/email** —
these sound almost opposite, and mixing their registers is a common C1
mistake.

### The review: personal, evaluative, engaging

A review (of a book, tool, service, conference) is semi-formal and uses
the writer's own voice: opinions, recommendations, a light narrative tone.

- Structure: brief context → what it does well → what falls short → overall
  recommendation (who it's for).
- Register markers: *I found... / what struck me was... / I'd recommend
  this to... but not to...*

### The formal letter/email: impersonal, structured, precise

A formal letter (a complaint, a request, a formal response) drops the
personal voice almost entirely, uses fixed openings/closings, and states
its purpose early.

- Opening: *I am writing to...* (never *Hi, so...*)
- Closing: *I look forward to your response. / Yours faithfully (unknown
  recipient) / Yours sincerely (named recipient).*
- No contractions (*I am*, not *I'm*); no idioms; no first-person opinion
  phrased casually (*I am writing to raise a concern*, not *I just wanted
  to say I'm a bit annoyed*).

## Side by side

| Review | Formal letter |
|---|---|
| *I found the onboarding surprisingly smooth.* | *I am writing to report a recurring issue with the onboarding process.* |
| *I'd recommend this to small teams, but larger ones may find it limiting.* | *I would be grateful if you could address this at your earliest convenience.* |`,
    traps: `- Opening a formal letter the way you'd open a review ("I found this service pretty frustrating, to be honest") — the formal letter needs "I am writing to..." and no casual hedging.
- Using contractions (I'm, don't, it's) anywhere in a formal letter — C1 formal register avoids them entirely.
- Writing a review with no actual opinion, just description — a review without "I found / I'd recommend" is a summary, which scores lower on Content.
- Using "Dear Sir/Madam" and "Yours sincerely" together — unknown recipient pairs with "Yours faithfully"; a named recipient pairs with "Yours sincerely".`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Which opening is correct for a formal letter of complaint to an unnamed company representative: A) 'Hi, I wanted to flag an issue...' B) 'I am writing to express my dissatisfaction with...'",
        reference: "B — the formal letter's fixed opening states purpose directly, with no casual greeting.",
        points: ["recognizing the formal opening convention"],
      },
      {
        kind: "transform",
        prompt: "Rewrite this review sentence in formal-letter register, as a complaint instead: 'The app was honestly pretty buggy and annoying to use.'",
        reference: "For example: *I am writing to report several technical issues that significantly affected my experience using the app.*",
        points: ["drops the personal/casual tone", "uses the formal opening convention"],
      },
      {
        kind: "produce",
        prompt: "Write a 2-sentence opening and closing for a formal email requesting a deadline extension from a named client, Mr. Okafor.",
        reference: "For example: *I am writing to request a short extension to the project deadline. ... I look forward to your response. Yours sincerely,*",
        points: ["uses 'I am writing to' opening", "uses 'Yours sincerely' for the named recipient"],
      },
      {
        kind: "translate",
        prompt: "Translate into formal English register: «Я пишу, чтобы сообщить о проблеме с заказом номер 4521.»",
        reference: "*I am writing to report an issue with order number 4521.*",
        points: ["I am writing to as the formal opening", "no contractions"],
      },
      {
        kind: "speak",
        prompt: "In 30–40 seconds, give a spoken mini-review of a tool or service you use, in the review register (personal voice, a recommendation for who it suits).",
        reference: "For example: *I've been using this note-taking app for a few months. I found the search surprisingly fast, though the mobile app lags behind the desktop version. I'd recommend it to anyone who mostly works at a desk, but not as a primary mobile tool.*",
        points: ["uses personal review language (I found / I'd recommend)", "names who it's for and who it isn't"],
      },
    ],
    cards: [
      { slug: "en-c1-45-review-voice", cardType: "grammar", prompt: "What register does a CAE review use that a formal letter avoids?", shortAnswer: "Personal, evaluative voice: I found... / what struck me was... / I'd recommend this to...", answer: "A review is semi-formal and engages the reader with the writer's own judgment, unlike a formal letter, which states its purpose impersonally and keeps opinion out of the opening." },
      { slug: "en-c1-45-formal-opening", cardType: "grammar", prompt: "What's the fixed opening convention for a CAE formal letter or email?", shortAnswer: "I am writing to... (never a casual greeting like 'Hi, so...').", answer: "This opening states the letter's purpose immediately and sets the impersonal register the rest of the letter follows — a casual opener signals the wrong register from the first line." },
      { slug: "en-c1-45-sincerely-faithfully", cardType: "grammar", prompt: "When does a formal letter close with 'Yours sincerely' vs. 'Yours faithfully'?", shortAnswer: "Sincerely for a named recipient (Dear Mr. Okafor); faithfully for an unknown one (Dear Sir/Madam).", answer: "This pairing is a fixed convention in British formal correspondence: naming the recipient earns the more personal «sincerely», while an anonymous «Sir/Madam» opening is closed with the more distant «faithfully»." },
      { slug: "en-c1-45-no-contractions", cardType: "grammar", prompt: "What's one formal-register rule that applies throughout a formal letter but not a review?", shortAnswer: "No contractions (I am, not I'm; do not, not don't).", answer: "Contractions read as conversational, which fits a review's personal voice but breaks the impersonal, deliberate register a formal letter is expected to maintain from opening to closing." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-46
  {
    moduleId: "EN-C1-46",
    videos: [
      { id: "KMoepo9Uxv4", title: "🤐 Stop Saying... Are English phrasal verbs ever formal?", channel: "BBC Learning English" },
      { id: "0BflPeAp5KQ", title: "How to... make informal invitations", channel: "BBC Learning English" },
      { id: "wmsWu2u6UGo", title: "The Band 8 IELTS Informal Letter (4 Moves, No Memorising)", channel: "E2 IELTS" },
    ],
    goal: "Shift the same message across formal, neutral and informal register, matching the reader and the channel.",
    body: `## Register is a dial, not a switch

The same content — asking someone to redo some work — can be formal
("I would appreciate it if you could revise..."), neutral ("Could you
update..."), or informal ("Hey, mind tweaking..."). C1 fluency means
choosing deliberately, not defaulting to one register everywhere.

## The three-register ladder, by feature

| Feature | Formal | Neutral | Informal |
|---|---|---|---|
| Request | *I would be grateful if you could...* | *Could you...* | *Mind...? / Can you just...* |
| Refusal | *Unfortunately, this will not be possible.* | *I'm afraid that won't work.* | *No can do, sorry.* |
| Opening | *I am writing to...* | *Just following up on...* | *So, about that thing...* |
| Modal of obligation | *It is essential that...* | *You'll need to...* | *You've gotta...* |
| Contractions | None | Some (I'm, it's) | Many, plus fillers (kinda, gonna) |

## Matching register to context, not just politeness

Register isn't only about formal-vs-rude — it's about fitting the channel
and relationship. A Slack message to a close teammate in full formal
register ("I would be grateful if you could review my pull request at
your earliest convenience") reads as odd, even cold, not polite. The
skill is matching the register the context actually calls for.

## A worked example, one message, three registers

- **Formal** (to a client): *I am writing to inform you that the deployment
  has been rescheduled to Thursday. I apologise for any inconvenience this
  may cause.*
- **Neutral** (to a cross-team stakeholder): *Just a heads-up — we've moved
  the deployment to Thursday. Let me know if that's an issue on your end.*
- **Informal** (to a teammate): *Deploy's moved to Thursday, fyi — shout if
  that messes anything up for you.*`,
    traps: `- Defaulting to formal register everywhere, assuming it's always "safer" — over-formal register to a close colleague can read as distant or passive-aggressive, not professional.
- Mixing registers within one message (a formal opening with an informal closing, or vice versa) — this reads as inconsistent rather than intentionally casual.
- Treating contractions as the only register marker — vocabulary (essential vs. need vs. gotta) and sentence structure (I would be grateful if vs. can you just) matter as much as contractions.
- Using informal register in writing that will be read by someone outside the immediate relationship (forwarded emails, shared docs) — informal register assumes a specific reader, and that assumption can break.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Which register best fits a Slack message to a teammate you work with daily, asking them to re-run a test: A) 'I would be grateful if you could kindly re-run the test suite at your earliest convenience.' B) 'Hey, could you re-run the tests when you get a sec?'",
        reference: "B — a daily Slack message to a close teammate calls for neutral-to-informal register; A's full formality would read as oddly distant for that relationship and channel.",
        points: ["matching register to relationship and channel, not defaulting to formal"],
      },
      {
        kind: "transform",
        prompt: "Convert this informal request into formal register, for an email to a client: 'Hey, mind sending over those files whenever?'",
        reference: "For example: *I would be grateful if you could send over the files at your earliest convenience.*",
        points: ["uses the formal request pattern (I would be grateful if you could...)", "drops informal markers (mind, whenever)"],
      },
      {
        kind: "produce",
        prompt: "Write the same refusal — you can't make a meeting — in both neutral and informal register.",
        reference: "For example: Neutral: *I'm afraid I can't make that meeting — could we find another time?* Informal: *Can't make it, sorry — can we move it?*",
        points: ["both versions convey the same refusal", "noticeably different register markers between the two"],
      },
      {
        kind: "translate",
        prompt: "Translate into neutral-register English: «Боюсь, это не сработает — может, попробуем другой подход?»",
        reference: "*I'm afraid that won't work — could we try a different approach?*",
        points: ["I'm afraid as the neutral-register softener", "could we as the neutral suggestion form"],
      },
      {
        kind: "speak",
        prompt: "In 30–40 seconds, deliver the same piece of news (your choice) twice: once in formal register, once in informal register, clearly shifting between them.",
        reference: "For example: Formal: *I am writing to let you know that the project timeline has shifted by two weeks.* Informal: *Quick heads-up — the timeline's slipped by about two weeks.*",
        points: ["clear register shift audible between the two versions", "same core content preserved in both"],
      },
    ],
    cards: [
      { slug: "en-c1-46-register-ladder", cardType: "grammar", prompt: "What are the three main register levels, and what marks each?", shortAnswer: "Formal (no contractions, fixed phrases), neutral (some contractions, direct), informal (many contractions, fillers).", answer: "Register is a dial across vocabulary, sentence structure and contractions — formal avoids all contractions and uses fixed phrases (I would be grateful if), while informal uses many contractions plus fillers (kinda, gonna)." },
      { slug: "en-c1-46-match-context", cardType: "grammar", prompt: "Why can full formal register to a close colleague read badly, rather than just 'extra polite'?", shortAnswer: "It can come across as distant or passive-aggressive, mismatched to the relationship and channel.", answer: "Register isn't a politeness scale where more formal is always safer — it signals social distance, and using a very formal register with someone you work closely with can unintentionally signal coldness or irritation." },
      { slug: "en-c1-46-refusal-register", cardType: "grammar", prompt: "Give the formal, neutral, and informal way to refuse a request.", shortAnswer: "Formal: unfortunately, this will not be possible. Neutral: I'm afraid that won't work. Informal: no can do.", answer: "The same refusal shifts entirely in phrasing across registers while keeping the same core meaning — recognizing and producing all three is what lets a C1 speaker choose deliberately rather than defaulting to one." },
      { slug: "en-c1-46-consistency", cardType: "grammar", prompt: "Why does mixing registers within a single message read badly?", shortAnswer: "It signals inconsistency rather than intentional tone — pick one register and hold it.", answer: "A formal opening paired with an informal closing (or vice versa) doesn't read as nuanced — it reads as a mistake, because the reader expects the register established in the opening to hold through the message." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-15
  {
    moduleId: "EN-C1-15",
    videos: [
      { id: "1AmS9h8g3E4", title: "Introduce yourself and make some friends - 04 - English at Work", channel: "BBC Learning English" },
      { id: "tzEt4iwsIdo", title: "How to use LIKE for preference and description - 6 Minute Grammar", channel: "BBC Learning English" },
      { id: "JxgA-qqw2m8", title: "IELTS Line Graph: 4 Main Complex Sentence Stuctures", channel: "IELTS Liz" },
    ],
    goal: "Write Slack messages and PR descriptions that put the bottom line first and need no follow-up question.",
    body: `## Bottom-line-first (BLUF)

Async communication is read in fragments, often out of order, often by
someone deciding in two seconds whether to open it at all. **BLUF**
(Bottom Line Up Front) means the single most important fact comes first,
not buried after the setup.

| Buried | BLUF |
|---|---|
| *So I was looking into the checkout bug, and after a while I noticed the issue was in the validation step, and it turns out it's actually fixed now after I added a null check.* | **Fixed: the checkout bug was a missing null check in validation. Deployed to staging; verifying in prod now.** |

## The PR description formula

A PR description a reviewer can act on without pinging you answers three
things, in order:
1. **What** changed (one line).
2. **Why** (the problem it solves — link the ticket if there is one).
3. **How to verify** (what you tested, what the reviewer should check).

\`\`\`
## What
Adds retry logic to the payment webhook handler.

## Why
Webhook deliveries were failing silently on transient network errors (#482).

## How to verify
Ran the new retry test locally; also replayed 20 failed webhook payloads
against staging — all now succeed within 3 retries.
\`\`\`

## Cutting filler

Filler phrases that add length without adding information: *"I just
wanted to", "I think maybe", "sort of", "kind of", "just a quick note
that"*. A BLUF message cuts these on sight.`,
    traps: `- Writing the full story in chronological order (what you tried, then what you found, then the fix) instead of leading with the fix — this forces the reader to read the whole message to find the one fact that matters.
- A PR description that's just a list of commit messages, with no "why" — a reviewer approving code should understand the problem it solves, not just the diff.
- Filler openers ("I just wanted to say...", "Just a quick note that...") that delay the actual content by a full sentence — cut them; the message starts with the point.
- No "how to verify" section, leaving the reviewer to guess what was actually tested.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Which Slack message is BLUF: A) 'So I was debugging this for a while, tried a few things, and eventually found that the cache was stale — it's fixed now, redeployed at 3pm.' B) 'Fixed: stale cache was causing the bug. Redeployed at 3pm.'",
        reference: "B — it leads with the outcome; A makes the reader wait through the investigation story to find it.",
        points: ["recognizing the bottom-line-first version"],
      },
      {
        kind: "transform",
        prompt: "Rewrite this buried message as BLUF: 'I just wanted to mention that after looking into it for a bit, it turns out the API limit was the issue, so I've increased it.'",
        reference: "For example: *API limit was the issue — increased it.*",
        points: ["leads with the outcome", "cuts filler (I just wanted to mention, after looking into it for a bit)"],
      },
      {
        kind: "produce",
        prompt: "Write a 3-line PR description (What / Why / How to verify) for a fix that adds input validation to a signup form.",
        reference: "For example: *What: Adds email format validation to signup. Why: Users were submitting malformed emails that silently failed downstream (#312). How to verify: Added a unit test for malformed input; manually tested the form with 5 invalid email formats.*",
        points: ["three clear sections", "why names the actual problem, not just the change"],
      },
      {
        kind: "translate",
        prompt: "Translate into English, BLUF style: «Исправлено: баг был в неправильной валидации, задеплоено в прод в 15:00.»",
        reference: "*Fixed: the bug was caused by incorrect validation, deployed to prod at 3pm.*",
        points: ["leads with 'Fixed' or the outcome", "no filler before the key fact"],
      },
      {
        kind: "speak",
        prompt: "In 20–30 seconds, give a BLUF-style spoken status update on a task — lead with the outcome, then the brief context.",
        reference: "For example: *Done — the migration finished without issues. Took about 40 minutes, no downtime, verified the data count matches on both sides.*",
        points: ["leads with the outcome/status word", "brief, no narrated investigation story"],
      },
    ],
    cards: [
      { slug: "en-c1-15-bluf", cardType: "grammar", prompt: "What does BLUF stand for, and what does it mean for writing order?", shortAnswer: "Bottom Line Up Front — the most important fact comes first, not after the backstory.", answer: "Async messages are read in fragments, often by someone deciding in seconds whether to open them fully — BLUF means the one fact that matters most is the first thing they see, not something they have to read to the end to find." },
      { slug: "en-c1-15-pr-formula", cardType: "grammar", prompt: "What three things does a reviewer-friendly PR description answer, in order?", shortAnswer: "What changed, why (the problem solved), how to verify.", answer: "This order lets a reviewer decide in seconds whether they understand the change (what), whether it's the right change (why), and what to actually check before approving (how to verify) — skipping any one forces a follow-up question." },
      { slug: "en-c1-15-cut-filler", cardType: "grammar", prompt: "Name two filler phrases a BLUF message cuts on sight.", shortAnswer: "'I just wanted to...' and 'Just a quick note that...' (also: 'I think maybe', 'sort of').", answer: "These phrases delay the actual content by a full clause without adding information — a BLUF message starts directly with the point instead of softening into it." },
      { slug: "en-c1-15-how-to-verify", cardType: "grammar", prompt: "Why does a PR description need a 'how to verify' section specifically?", shortAnswer: "It tells the reviewer what was actually tested, so they know what to check rather than guess.", answer: "Without this section, a reviewer either has to re-derive the test plan themselves or approve on trust — stating exactly what was run (tests, manual checks, environments) removes that ambiguity." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-16
  {
    moduleId: "EN-C1-16",
    videos: [
      { id: "cJZQOXgF6XY", title: "Fitness app suspended due to security concerns: BBC News Review", channel: "BBC Learning English" },
      { id: "-ucyJMv-Pks", title: "Water pollution at the Rio Olympics: BBC News Review", channel: "BBC Learning English" },
    ],
    goal: "Give written code-review feedback that distinguishes nits from blocking concerns, and praise that's specific, not empty.",
    body: `## Three categories of feedback, clearly labelled

Unlabelled feedback forces the reader to guess whether a comment is a
must-fix or a suggestion — which wastes a review round-trip. Label it:

- **Nit:** a minor, optional style/preference point. *"Nit: I'd call this
  variable \`userCount\` rather than \`cnt\`, but not blocking."*
- **Blocking:** something that must change before merge, with a reason.
  *"Blocking: this doesn't handle the empty-array case, which will throw
  for new users with zero orders."*
- **Question:** genuinely asking, not a disguised objection. *"Question:
  is this meant to run on every request, or only on cache miss?"*

## Why unlabelled feedback is worse than it looks

A comment like *"this seems a bit off"* with no label leaves the author
unsure whether to argue, fix immediately, or ask a clarifying question —
each of those costs a round-trip. Labelling the comment's weight removes
that ambiguity entirely.

## Praise that isn't empty

*"Nice work!"* on its own says nothing useful. Specific praise names what
was good and, implicitly, teaches the pattern: *"Good catch adding the
retry here — this exact case bit us in production last month."*

## A worked comment set

\`\`\`
Blocking: this function doesn't handle a null \`user.email\` — it'll throw
for any account created before the email-required migration.

Nit: minor naming — \`tmp\` could be \`pendingUpdates\` for clarity, but
not blocking.

Nice catch moving the validation before the DB write — this avoids the
partial-write bug we hit last sprint.
\`\`\``,
    traps: `- Leaving a blocking concern unlabelled, phrased as a mild suggestion ("might want to consider handling nulls here?") — the author may read it as optional and merge without fixing it.
- Labelling a personal style preference as "blocking" — this escalates a nit into a merge-blocking argument it doesn't need to be.
- Generic praise ("nice work", "looks good") with no specifics — it doesn't reinforce what was actually good, so it teaches nothing.
- Phrasing a real objection as a question to avoid confrontation ("Is this the best way to do this?") — this is a disguised objection, and the author may genuinely answer "yes" and move on, missing the actual concern.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Which review comment is a clear, properly labelled blocking concern: A) 'Might want to maybe think about error handling here?' B) 'Blocking: no error handling for a failed API call — this will crash the whole request instead of returning a user-facing error.'",
        reference: "B — it's labelled, states the specific problem, and explains the concrete consequence; A disguises a real concern as a soft, unlabelled suggestion.",
        points: ["recognizing the explicitly labelled, consequence-stated comment as the clear one"],
      },
      {
        kind: "transform",
        prompt: "Rewrite this disguised objection as a direct, labelled comment: 'Is this really the best approach here?'",
        reference: "For example: *Blocking: this approach re-fetches the full list on every keystroke, which will be slow with large datasets — worth debouncing or filtering client-side instead.*",
        points: ["labels the comment's weight (blocking/nit)", "states the actual concern directly instead of as a vague question"],
      },
      {
        kind: "produce",
        prompt: "Write one blocking comment and one nit for a pull request that adds a new API endpoint with no input validation and a slightly unclear variable name.",
        reference: "For example: *Blocking: no input validation on the request body — a missing field will cause a 500 instead of a 400. Nit: `res` could be `userResponse` for clarity, not blocking.*",
        points: ["both comments correctly labelled", "blocking comment states the consequence, not just 'this is wrong'"],
      },
      {
        kind: "translate",
        prompt: "Translate into English as a labelled review comment: «Блокирует: эта функция не обрабатывает случай, когда список пуст.»",
        reference: "*Blocking: this function doesn't handle the case where the list is empty.*",
        points: ["Blocking: as the label", "doesn't handle as the pattern for the gap"],
      },
      {
        kind: "speak",
        prompt: "In 30–40 seconds, give spoken code-review feedback on an imagined pull request: one blocking concern (with reason), one nit, and one specific piece of praise.",
        reference: "For example: *This is blocking because the retry loop has no maximum attempt limit, so a persistent failure would loop forever. Minor nit, not blocking: the function name could be a bit more specific. But good catch adding the timeout on the outer call — that's exactly the kind of thing that causes hung requests in production.*",
        points: ["clearly distinguishes blocking from nit", "praise names something specific, not just 'good job'"],
      },
    ],
    cards: [
      { slug: "en-c1-16-label-weight", cardType: "grammar", prompt: "What three labels should a code review comment carry to remove ambiguity?", shortAnswer: "Nit (optional), Blocking (must fix, with reason), Question (genuine ask).", answer: "Unlabelled feedback forces the author to guess whether a comment is a must-fix or a style preference, costing a review round-trip; an explicit label removes that guesswork immediately." },
      { slug: "en-c1-16-disguised-objection", cardType: "grammar", prompt: "What's wrong with phrasing a real objection as a soft question ('Is this really the best approach?')?", shortAnswer: "It disguises the actual concern, risking a 'yes' answer that misses the real objection.", answer: "A genuinely curious question and a disguised objection look identical in text — if the author answers the surface question honestly ('yes, I think so'), the real concern never gets addressed." },
      { slug: "en-c1-16-specific-praise", cardType: "grammar", prompt: "Why is 'nice work' weaker feedback than 'good catch adding the retry here — this exact case bit us last month'?", shortAnswer: "Specific praise names what was good and reinforces the pattern; generic praise teaches nothing.", answer: "Praise that names the specific decision and its payoff doubles as a lesson for next time, while generic praise ('nice work', 'looks good') gives the author no information about what to repeat." },
      { slug: "en-c1-16-blocking-reason", cardType: "grammar", prompt: "What must a 'Blocking' comment include beyond the label itself?", shortAnswer: "The concrete reason or consequence — not just 'this is wrong'.", answer: "A bare 'Blocking: fix this' gives the author no way to judge the severity or understand the fix; stating the actual consequence (a crash, a security gap, a data issue) justifies why it blocks merge and helps the author fix it correctly." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-17
  {
    moduleId: "EN-C1-17",
    videos: [
      { id: "dEbqbZVYzwY", title: "Ukraine: A turning point?: BBC News Review", channel: "BBC Learning English" },
      { id: "r91PEtL_14I", title: "Air pollution takes three years off life: BBC News Review", channel: "BBC Learning English" },
      { id: "HYp08TMG5uw", title: "IELTS Listening: Problems with numbers", channel: "IELTS Liz" },
    ],
    goal: "Write a three-sentence executive update and a BLUF summary where every number carries the point.",
    body: `## The three-sentence update

An executive status update has almost no room for narrative. The classic
shape:

1. **Status** (one word or phrase): on track / at risk / blocked.
2. **The one fact that explains the status**, with a number if there is one.
3. **What's needed, if anything** (a decision, a resource, nothing).

*"At risk. The vendor integration is two weeks behind due to an API
change on their side; we need a decision by Friday on whether to wait or
build a workaround."*

## Numbers that carry the point, not just decorate it

A number is doing its job when removing it would remove the point:

| Decorative | Carries the point |
|---|---|
| We made good progress this sprint. | **We shipped 8 of the 10 planned tickets; the remaining 2 are blocked on a third-party API fix.** |
| User engagement has improved a lot. | **Daily active users rose from 12,000 to 15,400 (+28%) after the onboarding redesign.** |

A decorative number ("we improved by some amount") can be deleted with no
loss of information — a number that carries the point is the information.

## Summarizing a long document in three sentences

The same discipline applies to summarizing: state the conclusion first,
then the one or two facts that most directly support it, and skip
everything an executive doesn't need to act.

*"The migration is on track for its March deadline. The remaining risk is
the legacy auth system, which needs 3 more weeks of testing than
originally scoped. No action needed yet, but flag this if the deadline
can't move."*`,
    traps: `- Leading with context or narrative before the status word ("So, this sprint was pretty busy, we had a few things come up, and overall...") — an executive reader needs the status in the first few words, not the last.
- A number with no comparison or baseline ("we grew by 20%") that doesn't say 20% of what, or compared to when — a number without context can be meaningless or even misleading.
- Padding a three-sentence update to five or six sentences "to be thorough" — the whole point of this format is that it fits in a glance; extra sentences defeat it.
- Ending with "let me know if you have questions" as a substitute for actually stating what's needed — if a decision or resource is needed, name it explicitly.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Which status update is correctly structured: A) 'This sprint had some ups and downs, but overall I'd say we're doing okay, though there were a couple of blockers worth mentioning.' B) 'On track. All planned tickets shipped except one, which is blocked on a vendor fix expected Monday; no action needed yet.'",
        reference: "B — status word first, the one explanatory fact with specifics, then what's (not) needed; A buries the status in vague narrative.",
        points: ["recognizing the status-first, specific structure"],
      },
      {
        kind: "transform",
        prompt: "Turn this decorative number into one that carries the point: 'Our test coverage improved quite a bit this quarter.'",
        reference: "For example: *Test coverage rose from 42% to 68% this quarter, closing most of the gap in the payments module.*",
        points: ["gives a before/after or baseline for the number", "the number, if removed, would remove real information"],
      },
      {
        kind: "produce",
        prompt: "Write a three-sentence executive update for a project that's blocked: status, the one fact explaining it, and what's needed.",
        reference: "For example: *Blocked. The data migration can't proceed until the vendor delivers an updated schema, now three weeks overdue. We need an escalation to the vendor's account manager if this isn't resolved by next week.*",
        points: ["status word first", "names a concrete need or decision, not just 'let us know'"],
      },
      {
        kind: "translate",
        prompt: "Translate into English, executive-update style: «Отстаём от графика. Интеграция с внешним API задерживается на 2 недели из-за изменений на их стороне.»",
        reference: "*At risk. The external API integration is two weeks behind schedule due to changes on their side.*",
        points: ["status word (at risk / behind schedule) first", "specific, quantified delay"],
      },
      {
        kind: "speak",
        prompt: "In 20–30 seconds, give a spoken three-sentence executive update on a real or imagined project: status, the key fact, what's needed.",
        reference: "For example: *On track. We've completed 9 of 10 milestones, with the last one scheduled for next week. No action needed from leadership at this stage.*",
        points: ["leads with the status", "fits roughly three clear sentences, no padding"],
      },
    ],
    cards: [
      { slug: "en-c1-17-three-sentence", cardType: "grammar", prompt: "What are the three parts of an executive status update?", shortAnswer: "Status (on track/at risk/blocked), the one fact explaining it, what's needed (if anything).", answer: "This shape fits in a glance, which is the whole point: an executive reader gets the status immediately, the one fact that justifies it, and exactly what action (if any) is required, with nothing to dig for." },
      { slug: "en-c1-17-carries-the-point", cardType: "grammar", prompt: "What makes a number 'carry the point' rather than just decorate a sentence?", shortAnswer: "Removing it would remove real information — it needs a baseline or comparison.", answer: "«We improved a lot» loses nothing specific if deleted; «daily active users rose from 12,000 to 15,400» is the actual information the sentence exists to convey — that's the test for whether a number is doing real work." },
      { slug: "en-c1-17-status-first", cardType: "grammar", prompt: "Why does the status word come first in an executive update, before any explanation?", shortAnswer: "A busy reader needs the headline immediately, not after narrative build-up.", answer: "An executive reader often decides how much attention to give a message based on its first few words; burying «blocked» or «on track» after a paragraph of context defeats the format's purpose." },
      { slug: "en-c1-17-state-the-need", cardType: "grammar", prompt: "What should an executive update say instead of a vague 'let me know if you have questions'?", shortAnswer: "Explicitly state what's needed — a decision, a resource, or that nothing is needed yet.", answer: "«Let me know if you have questions» puts the burden of figuring out next steps back on the reader; naming the actual need (or explicitly saying none exists yet) is what makes the update actionable." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-18
  {
    moduleId: "EN-C1-18",
    videos: [
      { id: "-qiKZhgnM3Q", title: "Study Skills – Preparing for assignments", channel: "BBC Learning English" },
      { id: "4yaIOaOzkTE", title: "💗💗💗 English Rewind - 6 Minute English: Love letters", channel: "BBC Learning English" },
      { id: "JzBz0fjhhQg", title: "DON'T pronounce this letter in British English ✋", channel: "English with Lucy" },
    ],
    goal: "Negotiate contract terms in writing — rates, ranges, scope, payment terms, IP, termination — firmly and politely.",
    body: `## The negotiation letter's job

A negotiation email states a position clearly, gives a reason, and leaves
room for the other side to respond — without sounding either aggressive
or apologetic about having a position at all.

## Core vocabulary for contract terms

| Term | Meaning |
|---|---|
| **Rate / range** | A fixed price per unit of work, or a range (*"My rate is $X/hour"* or *"I'd expect a range of $X–Y for this scope"*) |
| **SOW** (Statement of Work) | The document defining exactly what work is included |
| **Net 30 / Net 60** | Payment due 30/60 days after invoice |
| **IP assignment** | Who owns the work produced — a clause assigning rights to the client or retaining some to the contractor |
| **Termination notice** | The required advance warning before ending a contract (*"either party may terminate with 30 days' written notice"*) |

## The negotiation pattern: state, justify, invite

- **State** your position plainly: *"I'd propose a rate of $X/hour."*
- **Justify** briefly, without over-explaining: *"This reflects the scope
  described in the SOW, including the on-call component."*
- **Invite** a response, not a confrontation: *"Happy to discuss if this
  doesn't work for your budget."*

## A worked negotiation fragment

*"Thank you for the proposed terms. I'd like to discuss two points: the
rate and the IP assignment clause. Given the scope outlined in the SOW,
including after-hours support, I'd propose $X/hour rather than $Y. I'd
also ask that the IP clause be limited to work product delivered under
this specific contract, rather than all work during the engagement
period. Happy to set up a call if that's easier than email."*`,
    traps: `- Over-apologizing for having a position ("I'm so sorry to bring this up, but I was just wondering if maybe...") — this undercuts the negotiation before it starts; state the position plainly instead.
- Justifying at excessive length, turning one sentence of reasoning into a defensive paragraph — a brief, confident justification reads stronger than a long one.
- Confusing Net 30 with "30 days to start work" — it specifically means payment due 30 days after invoice, a common point of confusion.
- Agreeing to an IP assignment clause without reading what it actually covers (all work during the engagement vs. only the specific deliverables) — this is the clause most worth negotiating specifically.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Which negotiation opener is appropriately firm without being aggressive: A) 'The rate you've offered is honestly not acceptable and needs to change.' B) 'I'd like to propose a higher rate, given the added scope of after-hours support.'",
        reference: "B — it states a clear position with a brief justification, inviting discussion rather than issuing an ultimatum.",
        points: ["recognizing the firm-but-collaborative framing"],
      },
      {
        kind: "transform",
        prompt: "Rewrite this over-apologetic request into a confident one: 'I'm really sorry to ask, but I was just wondering if there's any chance we could maybe revisit the payment terms?'",
        reference: "For example: *I'd like to revisit the payment terms — specifically, moving from Net 60 to Net 30.*",
        points: ["removes the excessive apology/hedging", "states the specific ask plainly"],
      },
      {
        kind: "produce",
        prompt: "Write a 2-sentence request to shorten a termination notice clause from 60 days to 30 days, with a brief justification.",
        reference: "For example: *I'd propose shortening the termination notice from 60 to 30 days. Given the project's three-month scope, 60 days would make early termination impractical for either party.*",
        points: ["states the specific change requested", "gives a brief, concrete justification"],
      },
      {
        kind: "translate",
        prompt: "Translate into English: «Я бы предложил ставку в диапазоне $80–100 в час, учитывая объём работы, описанный в SOW.»",
        reference: "*I'd propose a rate in the range of $80–100 per hour, given the scope of work described in the SOW.*",
        points: ["propose a rate / range as the pattern", "given as the justification connector"],
      },
      {
        kind: "speak",
        prompt: "In 30–40 seconds, deliver a spoken negotiation point on a contract term of your choice (rate, scope, payment terms), stating your position and a brief reason.",
        reference: "For example: *I'd like to discuss the payment terms — specifically moving from Net 60 to Net 30, since a two-month wait on invoices is difficult for a small contracting business to manage. Happy to discuss alternatives if that's not workable.*",
        points: ["states a clear position", "gives a brief reason without over-explaining"],
      },
    ],
    cards: [
      { slug: "en-c1-18-net-terms", cardType: "grammar", prompt: "What does 'Net 30' mean in a contract?", shortAnswer: "Payment is due 30 days after the invoice date, not 30 days to start work.", answer: "«Net 30» (and Net 60, Net 90) specifies payment timing, a common confusion point — it says nothing about when work starts, only when the client must pay after billing." },
      { slug: "en-c1-18-sow", cardType: "grammar", prompt: "What does SOW stand for and what does it define?", shortAnswer: "Statement of Work — the document defining exactly what work is included in the contract.", answer: "The SOW is the reference point for scope disputes: if a request falls outside what the SOW describes, it's grounds for a change order or renegotiation rather than being assumed as included." },
      { slug: "en-c1-18-state-justify-invite", cardType: "grammar", prompt: "What's the three-part pattern for a negotiation point in writing?", shortAnswer: "State the position plainly, justify briefly, invite a response.", answer: "This pattern avoids both extremes — over-apologizing (which undercuts the position) and over-justifying (which reads as defensive) — by stating what you want, why, briefly, and leaving room for the other side to respond." },
      { slug: "en-c1-18-ip-assignment", cardType: "grammar", prompt: "Why is the scope of an IP assignment clause worth checking carefully?", shortAnswer: "It can cover all work during the engagement period, not just the specific deliverables — worth narrowing explicitly.", answer: "A broadly worded IP clause can assign rights to anything a contractor produces during the engagement, even work unrelated to the contracted deliverables — negotiating it to cover only the specific work product is a common and reasonable ask." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-19
  {
    moduleId: "EN-C1-19",
    videos: [
      { id: "E8VSFuirfzA", title: "The criminal trade in ancient objects ⏲️ 6 Minute English", channel: "BBC Learning English" },
      { id: "wTePj4_qGLE", title: "2 Quick Methods for the IELTS Speaking 1-Minute Preparation Time", channel: "E2 IELTS" },
      { id: "gJ0BSnuX1GA", title: "Is there a future without bees? 6 Minute English", channel: "BBC Learning English" },
    ],
    goal: "Compare and evaluate two options for a full minute without pausing, in the CAE Speaking Part 2 long-turn format.",
    body: `## The long turn's actual task

CAE Speaking Part 2 shows two pictures and asks you to compare them and
answer a specific question about them — for one minute, uninterrupted.
The examiner gives no feedback and asks no follow-up until the minute is
up, which is exactly what makes it hard: there's no one to rescue a pause.

## The shape that fills a minute without drying up

1. **Compare** (15–20s): what's similar/different between the two —
   *"Both pictures show people working, but..."*
2. **Speculate** (15–20s): why, what might be happening, how people might
   feel — *"The person in the first picture might be feeling..."*
3. **Answer the specific question** (20–25s): the examiner's actual prompt,
   e.g. *"which situation is more challenging"* — commit to one.

## Speculation language that buys time without sounding evasive

| Weak filler | C1 speculation |
|---|---|
| Um, I think maybe... | **It looks like... / I'd imagine... / This might suggest...** |
| I'm not sure, but... | **Judging by [detail], I'd guess...** |

Speculation language is doing real work here: it lets you keep talking
about something you genuinely can't know for certain (a stranger's
feelings in a photo) while sounding confident, not hesitant.

## Keeping it moving when you don't know what to say next

The long turn rewards *continuing*, even into a weaker point, over
pausing to find the perfect word. A natural bridge phrase — *"What's
also interesting is..." / "Another thing I notice is..."* — buys a
second to think while still producing language.`,
    traps: `- Describing each picture separately, in full, before comparing them — this burns 40 seconds on description with no comparison, which is the actual task.
- Going silent to search for a precise word — a bridge phrase ("what's also interesting is...") keeps the minute moving while you think, instead of creating a dead pause.
- Forgetting to answer the examiner's specific question at the end, after spending the whole minute comparing — the question is the task's actual target, not an afterthought.
- Speaking in short, disconnected sentences with no linking language — "Both pictures show work. People look busy. One is outside." reads as a list, not a fluent comparison.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Which approach better fills a CAE long turn: A) Describe picture 1 fully (30s), then picture 2 fully (30s). B) Compare the two throughout, speculate on feelings/context, then answer the specific question in the last 20 seconds.",
        reference: "B — the task specifically asks for comparison and a judgment, not two separate descriptions; A leaves no time for the actual task.",
        points: ["recognizing that comparison, not sequential description, is the task"],
      },
      {
        kind: "transform",
        prompt: "Replace the weak filler with C1 speculation language: 'Um, I think maybe she's feeling stressed, I'm not sure.'",
        reference: "For example: *Judging by her expression, I'd guess she's feeling under pressure.*",
        points: ["removes 'um' and 'I'm not sure' hedging", "uses a confident speculation pattern (judging by / I'd guess)"],
      },
      {
        kind: "produce",
        prompt: "Write a one-sentence bridge phrase you could use to move from comparing two images to speculating about one of them.",
        reference: "For example: *What's also interesting is what might be going through her mind at that moment.*",
        points: ["functions as a natural transition, not an abrupt topic change"],
      },
      {
        kind: "translate",
        prompt: "Translate into English, using speculation language: «Судя по его позе, я бы предположил, что он чувствует себя уверенно.»",
        reference: "*Judging by his posture, I'd guess he's feeling confident.*",
        points: ["judging by as the evidence-based speculation opener", "I'd guess as the speculation verb"],
      },
      {
        kind: "speak",
        prompt: "In exactly one minute, without pausing, compare two work situations you can imagine (e.g. working from home vs. in an office) and say which you find more challenging and why.",
        reference: "For example: *Both situations involve staying focused, but they demand different things. Working from home might mean fewer distractions from colleagues, but more from the home itself — judging by how often I lose focus at home, I'd say office work demands less self-discipline. On balance, I find working from home more challenging, because the responsibility for staying on task falls entirely on you.*",
        points: ["compares throughout rather than describing separately", "answers the specific comparative question at the end", "fills close to the full minute without long pauses"],
      },
    ],
    cards: [
      { slug: "en-c1-19-long-turn-shape", cardType: "grammar", prompt: "What three things does a CAE Speaking Part 2 long turn need to do in one minute?", shortAnswer: "Compare the two images, speculate on context/feelings, answer the specific question asked.", answer: "The task is explicitly comparative and evaluative, not descriptive — spending the minute describing each picture separately leaves no time for the comparison and judgment the task actually asks for." },
      { slug: "en-c1-19-speculation-lang", cardType: "grammar", prompt: "What's a confident way to speculate about something you can't know for certain (like a stranger's feelings in a photo)?", shortAnswer: "Judging by... / It looks like... / I'd imagine... / I'd guess...", answer: "These phrases let you commit to a guess without claiming certainty you don't have — they sound confident and fluent, unlike hedges like 'um, I think maybe' which signal hesitation rather than reasoned speculation." },
      { slug: "en-c1-19-bridge-phrase", cardType: "grammar", prompt: "What's the purpose of a bridge phrase like 'what's also interesting is...' in a long turn?", shortAnswer: "It buys a second to think while still producing language, avoiding a silent pause.", answer: "The long turn rewards continuous speech; a bridge phrase keeps the minute moving even when you haven't yet decided exactly what to say next, which reads as fluent rather than hesitant." },
      { slug: "en-c1-19-answer-the-question", cardType: "grammar", prompt: "Why must the long turn's final seconds answer the examiner's specific question, not just end the comparison?", shortAnswer: "The specific question (e.g. 'which is more challenging') is the actual task target, not a formality.", answer: "A long turn that compares well but never commits to an answer to the examiner's specific question misses the task's real point — comparison is the vehicle, but the judgment at the end is what's being assessed." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-48
  {
    moduleId: "EN-C1-48",
    videos: [
      { id: "tB7VOSD7cU4", title: "Long Covid: Three types identified: BBC News Review", channel: "BBC Learning English" },
      { id: "iTdte3pksBs", title: "Speaking test tips from Cambridge examiners", channel: "English with Cambridge" },
      { id: "xm1r5VyJx2M", title: "IELTS Speaking Test Simulation. Learn what the exam is like!", channel: "E2 IELTS" },
    ],
    goal: "Handle the CAE Advanced Speaking interview (Part 1) and the three-picture long turn (Part 2) as a connected whole.",
    body: `## Part 1: the interview — more than small talk

CAE Speaking Part 1 asks personal questions (work, study, free time,
future plans) for about two minutes. It's scored on the same four
criteria as the rest of the test, so monosyllabic answers cost marks even
here — a one-word answer gives the examiner nothing to assess.

**Weak**: *"Do you enjoy your job?" — "Yes."*
**C1**: *"Do you enjoy your job?" — "I do, particularly the problem-solving
side of it — I find it satisfying to untangle something that's been
broken for a while."*

## Part 2: three pictures, not two — same shape, different setup

The three-picture long turn (used in some CAE formats) follows the same
compare-speculate-answer shape as the standard two-picture version, but
with three images to juggle. The move: group two of the three quickly
("these two have X in common"), then contrast the third, rather than
treating all three as separate.

## Connecting Part 1 to Part 2

A strong Part 1 interview and a strong Part 2 long turn use the same
underlying skill: extending a short answer into a developed one with a
reason or example. Part 1 practises this in short bursts (10–15 seconds
per answer); Part 2 sustains it for a full minute.`,
    traps: `- Answering Part 1 questions with one word or a short phrase and waiting for the next question — every answer should extend with a reason, example, or brief elaboration.
- Treating all three pictures in Part 2 as separate, giving each exactly one-third of the time — grouping two and contrasting the third produces a more natural, structured response.
- Losing track of time across three images and running out of time before answering the specific question — budget roughly 15s per grouped comparison, leaving 20-25s for the answer.
- Over-rehearsing Part 1 answers so they sound memorized rather than responsive to the actual question asked.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Which Part 1 answer is C1-appropriate: A) 'What do you do in your free time?' — 'Reading.' B) 'What do you do in your free time?' — 'Mostly reading — I've been working through a lot of science fiction lately, which is a nice contrast to the technical reading I do at work.'",
        reference: "B — it extends the answer with specifics and a small reflection, giving the examiner something to assess; A gives nothing beyond the bare fact.",
        points: ["recognizing the extended, developed answer as stronger"],
      },
      {
        kind: "transform",
        prompt: "Extend this bare Part 1 answer: 'Do you prefer working alone or in a team?' — 'In a team.'",
        reference: "For example: *In a team, generally — I find I catch my own blind spots faster when someone else is looking at the same problem.*",
        points: ["extends beyond the bare preference", "adds a reason or example"],
      },
      {
        kind: "produce",
        prompt: "Write a one-sentence move for grouping two of three pictures together before contrasting the third, in a three-picture long turn about different types of workspaces.",
        reference: "For example: *The first two both show shared, open-plan spaces, whereas the third is a private office — which immediately raises the question of focus versus collaboration.*",
        points: ["explicitly groups two images and signals the contrast with the third"],
      },
      {
        kind: "translate",
        prompt: "Translate into English, as an extended Part-1-style answer: «Обычно по выходным я занимаюсь спортом, потому что это помогает мне переключиться после рабочей недели.»",
        reference: "*I usually do some sport at weekends, because it helps me switch off after the working week.*",
        points: ["extends with a reason (because)", "natural, conversational register"],
      },
      {
        kind: "speak",
        prompt: "In 90 seconds, answer three short interview-style questions about your work or studies, each with a developed answer (not one word), then give a 20-second grouped comparison of two imagined workspaces versus a third.",
        reference: "For example: *I work mostly on backend systems — I like it because it's close to the actual mechanics of how things work. [...] Looking at these three workspaces, the first two are both fairly minimal and quiet, while the third looks much more collaborative, with people clearly interacting throughout the day.*",
        points: ["Part-1-style answers are developed, not one-word", "the three-image comparison groups two before contrasting the third"],
      },
    ],
    cards: [
      { slug: "en-c1-48-extend-answers", cardType: "grammar", prompt: "Why does a one-word answer in the CAE Part 1 interview cost marks, even though the question seems casual?", shortAnswer: "It gives the examiner nothing to assess — every answer is scored on the same criteria as the rest of the test.", answer: "Part 1 feels like small talk but is marked on the same four criteria (grammar, vocabulary, discourse management, pronunciation) as the rest of the speaking test — a bare 'yes' or 'reading' leaves almost nothing for the examiner to evaluate." },
      { slug: "en-c1-48-three-picture-move", cardType: "grammar", prompt: "What's the move for handling three pictures in a long turn, instead of treating them as three separate descriptions?", shortAnswer: "Group two that share something, then contrast the third.", answer: "Grouping two images and contrasting the third produces a structured, comparative response in the time available, rather than three disconnected one-third-length descriptions that never actually compare anything." },
      { slug: "en-c1-48-shared-skill", cardType: "grammar", prompt: "What skill connects Part 1 (interview) and Part 2 (long turn) of the CAE Speaking test?", shortAnswer: "Extending a short answer into a developed one with a reason or example.", answer: "Part 1 practises this skill in short bursts of 10-15 seconds per answer; Part 2 sustains the same underlying move — never stopping at the bare fact — for a full uninterrupted minute." },
      { slug: "en-c1-48-time-budget", cardType: "grammar", prompt: "Roughly how should time be budgeted across a three-picture long turn?", shortAnswer: "About 15s per grouped comparison, leaving 20-25s to answer the specific question.", answer: "Without a rough budget it's easy to spend the whole minute comparing images and never reach the examiner's actual question — leaving a clear chunk of time at the end for the answer avoids running out of time on the task's real target." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-20
  {
    moduleId: "EN-C1-20",
    videos: [
      { id: "2FqYQaLwWLo", title: "Why are unicorns back in fashion? 6 Minute English", channel: "BBC Learning English" },
      { id: "9hus12iCyL8", title: "Can we boost the immune system? ⏲️ 6 Minute English", channel: "BBC Learning English" },
      { id: "y_p_0eyh2nA", title: "Bite-sized essentials: what, why and how? Creative thinking - Philip Kerr - Cambridge Live", channel: "English with Cambridge" },
    ],
    goal: "Think aloud through a system design problem: framing the problem, stating assumptions, rough numbers, and trade-offs.",
    body: `## Why "thinking aloud" is its own skill

In a system design interview, staying silent while you think is the
single biggest signal-killer — the interviewer is evaluating your
*process*, not just your final answer, and silence hides exactly that.

## The four moves, in order

1. **Frame**: restate the problem in your own words, and ask or state the
   scope. *"So we're designing a URL shortener — I'll assume we need to
   handle reads much more than writes, is that fair?"*
2. **Assumptions**: state the numbers you're assuming, out loud, before
   calculating anything. *"Let's say 100 million URLs a day, mostly reads —
   call it a 100:1 read/write ratio."*
3. **Back-of-envelope**: rough math, spoken as you do it, not silently.
   *"100 million writes a day is roughly 1,200 a second — that's
   comfortably within a single database's write capacity, so the
   bottleneck is more likely to be reads."*
4. **Trade-offs**: name the choice and both sides, out loud, before
   picking. *"We could cache aggressively or shard the database — caching
   is simpler to start with, so I'd lean that way unless reads outgrow
   what a cache can hold."*

## Framing phrases that buy structure, not just time

| Weak | C1 framing |
|---|---|
| So, let me think... | **Let me first make sure I understand the scope...** |
| I guess we'd need a database. | **Given the read-heavy pattern, I'd reach for a cache in front of the database first.** |

## Narrating the back-of-envelope math

The actual numbers matter less than narrating them clearly: *"if"*,
*"that works out to"*, *"roughly"*, *"call it"* are the connective
tissue that turns silent arithmetic into a followable argument.`,
    traps: `- Doing the math silently and only announcing the final number — the interviewer can't follow or correct your reasoning if they never hear it.
- Jumping straight to a solution without stating assumptions first — two candidates can reach different (both reasonable) designs because they assumed different scale, and not stating the assumption hides that.
- Presenting only one option as if it were the only possibility — naming the trade-off, even briefly, shows you know there was a choice to make.
- Using "I guess" and "maybe" throughout instead of confident framing language — this undersells reasoning that may actually be solid.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Which approach demonstrates stronger system-design thinking aloud: A) (long silence) 'Okay, I think we need about 50 servers.' B) 'If we're seeing 100,000 requests per second and each server handles roughly 2,000, that works out to about 50 servers — though I'd want some headroom, so call it 65-70.'",
        reference: "B — it narrates the assumption, the math, and adds a reasoned adjustment; A gives a number with no visible reasoning to evaluate or correct.",
        points: ["recognizing narrated reasoning as the stronger signal"],
      },
      {
        kind: "transform",
        prompt: "Turn this silent-then-announce approach into narrated reasoning: '[silence] ...so yeah, I think we'd need a cache.'",
        reference: "For example: *Given how read-heavy this looks, I'd expect a cache in front of the database to absorb most of that traffic — let's add one and see if it changes the bottleneck.*",
        points: ["states the reasoning that leads to the conclusion", "doesn't just announce the decision"],
      },
      {
        kind: "produce",
        prompt: "Write a one-sentence framing statement to open a system design answer for 'design a chat application', stating a scope assumption.",
        reference: "For example: *I'll assume we need to support one-on-one and small group chats, with a focus on message delivery reliability over, say, read receipts — does that match what you had in mind?*",
        points: ["restates the problem", "states an explicit scope assumption, inviting correction"],
      },
      {
        kind: "translate",
        prompt: "Translate into English, as narrated back-of-envelope reasoning: «Если у нас 10 миллионов пользователей и каждый делает 5 запросов в день, это получается около 580 запросов в секунду.»",
        reference: "*If we have 10 million users and each makes 5 requests a day, that works out to roughly 580 requests per second.*",
        points: ["if as the assumption marker", "that works out to / roughly as the narration connectors"],
      },
      {
        kind: "speak",
        prompt: "In 60–90 seconds, think aloud through the first two steps (frame, assumptions) of designing a simple system of your choice (e.g. a note-taking app's sync feature), narrating your reasoning throughout.",
        reference: "For example: *So we're designing sync for a note-taking app — I'll assume most users are on one or two devices, not dozens, which simplifies conflict handling. Let's say 1 million active users, each syncing maybe 20 times a day — that's around 230 sync requests a second, which isn't huge, so I wouldn't over-engineer this early on.*",
        points: ["frames the problem explicitly", "narrates assumptions and rough numbers aloud rather than silently"],
      },
    ],
    cards: [
      { slug: "en-c1-20-think-aloud", cardType: "grammar", prompt: "Why is staying silent while thinking the biggest signal-killer in a system design interview?", shortAnswer: "The interviewer evaluates your process, not just the final answer — silence hides exactly that.", answer: "A silent candidate who arrives at a good answer gives the interviewer nothing to assess except the end result; narrating the reasoning is what actually demonstrates the thinking the interview is designed to evaluate." },
      { slug: "en-c1-20-four-moves", cardType: "grammar", prompt: "What are the four moves of thinking aloud through a system design problem, in order?", shortAnswer: "Frame the problem, state assumptions, back-of-envelope math (narrated), name trade-offs.", answer: "This order matters: framing sets scope before any numbers are guessed, stated assumptions make the later math followable and correctable, and trade-offs show awareness that the chosen design wasn't the only option." },
      { slug: "en-c1-20-narration-connectors", cardType: "grammar", prompt: "Name three connective phrases that turn silent arithmetic into followable narrated reasoning.", shortAnswer: "If, that works out to, roughly / call it.", answer: "These phrases are the connective tissue of narrated math: 'if' states the assumption, 'that works out to' signals a calculation step, and 'roughly / call it' flags a deliberate rounding rather than a guess." },
      { slug: "en-c1-20-state-assumptions", cardType: "grammar", prompt: "Why does stating a scale assumption out loud matter, even if the final design would be the same either way?", shortAnswer: "It lets the interviewer correct a wrong assumption early, and shows the reasoning behind later choices.", answer: "Two candidates can reach different, both-reasonable designs because they silently assumed different scale — stating the assumption out loud lets the interviewer catch a mismatch immediately instead of only at the end, when it's too late to redirect." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-21
  {
    moduleId: "EN-C1-21",
    videos: [
      { id: "gCo9L1nLlQ0", title: "IELTS Discussion Essay: Useful Academic Expressions", channel: "IELTS Liz" },
      { id: "rQN4-l5AXE0", title: "Being polite: how to soften your English - English Masterclass", channel: "BBC Learning English" },
      { id: "0EcpZaF8zfA", title: "How to Get a High Score in IELTS Writing Task 2", channel: "E2 IELTS" },
    ],
    goal: "Build on what someone else said, disagree politely but clearly, and help a discussion reach a decision (CAE Speaking Parts 3-4).",
    body: `## The collaborative task (Part 3): building, not just stating

CAE Part 3 asks two candidates to discuss and reach some agreement.
The skill tested isn't having good ideas alone — it's *engaging with the
other person's ideas*: agreeing, building on, or disagreeing with what
they just said, not just taking turns delivering separate monologues.

## Building on what someone said

| Just stating your own point | Building on theirs |
|---|---|
| *I think option A is better because it's cheaper.* | **That's a fair point about the cost — though I'd add that option A is also faster to set up, which matters if we're on a deadline.** |

## Disagreeing politely but clearly

Politeness doesn't mean vagueness — a disagreement needs to actually
register as disagreement, or the discussion never resolves anything.

| Too soft (doesn't register) | Clear and polite |
|---|---|
| Maybe, I don't know, perhaps not? | **I see where you're coming from, but I'd actually push back on that — here's why...** |
| (silently going along) | **I'm not sure I agree, actually — doesn't that assume we have the budget for it?** |

## Moving a discussion to a decision (Part 4)

Part 4 extends the discussion more generally; the skill here is
*converging*, not just generating more points. Phrases that explicitly
move toward closing: *"So it sounds like we're both leaning toward...",
"Should we go with... then?", "I think we've covered the main options —
shall we settle on...?"*`,
    traps: `- Delivering your own point without acknowledging what the other person just said — this reads as two parallel monologues, not a discussion, and costs marks on "interactive communication".
- Disagreeing so softly ("maybe, perhaps not, I don't know") that it doesn't actually register as a different position — the examiner needs to hear a real difference of view somewhere in the discussion.
- Never moving toward a decision in Part 4, generating points indefinitely — the task rewards converging, not just talking longer.
- Interrupting or talking over the other candidate to disagree — building in a brief acknowledgment first ("that's fair, but...") keeps the disagreement collaborative rather than combative.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Which response better demonstrates interactive communication: A) 'I think we should go with the online course. It's cheaper.' (ignoring the partner's point about pacing). B) 'That's a good point about pacing — though I'd still lean toward the online course, mainly because of the cost difference.'",
        reference: "B — it acknowledges the partner's point before adding a differing view, which is exactly what the collaborative task is assessing; A ignores what was just said.",
        points: ["recognizing the response that builds on the partner's point"],
      },
      {
        kind: "transform",
        prompt: "Strengthen this too-soft disagreement so it actually registers: 'Maybe, I don't know, perhaps that's not quite right?'",
        reference: "For example: *I see your point, but I'd actually push back on that — doesn't it assume we have more time than we actually do?*",
        points: ["clearly signals disagreement rather than hedging it away", "stays polite (I see your point, but)"],
      },
      {
        kind: "produce",
        prompt: "Write a two-sentence exchange: your partner suggests hiring a freelancer for a project; build on their point, then add a concern.",
        reference: "For example: *That's a good idea — a freelancer would get us moving faster than hiring full-time. I'd just want to check they can commit to the whole timeline, though, since a mid-project handoff would cost us more than the delay would.*",
        points: ["builds on the partner's idea before adding the concern", "concern is stated clearly, not buried"],
      },
      {
        kind: "translate",
        prompt: "Translate into English, as a polite but clear disagreement: «Я понимаю твою точку зрения, но мне кажется, это не учитывает стоимость.»",
        reference: "*I see where you're coming from, but I don't think that accounts for the cost.*",
        points: ["I see where you're coming from as the acknowledgment", "but as the clear pivot to disagreement"],
      },
      {
        kind: "speak",
        prompt: "In 40-50 seconds, imagine a discussion partner has just proposed one option for a decision (your choice of topic); respond by building on their point, then raising a polite but clear disagreement, then moving toward a decision.",
        reference: "For example: *That's a fair point about speed — I agree that matters. That said, I'd push back slightly: if we rush this, we might end up redoing it later, which costs more time overall. So maybe we go with the slower, more careful option after all — does that work for you?*",
        points: ["acknowledges an imagined partner's point", "disagrees clearly, not just softly", "moves toward closing the discussion"],
      },
    ],
    cards: [
      { slug: "en-c1-21-build-on", cardType: "grammar", prompt: "What's the difference between stating your own point and 'building on' someone else's in a discussion?", shortAnswer: "Building on acknowledges or extends what they said, rather than delivering an unconnected point.", answer: "The collaborative task is scored partly on interactive communication — two candidates each delivering separate, unconnected points reads as parallel monologues, not a discussion, even if both points are individually good." },
      { slug: "en-c1-21-clear-disagreement", cardType: "grammar", prompt: "Why can disagreeing 'too politely' actually hurt in the collaborative task?", shortAnswer: "If it's hedged so much it doesn't register as disagreement, the discussion never shows a real exchange of views.", answer: "'Maybe, I don't know, perhaps not' is so soft it can pass as agreement — the examiner needs to actually hear a different position stated somewhere, which requires disagreeing clearly even while staying polite." },
      { slug: "en-c1-21-disagree-politely", cardType: "grammar", prompt: "What's a pattern for disagreeing that's both clear and polite?", shortAnswer: "I see where you're coming from, but I'd push back on that — [reason].", answer: "Acknowledging the other view first, then pivoting with «but» to a clearly stated disagreement, keeps the exchange collaborative rather than combative while still making the different position unmistakable." },
      { slug: "en-c1-21-converge", cardType: "grammar", prompt: "What does Part 4 of the collaborative task reward that Part 3 doesn't necessarily require?", shortAnswer: "Converging toward a decision, not just generating more points.", answer: "Part 4 extends the discussion, but the skill being tested shifts toward closing it out — phrases like 'should we go with... then?' or 'shall we settle on...?' show the ability to move a discussion to an actual conclusion rather than talking indefinitely." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-22
  {
    moduleId: "EN-C1-22",
    videos: [
      { id: "Boo4FLIUQ3g", title: "Baby elephant zoo trade banned: Lingohack", channel: "BBC Learning English" },
      { id: "Rx6r8jJrqdg", title: "Migrants rescued off the coast of Libya: BBC News Review", channel: "BBC Learning English" },
      { id: "GqBbUzejauY", title: "IELTS Listening Changes in 2020 + 4 NEW TIPS", channel: "E2 IELTS" },
    ],
    goal: "Tell a Staff-level STAR story in two minutes: scope, the trade-off made, a measurable result, and what you'd change.",
    body: `## Why "Staff-level" STAR is different from junior STAR

A junior-level STAR answer (Situation, Task, Action, Result) can
legitimately be about a well-defined task someone assigned you. A
Staff-level STAR answer needs to show *scope you defined or expanded
yourself*, a *genuine trade-off* you made under ambiguity, and a result
you can actually measure — plus the self-awareness to say what you'd do
differently.

## The four-part shape

1. **Scope** (15–20s): the problem, and — critically — how big a scope you
   took on. *"The checkout flow was failing intermittently, and I ended up
   owning the investigation across three teams, since the root cause
   turned out to span all of them."*
2. **Trade-off** (20–30s): a real choice with a real cost on each side.
   *"I had to choose between a quick patch that would hold for a few weeks,
   or a proper fix that would take a sprint — I went with the patch, given
   we had a major launch in four days."*
3. **Measurable result** (15–20s): a number, not just "it went well."
   *"The patch held, the launch went ahead, and the proper fix shipped two
   weeks later, cutting that error rate from 4% to under 0.1%."*
4. **What I'd change** (15–20s): genuine reflection, not false modesty.
   *"If I did it again, I'd have looped in the other two teams a day
   earlier — we lost almost a full day to the hand-off."*

## Why "what I'd change" matters at Staff level

A junior answer often stops at the result. A Staff-level answer shows
the candidate can critique their own decisions — this signals judgment
under uncertainty, which is exactly what the level is being evaluated for.`,
    traps: `- Describing a task that was clearly assigned with a predetermined solution, with no real ambiguity or choice — this reads as execution, not the ownership a Staff-level story needs to demonstrate.
- A vague result ("it went well", "the team was happy") instead of a number — "it improved performance" says nothing an interviewer can evaluate; "cut latency from 800ms to 150ms" does.
- Skipping "what I'd change" entirely, or answering with false modesty ("honestly I think I did everything right") — genuine reflection is part of what's being assessed.
- Letting the story run past two minutes with excessive scene-setting — the four parts above should each stay roughly to their time budget.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Which STAR answer demonstrates Staff-level scope: A) 'My manager asked me to fix a bug, so I debugged it and fixed it in two days.' B) 'The bug turned out to span three services I didn't own, so I pulled in two other teams, made the call to ship a stopgap fix given our launch deadline, and coordinated the real fix afterward.'",
        reference: "B — it shows self-expanded scope across teams, a real trade-off made under a deadline, and ownership beyond a single assigned task; A describes straightforward execution of an assigned task.",
        points: ["recognizing self-expanded scope and a real trade-off as the Staff-level signal"],
      },
      {
        kind: "transform",
        prompt: "Strengthen this vague result into a measurable one: 'After my change, things were a lot more stable.'",
        reference: "For example: *After the change, the error rate dropped from 4% to under 0.1%, and we had zero related incidents in the following month.*",
        points: ["replaces the vague claim with a specific number or comparison"],
      },
      {
        kind: "produce",
        prompt: "Write a two-sentence 'what I'd change' reflection for a project where you (imagine) made a reasonable but imperfect trade-off.",
        reference: "For example: *If I did it again, I'd have flagged the risk to stakeholders earlier instead of trying to absorb it myself. It would have cost a slightly awkward conversation up front, but saved the confusion we had when the delay became visible later.*",
        points: ["genuine, specific reflection, not false modesty or empty praise of the original decision"],
      },
      {
        kind: "translate",
        prompt: "Translate into English, as a Staff-level trade-off statement: «Мне пришлось выбирать между быстрым временным решением и правильным, но долгим фиксом — я выбрал временное, учитывая срок запуска.»",
        reference: "*I had to choose between a quick stopgap and a proper but slower fix — I went with the stopgap, given the launch deadline.*",
        points: ["had to choose between as the trade-off framing", "given as the reason connector"],
      },
      {
        kind: "speak",
        prompt: "In two minutes, tell a Staff-level STAR story (real or imagined): scope you took on, a genuine trade-off, a measurable result, and what you'd change.",
        reference: "For example: *A recurring outage kept getting patched without anyone owning the root cause, so I took it on even though it crossed two teams I wasn't on. The trade-off was whether to pause other work for a week to fix it properly, or keep patching — I chose to pause, since the patches were costing more engineering time overall than a proper fix would. It worked: incidents related to that system dropped from roughly weekly to zero over the next quarter. What I'd change is how I communicated the pause — I should have looped in my manager before committing the week, not after.*",
        points: ["shows self-expanded or claimed scope", "states a genuine trade-off with a real cost on each side", "gives a measurable result and a specific reflection"],
      },
    ],
    cards: [
      { slug: "en-c1-22-staff-star", cardType: "grammar", prompt: "What four elements does a Staff-level STAR story need, beyond a basic junior-level answer?", shortAnswer: "Self-expanded scope, a genuine trade-off, a measurable result, and genuine reflection on what you'd change.", answer: "A junior answer can be about executing a well-defined assigned task; Staff level needs to show the candidate took on or expanded scope themselves, made a real choice under ambiguity, measured the outcome, and can critique their own decision afterward." },
      { slug: "en-c1-22-measurable-result", cardType: "grammar", prompt: "Why does 'it went well' fail as a STAR result at Staff level?", shortAnswer: "It gives the interviewer nothing to evaluate — a number or comparison is needed.", answer: "«It went well» or «the team was happy» can't be assessed for actual impact; a stated before/after number («error rate dropped from 4% to under 0.1%») is concrete evidence the story's claimed impact was real." },
      { slug: "en-c1-22-what-id-change", cardType: "grammar", prompt: "Why does 'what I'd change' matter specifically at Staff level, not just as a nice-to-have?", shortAnswer: "It demonstrates self-critique and judgment under uncertainty, which is what the level evaluates.", answer: "A junior answer often stops at the result; being able to name a genuine, specific thing you'd do differently — not false modesty — shows the self-awareness and judgment that Staff-level roles specifically require." },
      { slug: "en-c1-22-real-tradeoff", cardType: "grammar", prompt: "What makes a trade-off in a STAR story 'genuine' rather than just decorative?", shortAnswer: "A real cost on each side of the choice, under actual ambiguity — not an obviously correct decision dressed up as hard.", answer: "A trade-off where one option was clearly better isn't really a trade-off; a genuine one shows a cost on both sides (e.g. speed vs. correctness) that the candidate had to actually weigh, which is what demonstrates judgment rather than just execution." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-47
  {
    moduleId: "EN-C1-47",
    videos: [
      { id: "d6ou1eTJH3I", title: "IELTS Listening: How to Answer Matching Questions!", channel: "E2 IELTS" },
      { id: "AkW0IeF46cA", title: "IELTS Listening Tips: Multiple Choice", channel: "IELTS Liz" },
      { id: "sm0A9M2_AyI", title: "If you can understand this FAST English, your English is ADVANCED (C1-C2 Listening Test)", channel: "English with Lucy" },
    ],
    goal: "Handle the four CAE Advanced Listening task types: short extracts, sentence completion, a long interview, and multiple matching.",
    body: `## The four parts, and what each actually tests

1. **Part 1 — short extracts** (3 unrelated recordings, multiple choice,
   2 questions each): tests overall gist and specific detail across
   quick topic switches. Each extract is short, so the first few seconds
   matter disproportionately.
2. **Part 2 — sentence completion** (one long monologue, gaps to fill
   with the exact word/phrase heard): tests precise detail, often numbers,
   names or technical terms. The gap tells you the grammatical shape of
   what's missing — use that to predict before you hear it.
3. **Part 3 — long interview or discussion** (multiple choice, 6
   questions): tests following an extended argument or opinion across
   speaker turns — questions often hinge on *attitude*, not just fact.
4. **Part 4 — multiple matching** (5 short monologues on a theme, matched
   to statements): tests distinguishing similar-sounding speakers whose
   opinions differ in a specific, often subtle way.

## The core skill across all four: predicting before you hear

CAE listening gives you the questions before the audio starts. Reading
them first and predicting *what kind of answer* is expected (a number? a
name? an opinion word?) focuses your listening far more than hearing the
whole thing cold.

## Why Part 4 is hardest, and how to approach it

Multiple matching's five speakers often share a topic but diverge on one
specific point — the task is designed so that a superficial read ("they
all seem positive about it") fails. Listen for each speaker's *specific*
angle, not just their general tone.`,
    traps: `- Reading the questions only after the audio starts playing — CAE questions are printed in advance specifically so you can predict before listening; skipping this loses a real advantage.
- In sentence completion, writing a paraphrase instead of the exact word/phrase heard — the task usually requires the precise wording from the recording, not a synonym.
- In multiple matching, matching speakers by general topic or tone alone — the correct match usually hinges on one specific detail that distinguishes otherwise-similar speakers.
- Panicking and losing the thread after missing one answer — each part's audio plays once; staying with the current question matters more than dwelling on a missed one.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Before Part 2 (sentence completion) starts, you see a gap: 'The project was delayed due to a shortage of ___.' What should you predict before listening?",
        reference: "A noun — likely something concrete that can be 'short of' (materials, staff, funding, time) — predicting the grammatical and semantic shape narrows what to listen for.",
        points: ["recognizing the value of predicting the gap's likely content before hearing the audio"],
      },
      {
        kind: "transform",
        prompt: "A Part 2 gap asks for the exact reason given; you heard 'a lack of qualified engineers' but want to write a shorter answer. What should you write?",
        reference: "The exact phrase heard — 'a lack of qualified engineers' (or the precise wording used), not a paraphrase like 'not enough staff', unless the task explicitly allows paraphrase.",
        points: ["recognizing that sentence completion usually requires the exact heard wording"],
      },
      {
        kind: "produce",
        prompt: "Write one prediction you'd make before listening to a Part 1 short extract titled 'A conversation about a job interview', for a multiple-choice question asking about the speaker's overall feeling.",
        reference: "For example: *I'd predict the answer hinges on an attitude word (nervous, confident, relieved) rather than a specific fact, so I'd listen for tone and evaluative language throughout, not just one detail.*",
        points: ["correctly identifies that the question type (attitude) requires listening for tone, not isolated facts"],
      },
      {
        kind: "translate",
        prompt: "Translate into English the kind of note you'd make while predicting a Part 4 multiple-matching task: «Этот спикер, похоже, в целом позитивен, но конкретно обеспокоен сроками.»",
        reference: "*This speaker seems generally positive, but specifically concerned about the timeline.*",
        points: ["captures the general-vs-specific distinction useful for multiple matching"],
      },
      {
        kind: "speak",
        prompt: "In 30-40 seconds, explain your strategy for approaching CAE Listening Part 4 (multiple matching) to someone preparing for the exam.",
        reference: "For example: *The key with Part 4 is that the five speakers usually sound similar in general tone, so you can't just match by 'this one sounds positive'. You need to listen for the one specific point each speaker makes that's actually different from the others, and match on that detail, not the overall impression.*",
        points: ["explains the general-vs-specific distinction clearly", "gives an actionable strategy, not just a description of the task"],
      },
    ],
    cards: [
      { slug: "en-c1-47-four-parts", cardType: "grammar", prompt: "What does each of the four CAE Listening parts test?", shortAnswer: "Part 1: gist/detail across short extracts. Part 2: precise detail via gaps. Part 3: following an extended argument. Part 4: distinguishing similar speakers' specific differences.", answer: "Recognizing which skill each part tests lets you adjust your listening strategy per part — gist-scanning for Part 1, precise word-catching for Part 2, attitude-tracking for Part 3, and specific-detail matching for Part 4." },
      { slug: "en-c1-47-predict-first", cardType: "grammar", prompt: "Why read the questions before the audio starts in CAE Listening?", shortAnswer: "To predict the kind of answer expected (a number, a name, an opinion word), which focuses the listening.", answer: "CAE prints the questions in advance specifically so candidates can predict — reading them first and guessing the grammatical/semantic shape of each answer turns passive listening into targeted listening." },
      { slug: "en-c1-47-exact-wording", cardType: "grammar", prompt: "In sentence completion (Part 2), should you write the exact wording heard or a paraphrase?", shortAnswer: "The exact wording heard, unless the task explicitly allows paraphrase.", answer: "Sentence completion usually requires the precise word or phrase from the recording — a synonym or paraphrase, even if accurate in meaning, is often marked wrong because the task is testing precise listening, not comprehension alone." },
      { slug: "en-c1-47-specific-not-general", cardType: "grammar", prompt: "Why is matching speakers by general tone alone a common mistake in Part 4 (multiple matching)?", shortAnswer: "The five speakers often share a similar general tone but diverge on one specific point — that's what the match hinges on.", answer: "Part 4 is designed so a superficial read fails: if all five speakers sound broadly positive, the match depends on each speaker's specific angle or concern, not their overall tone, which a quick listen can easily miss." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-49
  {
    moduleId: "EN-C1-49",
    videos: [
      { id: "0BU_u8_blss", title: "How to Learn a British Accent *Fast* - (Modern RP - ALL Vowels & Consonants!)", channel: "English with Lucy" },
      { id: "4uSTT15PaFQ", title: "British Accent Training Course (Modern RP)", channel: "English with Lucy" },
      { id: "R88DnnyhfsI", title: "🤐 Stop Saying... British and American English pronunciation", channel: "BBC Learning English" },
    ],
    goal: "Follow fast natural speech across British, American and international English accents without losing the thread.",
    body: `## Why accent variety matters at C1

Real workplace listening isn't one accent at one speed — a C1 listener
needs to follow a British colleague, an American client, and a
non-native-English-speaking teammate, often in the same meeting, without
re-adjusting from scratch each time.

## The main accent differences that trip up learners

| Feature | British (RP-ish) | American (General American) |
|---|---|---|
| **r after vowels** | Often dropped (*car* → "cah") | Pronounced (*car* → "cahr") |
| **t between vowels** | Often a clear /t/ (*water*) | Often a flap, close to /d/ (*water* → "wadder") |
| **vowel in "dance", "can't"** | Longer "ah" sound | Shorter "a" sound |

## International English: a different challenge

Non-native speakers (an Indian, German, or Brazilian colleague speaking
English) bring their own rhythm and stress patterns, often more evenly
stressed than native speech's heavy stress-timing. The skill here isn't
"decoding an accent" so much as *not expecting native-speaker rhythm* and
listening for content words rather than relying on stress cues that may
not be where a native speaker would put them.

## A practical strategy: anchor on content words

Regardless of accent, content words (nouns, verbs, key adjectives) carry
the meaning; function words (articles, prepositions, auxiliary verbs) are
the first to blur or disappear at speed, in every accent. Training
yourself to anchor on content words and infer the rest is more robust
than trying to memorize every accent's specific sound changes.`,
    traps: `- Assuming one "correct" accent (usually whichever was taught first) and treating every other accent as a deviation to decode from scratch — all major accents are equally valid targets for comprehension, not corruptions of one standard.
- Expecting non-native English speech to follow native stress-timing patterns, then losing the thread when it doesn't — the skill is adjusting expectations, not "fixing" the other speaker's accent in your head.
- Panicking at the first unfamiliar sound and losing the next several seconds trying to place it — staying anchored on content words carries you through even when one specific sound is unclear.
- Only practising listening to one accent (often American, from media exposure) and assuming it transfers automatically to British or international speech at the same speed.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "A British speaker says 'the car's over there' and the 'r' in 'car' isn't clearly audible. What should a trained C1 listener do?",
        reference: "Recognize this as a normal feature of many British accents (r-dropping after vowels), not a sign of unclear speech, and continue following the sentence rather than getting stuck on the missing sound.",
        points: ["recognizing r-dropping as a normal accent feature, not an error to decode"],
      },
      {
        kind: "transform",
        prompt: "Rephrase this unhelpful listening strategy into a more robust one: 'I try to catch every single word clearly before moving on.'",
        reference: "For example: *I anchor on the content words — nouns, verbs, key adjectives — and let the function words fill in from context, even if I don't catch every one clearly.*",
        points: ["shifts from catching every word to anchoring on content words"],
      },
      {
        kind: "produce",
        prompt: "Write a two-sentence explanation of why international English (a non-native speaker's English) can be harder to follow than native speech, even at the same speaking speed.",
        reference: "For example: *Non-native speech often has more evenly distributed stress, rather than the heavy stress-timing native English uses to signal which words matter most. Without that cue, a listener trained only on native rhythm can lose track of which words carry the meaning.*",
        points: ["correctly identifies stress-timing differences, not just pronunciation, as the challenge"],
      },
      {
        kind: "translate",
        prompt: "Translate into English: «Независимо от акцента, ключевые слова — существительные и глаголы — несут смысл, а служебные слова теряются первыми на скорости.»",
        reference: "*Regardless of accent, the key words — nouns and verbs — carry the meaning, while function words are the first to blur at speed.*",
        points: ["regardless of as the concessive connector", "carry the meaning as the pattern for content words' role"],
      },
      {
        kind: "speak",
        prompt: "In 30-40 seconds, describe one specific accent feature (British, American, or an international English pattern) that you personally find hardest to follow, and one strategy you use for it.",
        reference: "For example: *I find American flapped t's the hardest — 'water' sounding almost like 'wadder' used to throw me off completely. What's helped is not expecting a clear t sound at all in that position, and instead anchoring on the surrounding content words to confirm what was said.*",
        points: ["names a specific, real accent feature, not a vague generalization", "describes an actual listening strategy, not just a complaint"],
      },
    ],
    cards: [
      { slug: "en-c1-49-content-words-anchor", cardType: "grammar", prompt: "What's the most robust listening strategy across all accents, rather than memorizing each accent's sound changes?", shortAnswer: "Anchor on content words (nouns, verbs, key adjectives); function words blur first at speed, in every accent.", answer: "Function words (articles, prepositions, auxiliaries) are the first casualties of fast speech in every accent, while content words carry the actual meaning — training yourself to anchor on them is more transferable than memorizing accent-specific sound rules." },
      { slug: "en-c1-49-no-standard-accent", cardType: "grammar", prompt: "Why is it a mistake to treat one accent as 'correct' and others as deviations to decode?", shortAnswer: "All major English accents are equally valid targets for comprehension, not corruptions of one standard.", answer: "Treating, say, American English as the baseline and British or international English as deviations from it sets up every other accent as an error to fix in your head, rather than simply a different, equally legitimate system to get comfortable with." },
      { slug: "en-c1-49-intl-stress", cardType: "grammar", prompt: "Why can non-native English speech be harder to follow than native speech at the same speed?", shortAnswer: "It often has more evenly distributed stress than native stress-timing, removing a cue listeners rely on.", answer: "Native English speech is heavily stress-timed, with stressed syllables signalling the words that carry meaning; many non-native speech patterns distribute stress more evenly, which removes that shortcut and requires a different listening approach." },
      { slug: "en-c1-49-rt-feature", cardType: "grammar", prompt: "Name one concrete sound difference between British and American English that commonly trips up learners.", shortAnswer: "R after vowels (often dropped in British, pronounced in American) — e.g. 'car'.", answer: "British accents (broadly, RP-influenced ones) often drop the r sound after a vowel, while General American pronounces it clearly — a learner trained mostly on one accent can genuinely miss words in the other until this specific feature is explicitly noticed." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-23
  {
    moduleId: "EN-C1-23",
    videos: [
      { id: "ZZTV0Gwyo_Q", title: "The 4 Secrets to Speaking Quickly & Fluently - CONNECTED SPEECH", channel: "English with Lucy" },
      { id: "wLprxwzWtc4", title: "👄 The linking /r/: Tim's pronunciation workshop", channel: "BBC Learning English" },
      { id: "BECe_ok1RI8", title: "How to use linking words in English - BBC English Masterclass", channel: "BBC Learning English" },
    ],
    goal: "Follow and produce connected speech: linking, weak forms and natural stress, and use strategic pauses instead of fillers.",
    body: `## Connected speech: why words blur together

Native English speech links words together, dropping and merging sounds
at word boundaries — this is normal, fluent speech, not sloppiness, and
not recognizing it is a major source of listening difficulty.

## The three core features

1. **Linking**: a consonant at the end of one word joins the vowel at the
   start of the next. *"turn it off"* → "turni-toff".
2. **Weak forms**: unstressed function words shrink. *"to"* often becomes
   /tə/, *"and"* becomes /ən/, *"for"* becomes /fə/ — *"bread and butter"*
   sounds like "bread-n-butter".
3. **Sentence stress**: content words get stress; function words don't.
   *"I WANT to SEE the MANager"* — the capitalized words carry the
   sentence's meaning and rhythm.

## Producing it yourself (not just hearing it)

A learner who speaks every word with equal, careful stress sounds
unnatural, even if grammatically perfect. Practising weak forms and
linking in your own speech (not over-enunciating "and", saying "gonna" in
casual contexts) moves speech from "correct but robotic" to natural.

## Strategic pauses vs. fillers

A filled pause ("um", "like", "you know" used purely as a stall) sounds
hesitant when overused. A **strategic silent pause** — simply stopping
for a beat before a key word — can sound *more* confident, not less: it
signals you're choosing your words deliberately, not scrambling for them.

*"The real issue — [pause] — is that we never defined what success
actually meant."*`,
    traps: `- Expecting every word to be pronounced fully and separately, then being confused when natural speech merges them — this is the single biggest listening barrier for learners used only to careful, word-by-word speech.
- Over-enunciating function words in your own speech ("I want TO see") instead of using natural weak forms — this is a strong marker of non-native speech, even when grammar is flawless.
- Filling every pause with "um" or "like" — a well-placed silent pause before a key word reads as confident; constant filled pauses read as hesitant.
- Trying to eliminate pauses entirely by rushing — a complete absence of pauses can sound as unnatural as too many filled ones.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "In fast natural speech, 'turn it off' is likely to sound like: A) three clearly separate words. B) something closer to 'turni-toff', with the words linked together.",
        reference: "B — linking joins the final consonant of one word to the vowel starting the next, which is how this phrase is normally produced at natural speed, not three separate, careful words.",
        points: ["recognizing linking as normal connected speech, not sloppy pronunciation"],
      },
      {
        kind: "transform",
        prompt: "Rewrite this over-enunciated phrase to show its natural weak form: 'I want to see the manager' (every word given equal, careful stress).",
        reference: "For example: naturally spoken, it's *I WANT ta SEE the MANager* — 'to' weakens to a quick /tə/, and only the capitalized content words carry real stress.",
        points: ["identifies which words weaken (function words) and which keep stress (content words)"],
      },
      {
        kind: "produce",
        prompt: "Write one sentence where you deliberately place a strategic silent pause (marked with —) before the key word, instead of a filler.",
        reference: "For example: *The actual bottleneck — was never the server. It was the database.*",
        points: ["uses a dash or similar marker to show a deliberate pause before a key word, not a filler word"],
      },
      {
        kind: "translate",
        prompt: "Translate into English, noting where natural weak forms would occur: «Я хочу увидеть менеджера сегодня.»",
        reference: "*I want to see the manager today.* (naturally: 'want ta see the manager', with 'to' weakened)",
        points: ["correct translation", "awareness that 'to' would weaken in natural speech"],
      },
      {
        kind: "speak",
        prompt: "In 30-40 seconds, say a short statement about a work topic, deliberately using at least one strategic silent pause before a key word instead of a filler like 'um'.",
        reference: "For example: *We looked at three options for this... and honestly, the simplest one — turned out to be the right one. Sometimes the obvious answer really is the answer.*",
        points: ["includes at least one deliberate silent pause before a key word", "avoids filling every hesitation with um/like"],
      },
    ],
    cards: [
      { slug: "en-c1-23-linking", cardType: "grammar", prompt: "What is 'linking' in connected speech, and why does it matter for listening?", shortAnswer: "A consonant at the end of one word joins the vowel starting the next ('turn it off' → 'turni-toff') — expecting separate words causes listening confusion.", answer: "Linking is normal, fluent native speech, not sloppiness — a listener trained only on careful, word-by-word pronunciation will genuinely struggle with natural speech until they recognize this as a standard feature, not noise to filter out." },
      { slug: "en-c1-23-weak-forms", cardType: "grammar", prompt: "What are weak forms, and which words get them?", shortAnswer: "Unstressed function words shrink (to → /tə/, and → /ən/) — content words keep full stress.", answer: "Function words (to, and, for, a) are rarely stressed in natural speech and shrink to quick, unstressed forms, while content words (nouns, verbs, key adjectives) keep their full pronunciation and carry the sentence's stress pattern." },
      { slug: "en-c1-23-strategic-pause", cardType: "grammar", prompt: "Why can a silent pause before a key word sound more confident than filling it with 'um'?", shortAnswer: "It signals deliberate word choice, not scrambling to think of what to say.", answer: "A filled pause overused reads as hesitation, while a well-placed silent pause before an important word — especially combined with slightly slower delivery of that word — signals that the pause was intentional, for emphasis, rather than a sign of not knowing what to say." },
      { slug: "en-c1-23-own-speech", cardType: "grammar", prompt: "Why does over-enunciating function words in your own speech ('I want TO see') sound non-native, even with perfect grammar?", shortAnswer: "Natural speech weakens function words; stressing them fully is a strong non-native marker regardless of grammatical accuracy.", answer: "Grammar and pronunciation accuracy are separate from naturalness — giving every word equal, careful stress is immediately recognizable as non-native rhythm, even when every individual sound is pronounced correctly." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-24
  {
    moduleId: "EN-C1-24",
    videos: [
      { id: "o17hDxuzVdo", title: "Grammar: 5 ways to talk about the future - without using a future tense!", channel: "BBC Learning English" },
      { id: "0bHeJbPkAHA", title: "The second conditional - Grammar: Conditionals with Georgie", channel: "BBC Learning English" },
      { id: "4zCVYWtYKV8", title: "Improve your English conversation skills | 6 communication & small talk tips (with examples!)", channel: "English with Lucy" },
    ],
    goal: "Deliver a confident 60-second pitch and handle a rate conversation, without Russian sentence patterns showing through.",
    body: `## The 60-second pitch's shape

An interview opener or an elevator pitch needs to land in under a
minute: who you are, what you do, and one thing that makes the listener
want to know more — not a full chronological biography.

1. **Who/what** (10-15s): role and domain, briefly.
2. **The interesting thing** (25-35s): one specific, well-chosen
   accomplishment or angle — not a list of five.
3. **Why this conversation** (10-15s): why you're talking to this
   person/company specifically, briefly.

## Russian syntax patterns that leak into English pitches

| Russian-influenced | Natural English |
|---|---|
| *I am working as a backend developer since 3 years.* | **I've been working as a backend developer for three years.** |
| *I have experience in developing of scalable systems.* | **I have experience developing scalable systems.** |
| *It was me who implemented this feature.* (over-literal emphasis) | **I implemented this feature.** (plain statement is usually enough; emphasis is overused) |

The *since* + duration pattern and the *of* after a gerund are the two
most common giveaways — both come directly from mapping Russian
structures onto English.

## Closing a rate conversation with confidence

A rate conversation needs the same plain, declarative confidence as the
pitch — not over-qualifying with "maybe" or "if that's okay" on a number
you've already decided on.

**Weak**: *"Um, so maybe my rate is like, I don't know, around $80 an hour,
if that works?"*
**C1**: *"My rate is $80 an hour for this scope of work."*

Stating the number plainly, then pausing, often works better than
explaining or justifying it unprompted — over-explaining a rate can read
as apologizing for it.`,
    traps: `- '...since [duration]' instead of 'for [duration]' — a direct calque from Russian «с» used with a time span; English uses 'for' with a duration and 'since' only with a starting point.
- A gerund followed by 'of' ('developing of systems') — English gerunds used as verbs don't take 'of'; only when the gerund is used as a pure noun might 'of' appear, and even then it's often avoidable.
- Over-qualifying a rate or a stated fact with unnecessary hedges ('maybe', 'I don't know', 'if that's okay') when the speaker has actually already decided — this undercuts confidence that the content doesn't call for undercutting.
- A pitch that lists every accomplishment chronologically instead of picking one specific, interesting angle — breadth without a clear highlight is forgettable.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Which is correct English: A) 'I have been working here since five years.' B) 'I have been working here for five years.'",
        reference: "B — 'for' is used with a duration (five years); 'since' is used with a starting point in time (since 2019, since March), not a span.",
        points: ["recognizing 'for + duration' vs. 'since + starting point' correctly"],
      },
      {
        kind: "transform",
        prompt: "Fix the Russian-influenced structure: 'I have experience in managing of distributed teams.'",
        reference: "*I have experience managing distributed teams.*",
        points: ["removes the unnecessary 'of' after the gerund", "removes 'in' before the gerund phrase"],
      },
      {
        kind: "produce",
        prompt: "Write a 2-sentence 60-second-pitch opener for yourself (or an imagined role): who/what, and one specific interesting angle.",
        reference: "For example: *I'm a backend engineer focused on payment systems. The project I'm most proud of cut transaction failures by 90% by rebuilding our retry logic from scratch — something most teams patch around rather than fix properly.*",
        points: ["states role/domain briefly", "picks one specific accomplishment rather than listing several"],
      },
      {
        kind: "translate",
        prompt: "Translate into natural English (avoiding the Russian calque): «Я работаю в этой компании уже три года.»",
        reference: "*I've been working at this company for three years.*",
        points: ["for + duration, not since + duration", "present perfect continuous (have been working), matching the ongoing sense of «уже»"],
      },
      {
        kind: "speak",
        prompt: "In 50–60 seconds, deliver a pitch: who you are, one specific interesting thing about your work, and why you're having this conversation — then state a rate or number plainly, with no unnecessary hedging.",
        reference: "For example: *I'm a product engineer who's spent the last few years building internal tools for engineering teams. The project I'd highlight is a deploy dashboard that cut our incident response time roughly in half, just by surfacing the right logs automatically instead of requiring someone to dig for them. I'm talking to you because this role's focus on developer experience is exactly the kind of work I want to keep doing. For this scope, my rate is $90 an hour.*",
        points: ["clear who/what, one specific angle, and a reason for the conversation", "states any number plainly, without hedging"],
      },
    ],
    cards: [
      { slug: "en-c1-24-for-vs-since", cardType: "grammar", prompt: "What's the rule for 'for' vs. 'since' with time expressions?", shortAnswer: "For + duration (for three years); since + starting point (since 2021).", answer: "This is one of the most common Russian-speaker errors in English, from mapping «с» (used with both durations and starting points in Russian) onto English, which strictly separates the two: a span of time takes 'for', a fixed starting point takes 'since'." },
      { slug: "en-c1-24-gerund-of", cardType: "grammar", prompt: "Why is 'experience in developing of systems' wrong, and what's the fix?", shortAnswer: "Drop 'of' — 'experience developing systems' (the gerund acts as a verb here, not a noun needing 'of').", answer: "English gerunds used verbally («developing systems») don't take «of» the way a true noun would («the development of systems») — this is a direct calque from Russian genitive-case patterns onto a gerund that doesn't need one." },
      { slug: "en-c1-24-pitch-shape", cardType: "grammar", prompt: "What are the three parts of a 60-second pitch?", shortAnswer: "Who/what (brief), one specific interesting thing, why this conversation.", answer: "A pitch that lists every accomplishment chronologically is forgettable; picking one specific, well-chosen angle and stating clearly why you're having this particular conversation is what makes a 60-second pitch land." },
      { slug: "en-c1-24-state-rate-plainly", cardType: "grammar", prompt: "Why does over-qualifying a rate ('maybe, I don't know, around $80, if that's okay?') undercut confidence?", shortAnswer: "It signals uncertainty about a number you've actually already decided on, which reads as apologizing for it.", answer: "Hedging language is appropriate when there's genuine uncertainty; applying it to a number you've already settled on just signals discomfort with stating it, which a plain, declarative statement of the rate avoids entirely." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-52
  {
    moduleId: "EN-C1-52",
    videos: [
      { id: "BerQx1jrc3Q", title: "What does 'big data' mean?", channel: "BBC Learning English" },
      { id: "BrdgJBvLNeQ", title: "Prince William and Kate expecting third child: BBC News Review", channel: "BBC Learning English" },
      { id: "_3fx13Gr1F4", title: "Our FUNNY English mistakes | Native English Speakers Funny Language Mistake Stories", channel: "English with Lucy" },
    ],
    goal: "Describe trends, proportions and approximations accurately and with varied language, for data-based writing and speaking.",
    body: `## The three building blocks of data language

1. **Trend verbs** (direction + manner): *rose sharply, fell gradually,
   fluctuated, plateaued, remained stable, dipped slightly.*
2. **Proportion language**: *roughly a third, just under half, the vast
   majority, a negligible proportion, slightly more than two-thirds.*
3. **Comparison language**: *nearly double, marginally higher than,
   considerably lower than, on a par with.*

## Why variety matters here specifically

A band 8 IELTS Task 1, or any data-driven writing, is judged partly on
**lexical resource** — repeating "increased" six times in one paragraph
caps the score regardless of how accurate the description is. The fix
isn't inventing synonyms randomly; it's matching the verb's *manner* to
the actual shape of the data.

| Shape of change | Verb |
|---|---|
| Fast, large | surged, rocketed, plummeted, collapsed |
| Steady, moderate | rose steadily, climbed gradually, declined gradually |
| Small | edged up, dipped slightly, crept up |
| No change | remained stable, plateaued, levelled off |

## Approximation: precision about imprecision

Academic data description rarely uses exact numbers for complex charts —
it uses precise *approximation* language instead: *"roughly a third"* is
more useful and more natural than *"32.7%"* in a 150-word overview, and
signals you're summarizing, not just reading off numbers.

*"The proportion of remote workers rose sharply from roughly a tenth to
nearly half over the decade, before levelling off in the final two
years."*`,
    traps: `- Repeating "increased" or "decreased" for every change in a data description — lexical resource is scored partly on avoiding exactly this.
- Using a dramatic verb (surged, rocketed) for a small, gradual change, or a mild verb (edged up) for a sharp spike — the verb's manner must match the data's actual shape, not just its direction.
- Reading off exact decimal percentages instead of using approximation language — "32.7%" in running prose reads as less fluent than "roughly a third" for a Task 1 overview.
- Describing every single data point individually instead of grouping them into an overview with key features — a strong description summarizes the overall pattern first.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "A line graph shows a value rising from 10 to 12 slowly over five years. Which verb fits: A) 'surged' B) 'edged up'",
        reference: "B — 'edged up' matches a small, gradual rise; 'surged' implies a fast, large increase, which doesn't match this data's shape.",
        points: ["matching verb manner to the actual shape of the data"],
      },
      {
        kind: "transform",
        prompt: "Rewrite to avoid repeating 'increased': 'Sales increased in January, then increased again in February, and increased further in March.'",
        reference: "For example: *Sales rose steadily throughout the first quarter, climbing from January through March.*",
        points: ["removes the repetition of 'increased'", "uses varied trend language"],
      },
      {
        kind: "produce",
        prompt: "Write one sentence describing a trend using approximation language rather than an exact percentage, for data where a value went from 15% to 48%.",
        reference: "For example: *The proportion rose sharply, from roughly a seventh to just under half.*",
        points: ["uses approximation language (roughly, just under) rather than exact numbers"],
      },
      {
        kind: "translate",
        prompt: "Translate into English, using data language: «Доля удалённых сотрудников выросла резко с примерно десятой части до почти половины.»",
        reference: "*The proportion of remote workers rose sharply from roughly a tenth to nearly half.*",
        points: ["rose sharply as the trend verb", "roughly / nearly as approximation language"],
      },
      {
        kind: "speak",
        prompt: "In 30-40 seconds, describe an imagined trend (your choice of topic) using at least three different trend verbs and one approximation phrase.",
        reference: "For example: *Over the past decade, remote work adoption climbed steadily at first, then surged during a specific period, before levelling off at roughly 40% of the workforce.*",
        points: ["uses at least two or three varied trend verbs, not repetition", "includes an approximation phrase"],
      },
    ],
    cards: [
      { slug: "en-c1-52-trend-verbs", cardType: "grammar", prompt: "Give trend verbs for: fast large change, steady moderate change, and small change.", shortAnswer: "Fast: surged, plummeted. Steady: rose/declined gradually. Small: edged up, dipped slightly.", answer: "Matching the verb's manner to the data's actual shape is what lexical resource is scored on — a dramatic verb for a small change, or a mild one for a sharp spike, reads as inaccurate even if the direction is correct." },
      { slug: "en-c1-52-approximation", cardType: "grammar", prompt: "Why does 'roughly a third' often read better than '32.7%' in a data description?", shortAnswer: "It signals summarizing and fluency rather than just reading off a number; exact decimals suit a table, not prose.", answer: "Academic data description is about conveying the overall pattern, not transcribing every digit — approximation language like «roughly», «just under», «the vast majority» is the natural register for summarizing data in running prose." },
      { slug: "en-c1-52-vary-repetition", cardType: "grammar", prompt: "Why does repeating 'increased' for every rise in a Task 1 description cap the score?", shortAnswer: "Lexical resource is scored partly on avoiding repetition — variety across the whole response matters.", answer: "Even a completely accurate description loses marks on lexical resource if it relies on the same verb throughout; the fix is choosing from the manner-matched verb bank, not inventing synonyms that don't fit the data." },
      { slug: "en-c1-52-overview-first", cardType: "grammar", prompt: "What should a data description do before listing individual data points?", shortAnswer: "State an overview of the key overall pattern(s).", answer: "A strong data description groups the data into its main pattern(s) first — this overview is what a reader actually needs; listing every point individually without one leaves the reader to find the pattern themselves." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-50
  {
    moduleId: "EN-C1-50",
    videos: [
      { id: "E3U1Y1jgGls", title: "IELTS Writing Task 1: How to Describe a Bar Chart", channel: "IELTS Liz" },
      { id: "zjzuxyVlkR8", title: "IELTS Writing Task 1: Conclusion or Overview", channel: "IELTS Liz" },
      { id: "qywjKFDMhcM", title: "IELTS Academic Writing Task 1: How to Score 8+ (Charts, Graphs, Tables)", channel: "E2 IELTS" },
    ],
    goal: "Write an IELTS Task 1 chart/table description at band 8 in 20 minutes: overview, key features, comparisons.",
    body: `## The band 8 shape, in order

1. **Paraphrase the title** (1 sentence): restate what the chart shows,
   without copying the prompt word-for-word.
2. **Overview** (1-2 sentences): the one or two most striking overall
   patterns — written *before* any specific numbers. This is the single
   most commonly missed element at lower bands.
3. **Key features with data** (2-3 paragraphs): group related data
   together (don't just describe left to right); cite specific figures
   to support each point.
4. **No conclusion, no opinion** — Task 1 is purely descriptive; adding
   "I think this shows that remote work is the future" costs marks for
   going off-task.

## Why the overview is the highest-leverage sentence

Band 8 specifically requires "a clear overview of main trends,
differences or stages" — missing it, even with perfect detail elsewhere,
caps Task Achievement well below band 8. The overview is not a summary
of everything; it's the two or three sentences that would let someone
understand the chart's *point* without reading the rest.

## A worked overview + first feature

*"Overall, while all three regions saw growth in renewable energy use,
Region A's growth far outpaced the other two, and only Region C showed
any decline during the period.*

*Region A's renewable share rose most dramatically, climbing from
roughly 10% to over 60% between 2010 and 2020, more than six times its
starting figure..."*

## Grouping data, not narrating left to right

Weak: describing each year in sequence for each region separately.
Strong: grouping by *pattern* — "the two regions that grew steadily" vs.
"the one that declined", regardless of their order in the chart.`,
    traps: `- Skipping the overview entirely and going straight into specific data points — this single omission caps Task Achievement regardless of how accurate the detail is.
- Writing an overview that's actually just a restated first data point, not a genuine summary of the whole chart's pattern.
- Including a personal opinion or explanation of why the trend happened ("this is probably because of remote work policies") — Task 1 is purely descriptive; causal speculation is off-task.
- Describing data in the chart's literal left-to-right or top-to-bottom order instead of grouping by shared pattern — grouping produces a more coherent, higher-scoring response.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Which opening correctly includes a band-8 overview: A) 'The chart shows renewable energy use in three regions from 2010 to 2020. In 2010, Region A was at 10%.' B) 'The chart shows renewable energy use in three regions. Overall, Region A's growth far outpaced the other two, while Region C was the only one to decline.'",
        reference: "B — it states the chart's overall pattern as an overview before any specific data; A jumps straight to a single data point with no overview at all.",
        points: ["recognizing the presence of a genuine overview as the key difference"],
      },
      {
        kind: "transform",
        prompt: "Add a proper overview sentence before this feature description: 'Region A rose from 10% to 60%. Region B rose from 15% to 35%. Region C fell from 20% to 12%.'",
        reference: "For example: *Overall, two of the three regions saw substantial growth, with Region A's increase far outpacing Region B's, while Region C was the only region to see a decline.*",
        points: ["adds a genuine summary overview, not just a restated data point"],
      },
      {
        kind: "produce",
        prompt: "Write a two-sentence overview (no specific numbers) for a bar chart showing that company spending on marketing rose in two departments but fell in a third.",
        reference: "For example: *Overall, marketing spending increased in two of the three departments shown, while the third saw a decline over the same period. The increases were considerably larger than the one decrease.*",
        points: ["no specific numbers in the overview, only the overall pattern", "compares the magnitude or direction across categories"],
      },
      {
        kind: "translate",
        prompt: "Translate into English, as a Task 1 overview sentence: «В целом, во всех трёх регионах наблюдался рост, хотя темпы роста существенно различались.»",
        reference: "*Overall, all three regions saw growth, although the rate of growth varied considerably.*",
        points: ["overall as the overview opener", "varied considerably as comparison language"],
      },
      {
        kind: "speak",
        prompt: "In 40-50 seconds, describe an imagined chart (your choice: sales, population, usage) giving a clear overview first, then one or two grouped key features with approximate figures, with no conclusion or opinion.",
        reference: "For example: *This chart shows internet usage across four age groups over a decade. Overall, usage rose across every group, but the youngest group started and remained far ahead of the others throughout. The youngest group climbed from roughly 60% to nearly 100%, while the oldest group rose more modestly, from about 10% to 35%.*",
        points: ["clear overview before specific data", "groups related data rather than narrating point by point", "no opinion or causal explanation added"],
      },
    ],
    cards: [
      { slug: "en-c1-50-overview-first", cardType: "grammar", prompt: "What's the single most commonly missed element that caps Task 1 scores below band 8?", shortAnswer: "A clear overview of the main trends/differences, written before specific data.", answer: "Band 8 Task Achievement specifically requires a clear overview — skipping it, even with flawless detail elsewhere, caps the score, because the overview is what demonstrates the writer actually grasped the chart's overall point." },
      { slug: "en-c1-50-no-opinion", cardType: "grammar", prompt: "Why does adding a causal explanation ('this is probably because of...') hurt a Task 1 score?", shortAnswer: "Task 1 is purely descriptive; speculation about causes is off-task.", answer: "Task 1 specifically asks for an objective description of the given data, not an explanation of why it happened — adding causal speculation or opinion, however well-written, is answering a question the task didn't ask." },
      { slug: "en-c1-50-group-dont-narrate", cardType: "grammar", prompt: "Why is grouping data by shared pattern stronger than describing it in chart order?", shortAnswer: "Grouping produces a more coherent response that highlights the actual comparisons, rather than a flat narration.", answer: "Describing data strictly left-to-right or category-by-category often misses the comparisons the chart is actually showing; grouping by pattern (e.g. 'the two that grew' vs. 'the one that declined') surfaces the real structure of the data." },
      { slug: "en-c1-50-paraphrase-title", cardType: "grammar", prompt: "Why does a Task 1 response open by paraphrasing the title rather than copying it?", shortAnswer: "Lexical Resource is partly scored on using your own language rather than lifting the prompt verbatim.", answer: "Copying the task's title word-for-word doesn't demonstrate any language ability; a brief paraphrase in the first sentence shows the writer can restate the chart's subject in their own words before moving into the overview and detail." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-51
  {
    moduleId: "EN-C1-51",
    videos: [
      { id: "PhVlFDNAmUQ", title: "IELTS Writing Task 1 Map Vocabulary", channel: "IELTS Liz" },
      { id: "3rEwfhA1ezA", title: "The IELTS Writing Task 2 Marking Criteria EXPLAINED", channel: "E2 IELTS" },
      { id: "8MdrvlVfMbI", title: "How to Use Examples Correctly in IELTS Writing Task 2", channel: "E2 IELTS" },
    ],
    goal: "Describe a process diagram or a map's changes clearly, in the sequencing and spatial language IELTS Task 1 expects.",
    body: `## Process diagrams: sequencing language

A process diagram (how something is made, a cycle, a flowchart) needs
clear stage-by-stage sequencing, almost always in the **passive voice**,
since the actor is usually unknown or irrelevant.

| Weak | C1 |
|---|---|
| They put the raw material in the machine. | **The raw material is fed into the machine.** |
| Then they heat it. | **It is then heated to a specific temperature.** |

Sequencing connectors: *first, once X has happened, at this stage,
following this, finally.*

## Maps: describing change over time or location

A map task usually compares two time periods or shows a layout, needing
precise spatial and change language.

- **Spatial**: *in the north-west of, adjacent to, to the south of,
  running along the coast.*
- **Change**: *was replaced by, was converted into, was demolished and
  replaced with, expanded to cover.*

## A worked process fragment (making paper, simplified)

*"The process begins when wood is cut into small chips. These chips are
then mixed with water and chemicals to form a pulp. Once the pulp has
been cleaned, it is spread onto a mesh screen, where excess water
drains away. Following this, the sheet is pressed and dried, and
finally cut into standard sizes."*

## A worked map fragment

*"In 2000, the area to the north of the river was mostly farmland. By
2020, this farmland had been replaced by a residential development,
while a new road had been built running parallel to the river."*`,
    traps: `- Describing a process in active voice with an unspecified "they" doing everything — process diagrams almost always call for passive voice, since the agent isn't the point.
- Skipping sequencing connectors and listing stages as a flat series of separate sentences — "first... then... following this... finally" ties the stages into one coherent process.
- For a map task, describing only the final state without comparing it to the earlier one — the whole point of a two-map task is the *change*, not just a static description.
- Vague spatial language ("near", "close to") when the map allows more precise description ("to the north-west of", "running along the eastern edge").`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Which sentence correctly uses passive voice for a process diagram: A) 'They heat the mixture to 200 degrees.' B) 'The mixture is heated to 200 degrees.'",
        reference: "B — process descriptions almost always use passive voice, since the unspecified actor ('they') isn't the point; stating the action on the material itself is the natural register.",
        points: ["recognizing passive voice as the standard register for process description"],
      },
      {
        kind: "transform",
        prompt: "Rewrite this active-voice process step in passive voice: 'Workers sort the recyclables by material type.'",
        reference: "*The recyclables are sorted by material type.*",
        points: ["converts to passive voice", "drops the unspecified agent (workers)"],
      },
      {
        kind: "produce",
        prompt: "Write a two-sentence description of a map change: an area that was a car park in 2000 became a park by 2020, with a new path added.",
        reference: "For example: *In 2000, the area was used as a car park. By 2020, the car park had been replaced by a park, and a new path had been added running through it.*",
        points: ["uses change language (replaced by)", "compares two time periods explicitly"],
      },
      {
        kind: "translate",
        prompt: "Translate into English using passive, sequencing language: «Сначала сырьё измельчается. Затем, после очистки, оно смешивается с водой.»",
        reference: "*First, the raw material is crushed. Then, once it has been cleaned, it is mixed with water.*",
        points: ["passive voice throughout", "first / once / then as sequencing connectors"],
      },
      {
        kind: "speak",
        prompt: "In 30-40 seconds, describe an imagined simple process (e.g. how coffee is made, or a recycling process) using passive voice and at least two sequencing connectors.",
        reference: "For example: *First, the coffee beans are roasted at a high temperature. Once they've cooled, they are ground to a specific coarseness. Following this, hot water is passed through the grounds, and finally the liquid is filtered and served.*",
        points: ["uses passive voice consistently", "uses at least two sequencing connectors (first, once, following this, finally)"],
      },
    ],
    cards: [
      { slug: "en-c1-51-passive-process", cardType: "grammar", prompt: "Why does a process description almost always use passive voice?", shortAnswer: "The actor doing each step is usually unknown or irrelevant; the action on the material is the point.", answer: "Describing who does each step ('they heat it') introduces an unspecified, irrelevant agent; passive voice ('it is heated') keeps the focus on the material and the process itself, which is what the task is actually asking to describe." },
      { slug: "en-c1-51-sequencing", cardType: "grammar", prompt: "Give four sequencing connectors useful for describing a process.", shortAnswer: "First, once X has happened, following this, finally.", answer: "These connectors tie individual stages into one coherent process description rather than a flat list of separate sentences, which is exactly what a band 8 process description needs to demonstrate." },
      { slug: "en-c1-51-change-language", cardType: "grammar", prompt: "Give three phrases for describing change on a before/after map.", shortAnswer: "Was replaced by, was converted into, was demolished and replaced with.", answer: "A two-map task is specifically testing the ability to describe change over time, not just a static layout — these phrases let the writer directly compare the earlier and later states rather than describing each map separately." },
      { slug: "en-c1-51-spatial-precision", cardType: "grammar", prompt: "Why is 'to the north-west of' stronger than 'near' for describing a map feature's location?", shortAnswer: "It gives a precise, specific position rather than a vague proximity.", answer: "Vague spatial language ('near', 'close to') doesn't convey the actual layout clearly; precise spatial phrases ('to the north-west of', 'running along the eastern edge') let a reader who hasn't seen the map accurately picture the described feature's position." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-53
  {
    moduleId: "EN-C1-53",
    videos: [
      { id: "hoOVjmKf_xw", title: "IELTS Reading True, False, Not Given with Alex & Jay", channel: "E2 IELTS" },
      { id: "PM3nWVXgsHo", title: "E2 IELTS Reading | TRUE / FALSE / NOT GIVEN with Jay!", channel: "E2 IELTS" },
      { id: "WYl9PX7Ua_Q", title: "IELTS Reading Tips: True False Not Given", channel: "IELTS Liz" },
    ],
    goal: "Correctly distinguish True/False/Not Given and Yes/No/Not Given, the two IELTS Reading question types most often confused.",
    body: `## Why "Not Given" is the hardest category

The temptation in True/False/Not Given is to treat every statement as
either True or False — but "Not Given" means the passage simply doesn't
address the claim at all, which requires recognizing *absence of
information*, a genuinely different skill from recognizing contradiction.

## The precise distinctions

- **True**: the statement matches what the passage states.
- **False**: the statement directly contradicts what the passage states.
- **Not Given**: the passage doesn't provide enough information to say
  either way — it's simply not addressed, or only partially addressed.

## True/False/Not Given vs. Yes/No/Not Given

| | Tests |
|---|---|
| **True/False/Not Given** | Factual information |
| **Yes/No/Not Given** | The *writer's claims, opinions or views* |

This distinction matters: Yes/No/Not Given is about whether the writer
would agree with the statement, not whether the statement is objectively
true — a statement could be factually true but still "No" if the writer's
argument explicitly disagrees with or doesn't support it.

## The classic trap: a statement that's "almost" in the text

*"The passage mentions that the study included 200 participants from
three countries."* vs. a question statement: *"The study was conducted in
exactly three countries, each contributing equally."* — the passage gives
the first fact but says nothing about equal contribution, making this
**Not Given**, not True or False.

## A reliable approach

1. Find the exact part of the passage the statement relates to.
2. Check: does it state this, contradict this, or simply not say enough
   to decide? Resist the urge to infer or assume.`,
    traps: `- Marking 'Not Given' as 'False' when a statement simply isn't addressed, rather than contradicted — these are different categories and the test is specifically checking the distinction.
- Using outside knowledge or common sense to decide "it's probably true" when the passage itself doesn't actually state it — only the passage's own content counts, nothing external.
- For Yes/No/Not Given, judging a statement's objective truth rather than whether the writer's stated opinion agrees with it — these can genuinely differ.
- Spending too long debating a borderline case instead of moving on — if a statement is only partially supported, it's very often Not Given.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "A passage says 'the study included 200 participants from three countries' but says nothing about equal contribution. The question statement is 'the study was conducted equally across three countries.' Is this True, False, or Not Given?",
        reference: "Not Given — the passage confirms three countries but never addresses whether contribution was equal, so there's no basis to call it True or False.",
        points: ["recognizing Not Given for a partially-matching but not fully addressed statement"],
      },
      {
        kind: "transform",
        prompt: "Explain why marking this as 'False' is a common mistake: a passage never mentions a company's founding year, and the question states 'the company was founded in 1995.'",
        reference: "For example: *This should be Not Given, not False — the passage doesn't contradict 1995, it simply never mentions a founding year at all, so there's no information to compare against.*",
        points: ["correctly identifies that absence of a contradiction, not presence of one, means Not Given"],
      },
      {
        kind: "produce",
        prompt: "Write one short passage sentence and a question statement that would correctly be marked 'Not Given' because the statement adds a detail the passage never addresses.",
        reference: "For example: Passage: *The city's population grew significantly after 1990.* Statement: *The population growth was mainly due to immigration.* → Not Given, since the passage states growth happened but never addresses its cause.",
        points: ["the question statement adds information the passage genuinely doesn't address"],
      },
      {
        kind: "translate",
        prompt: "Translate into English the distinction: «False» значит текст прямо противоречит утверждению; «Not Given» значит текст просто не упоминает это.",
        reference: "*'False' means the passage directly contradicts the statement; 'Not Given' means the passage simply doesn't mention it.*",
        points: ["directly contradicts for False", "simply doesn't mention for Not Given"],
      },
      {
        kind: "speak",
        prompt: "In 30-40 seconds, explain to someone preparing for IELTS why True/False/Not Given is harder than a simple true-or-false test, and what the key distinction to watch for is.",
        reference: "For example: *The tricky part is that there are three options, not two — you can't just decide true or false. 'Not Given' means the passage just doesn't address the claim at all, which is a completely different thing from the passage contradicting it. The classic trap is a statement that's almost supported by the text but adds one extra detail the passage never actually confirms — that's Not Given, not True.*",
        points: ["clearly explains the three-way distinction", "mentions the common trap of a statement adding unaddressed detail"],
      },
    ],
    cards: [
      { slug: "en-c1-53-not-given", cardType: "grammar", prompt: "What does 'Not Given' mean, as distinct from 'False'?", shortAnswer: "The passage doesn't address the claim at all — not that it contradicts it.", answer: "False requires an actual contradiction in the text; Not Given means the information simply isn't there — confusing the two is the single most common error in this question type, since both feel like 'not true' at a glance." },
      { slug: "en-c1-53-tf-vs-yn", cardType: "grammar", prompt: "What's the difference between True/False/Not Given and Yes/No/Not Given?", shortAnswer: "TFNG tests factual information; YNNG tests the writer's claims or opinions.", answer: "Yes/No/Not Given asks whether the writer's argument would agree with the statement, not whether the statement is objectively true — a statement can be factually accurate yet still 'No' if the writer's stated view explicitly disagrees with or doesn't support it." },
      { slug: "en-c1-53-no-outside-knowledge", cardType: "grammar", prompt: "Why shouldn't outside knowledge be used to decide True/False/Not Given answers?", shortAnswer: "Only the passage's own stated content counts — not what's generally true or likely.", answer: "The task tests reading comprehension of this specific passage, not general knowledge; a statement that's true in the real world is still Not Given if the passage itself never states it." },
      { slug: "en-c1-53-partial-match-trap", cardType: "grammar", prompt: "What's the classic trap in this question type involving a statement that's 'almost' supported by the text?", shortAnswer: "A statement that matches part of the passage but adds an extra detail the passage never confirms — that's Not Given, not True.", answer: "A passage confirming part of a claim doesn't mean the whole claim is True; if the statement adds something the passage never addresses, the correct answer is almost always Not Given, even though the beginning of the statement felt confirmed." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-54
  {
    moduleId: "EN-C1-54",
    videos: [
      { id: "7U91NAQzSys", title: "IELTS Reading Match Headings with Alex", channel: "E2 IELTS" },
      { id: "r-CcHQRvHSU", title: "IELTS Reading - Highlight Correct Summary - Band 9 Tips & Tricks!", channel: "E2 IELTS" },
      { id: "_AYrQEw2qQ0", title: "Student Life – Academic reading", channel: "BBC Learning English" },
    ],
    goal: "Handle matching headings, matching information/features, and sentence/summary completion — IELTS Reading's main question types.",
    body: `## Matching headings: the paragraph's main idea, not its first sentence

This task gives a list of possible headings for each paragraph. The
trap: picking a heading because it matches a detail mentioned early in
the paragraph, rather than the paragraph's *overall* point.

**Strategy**: read the paragraph fully first, summarize its main idea in
your own words, *then* scan the headings for a match — rather than
scanning headings first and looking for any overlapping word.

## Matching information/features: scanning for specific claims

This task asks which paragraph contains a specific piece of information,
or which of several people/things a statement describes. Unlike matching
headings (overall idea), this is precise detail-scanning.

**Strategy**: identify keywords in the question likely to appear
(near-)verbatim or as a close paraphrase, and scan — don't read every
paragraph in full for this task type.

## Sentence and summary completion: grammar constrains the answer

The gap in a sentence/summary completion task has a specific grammatical
slot — noun, verb, adjective — which narrows what can possibly fill it,
before you even find the matching information.

*"The experiment's results were affected by a lack of ___."* — the gap
needs a noun (a lack of *what*), which immediately rules out half the
passage's vocabulary before you start scanning.

## Word limit discipline

Completion tasks specify a word limit ("no more than two words") — going
over it, even with a correct answer, scores zero. Always re-count before
finalizing.`,
    traps: `- In matching headings, picking a heading because one word overlaps with something mentioned early in the paragraph, rather than confirming it matches the paragraph's overall idea — this is the task's main designed trap.
- In matching information/features, reading every paragraph in full when scanning for keywords would be faster and more targeted — this task rewards scanning, not close reading.
- Ignoring the grammatical slot of a completion gap and writing an answer of the wrong word class (a verb where a noun is needed).
- Exceeding the stated word limit on a completion answer — even a correct answer over the limit scores zero.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "In matching headings, a paragraph starts by mentioning 'rising costs' but spends most of its length discussing 'regulatory changes' as the real driver. Which should the heading reflect?",
        reference: "The regulatory changes — the paragraph's overall main idea, not the detail mentioned first; matching headings tests overall gist, which can differ from the opening sentence.",
        points: ["recognizing that the heading should match the paragraph's overall point, not its opening detail"],
      },
      {
        kind: "transform",
        prompt: "Explain why scanning (not full reading) is the right strategy for matching information/features, using this example: the question asks which paragraph mentions a specific statistic.",
        reference: "For example: *Since the task asks for one specific fact, scanning for likely keywords (numbers, named terms) across paragraphs is faster and more accurate than reading every paragraph fully for overall meaning.*",
        points: ["correctly explains that this task type rewards targeted scanning over full reading"],
      },
      {
        kind: "produce",
        prompt: "Given the gap 'The experiment's results were affected by a lack of ___.' (max 2 words), what word class must fill the gap, and why does knowing this help before you even scan the text?",
        reference: "For example: *A noun, since 'a lack of' is followed by a noun phrase. Knowing this rules out verbs and adjectives from the passage immediately, narrowing the search before scanning.*",
        points: ["correctly identifies the noun slot", "explains how this narrows the search before reading"],
      },
      {
        kind: "translate",
        prompt: "Translate into English the strategy: «Сначала прочитай весь абзац и сформулируй его главную идею своими словами, а потом ищи подходящий заголовок.»",
        reference: "*First read the whole paragraph and summarize its main idea in your own words, then look for a matching heading.*",
        points: ["captures the read-first, then-match strategy clearly"],
      },
      {
        kind: "speak",
        prompt: "In 30-40 seconds, explain the key difference in strategy between matching headings and matching information/features.",
        reference: "For example: *Matching headings is about the overall idea of a whole paragraph, so you need to read it fully and summarize it before picking a heading — picking based on one matching word is the classic trap. Matching information is the opposite: it's about one specific fact, so scanning for keywords across paragraphs is actually the faster and more accurate approach.*",
        points: ["clearly distinguishes the gist-based strategy from the scanning-based one"],
      },
    ],
    cards: [
      { slug: "en-c1-54-headings-overall-idea", cardType: "grammar", prompt: "What's the main trap in matching headings, and how do you avoid it?", shortAnswer: "Picking a heading matching an early detail, not the paragraph's overall idea — read fully, summarize, then match.", answer: "A paragraph often opens with one detail but makes a different point overall; the task is specifically designed so that matching on the first overlapping word leads to the wrong heading, which is why reading the whole paragraph first is essential." },
      { slug: "en-c1-54-scan-dont-read", cardType: "grammar", prompt: "Why does matching information/features reward scanning rather than full reading?", shortAnswer: "It asks for one specific fact per question, which keyword-scanning finds faster than close reading.", answer: "Unlike matching headings, this task type isn't about overall meaning — it's precise fact-location, so identifying likely keywords and scanning for them across paragraphs is both faster and more accurate than reading every paragraph in full." },
      { slug: "en-c1-54-grammar-slot", cardType: "grammar", prompt: "Why does identifying the grammatical slot of a completion gap help before scanning the passage?", shortAnswer: "It narrows what can possibly fill the gap (noun/verb/adjective) before you start searching.", answer: "A gap after 'a lack of' needs a noun; recognizing this immediately rules out verbs and adjectives from consideration, which focuses the scan on a much smaller set of candidate words in the passage." },
      { slug: "en-c1-54-word-limit", cardType: "grammar", prompt: "What happens if a completion answer is correct but exceeds the stated word limit?", shortAnswer: "It scores zero — exceeding the limit invalidates an otherwise correct answer.", answer: "IELTS completion tasks state a strict word limit (e.g. 'no more than two words'); the content being right doesn't matter if the limit is exceeded, so always re-counting words before finalizing an answer is essential." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-55
  {
    moduleId: "EN-C1-55",
    videos: [
      { id: "ZMVkP5ZD-6U", title: "Time Management in IELTS Reading: BEST STRATEGY", channel: "E2 IELTS" },
      { id: "_PIlvBI9rXY", title: "How reading shapes your brain ⏲️ 6 Minute English", channel: "BBC Learning English" },
      { id: "1IrTW7d_Z-s", title: "Don't do THIS in the IELTS Reading Test", channel: "E2 IELTS" },
    ],
    goal: "Finish three IELTS Reading passages in 60 minutes with high accuracy, using skimming, scanning and deliberate time control.",
    body: `## The time problem, concretely

Three passages, 40 questions, 60 minutes — that's 20 minutes per passage,
including reading, answering, and transferring answers. Reading every
word of every passage closely, the way you might read for pleasure,
makes this nearly impossible to finish.

## Skimming vs. scanning: two different moves

- **Skimming** (for overall gist, used once per passage): read quickly for
  structure — topic sentences, paragraph purposes — without pausing on
  individual words. Used to orient before answering questions.
- **Scanning** (for a specific detail, used per question): search for a
  specific word, number, or name, ignoring everything else. Used once you
  know what you're looking for.

Mixing these up — skimming when you need one fact, or scanning
word-by-word when you need the overall idea — wastes time on both.

## A workable time allocation (60 minutes, 3 passages)

1. **Skim passage** (2 min): get the gist and structure.
2. **Answer questions, scanning as needed** (15 min): go question by
   question, scanning for each answer rather than re-reading linearly.
3. **Flag and move on** (ongoing): a genuinely stuck question gets a
   best guess and a flag — never let one question eat several minutes.

Repeat per passage: roughly 17 minutes each, leaving a small buffer.

## Order of attack: not always passage 1 → 2 → 3

Many strong candidates do the passage they find easiest first,
regardless of its printed order — building confidence and banking sure
points early, rather than getting stuck on a hard passage 1 and running
out of time for an easier passage 3.`,
    traps: `- Reading every passage closely from start to finish before looking at the questions — this is the single biggest time-waster; skim first, then target questions.
- Spending five minutes on one genuinely difficult question instead of flagging it, guessing, and moving on — one question is never worth losing time needed for several others.
- Always doing the passages in printed order even when passage 3 looks easier than passage 1 — tackling the easier passage first banks points and builds momentum.
- Scanning without first skimming for overall structure — scanning blindly through unfamiliar structure is slower than scanning after a 2-minute orientation skim.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "You're on question 15 of 40 and have spent 4 minutes stuck on one question with no clear answer in sight. What should you do?",
        reference: "Make a best guess, flag it, and move on immediately — spending more time risks running out of time for several easier questions later.",
        points: ["recognizing that moving on, not persisting, is the right time-management call"],
      },
      {
        kind: "transform",
        prompt: "Rephrase this inefficient approach into a better one: 'I read the whole passage carefully first, then go back and answer each question one by one in order.'",
        reference: "For example: *I skim the passage quickly for overall structure first, then go through the questions, scanning for each specific answer rather than re-reading the whole passage again.*",
        points: ["replaces close full reading with a skim-then-scan strategy"],
      },
      {
        kind: "produce",
        prompt: "Write a rough time budget (in minutes) for one IELTS Reading passage with roughly 13-14 questions, within an overall 60-minute, 3-passage limit.",
        reference: "For example: *2 minutes to skim for structure, 15 minutes to answer the questions (scanning per question), leaving roughly 17 minutes total per passage with a small buffer across all three.*",
        points: ["allocates a specific, reasonable time split between skimming and answering"],
      },
      {
        kind: "translate",
        prompt: "Translate into English the strategy: «Я бегло просматриваю текст сначала, чтобы понять структуру, а затем ищу конкретные детали для каждого вопроса.»",
        reference: "*I skim the text first to understand the structure, then scan for the specific detail each question needs.*",
        points: ["skim for structure, then scan for detail — both terms used correctly"],
      },
      {
        kind: "speak",
        prompt: "In 30-40 seconds, explain your time-management strategy for the IELTS Reading test to someone who says they always run out of time.",
        reference: "For example: *The main thing is not reading every word closely from the start — skim each passage first just to get its structure, then go question by question and scan for the specific answer, rather than re-reading linearly. And if you're stuck on one question for more than a minute or so, guess, flag it, and move on — don't let one hard question cost you time for three easier ones later.*",
        points: ["explains skim-then-scan clearly", "mentions flagging and moving on from stuck questions"],
      },
    ],
    cards: [
      { slug: "en-c1-55-skim-vs-scan", cardType: "grammar", prompt: "What's the difference between skimming and scanning, and when is each used?", shortAnswer: "Skimming: overall gist/structure, once per passage. Scanning: a specific detail, once per question.", answer: "Mixing these up wastes time: skimming when you need one specific fact misses it, while scanning word-by-word when you need the overall idea is far slower than a quick structural skim — matching the technique to the actual need is the core time-saving skill." },
      { slug: "en-c1-55-flag-and-move-on", cardType: "grammar", prompt: "What should you do when stuck on one question for several minutes with no answer in sight?", shortAnswer: "Make a best guess, flag it, and move on immediately.", answer: "With 40 questions in 60 minutes, no single question is worth losing the time needed for several easier ones later — a flagged best guess preserves the chance to return if time allows, without risking the rest of the test." },
      { slug: "en-c1-55-tackle-easiest-first", cardType: "grammar", prompt: "Why might a candidate do the passages out of printed order?", shortAnswer: "Tackling the easiest passage first banks sure points and builds momentum before a harder one.", answer: "Getting stuck on a difficult passage 1 can eat into the time needed for an easier passage 3; some candidates deliberately assess all three passages briefly first and start with whichever looks most manageable." },
      { slug: "en-c1-55-skim-before-scan", cardType: "grammar", prompt: "Why skim a passage for 2 minutes before starting to scan for individual answers?", shortAnswer: "A quick orientation to the passage's structure makes later scanning faster and more targeted.", answer: "Scanning blind, with no sense of the passage's overall structure, is slower than scanning after knowing roughly where different kinds of information are likely to be — the brief upfront skim pays for itself across the following 13-14 questions." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-56
  {
    moduleId: "EN-C1-56",
    videos: [
      { id: "l1LKp-q9k50", title: "IELTS Listening Map Labelling Practice with Alex!", channel: "E2 IELTS" },
      { id: "UKdZALEoa4o", title: "IELTS Listening Section 1: Time Test", channel: "IELTS Liz" },
      { id: "W1kuA2GuXks", title: "IELTS Listening Map Labelling with Alex", channel: "E2 IELTS" },
    ],
    goal: "Handle all four IELTS Listening sections and avoid the common spelling, number, and distractor traps.",
    body: `## The four sections, what each tests

1. **Section 1**: everyday conversation (booking, form-filling) — form
   completion, often names/numbers/addresses.
2. **Section 2**: a monologue on general, practical information (a tour,
   facilities) — note/diagram/map completion.
3. **Section 3**: academic conversation among up to four speakers —
   multiple choice, matching.
4. **Section 4**: an academic monologue — note/summary completion,
   usually the hardest due to density and no speaker turns to "reset" on.

## The distractor trap: the answer that's corrected mid-sentence

IELTS Listening deliberately includes speakers who say a wrong answer
first, then correct themselves — the test is whether you catch the
correction, not just the first number or name you hear.

*"The meeting's at 3... actually, sorry, we've had to move it to 4."* —
the answer is 4, not 3; the speaker's self-correction is the whole point
of the question.

## Spelling and number precision

Form completion requires exact spelling, including of names spelled
aloud letter by letter ("that's B-R-A-D-S-H-A-W") — mishearing one
letter is a wrong answer even if everything else is correct. Numbers
said quickly (especially similar-sounding ones like "thirteen" vs.
"thirty") are a classic trap.

## Why Section 4 is hardest

One long monologue, no second speaker to repeat or clarify anything,
and dense academic content — the strategy here leans even more heavily
on reading the question's gaps beforehand and predicting word class and
likely content before the audio starts.`,
    traps: `- Writing down the first number or name heard and moving on, missing a spoken self-correction later in the same sentence — IELTS deliberately tests whether you catch corrections, not just first-mention.
- Mishearing a spelled-out name under time pressure, especially similar-sounding letters (B/P/V, M/N) — asking yourself to visualize the spelling as it's said helps.
- Confusing similar-sounding numbers (thirteen/thirty, fourteen/forty) — the stress pattern differs (THIR-teen vs. thir-TY) and is the main distinguishing cue at speed.
- Approaching Section 4 the same way as Section 1, without the extra upfront prediction that a dense, single-speaker academic monologue requires.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "A speaker says: 'The workshop starts at 10... oh wait, actually it's been moved to 10:30.' What's the correct answer for the start time?",
        reference: "10:30 — the speaker's self-correction overrides the first-mentioned time; IELTS listening specifically tests catching this kind of correction.",
        points: ["recognizing the corrected answer, not the first-mentioned one, as correct"],
      },
      {
        kind: "transform",
        prompt: "Explain what's wrong with this listening approach: 'I write down the first number I hear for each answer and move to the next question immediately.'",
        reference: "For example: *This risks missing a self-correction later in the same sentence — IELTS speakers often correct themselves, and the corrected version is the actual answer, so staying with the sentence a moment longer before committing matters.*",
        points: ["correctly identifies the risk of missing a later self-correction"],
      },
      {
        kind: "produce",
        prompt: "Write a one-sentence strategy for distinguishing 'thirteen' from 'thirty' when heard quickly.",
        reference: "For example: *Listen for the stress pattern — 'thirTEEN' stresses the second syllable, while 'THIRty' stresses the first — that's the main cue at natural speed.*",
        points: ["correctly identifies stress pattern as the distinguishing cue"],
      },
      {
        kind: "translate",
        prompt: "Translate into English: «Говорящий сначала называет неправильный ответ, а затем сам себя поправляет — важно услышать именно исправление.»",
        reference: "*The speaker first gives the wrong answer, then corrects themselves — it's important to catch the correction itself.*",
        points: ["corrects themselves as the key phrase", "captures the importance of catching the correction"],
      },
      {
        kind: "speak",
        prompt: "In 30-40 seconds, explain to someone preparing for IELTS why Section 4 is usually considered the hardest, and one strategy for it.",
        reference: "For example: *Section 4 is one long academic monologue with no second speaker to repeat or clarify anything, so if you miss something, there's no natural recovery point the way there might be in a conversation. The key strategy is reading the gaps in the questions beforehand and predicting what kind of word or number is likely to fill each one, so you're listening for something specific rather than trying to catch everything.*",
        points: ["correctly explains why Section 4 is harder (single speaker, density, no recovery point)", "gives a concrete prediction-based strategy"],
      },
    ],
    cards: [
      { slug: "en-c1-56-self-correction-trap", cardType: "grammar", prompt: "What's the classic IELTS Listening distractor involving a speaker correcting themselves?", shortAnswer: "A speaker gives a wrong answer first, then corrects it — the corrected version is the actual answer.", answer: "This is a deliberately designed trap: writing down the first number or name heard and moving on misses the self-correction that often follows in the same sentence, which is the part the question is actually testing." },
      { slug: "en-c1-56-four-sections", cardType: "grammar", prompt: "What does each of the four IELTS Listening sections test?", shortAnswer: "1: everyday conversation/forms. 2: a practical monologue. 3: academic multi-speaker discussion. 4: an academic monologue (hardest).", answer: "Each section's format calls for a different listening approach — form-filling precision in Section 1, note-taking in Section 2, tracking multiple speakers' views in Section 3, and dense single-speaker prediction-heavy listening in Section 4." },
      { slug: "en-c1-56-number-stress", cardType: "grammar", prompt: "How do you distinguish 'thirteen' from 'thirty' at natural speaking speed?", shortAnswer: "Stress pattern: thirTEEN stresses the second syllable, THIRty stresses the first.", answer: "These number pairs (thirteen/thirty, fourteen/forty, etc.) sound dangerously similar at speed, and the stress pattern is the most reliable distinguishing cue — a trained ear listens for where the stress falls, not just the sounds themselves." },
      { slug: "en-c1-56-section4-hardest", cardType: "grammar", prompt: "Why is Section 4 generally considered the hardest IELTS Listening section?", shortAnswer: "One long monologue, dense academic content, and no second speaker to repeat or clarify.", answer: "Unlike Sections 1-3, there's no conversational back-and-forth to provide a natural recovery point if you miss something — this makes upfront prediction from the question gaps even more important than in the other sections." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-57
  {
    moduleId: "EN-C1-57",
    videos: [
      { id: "MowXdaxK0fQ", title: "Understand IELTS Speaking in JUST 9 Minutes!", channel: "E2 IELTS" },
      { id: "n5ohxW5lTIs", title: "IELTS Speaking Test: Practice & Model Answers", channel: "IELTS Liz" },
      { id: "OyPvI_NxZU8", title: "IELTS Speaking Part 1: Band 9 Answers to Common Questions", channel: "E2 IELTS" },
    ],
    goal: "Answer IELTS Speaking Part 1 with developed short answers, and sustain a two-minute cue-card talk in Part 2.",
    body: `## Part 1: short but not bare

IELTS Part 1 (4-5 minutes, familiar topics) scores on the same four
criteria as the rest of the test. A one-word or one-phrase answer to
"Do you work or study?" gives the examiner almost nothing to assess —
every answer should extend naturally with a reason, example, or brief
elaboration (see the same pattern in EN-C1-48 for CAE, which transfers
directly here).

## Part 2: filling two minutes from a cue card

The cue card gives a topic and 3-4 bullet points to cover, with one
minute to prepare notes and then **two full minutes** to speak — notably
longer than CAE's one minute, which means more structure is needed to
avoid running dry.

### A reliable shape for two minutes

1. **Introduce the topic** (10-15s): directly answer "what/who/where."
2. **Cover each bullet point** (roughly 25-30s each): the cue card's
   bullets are a built-in structure — use them in order.
3. **Add a reflection or feeling** (15-20s): cue cards often include an
   implicit "how did you feel" angle even when not stated explicitly.

### Using preparation time well

The one minute of prep is for *notes*, not a memorized script — jotting
one keyword per bullet point (not full sentences) keeps the talk
natural rather than recited, which examiners can distinguish immediately.

## Natural extension language for Part 1

*"...which is one of the reasons I...", "...though to be honest, it
depends on...", "...I'd say that's mainly because..."* — these extend an
answer naturally rather than tacking on an unconnected extra fact.`,
    traps: `- Answering Part 1 with one word and waiting for the next question — every answer should extend with a reason or brief example, the same principle as CAE Part 1.
- Running out of things to say after 45 seconds in Part 2, having not used the cue card's bullet points as structure — the bullets exist specifically to help fill the two minutes.
- Writing full sentences during the one-minute prep time and then reading them — this produces a recited, memorized-sounding delivery that examiners recognize and mark down.
- Ignoring the implicit "how did you feel" angle that many cue cards carry even without stating it directly — this is often where the most natural, fluent language comes out.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Which Part 1 answer is stronger: A) 'Do you enjoy cooking?' — 'Yes.' B) 'Do you enjoy cooking?' — 'I do, especially trying out new recipes on weekends — it's one of the few things that really makes me switch off from work.'",
        reference: "B — it extends with specifics and a brief reflection, giving the examiner language to assess; A gives nothing beyond a bare fact.",
        points: ["recognizing the extended answer as stronger, consistent with the general Part 1 principle"],
      },
      {
        kind: "transform",
        prompt: "Extend this bare Part 1 answer: 'What's your favourite season?' — 'Summer.'",
        reference: "For example: *Summer, definitely — mainly because I can be outdoors so much more, which makes a real difference to my mood.*",
        points: ["extends with a reason beyond the bare fact"],
      },
      {
        kind: "produce",
        prompt: "Write a one-sentence note (not a full sentence) you'd jot during prep time for a cue card bullet point 'describe a skill you'd like to learn — say why you want to learn it.'",
        reference: "For example: a keyword-style note like: *pottery — always admired it, calming, want to try before next birthday*",
        points: ["uses keyword-style notes, not full sentences, consistent with the 'notes not script' principle"],
      },
      {
        kind: "translate",
        prompt: "Translate into English, as an extended Part-1-style answer: «Я бы сказал, что это в основном потому, что мне нравится учиться новому.»",
        reference: "*I'd say that's mainly because I enjoy learning new things.*",
        points: ["I'd say that's mainly because as a natural extension pattern"],
      },
      {
        kind: "speak",
        prompt: "In two minutes, talk about a cue card topic of your choice (e.g. describe a place you enjoy visiting), using the implicit bullet-point structure (what/where, why, how you feel about it) and a brief reflection at the end.",
        reference: "For example: *I'd like to talk about a small café near where I live. It's not fancy, but I go there most weekends because it's quiet enough to read or think. The owner knows most regulars by name, which makes it feel more personal than most places. Honestly, it's become something I look forward to each week — a small, reliable bit of calm in an otherwise busy schedule.*",
        points: ["sustains speech for close to the full two minutes", "covers what/where, a reason, and a reflection, in a natural structure"],
      },
    ],
    cards: [
      { slug: "en-c1-57-part1-extend", cardType: "grammar", prompt: "Why does a one-word IELTS Part 1 answer score poorly, even though the question seems casual?", shortAnswer: "It's scored on the same four criteria as the rest of the test, and gives nothing to assess.", answer: "Part 1 feels like warm-up small talk, but is scored identically to the rest of the speaking test — a bare 'yes' or 'summer' leaves almost no grammar, vocabulary, or fluency for the examiner to evaluate, regardless of how casual the topic is." },
      { slug: "en-c1-57-cue-card-structure", cardType: "grammar", prompt: "What built-in structure should a Part 2 cue-card talk use to fill two minutes?", shortAnswer: "The cue card's own 3-4 bullet points, covered roughly in order.", answer: "Two minutes is long enough to run dry without structure; the cue card's bullet points exist precisely to give the talk a built-in shape, and following them in order is the most reliable way to sustain speech for the full time." },
      { slug: "en-c1-57-notes-not-script", cardType: "grammar", prompt: "Why should the one-minute Part 2 prep time be used for keyword notes, not full sentences?", shortAnswer: "Full sentences read aloud sound recited; keyword notes keep the delivery natural.", answer: "Examiners can distinguish a memorized, recited delivery from natural spontaneous speech fairly easily — jotting one or two keywords per bullet point, rather than writing out full sentences, keeps the talk sounding like genuine speech rather than a read script." },
      { slug: "en-c1-57-implicit-feeling", cardType: "grammar", prompt: "Why do many cue cards carry an implicit 'how did you feel about it' angle even when not stated directly?", shortAnswer: "This angle often produces the most natural, fluent language, and examiners expect it even when unstated.", answer: "A purely factual description (what/where/when) can sound flat; adding a genuine reflection or feeling about the topic — even when the cue card doesn't explicitly ask for it — tends to bring out more natural, developed language." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-58
  {
    moduleId: "EN-C1-58",
    videos: [
      { id: "KpcaZCkYFv4", title: "Why You're Stuck at Band 6 in IELTS Speaking (And the 4 Structures to Fix It)", channel: "E2 IELTS" },
      { id: "-VizKsRZZUM", title: "7 Words to Say in IELTS Speaking for Band 7+", channel: "E2 IELTS" },
      { id: "61izqh7ZBww", title: "How to improve your IELTS Speaking at Home", channel: "IELTS Liz" },
    ],
    goal: "Discuss abstract Part 3 questions at band 8: sustained fluency, wide lexical resource, and a genuine range of structures.",
    body: `## Part 3: abstract, not personal

Part 3 extends Part 2's topic into broader, more abstract questions —
"How has technology changed the way people [topic] in your country?",
"Do you think this trend will continue?" These aren't about your own
experience anymore; they ask for generalization, speculation, and
evaluation.

## What separates band 8 fluency from band 6-7 here

- **Sustained development**: a band 8 answer develops an idea across
  several sentences, with examples and a clear line of reasoning — not
  a single short statement followed by silence.

- **Lexical range for abstraction**: *tends to, is increasingly the case
  that, there's a growing recognition that, this raises the question
  of...* — abstract discussion needs its own register, distinct from
  concrete, personal description.

- **Structural range**: comfortably mixing conditionals, passive voice,
  nominalisation and complex connectors, not just simple sentences
  joined by "and" and "because."

## A worked band-8 fragment

*"I'd say that's increasingly the case, particularly among younger
people — there's a growing reliance on technology for things that used
to require more face-to-face interaction. That said, I don't think this
is necessarily a bad thing; it's more that the *nature* of interaction
has shifted, rather than disappeared altogether. If anything, I'd argue
it's created new forms of connection that didn't exist before."*

Notice the structural variety: a fronted evaluative phrase, a
concessive *that said*, a nominalisation (*the nature of interaction*),
and a conditional (*if anything, I'd argue*).

## Avoiding the band 6-7 ceiling

A common ceiling: answering with one reasonable sentence, then stopping
("Yes, I think so, because people use their phones a lot.") — this is
accurate but underdeveloped. Band 8 needs the idea pushed further.`,
    traps: `- Answering a Part 3 question with one short, accurate sentence and then stopping — this is a band 6-7 ceiling; band 8 needs the idea developed across several connected sentences.
- Treating Part 3 as personal rather than abstract/general — "I think technology is good because I like my phone" misses the question's actual scope, which asks about broader societal patterns, not personal preference.
- Relying only on simple sentences joined with "and"/"because" instead of varying structure with conditionals, nominalisation, and concessive connectors.
- Avoiding genuinely difficult or uncertain questions by giving a vague non-answer — band 8 rewards engaging with the difficulty, even with appropriate hedging ("it's hard to say definitively, but...").`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Which Part 3 answer demonstrates band 8 development: A) 'Yes, I think technology has changed things a lot.' B) 'I'd say it's increasingly the case, particularly among younger people — there's a growing reliance on technology for things that used to need face-to-face contact, though I wouldn't say that's necessarily negative.'",
        reference: "B — it develops the idea across several connected clauses with a hedge and a nuanced evaluation; A is accurate but stops after one short sentence.",
        points: ["recognizing sustained development as the key band-8 marker"],
      },
      {
        kind: "transform",
        prompt: "Develop this underdeveloped Part 3 answer further: 'I think this trend will continue because of the internet.'",
        reference: "For example: *I'd say it's very likely to continue, mainly because the infrastructure enabling it — widespread internet access — isn't going anywhere, and if anything, it's only becoming more deeply embedded in daily routines.*",
        points: ["extends the single-sentence claim with further development and nuance"],
      },
      {
        kind: "produce",
        prompt: "Write a two-sentence Part-3-style answer to 'Do you think remote work will become the norm?' using at least one abstract lexical phrase (e.g. 'there's a growing recognition that...').",
        reference: "For example: *There's a growing recognition that remote work suits certain roles better than others, so I'd expect a hybrid norm rather than a universal one. It raises the question of how companies will redefine collaboration going forward.*",
        points: ["uses an abstract-register phrase", "develops beyond a single bare claim"],
      },
      {
        kind: "translate",
        prompt: "Translate into English, using abstract register: «Всё чаще наблюдается тенденция к удалённой работе, особенно среди молодых специалистов.»",
        reference: "*There's an increasing tendency toward remote work, particularly among younger professionals.*",
        points: ["there's an increasing tendency toward as the abstract pattern", "particularly among as the specifying connector"],
      },
      {
        kind: "speak",
        prompt: "In 40-50 seconds, answer an abstract question of your choice (e.g. 'how has social media changed the way people form friendships?') developing your answer across several sentences with at least one hedge and one structural variation (conditional, passive, or nominalisation).",
        reference: "For example: *I'd say it's had a mixed effect. On one hand, there's a growing ease in staying loosely connected to a much wider circle of people. On the other, I think the depth of those connections may have suffered — if you have hundreds of 'friends', it's harder to invest deeply in any one relationship. That said, I wouldn't say this is purely negative; it's more a shift in what friendship means for this generation.*",
        points: ["develops the idea across multiple connected sentences", "includes at least one hedge and one structural variation"],
      },
    ],
    cards: [
      { slug: "en-c1-58-sustained-development", cardType: "grammar", prompt: "What separates a band 8 Part 3 answer from a band 6-7 one?", shortAnswer: "Sustained development across several sentences with examples and reasoning, not one short accurate statement.", answer: "A band 6-7 ceiling often looks like a single reasonable, grammatically correct sentence followed by silence; band 8 requires pushing the same idea further — adding nuance, an example, or a counterpoint — across multiple connected sentences." },
      { slug: "en-c1-58-abstract-not-personal", cardType: "grammar", prompt: "Why does answering Part 3 with purely personal reasoning ('I like my phone') miss the question?", shortAnswer: "Part 3 asks about broader societal/general patterns, not personal preference.", answer: "Part 3 deliberately extends Part 2's personal topic into generalization and speculation about trends or society — an answer grounded only in personal preference doesn't engage with the actual scope of what's being asked." },
      { slug: "en-c1-58-abstract-lexis", cardType: "grammar", prompt: "Give two lexical phrases suited to abstract discussion, distinct from concrete/personal description.", shortAnswer: "There's a growing recognition that... / this raises the question of...", answer: "Abstract discussion calls for its own register — phrases that frame a generalization or a broader implication, which read as markedly more sophisticated than the simple present-tense statements suited to concrete, personal description." },
      { slug: "en-c1-58-structural-range", cardType: "grammar", prompt: "Name three structures a band 8 answer should comfortably mix, beyond simple sentences joined with 'and'/'because'.", shortAnswer: "Conditionals, passive voice, nominalisation (and concessive connectors like 'that said').", answer: "A band 8 criterion is grammatical range, not just accuracy — an answer built entirely from simple sentences joined by basic connectors, even if error-free, demonstrates less range than one that naturally mixes conditionals, passives and nominalised phrases." },
    ],
  },

  // ------------------------------------------------------------------ EN-C1-59
  {
    moduleId: "EN-C1-59",
    videos: [
      { id: "FSdXQs3WELk", title: "Band 9 IELTS Vocabulary You Should Use On Test Day!", channel: "E2 IELTS" },
      { id: "bOQOxGjm8rY", title: "IELTS Test Day 2026: What It Actually Looks Like", channel: "E2 IELTS" },
      { id: "OsRiw_eKkyQ", title: "Practice IELTS Speaking Test: Number 2", channel: "IELTS Liz" },
    ],
    goal: "Know exactly what separates band 7 from band 8 in each IELTS criterion, and have a test-day plan across all four papers.",
    body: `## Band 7 vs. band 8, criterion by criterion

| Criterion | Band 7 | Band 8 |
|---|---|---|
| **Task Achievement/Response** | Addresses all parts, position may be unclear in places | Clear position throughout, well-extended and supported |
| **Coherence & Cohesion** | Logically organized, some cohesion lapses | Logically sequenced, cohesion used naturally, rarely noticeable |
| **Lexical Resource** | Sufficient range, some inaccuracy/inappropriacy | Wide range, used flexibly and precisely; rare minor errors |
| **Grammatical Range & Accuracy** | Variety of structures, frequent error-free sentences | Wide range, majority error-free, only occasional slips |

The pattern across all four: band 7 is *competent with noticeable gaps*;
band 8 is *competent with gaps rare enough not to distract the reader/
listener*. The jump isn't about perfection — it's about *consistency*.

## The test-day plan

- **Reading/Writing/Listening** (same day): manage time ruthlessly
  (EN-C1-55's strategy); don't let one hard question or task eat time
  needed elsewhere.
- **Speaking** (same or different day, depending on test center): Part 1
  warms up — extend every answer; Part 2's cue card gives built-in
  structure; Part 3 needs sustained, developed abstract answers.

## What actually moves band 7 to band 8

Not new vocabulary or grammar learned the night before — **consistency**
under time pressure: the same good habits (overview-first in Task 1,
extended Part 1 answers, catching Listening self-corrections, Not-Given
discipline in Reading) applied reliably across the whole test, not just
when there's time to think carefully.`,
    traps: `- Assuming band 8 requires flawless, error-free language — it requires the majority of sentences to be error-free and errors to be rare enough not to distract, not total perfection.
- Treating the four papers as unrelated skills with no shared strategy — the core theme (clear position/overview stated early, sustained development, consistency under pressure) runs through all four.
- Cramming new vocabulary the night before instead of consolidating consistent execution of what's already known — band 7→8 is mostly about reliability, not raw knowledge.
- No test-day time plan, leading to rushing the last passage/task after spending too long on an earlier one — a rough time budget per section, decided in advance, prevents this.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "What's the core difference between band 7 and band 8 across the criteria: A) Band 8 requires flawless, error-free language in every sentence. B) Band 8 requires the same skills as band 7, applied consistently enough that gaps and errors become rare and non-distracting.",
        reference: "B — band 8 descriptors specifically allow 'occasional' errors or lapses; the real jump is consistency and reliability, not perfection.",
        points: ["recognizing that band 8 is about consistency, not flawlessness"],
      },
      {
        kind: "transform",
        prompt: "Reframe this band 7-level habit into a band 8 one: 'I usually give an overview in Task 1, but sometimes I forget when I'm running low on time.'",
        reference: "For example: *I write the overview first, before any specific data, every single time — regardless of time pressure, since it's the single highest-leverage sentence in the response.*",
        points: ["frames the fix as consistency under pressure, not a new skill"],
      },
      {
        kind: "produce",
        prompt: "Write a one-sentence test-day time plan for the Reading paper, referencing a specific strategy from this track.",
        reference: "For example: *I'll skim each passage for structure in about 2 minutes, then scan for each question's answer rather than reading linearly, flagging and guessing on anything that takes more than a minute.*",
        points: ["references a concrete strategy (skim-then-scan, flag-and-move-on) rather than a vague intention"],
      },
      {
        kind: "translate",
        prompt: "Translate into English: «Переход с 7 на 8 балл — это не про новую лексику, а про стабильное применение того, что уже умеешь, под давлением времени.»",
        reference: "*Moving from band 7 to band 8 isn't about new vocabulary — it's about consistently applying what you already know, under time pressure.*",
        points: ["consistently applying as the key phrase", "under time pressure as the condition"],
      },
      {
        kind: "speak",
        prompt: "In 40-50 seconds, explain to someone at band 7 what specifically they should focus on to reach band 8, referencing at least two concrete habits from this track.",
        reference: "For example: *Honestly, it's less about learning new grammar and more about doing the things you already know how to do, reliably, every single time — writing the Task 1 overview first even when you're short on time, extending every Part 1 speaking answer instead of giving one-word responses when you're nervous, and catching listening self-corrections instead of just writing the first number you hear. Band 8 is really about consistency under pressure, not some secret extra skill.*",
        points: ["correctly frames band 8 as consistency, not new content", "references at least two specific concrete habits"],
      },
    ],
    cards: [
      { slug: "en-c1-59-consistency-not-perfection", cardType: "grammar", prompt: "What's the core difference between band 7 and band 8 descriptors?", shortAnswer: "Band 8 allows the same skill level as 7, but with gaps/errors rare enough not to distract — consistency, not perfection.", answer: "None of the band 8 descriptors demand flawless language; they describe the same competencies as band 7 applied reliably enough that lapses become occasional rather than frequent — the jump is about consistency under pressure, not acquiring an entirely new skill." },
      { slug: "en-c1-59-shared-theme", cardType: "grammar", prompt: "What theme runs through band 8 performance across all four IELTS papers?", shortAnswer: "A clear position or overview stated early, sustained development, and reliability under time pressure.", answer: "Each paper's band 8 descriptor independently points to the same underlying habits — stating the point clearly and early, developing it rather than stopping short, and doing this reliably even when rushed — which is why practising one paper's discipline often transfers to the others." },
      { slug: "en-c1-59-not-vocabulary", cardType: "grammar", prompt: "What's the most common misconception about moving from band 7 to band 8?", shortAnswer: "That it requires learning new vocabulary or grammar, rather than applying known skills more consistently.", answer: "Candidates often cram vocabulary lists before the test, but the actual gap between 7 and 8 is usually consistency — reliably doing things like stating the overview first or extending every Part 1 answer, even under time pressure, not having access to rarer words or structures." },
      { slug: "en-c1-59-test-day-plan", cardType: "grammar", prompt: "Why does having a rough time plan for each paper, decided before test day, matter?", shortAnswer: "It prevents rushing the final section after over-spending time on an earlier, harder one.", answer: "Without a plan decided in advance, it's easy to lose track of time on a difficult early task and then rush the rest of the paper — a rough time budget per section, set before the test starts, is what keeps a hard question from costing points elsewhere." },
    ],
  },
];
