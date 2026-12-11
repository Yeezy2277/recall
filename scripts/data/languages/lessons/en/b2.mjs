export const b2 = [
  // ------------------------------------------------------------------ EN-B2-01
  {
    moduleId: "EN-B2-01",
    goal: "Choose a, the, or no article in your own sentences, and say why.",
    body: `## The choice Russian never forces you to make

Russian has no articles. A noun on its own is already a complete thought: *ноутбук* can mean "a laptop," "the laptop," or "laptops in general" — context carries all of it. English makes you mark that choice on almost every countable noun, every time. That's the whole difficulty: not the rules themselves, which are simple, but remembering there's a decision to make at all.

## The three choices

| Choice | When | Example |
|---|---|---|
| **a / an** | first mention; one of several; the listener can't identify which one yet | *I bought **a** laptop.* |
| **the** | both speakers can identify exactly which one: mentioned before, obvious from context, or unique | *I bought a laptop. **The** laptop was expensive.* |
| **— (zero article)** | plural or uncountable nouns in a general statement; most proper nouns | *Laptops are expensive. **Time** is money.* |

**Rule 1 — first mention vs. second mention.** The first time a thing comes up, the listener doesn't know which one you mean: *a*. Once it's been named, both of you know exactly which one: *the*.
*I interviewed a candidate yesterday. The candidate had ten years of Go experience.*

**Rule 2 — general statement vs. specific case.** A plural or uncountable noun with no article makes a general claim about the whole category. Add *the* only when you mean specific, already-identified members of it.
*Meetings waste time.* (meetings in general) vs. *The meetings we had last week wasted time.* (those specific ones)

**Rule 3 — uniqueness.** When there's obviously only one of a thing in the shared context, use *the* even on first mention: *the sun, the internet, the CEO* (of the company you both work for), *the first version*.

**Rule 4 — most proper nouns take no article** (*Google, Russia, John*), but a specific set does: plural country names (*the Netherlands, the United States*), rivers, oceans and mountain ranges (*the Volga, the Pacific, the Alps*), and institutions named with *of* (*the University of Oxford*, but *Oxford University* with none).

## The trap specific to Russian speakers: uncountable nouns

A handful of English nouns are **always uncountable** — no plural, no *a* — where the Russian equivalent happily takes a plural or a number: *advice, information, feedback, equipment, software, furniture, research*.

- *She gave me **advice**.* (not ~~an advice~~, not ~~advices~~)
- *I need **information** about the API.* (not ~~an information~~)
- *We bought new **equipment**.* (not ~~equipments~~)

To count them, add a countable word in front: *a piece of advice, a bit of information, two pieces of furniture*.

## More examples

- *I work for **a** startup. **The** startup is based in Berlin.*
- ***The** best candidates read the documentation first.* (superlative → always *the*)
- *She's **the** first engineer on the team.* (ordinal → *the*)
- ***Experience** matters more than **a** certification.* (general abstract noun, zero; one example of a countable noun, *a*)
- *He gave a talk about **artificial intelligence**.* (uncountable abstract concept, general → zero)
- *We need **the** report you mentioned on Monday.* (specific, already referred to)`,
    traps: `- **Omitting the article entirely** is the default Russian-speaker error, since Russian never marks this: *I bought laptop* → *I bought **a** laptop.*
- ***the* on general statements**: *The life is hard* → *Life is hard* (no article: a general claim about life, not one specific life).
- **Uncountable nouns taking *a* or a plural**: *an advice, an information, equipments* — all wrong. *advice, information, equipment* never pluralize and never take *a*.
- **Proper-noun exceptions**: *the Netherlands*, *the United States*, *the Volga* need *the*; most country and company names (*Russia, Google*) need none.
- **Second mention forgotten**: once a thing is named, switch to *the* — don't keep saying *a*.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "For each blank, say whether it needs *a/an*, *the*, or no article (—), and why: 1) I need ___ information about ___ project. 2) ___ best engineers test their own code. 3) She works for ___ Google. 4) We visited ___ Netherlands last year.",
        reference: "1) *— information* (uncountable), *the project* (specific, already identified); 2) *The best engineers* (superlative); 3) *— Google* (proper noun, no article); 4) *the Netherlands* (plural country name).",
        points: ["uncountable nouns take no article", "superlatives take the", "the Netherlands is an exception"],
      },
      {
        kind: "transform",
        prompt: "Fix the article errors a Russian speaker typically makes: 1) I got an advice from my manager. 2) The software is expensive these days in general. 3) She bought new furnitures for office. 4) He is the best candidate, the first one we interviewed.",
        reference: "1) *I got advice from my manager.* (uncountable, no article) 2) *Software is expensive these days in general.* (general statement, zero article) 3) *She bought new furniture for the office.* (uncountable + specific office) 4) Correct as written — *the* on a superlative and an ordinal is right.",
        points: ["advice and furniture are uncountable: no a, no plural", "a general statement about software takes zero article", "superlatives and ordinals keep the"],
      },
      {
        kind: "produce",
        prompt: "Write 4 sentences about your own work, one for each: (1) a noun on first mention with a/an, (2) the same noun mentioned again with the, (3) a general statement with zero article, (4) a proper noun that needs the.",
        reference: "For example: *I joined a startup in 2023. The startup builds developer tools. Good documentation saves everyone time. The company is based in the United States.*",
        points: ["first mention a/an, second mention the", "zero article on the general claim", "the on an exception proper noun"],
      },
      {
        kind: "translate",
        prompt: "Translate into English, choosing the right article: «Я дал ему совет. Совет был полезным. Опыт важнее диплома. Она работает в Google, в Нидерландах.»",
        reference: "*I gave him advice. The advice was useful. Experience matters more than a degree. She works for Google, in the Netherlands.*",
        points: ["advice stays uncountable in both sentences", "experience zero article, a degree takes a", "Google no article, the Netherlands needs one"],
      },
      {
        kind: "speak",
        prompt: "B2 First Speaking, Part 2 style (Long Turn, scaled down): in 30–40 seconds, describe your current job and one piece of equipment or software you use daily. Use at least one a/an, one the, and one zero-article general statement.",
        reference: "For example: *I work as a backend developer at a logistics company. The company uses a lot of internal tools. One piece of software I use every day is our deployment dashboard — software like that makes releases much safer.*",
        points: ["a/an on first mention", "the on a specific, named thing", "zero article on a general claim about software or tools"],
      },
    ],
    cards: [
      {
        slug: "en-b2-01-first-second-mention",
        cardType: "grammar",
        prompt: "Why does the article change between «I hired a developer» and «The developer started Monday»?",
        shortAnswer: "First mention — the listener doesn't know which one yet, so *a*. Second mention — both of you now know exactly which one, so *the*.",
        answer: "This is the single most common pattern in English text: introduce with *a/an*, then track with *the*. Russian carries this entirely through context, with no change to the noun itself — which is exactly why it's easy to forget to make the switch in English.",
        say: "I hired a developer. The developer started Monday.",
        tags: ["articles"],
      },
      {
        slug: "en-b2-01-uncountable",
        cardType: "grammar",
        prompt: "What's wrong with «She gave me an advice» and «We bought new equipments»?",
        shortAnswer: "*advice* and *equipment* are uncountable in English: no *a*, no plural, even though their Russian equivalents (*советы*, *оборудование*) can be.",
        answer: "Other common ones: *information, feedback, software, furniture, research, progress*. To count them, add a countable word: *a piece of advice, two pieces of feedback, a bit of progress*.",
        say: "She gave me advice. We bought new equipment.",
        tags: ["articles", "uncountable-nouns"],
      },
      {
        slug: "en-b2-01-general-statement",
        cardType: "grammar",
        prompt: "«The meetings waste time» or «Meetings waste time» — which makes a general claim?",
        shortAnswer: "*Meetings waste time* (zero article) — a claim about meetings in general. *The meetings* would mean specific ones already identified.",
        answer: "This is the opposite instinct from Russian, where adding emphasis to a general claim feels natural with extra words, never with an article. In English the article itself carries the specific/general distinction.",
        say: "Meetings waste time. The meetings we had last week wasted time.",
        tags: ["articles"],
      },
      {
        slug: "en-b2-01-proper-noun-exceptions",
        cardType: "grammar",
        prompt: "Why does «the Netherlands» need an article when «Russia» doesn't?",
        shortAnswer: "Plural country names take *the*; most other country and company names take none.",
        answer: "The pattern extends to rivers, oceans and mountain ranges (*the Volga, the Pacific, the Alps* — all seen as one of a class of things) and institutions named with *of* (*the University of Oxford*, but *Oxford University* alone).",
        say: "She lives in the Netherlands. He works for Google.",
        tags: ["articles", "proper-nouns"],
      },
      {
        slug: "en-b2-01-superlative-ordinal",
        cardType: "grammar",
        prompt: "Does a superlative like «best» ever go without «the»?",
        shortAnswer: "No — a superlative or an ordinal is always specific by definition, so it always takes *the*: *the best, the first, the only one*.",
        answer: "There is exactly one \"best\" in a given comparison, which is why *the* is required here even though no earlier mention of the noun exists — Rule 3 (uniqueness), not Rule 1.",
        say: "She's the best candidate. He's the first engineer on the team.",
        tags: ["articles"],
      },
    ],
  },
  // ------------------------------------------------------------------ EN-B2-28
  {
    moduleId: "EN-B2-28",
    goal: "Use quantifiers and countable/uncountable nouns accurately.",
    body: `## First: is it countable?

Module 1 already introduced the exception list: *advice, information, feedback, equipment, software, furniture, research* are always uncountable in English — no *a*, no plural — even though Russian can pluralize their equivalents (*советы, сведения*). This module gives you the quantifiers that go with each kind, so you stop guessing *much* vs *many* word by word.

| Noun type | Example | Quantifier for "a lot" | Quantifier for "a little/few" |
|---|---|---|---|
| countable | candidates, bugs, meetings | **many** candidates | **few** candidates |
| uncountable | advice, time, software | **much** advice | **little** advice |
| either | — | **a lot of** / **plenty of** advice, candidates | — |

**much / many.** *Much* goes with uncountable nouns, *many* with countable plurals. In everyday speech both are rare in positive statements (*a lot of* is far more natural there) but stay standard in questions and negatives:
- *Do you have much time?* / *I don't have much time.*
- *How many bugs are left?* / *There aren't many bugs left.*

**few / a few, little / a little.** Without *a*, these mean "almost none" — a mild complaint. With *a*, they mean "some, a small amount" — neutral or positive.
- *Few candidates passed the test.* (almost none — a problem)
- *A few candidates passed the test.* (some did — fine)
- *We have little time left.* (not much — a worry)
- *We have a little time left.* (some — enough to do something)

**each / every.** Both go with a singular countable noun and mean "all of them, one by one," but *every* treats the group as a whole (so it combines with *almost, nearly, practically*), while *each* highlights them one at a time (so it fits better right before a pause or a contrast).
- *Every engineer on the team reviewed the PR.* (the team as a whole did)
- *Each engineer left a different comment.* (one by one, each did something distinct)
- *almost every meeting* (natural) vs. ~~almost each meeting~~ (odd)

**both / either / neither.** All three apply to exactly two things.
- *Both* candidates were strong. (= the two together)
- *Either* candidate would do the job. (= one or the other, your choice)
- *Neither* candidate had Kubernetes experience. (= not the first and not the second)

Note the verb: *neither* and *either* take a singular verb (*neither candidate **was** ready*), while *both* takes a plural one (*both candidates **were** ready*).

## In practice

- *We don't have much information yet, but a few early signals look good.*
- *Each team member gave feedback; almost every comment was useful.*
- *Neither option is perfect, but either would work for now.*
- *There's little point in rewriting it from scratch.*`,
    traps: `- **much + countable plural**: ~~much bugs~~ → *many bugs*. Russian «много» doesn't distinguish the noun type the way English does.
- **a few / few reversed**: *few* alone reads as a complaint ("almost none"), not as "some" — don't drop the *a* when you mean a small positive amount.
- **almost each**: wrong — *each* doesn't combine with *almost*; use *every*: *almost every day*.
- **neither/either + plural verb**: *neither candidate **were** ready* is wrong — both take a singular verb: *neither candidate **was** ready*.
- **information/advice + many**: still uncountable here too — *much information*, not ~~many informations~~.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Say whether each sentence sounds like a complaint or a neutral statement, and why: 1) We have little time. 2) We have a little time. 3) Few people showed up. 4) A few people showed up.",
        reference: "1) complaint — not enough time (little, no *a*); 2) neutral — some time, maybe enough (a little); 3) complaint — almost nobody came (few); 4) neutral — some people did come (a few).",
        points: ["little/few without a = almost none, a complaint", "a little/a few = some, neutral or positive"],
      },
      {
        kind: "transform",
        prompt: "Fix the quantifier errors: 1) There are much bugs in this release. 2) Almost each developer uses VS Code. 3) Neither of the servers are responding. 4) She gave me a few useful advices.",
        reference: "1) *There are many bugs in this release.* 2) *Almost every developer uses VS Code.* 3) *Neither of the servers is responding.* 4) *She gave me a little useful advice.* (uncountable: no plural, and *a little*, not *a few*)",
        points: ["many for countable plurals", "every (not each) combines with almost", "neither takes a singular verb", "advice stays uncountable, so a little not a few"],
      },
      {
        kind: "produce",
        prompt: "Write 4 sentences about a recent project: one with much/many, one with each/every, one with both/either/neither, one with few/a few or little/a little.",
        reference: "For example: *We didn't have much time before the deadline. Every engineer reviewed at least one PR. Both approaches would have worked, but neither was fully tested. A few bugs slipped through, but little damage was done.*",
        points: ["much vs many by noun type", "every vs each used correctly", "both/either/neither with the right verb"],
      },
      {
        kind: "translate",
        prompt: "Translate into English: «У нас мало времени, но есть несколько хороших вариантов. Каждый разработчик получил обратную связь. Ни один из серверов не отвечает.»",
        reference: "*We have little time, but there are a few good options. Each developer received feedback. Neither of the servers is responding.*",
        points: ["little (uncountable) vs a few (countable)", "feedback stays uncountable, no article", "neither + singular verb"],
      },
      {
        kind: "speak",
        prompt: "B2 First Speaking, Part 3 style (collaborative task, scaled down): in 30–40 seconds, compare two tools or approaches you know, using both, either, and neither at least once each.",
        reference: "For example: *Both tools solve the same problem. Either one would work for a small team, but neither handles very large datasets well — that's the trade-off either way.*",
        points: ["both for the pair together", "either for one-or-the-other", "neither for not-this-not-that, singular verb"],
      },
    ],
    cards: [
      {
        slug: "en-b2-28-much-many",
        cardType: "grammar",
        prompt: "«много багов» и «много времени» — much или many?",
        shortAnswer: "*many bugs* (countable), *much time* (uncountable). Both are more common in questions/negatives than in positive statements, where *a lot of* is more natural.",
        answer: "Positive statement: *We have a lot of bugs* reads more naturally than *We have many bugs* (though both are correct). In a question or negative, *much/many* stay the default: *Do we have many bugs? We don't have much time.*",
        say: "many bugs, much time",
        tags: ["quantifiers"],
      },
      {
        slug: "en-b2-28-few-a-few",
        cardType: "grammar",
        prompt: "Why does «few candidates passed» sound worse than «a few candidates passed»?",
        shortAnswer: "Without *a*, *few/little* mean \"almost none\" — a complaint. With *a*, they mean \"some\" — neutral.",
        answer: "This is a real trap because Russian has no equivalent split: «немного» doesn't flip meaning based on an article the way *few* vs *a few* does.",
        say: "Few candidates passed. A few candidates passed.",
        tags: ["quantifiers"],
      },
      {
        slug: "en-b2-28-each-every",
        cardType: "grammar",
        prompt: "«almost every meeting» or «almost each meeting»?",
        shortAnswer: "*almost every meeting* — *every* treats the group as a whole, so it combines with *almost, nearly, practically*; *each* doesn't.",
        answer: "*Each* is for singling members out one by one, often right before contrasting them: *Each team member left a different comment.*",
        say: "Almost every meeting ran late. Each team member left a comment.",
        tags: ["quantifiers"],
      },
      {
        slug: "en-b2-28-both-either-neither",
        cardType: "grammar",
        prompt: "What's the verb agreement for «both», «either» and «neither»?",
        shortAnswer: "*Both* + plural verb (*both are*); *either/neither* + singular verb (*either is, neither is*).",
        answer: "All three apply to exactly two things. *Both* joins them (*both candidates were strong*); *either* picks one of two (*either would work*); *neither* rejects both (*neither had experience*).",
        say: "Both were strong. Neither had experience.",
        tags: ["quantifiers"],
      },
    ],
  },
  // ------------------------------------------------------------------ EN-B2-02
  {
    moduleId: "EN-B2-02",
    goal: "Tell what you did, what you have done, and what had happened before, without mixing them.",
    body: `## Three past tenses, three different jobs

Russian marks completed vs. ongoing action (aspect), but has only one grammatical past tense — context supplies the rest. English splits that single Russian past into three tenses, each answering a different question.

| Tense | Question it answers | Example |
|---|---|---|
| **past simple** | *When* did it happen? (a finished, dated event) | *I joined the company **in 2021**.* |
| **present perfect** | Is it relevant *now*? (no specific time given, or "up to now") | *I **have worked** here for three years.* |
| **past perfect** | What happened *before* another past event? | *By the time I joined, the team **had already shipped** v1.* |

**Past simple needs — or implies — a finished time.** If you can attach *yesterday, in 2021, last month, when I started* to it, past simple is right.
*I fixed the bug yesterday. We launched the product last year.*

**Present perfect connects the past to now, with no specific time stated.** It answers "have you ever," "how long," "what's your situation as of today" — never with a dated time word.
*I have worked with Kubernetes.* (ever, at some unspecified point — relevant to what I can do now)
*I have lived here for five years.* (started in the past, still true now)
*She has just left.* (very recent, still relevant)

The single biggest trap: **present perfect never takes a specific past time word.** *I have seen that movie yesterday* is wrong in any variety of standard English — *yesterday* forces past simple: *I saw that movie yesterday.*

**Past perfect is relative, not absolute: it marks "before another past point."** You need two past events; past perfect is for the earlier one.
*When I joined the team, they had already migrated to microservices.* (migration happened before joining)
*I had never used Go before I took this job.* (no Go experience, before the job started)

Without a second past event to be "before," past perfect has no job to do — don't reach for it just because something feels "very past."

## Putting it together: a work story

*I joined the company in 2021* (past simple — dated). *By then, the previous team **had already built*** (past perfect — before joining) *most of the backend, but **had left*** no tests. *Since then, I **have written*** (present perfect — up to now) *over 200 tests and **have reduced*** the bug count significantly.

## More examples

- *Have you ever deployed to production on a Friday?* (ever — present perfect)
- *I deployed to production last Friday, and it broke.* (dated — past simple)
- *The build **had failed** three times before we **found** the root cause.* (failed = earlier; found = later past event)
- *We've just released version 2.0.* (just happened, relevant now — present perfect)`,
    traps: `- **Present perfect + specific time word**: *I have finished it yesterday* → *I finished it yesterday* (past simple; specific time forces it).
- **Past simple for "ever/up to now" questions**: *Did you ever work with Go?* sounds like a closed, dated question in context where *Have you ever worked with Go?* (career-spanning) is meant.
- **Past perfect used for "just very past," with no second event**: unneeded past perfect — *I had worked there in 2019* with nothing else going on should usually just be *I worked there in 2019.*
- **Forgetting past perfect when there genuinely are two past events**: *When I arrived, the meeting started* loses the sequence — *When I arrived, the meeting **had** already **started**.*
- **for vs. since**: *for* + a duration (*for three years*), *since* + a starting point (*since 2021*) — both commonly paired with present perfect.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identify the tense and why: 1) I have reviewed over 50 PRs this year. 2) I reviewed your PR yesterday. 3) By the time I reviewed it, someone else had already merged a fix.",
        reference: "1) present perfect — up to now, no specific finished time, relevant to the present; 2) past simple — dated (*yesterday*); 3) past perfect (*had already merged*) — an earlier past event, before the past-simple event (*reviewed*).",
        points: ["present perfect for up-to-now with no date", "past simple with a specific time word", "past perfect for the earlier of two past events"],
      },
      {
        kind: "transform",
        prompt: "Fix the tense errors: 1) I have joined the company in 2021. 2) Did you ever work with Go? (meaning: at any point in your career) 3) When I started, the previous developer left already.",
        reference: "1) *I joined the company in 2021.* (specific date → past simple) 2) *Have you ever worked with Go?* (career-spanning → present perfect) 3) *When I started, the previous developer had already left.* (earlier past event → past perfect)",
        points: ["a dated time word forces past simple", "ever (career-spanning) pairs with present perfect", "already + an earlier past event needs past perfect"],
      },
      {
        kind: "produce",
        prompt: "Write a 4-sentence work story using all three tenses: one past simple event with a date, one present perfect (up to now), and one past perfect (something that happened before a past event).",
        reference: "For example: *I joined this team in 2022. By then, the previous team had already deprecated the old API. Since joining, I have led three major migrations. Last month, I gave a talk about one of them.*",
        points: ["past simple with a date", "past perfect before another past event", "present perfect with no specific date, up to now"],
      },
      {
        kind: "translate",
        prompt: "Translate into English, choosing the right tense: «Я начал работать здесь в 2020 году. К тому моменту команда уже выпустила первую версию. С тех пор я написал больше ста тестов.»",
        reference: "*I started working here in 2020. By then, the team had already released the first version. Since then, I have written more than a hundred tests.*",
        points: ["started — past simple, dated", "had already released — past perfect, before 2020", "have written — present perfect, up to now"],
      },
      {
        kind: "speak",
        prompt: "B2 First Speaking, Part 1 style (interview questions): answer in 20–30 seconds each: (a) When did you start your current job? (b) What have you done since then that you're proud of? (c) Had you done anything similar before you started?",
        reference: "For example: *I started in March 2022 (past simple). Since then, I've led two major projects (present perfect). Before I started, I had worked mostly on frontend, so backend was new to me (past perfect).*",
        points: ["dated start — past simple", "achievements since then — present perfect", "earlier background — past perfect"],
      },
    ],
    cards: [
      {
        slug: "en-b2-02-perfect-vs-simple",
        cardType: "grammar",
        prompt: "«I have finished it yesterday» — what's wrong?",
        shortAnswer: "Present perfect can't take a specific past time word. *Yesterday* forces past simple: *I finished it yesterday.*",
        answer: "This is the single most common present-perfect error. If the sentence can answer \"when exactly,\" it needs past simple, not present perfect.",
        say: "I finished it yesterday. I have finished it.",
        tags: ["tenses"],
      },
      {
        slug: "en-b2-02-past-perfect-job",
        cardType: "grammar",
        prompt: "When do you actually need the past perfect?",
        shortAnswer: "Only when there are two past events and you need to mark which one came first: *had* + past participle for the earlier one.",
        answer: "*When I joined, they had already migrated.* Two past events (joining, migrating); migrating came first, so it gets *had*. With only one past event, you don't need past perfect at all.",
        say: "When I joined, they had already migrated to microservices.",
        tags: ["tenses"],
      },
      {
        slug: "en-b2-02-for-since",
        cardType: "grammar",
        prompt: "«for» or «since» — «I have worked here ___ three years» / «___ 2021»?",
        shortAnswer: "*for three years* (a duration), *since 2021* (a starting point) — both commonly pair with present perfect.",
        answer: "A quick test: if you can count it (*three years, six months*), it's *for*; if it's a point you could circle on a calendar (*2021, March, Monday*), it's *since*.",
        say: "I have worked here for three years, since 2021.",
        tags: ["tenses", "prepositions"],
      },
      {
        slug: "en-b2-02-one-russian-past",
        cardType: "etymology",
        prompt: "Why does this split feel unnatural coming from Russian?",
        shortAnswer: "Russian has one past tense (marked for aspect — perfective/imperfective) where English splits the same time into three tenses with different relevance to the present.",
        answer: "Russian «я работал» covers what English spreads across *I worked* (dated), *I have worked* (up to now), and sometimes *I had worked* (before another past point) — the verb's aspect narrows it, but doesn't force the English three-way split.",
        say: "I worked. I have worked. I had worked.",
        tags: ["tenses"],
      },
    ],
  },
];
