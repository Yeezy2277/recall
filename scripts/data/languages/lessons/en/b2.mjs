export const b2 = [
  // ------------------------------------------------------------------ EN-B2-01
  {
    moduleId: "EN-B2-01",
    videos: [
      { id: "eCT2ZHY4rag", title: "English grammar: How to use the zero article with nouns", channel: "BBC Learning English" },
      { id: "oonJ_Ysox7Q", title: "The Race: Aye aye Captain Phil! Learn to use articles - Episode 8", channel: "BBC Learning English" },
      { id: "uidS7ah6tiA", title: "How to prepare for Cambridge English exams: B2 First and C1 Advanced", channel: "English with Cambridge" },
    ],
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
    videos: [
      { id: "Rfv0dJQbvJA", title: "Live English Class: The meaning and use of both, neither and either", channel: "BBC Learning English" },
      { id: "uQIuZ6YJ760", title: "MUCH or MANY or A LOT OF??? Countable and Uncountable Nouns!", channel: "English with Lucy" },
      { id: "_gs35JfHBds", title: "Live English Class: Countable and uncountable nouns for food and drink", channel: "BBC Learning English" },
    ],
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
    videos: [
      { id: "Rfg6FJ6k7J8", title: "Using 'too' and the present perfect continuous tense - Goldilocks and the three bears", channel: "BBC Learning English" },
      { id: "70w98yeKj74", title: "How to use the present perfect continuous tense - 6 Minute Grammar", channel: "BBC Learning English" },
      { id: "TB8E2HZ47as", title: "Master All 4 Present Tenses in 10 Minutes!", channel: "English with Lucy" },
    ],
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
  // ------------------------------------------------------------------ EN-B2-27
  {
    moduleId: "EN-B2-27",
    videos: [
      { id: "w-0FSBudtd0", title: "USED TO / USE TO / BE USED TO / GET USED TO / WOULD DO - English Grammar Lesson (+ Free PDF & Quiz)", channel: "English with Lucy" },
      { id: "gb2P04ZfAjc", title: "Used to and Would: The Grammar Gameshow Episode 3", channel: "BBC Learning English" },
      { id: "V2quIYo41Ig", title: "Used To & Would - 6 Minute Grammar", channel: "BBC Learning English" },
    ],
    goal: "Talk about past habits and things you are getting used to.",
    body: `## Two different ideas, both called "habits" in Russian

Russian expresses a repeated past habit with imperfective past verbs (*я ходил, я работал*) — the same form used for any ongoing or repeated past action. English keeps that idea separate from "being accustomed to something," which is a different idea entirely. Three constructions:

| Construction | Meaning | Example |
|---|---|---|
| **used to + infinitive** | a past habit or state that's no longer true | *I **used to work** nights.* |
| **would + infinitive** | a past habit (repeated action only, not a state) | *Every Friday, we **would order** pizza.* |
| **be/get used to + -ing** | being, or becoming, accustomed to something | *I'**m used to working** nights now.* |

**used to** works for both habitual actions and past states, and strongly implies "not anymore":
- *I used to smoke.* (habit, now stopped)
- *I used to live in Moscow.* (state, no longer true)

**would** only works for repeated actions, never for states — you cannot say ~~I would live in Moscow~~ to mean "I used to live there." It often pairs with a time expression that sets the scene first:
- *When I was a junior, I would spend hours debugging alone.*
- ~~I would have a car~~ (wrong — *have a car* is a state, not a repeated action; use *used to have a car*)

**be used to** describes a *current* state of familiarity — nothing to do with past habit at all. **get used to** describes the *process* of becoming familiar. Both take a noun or an *-ing* form, never a bare infinitive — this is the trap, because it looks exactly like *used to + infinitive*.
- *I'm used to the noise now.* (I no longer find it strange)
- *It took a month to get used to the time zone.* (the adjustment process)
- *I'm used to working remotely.* (-ing, not ~~I'm used to work remotely~~)

## Telling them apart at a glance

*I used to work nights* = past habit, not anymore, no sense of "familiar/unfamiliar."
*I'm used to working nights* = present state — nights don't feel strange to me anymore, I might still do it.

## More examples

- *We used to deploy manually every release.* (past habit, now automated)
- *My manager would review every PR personally.* (repeated past action)
- *I'm still not used to the new codebase.* (ongoing adjustment, not complete)
- *It took him weeks to get used to standups at 8am.* (completed process of adjustment)`,
    traps: `- ***used to* + infinitive vs. *be used to* + -ing**: these look alike but aren't related — *I used to work* (past habit) vs. *I'm used to working* (current familiarity). Confusing the two reverses the meaning.
- **would for a past state**: ~~I would have long hair~~ is wrong (state, not repeated action) — use *I used to have long hair.*
- **used to in the present tense**: ~~I use to work~~ — *used to* never changes form; it only exists as a past-reference phrase.
- **get used to + bare infinitive**: ~~I'm getting used to work remotely~~ → *I'm getting used to working remotely* (-ing, not infinitive).
- **used to as a real modal in questions/negatives**: the standard forms are *Did you use to…? / I didn't use to…* (note: no *d* on *use* in these forms), not ~~Did you used to?~~`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Decide which idea each sentence expresses — past habit (no longer true) or current familiarity: 1) I used to code in PHP. 2) I'm used to working with legacy code. 3) We would pair-program every afternoon.",
        reference: "1) past habit, no longer true (used to + infinitive); 2) current familiarity (be used to + -ing); 3) past habit, repeated action (would + infinitive).",
        points: ["used to + infinitive = past habit, over now", "be used to + -ing = current familiarity, unrelated meaning"],
      },
      {
        kind: "transform",
        prompt: "Fix the errors: 1) I would have a dog when I was a kid. 2) It took months to get used to work the night shift. 3) Did you used to play football? 4) I use to review every PR myself.",
        reference: "1) *I used to have a dog when I was a kid.* (state → used to, not would) 2) *It took months to get used to working the night shift.* (-ing form) 3) *Did you use to play football?* (no -d on use in questions) 4) *I used to review every PR myself.* (past-reference phrase, not present tense)",
        points: ["would doesn't work for states", "get used to takes -ing", "use to (no d) in questions and negatives"],
      },
      {
        kind: "produce",
        prompt: "Write 3 sentences: one past habit with used to, one repeated past action with would, one current adjustment with be/get used to.",
        reference: "For example: *I used to work as a QA engineer before switching to backend. Every sprint, we would do a retro on Fridays. I'm still getting used to the new time zone difference with my team.*",
        points: ["used to for a habit or state no longer true", "would only for a repeated action, not a state", "be/get used to + -ing for familiarity"],
      },
      {
        kind: "translate",
        prompt: "Translate into English: «Раньше я работал по ночам. Каждую пятницу мы заказывали пиццу. Теперь я привык работать удалённо.»",
        reference: "*I used to work nights. Every Friday, we would order pizza. Now I'm used to working remotely.*",
        points: ["used to for the state that's over", "would for the repeated action", "be used to + -ing for the current state"],
      },
      {
        kind: "speak",
        prompt: "B2 First Speaking, Part 1 style: answer in 20–30 seconds: (a) What's something you used to do differently at work before? (b) What's something you're still getting used to?",
        reference: "For example: *I used to commute to an office every day, but now I work remotely. I'm still getting used to managing my own schedule without a fixed routine.*",
        points: ["used to for the past, no-longer-true habit", "getting used to for an ongoing adjustment"],
      },
    ],
    cards: [
      {
        slug: "en-b2-27-used-to-vs-be-used-to",
        cardType: "false-friend",
        prompt: "«I used to work nights» и «I'm used to working nights» — одно и то же?",
        shortAnswer: "Нет, противоположный смысл: первое — бросил привычку (прошлое), второе — привык, возможно, до сих пор так и делает (настоящее).",
        answer: "*used to + infinitive* описывает прошлую привычку, которой уже нет. *be/get used to + -ing* описывает нынешнюю привычность к чему-то — и грамматически это два разных *used*, которые просто звучат похоже.",
        say: "I used to work nights. I'm used to working nights.",
        tags: ["false-friends"],
      },
      {
        slug: "en-b2-27-would-states",
        cardType: "grammar",
        prompt: "Почему нельзя сказать «I would have a car» в значении «раньше у меня была машина»?",
        shortAnswer: "*would* работает только с повторяющимся действием, не с состоянием. Для состояния — *used to*: *I used to have a car.*",
        answer: "*would* хорошо подходит к действиям, которые можно представить как повторяющийся эпизод (*I would call her every evening*), но не к статичным фактам вроде владения чем-то, роста, места жительства.",
        say: "I used to have a car. I would call her every evening.",
        tags: ["tenses"],
      },
      {
        slug: "en-b2-27-use-to-question",
        cardType: "grammar",
        prompt: "Как спросить «Ты раньше играл в футбол?»",
        shortAnswer: "*Did you use to play football?* — в вопросах и отрицаниях *use* без *-d*.",
        answer: "*used to* — не обычный глагол с окончаниями, а фраза с фиксированной формой *used*, которая в вопросе/отрицании превращается в *use* после вспомогательного *did*.",
        say: "Did you use to play football? I didn't use to like coffee.",
        tags: ["tenses"],
      },
      {
        slug: "en-b2-27-get-used-to",
        cardType: "grammar",
        prompt: "«get used to» + что после — инфинитив или -ing?",
        shortAnswer: "-ing: *get used to working*, не ~~get used to work~~.",
        answer: "*to* здесь — предлог, а не часть инфинитива (как в *I want to work*), поэтому после него идёт герундий, как после любого другого предлога: *used to **the** noise*, *used to **working**.*",
        say: "It took weeks to get used to working remotely.",
        tags: ["tenses"],
      },
    ],
  },
  // ------------------------------------------------------------------ EN-B2-03
  {
    moduleId: "EN-B2-03",
    videos: [
      { id: "De_54szvmFM", title: "❓Future tenses: present continuous, 'be going to', 'will' - English Learners' Questions", channel: "BBC Learning English" },
      { id: "xvINsbKpqxY", title: "The Race: Plain sailing. Learn the present continuous with future meaning - Episode 9", channel: "BBC Learning English" },
      { id: "7NGLHYVmr00", title: "The Present Perfect vs The Present Perfect Continuous | ALL differences (+ Free PDF & Quiz)", channel: "English with Lucy" },
    ],
    goal: "Talk about plans, predictions and deadlines with the right future form.",
    body: `## Four ways to talk about the future, four different commitments

Russian future is simpler: imperfective future (*буду делать*, ongoing) or perfective future (*сделаю*, completed) — the verb form itself carries most of the distinction. English splits "the future" by *how sure you are* and *how far the decision is already made*, using four different constructions.

| Form | Use | Example |
|---|---|---|
| **will** | a decision made *right now*, a prediction, a promise | *I **will** send you the report.* |
| **going to** | a plan already decided before now | *We**'re going to** release next Tuesday.* |
| **present continuous** | a fixed arrangement, often with another person or a calendar entry | *I**'m meeting** the client at 3pm.* |
| **future perfect** | something that will be *completed by* a point in the future | *By Friday, we **will have finished** the migration.* |

**will** is for the moment of decision — you didn't have a plan until you spoke:
- *(the phone rings) I'll get it.* (decided right now)
- *I think the deploy will go smoothly.* (a prediction, not a plan)
- *I will finish this by Friday.* (a promise/commitment)

**going to** signals the decision already existed before this sentence — there's a plan behind it:
- *We're going to migrate to Postgres next quarter.* (already decided, planned)
- *Look at those logs — it's going to crash.* (evidence now points to it)

**present continuous** is for a fixed arrangement — something in a calendar, agreed with someone else, more concrete than *going to*:
- *I'm presenting the roadmap on Monday.* (it's scheduled)
- *We're having a retro at 4.* (arranged, on the calendar)

**future perfect** marks a deadline: something finished *by* a future point, looking back from there.
- *By the end of the sprint, we will have closed 20 tickets.*
- *In five years, she will have worked here for a decade.*

## The trap: will vs. going to in roadmaps

For a plan you've already made, *going to* (or present continuous, if it's scheduled) is more natural than *will* — using *will* for an existing plan can sound like you're deciding on the spot, which undercuts confidence in a roadmap or a commitment you've already made:
*We're going to ship this in Q2* (already planned) is stronger than *We will ship this in Q2* in a context where the plan clearly predates the sentence.

## More examples

- *I'll check the logs now.* (decided this second)
- *We're going to refactor this module eventually.* (an existing intention)
- *The meeting is starting at 10.* (on the calendar)
- *By next month, we will have migrated every service.* (deadline, future perfect)`,
    traps: `- **will for an existing plan**: using *will* where *going to* is meant can sound like an on-the-spot decision rather than a commitment already made — *We will release in Q2* reads weaker than *We're going to release in Q2* when the plan predates the sentence.
- **going to for a prediction with no evidence**: *going to* implies evidence or an existing plan — a pure guess about something unplanned and unobserved is more natural with *will*: *I think it will rain* (guess) vs. *Look at those clouds — it's going to rain* (evidence).
- **present continuous for an unscheduled future**: ~~I'm finishing this eventually~~ sounds odd — present continuous needs a specific, fixed arrangement, not a vague future intention (that's *going to*).
- **future perfect without "by"**: future perfect needs a deadline point to look back from — *I will have finished* alone is incomplete; it needs *by Friday, by the time you're back*, etc.
- **will for near-certain scheduled events**: ~~The train will leave at 9~~ sounds like a prediction rather than a timetable fact — a fixed schedule often reads more naturally as present simple: *The train leaves at 9.*`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identify which future form is used and why: 1) I'll grab coffee, want one? 2) We're launching the beta on the 10th. 3) By next year, she will have managed the team for two years.",
        reference: "1) will — decided right now, an offer; 2) present continuous — a fixed, scheduled arrangement; 3) future perfect — completed by a future deadline point.",
        points: ["will for an on-the-spot decision", "present continuous for a scheduled arrangement", "future perfect for a deadline"],
      },
      {
        kind: "transform",
        prompt: "Choose the more natural form: 1) (an already-agreed roadmap item) We will ship this feature in March. 2) (pure guess, no evidence) It's going to rain tomorrow, I guess. 3) (missing deadline) We will have completed the audit.",
        reference: "1) *We're going to ship this feature in March.* (already planned, going to fits better) 2) *I think it will rain tomorrow.* (pure guess, no evidence → will) 3) *By the end of the month, we will have completed the audit.* (needs a deadline point)",
        points: ["going to for an existing plan", "will for an unevidenced guess", "future perfect needs a by-point"],
      },
      {
        kind: "produce",
        prompt: "Write 4 sentences about a project: one on-the-spot decision (will), one existing plan (going to), one scheduled arrangement (present continuous), one deadline (future perfect).",
        reference: "For example: *I'll send you the doc now. We're going to refactor the auth module next sprint. I'm presenting the results on Thursday. By the end of the quarter, we will have migrated every service.*",
        points: ["will for the spontaneous decision", "going to for the pre-existing plan", "present continuous for the calendar entry", "future perfect with a by-point"],
      },
      {
        kind: "translate",
        prompt: "Translate into English: «Мы собираемся выпустить релиз в марте. Я презентую результаты в четверг. К концу квартала мы завершим миграцию.»",
        reference: "*We're going to release in March. I'm presenting the results on Thursday. By the end of the quarter, we will have finished the migration.*",
        points: ["going to for the existing plan", "present continuous for the scheduled presentation", "future perfect with by the end of"],
      },
      {
        kind: "speak",
        prompt: "B2 First Speaking, Part 2 style: in 30–40 seconds, describe your team's plans for the next quarter, using at least a will, a going to, and a future perfect.",
        reference: "For example: *We're going to launch two new features this quarter. I'll handle the backend work myself. By the end of the quarter, we will have shipped both of them and run a full round of user testing.*",
        points: ["going to for the existing roadmap", "will for a personal commitment made now", "future perfect for the end-of-quarter outcome"],
      },
    ],
    cards: [
      {
        slug: "en-b2-03-will-vs-going-to",
        cardType: "grammar",
        prompt: "«We will ship in Q2» или «We're going to ship in Q2» для уже согласованного плана?",
        shortAnswer: "*We're going to ship in Q2* — звучит увереннее, так как план уже существовал до момента речи; *will* тут звучит как решение «на ходу».",
        answer: "*will* — для решения, принятого прямо сейчас, или предсказания без доказательств; *going to* — для плана, который уже был принят раньше.",
        say: "We're going to ship in Q2. I'll check the logs now.",
        tags: ["tenses"],
      },
      {
        slug: "en-b2-03-present-continuous-future",
        cardType: "grammar",
        prompt: "Почему «I'm meeting the client at 3» звучит как будущее время?",
        shortAnswer: "Present continuous для конкретной назначенной встречи — сильнее подчёркивает, что это уже в календаре, чем *going to*.",
        answer: "Подходит для договорённости с другим человеком или событием в расписании: *We're having a retro at 4*, *The train is leaving at 9* (по расписанию).",
        say: "I'm meeting the client at 3pm.",
        tags: ["tenses"],
      },
      {
        slug: "en-b2-03-future-perfect",
        cardType: "grammar",
        prompt: "Что обязательно должно быть в предложении с future perfect?",
        shortAnswer: "Точка в будущем, «к которой»: *by Friday, by the time…* — без неё конструкция неполная.",
        answer: "*By the end of the sprint, we will have closed 20 tickets* — смотрим на завершённое действие с будущей точки отсчёта.",
        say: "By Friday, we will have finished the migration.",
        tags: ["tenses"],
      },
      {
        slug: "en-b2-03-one-russian-future",
        cardType: "etymology",
        prompt: "Почему в русском языке нет такого же разделения будущего времени?",
        shortAnswer: "Русский различает будущее по виду глагола (совершенный/несовершенный: «сделаю» / «буду делать»), а не по тому, насколько раньше принято решение.",
        answer: "Английский делит то же самое будущее по другой оси: степень уверенности и момент принятия решения, а не завершённость действия.",
        say: "I will finish. I'm going to finish. I'm finishing.",
        tags: ["tenses"],
      },
    ],
  },
  // ------------------------------------------------------------------ EN-B2-04
  {
    moduleId: "EN-B2-04",
    videos: [
      { id: "Q9b7AONg97s", title: "Mixed conditional 2: Grammar: Conditionals with Georgie", channel: "BBC Learning English" },
      { id: "LBvXjZmpraU", title: "Using Mixed conditionals - BBC English Class", channel: "BBC Learning English" },
      { id: "bpBr2slbJsA", title: "IELTS Academic Writing Task 1 - Mixed Charts", channel: "E2 IELTS" },
    ],
    goal: "Explain a trade-off and a past decision with real and unreal conditionals.",
    body: `## Four kinds of "if"

Russian doesn't mark unreality in the if-clause the way English does: «если» stays the same whether the condition is real, hypothetical, or impossible — the time and mood come from context and aspect, not from the conjunction. English conditionals split by *how real the condition is*, and change the verb form on both clauses to mark it.

| Type | Use | Form | Example |
|---|---|---|---|
| **Zero** | a general truth, always true | if + present, present | *If you heat water to 100°C, it boils.* |
| **First** | a real possibility in the future | if + present, will | *If we ship today, we'll meet the deadline.* |
| **Second** | hypothetical or unreal, present/future | if + past, would | *If I had more budget, I would hire another engineer.* |
| **Third** | unreal in the past — it didn't happen | if + past perfect, would have | *If we had tested earlier, we would have caught the bug.* |

**Zero** states a fact that's true every time, not one specific case: *If you compress the image, the file gets smaller.* No "maybe" about it.

**First** keeps the possibility real: you genuinely might ship today, and if you do, the result follows. *If the client approves it, we'll start Monday.*

**Second** steps into the unreal — the budget isn't bigger, you don't have another engineer, and the sentence is honest about that distance from reality: *If I had more budget, I would hire another engineer.* (I don't.) *If she worked here, she'd know the codebase.* (She doesn't.)

**Third** does the same thing but about the past, where nothing can change it anymore: *If we had tested earlier, we would have caught the bug.* (We didn't test earlier. We didn't catch it.)

## Mixed conditionals: a past cause, a present result

A trade-off often spans two different times — a decision made in the past that still affects now. Mix the third conditional's past-unreal condition with the second conditional's present-unreal result:

*If we had migrated to Postgres last year, we wouldn't be dealing with this scaling issue now.*
(past condition, unreal — we didn't migrate; present result, unreal — we are dealing with it now)

*If she had taken the senior role, she would be running the team today.*

## More examples

- *If the server load spikes, the autoscaler adds instances.* (zero — always happens)
- *If the PR passes CI, I'll merge it tonight.* (first — real possibility)
- *If I were leading this project, I'd cut the scope in half.* (second — I'm not leading it)
- *If they had caught the leak in staging, production would never have gone down.* (third)
- *If we hadn't rushed the release, we wouldn't still be firefighting.* (mixed: past cause, present result)`,
    traps: `- **"would" in the if-clause**: ~~If I would have more time~~ is a direct translation trap — English never puts *would* in the if-clause itself: *If I had more time* (not *if I would have*).
- **Mixing type 1 and type 2 forms**: ~~If I will have more budget, I would hire someone~~ — pick one type and keep both clauses consistent: either *If I have more budget, I will hire someone* (1) or *If I had more budget, I would hire someone* (2).
- **"would had" instead of "would have"**: the third conditional's result is *would have + past participle* — *would have caught*, never ~~would had caught~~.
- **A one-off hypothetical stated as zero conditional**: zero conditional is for things that are *always* true, not a single hypothetical case — *If I win the lottery, I travel* sounds like a repeated habit; a single hypothetical case needs first or second conditional: *If I win the lottery, I'll travel* / *If I won the lottery, I would travel*.
- **Forgetting the mixed pattern exists**: a past decision with a present consequence needs the mix (third condition + second result), not two separate, mismatched third-conditional clauses.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Name the conditional type and explain the reality behind each: 1) If you drop the API key, the request fails. 2) If we get sign-off tomorrow, we'll start the rollout. 3) If I had the budget, I'd hire a second reviewer. 4) If we had caught this in code review, we wouldn't be patching production now.",
        reference: "1) Zero — always true, no exception. 2) First — a real possibility, sign-off hasn't happened yet but might. 3) Second — hypothetical, I don't have the budget. 4) Mixed (third condition, second result) — we didn't catch it in review, and that's why we're patching now.",
        points: ["zero conditional states an always-true fact", "first conditional keeps a real future possibility", "second conditional marks present unreality", "a past cause with a present result is a mixed conditional"],
      },
      {
        kind: "transform",
        prompt: "Fix the conditional errors: 1) If I would have more context, I would understand the ticket. 2) If we will ship late, the client will complain. 3) If she had reviewed the PR carefully, she would catch the bug. 4) It's a real possibility: If the migration fail, we will roll back.",
        reference: "1) *If I had more context, I would understand the ticket.* (no would in the if-clause) 2) *If we ship late, the client will complain.* (first conditional: if + present, will) 3) *If she had reviewed the PR carefully, she would have caught the bug.* (third conditional needs would have + past participle) 4) *If the migration fails, we will roll back.* (if + present simple, third person -s)",
        points: ["never would in the if-clause", "first conditional is if + present + will", "third conditional's result is would have + past participle"],
      },
      {
        kind: "produce",
        prompt: "Write one sentence of each type about your own work: (1) a zero conditional about something that's always true in your system, (2) a first conditional about something that might really happen this week, (3) a second conditional about a hypothetical change to your role or budget, (4) a mixed conditional about a past decision that still affects you now.",
        reference: "For example: (1) *If the cache expires, the next request hits the database.* (2) *If the deploy goes well tonight, we'll announce it tomorrow.* (3) *If I managed this team, I'd invest more in testing.* (4) *If we had chosen a different framework two years ago, we wouldn't be rewriting this module now.*",
        points: ["each sentence matches its conditional's form", "the second conditional is clearly hypothetical, not real", "the mixed conditional connects a past cause to a present result"],
      },
      {
        kind: "translate",
        prompt: "Translate into English, choosing the right conditional: «Если сервер перегружен, запросы падают. Если бы у меня было больше времени, я бы переписал этот модуль. Если бы мы протестировали это раньше, мы бы не потеряли данные.»",
        reference: "*If the server is overloaded, requests fail. If I had more time, I would rewrite this module. If we had tested this earlier, we wouldn't have lost the data.*",
        points: ["an always-true fact is zero conditional", "a present hypothetical is second conditional", "an unreal past regret is third conditional"],
      },
      {
        kind: "speak",
        prompt: "In 30–40 seconds, explain one trade-off from your own work using a second conditional, and one past decision that still affects you now using a mixed conditional.",
        reference: "For example: *If I had unlimited time, I'd add full test coverage to this service — but I don't, so I prioritize the critical paths. If we had set up monitoring from the start, we'd have caught this regression weeks ago instead of finding it in production.*",
        points: ["the second conditional clearly marks the hypothetical as unreal", "the mixed conditional links a past cause to a present effect", "both clauses use the right verb form for their conditional type"],
      },
    ],
    cards: [
      {
        slug: "en-b2-04-would-in-if-clause",
        cardType: "grammar",
        prompt: "Why is «If I would have more time» wrong, and what should it be?",
        shortAnswer: "«If I had more time» — English never puts *would* in the if-clause itself, only in the result clause.",
        answer: "This is one of the most common Russian-speaker errors, since «если бы у меня было» can feel like it maps onto «if I would have». The if-clause always takes a plain tense (present for type 1, past for type 2, past perfect for type 3); *would* belongs only to the result.",
        say: "If I had more time, I would finish this today.",
        tags: ["conditionals"],
      },
      {
        slug: "en-b2-04-mixed-conditional",
        cardType: "grammar",
        prompt: "What does a mixed conditional do, and when do you need one?",
        shortAnswer: "It combines a third-conditional (past, unreal) condition with a second-conditional (present, unreal) result — for a past decision that still affects you now.",
        answer: "Form: *if + past perfect, ... would + bare infinitive*. Use it whenever the cause is in the past but the consequence is still true today — a very common shape for talking about technical debt or missed decisions.",
        say: "If we had migrated to Postgres last year, we wouldn't be dealing with this scaling issue now.",
        tags: ["conditionals"],
      },
      {
        slug: "en-b2-04-zero-vs-second",
        cardType: "grammar",
        prompt: "What's the difference between «If I win the lottery, I travel» and «If I won the lottery, I would travel»?",
        shortAnswer: "The first (zero conditional, present + present) sounds like a repeated habit or rule; the second (second conditional) correctly marks it as a single hypothetical.",
        answer: "Zero conditional is reserved for things that are always true — a law of physics, a fixed rule, a routine. A one-off hypothetical, however unlikely, needs the first or second conditional instead.",
        say: "If I won the lottery, I would travel for a year.",
        tags: ["conditionals"],
      },
      {
        slug: "en-b2-04-third-form",
        cardType: "grammar",
        prompt: "What's the exact form of the third conditional's result clause?",
        shortAnswer: "*would have + past participle* — never *would had*.",
        answer: "The if-clause is past perfect (*if we had tested*), and the result is *would have* plus a past participle (*would have caught*). Both halves look backward, since the whole sentence is about something that's now impossible to change.",
        say: "If we had tested earlier, we would have caught the bug.",
        tags: ["conditionals"],
      },
      {
        slug: "en-b2-04-trade-off",
        cardType: "dialogue",
        prompt: "How would you explain a budget trade-off using a second conditional?",
        shortAnswer: "*If I had more budget, I would hire another engineer.* — present-unreal, since the budget isn't actually there.",
        answer: "This pattern — stating the hypothetical cause and its hypothetical effect — is the standard way to frame a trade-off in English without sounding like you're complaining: it states the fact (no budget) through what you'd do if it were otherwise.",
        say: "If I had more budget, I would hire another engineer.",
        tags: ["conditionals", "work"],
      },
    ],
  },
  // ------------------------------------------------------------------ EN-B2-26
  {
    moduleId: "EN-B2-26",
    videos: [
      { id: "OEFHUEEoAqk", title: "Stop Saying... Using the correct verb form for 'I wish'", channel: "BBC Learning English" },
      { id: "p-sjnt8NvkM", title: "Would Rather v Prefer? What’s the difference?", channel: "English with Lucy" },
      { id: "GE8qKjV2fpU", title: "English Level Test: B1, B2, C1, C2 Level (12 Questions Only)", channel: "English with Lucy" },
    ],
    goal: "Express wishes, regrets and preferences about the present and the past.",
    body: `## Wishing about different times

Russian covers most of this with «жалею, что» plus a past verb, or «хотел бы» plus an infinitive — one shape covers a wide range of nuance. English splits a wish by *exactly which time* you're wishing about, using a different tense after *wish* for each.

| Structure | Use | Form | Example |
|---|---|---|---|
| **wish + past simple** | a wish about now (not true now) | wish + past | *I wish I knew Python better.* |
| **wish + past perfect** | a regret about the past | wish + past perfect | *I wish I had started this earlier.* |
| **wish + would** | wanting someone/something *else* to change | wish + would | *I wish he would stop interrupting.* |
| **if only** | the same as wish, more emphatic | if only + past/past perfect | *If only I had backed up the database.* |
| **would rather** | a preference | would rather + infinitive/past | *I'd rather work remotely. I'd rather you called first.* |
| **it's time** | something should happen now | it's time + past simple | *It's time we fixed this bug.* |

**wish + past simple** mirrors the second conditional: a present fact you'd like to be different. *I wish I knew Python better* means you don't, right now.

**wish + past perfect** mirrors the third conditional: a past event you regret, which can't be changed. *I wish I had started this project earlier* means you didn't, and it's too late now.

**wish + would** is only for wanting *someone or something else* to change — never your own habits: *I wish he would stop interrupting* (I want him to change). You can't say *I wish I would stop procrastinating* to mean you want to change your own behavior — for yourself, use plain *wish + past simple*: *I wish I didn't procrastinate so much*, or *I wish I could focus better*.

**would rather** states a preference, with a bare infinitive for your own action and past simple when the preference is about someone else: *I'd rather work from home* (my own action, bare infinitive) vs. *I'd rather you called me before the meeting* (someone else's action, past-simple form, though the meaning is present/future).

**it's time** (+ subject + past simple) says something is overdue, right now — the past form doesn't mean past time here, the same unreal-past trick as the second conditional and *wish*: *It's time we fixed this bug* means we should fix it now, not that we fixed it in the past.

## More examples

- *I wish I had more experience with distributed systems.* (present wish)
- *I wish we had documented this decision at the time.* (past regret)
- *I wish the build would finish faster.* (wanting something external to change)
- *If only I had tested this on staging first.* (emphatic past regret)
- *I'd rather review this tomorrow with fresh eyes.* (my own preference)
- *It's time we automated this deployment.* (overdue, now)`,
    traps: `- **"wish + will" instead of "wish + would"**: ~~I wish he will stop interrupting~~ is wrong — *wish* never takes *will*; use *would* for wanting someone else to change.
- **"wish + would" about yourself**: ~~I wish I would stop procrastinating~~ sounds odd in English — *wish + would* is reserved for other people or things, not your own habits; say *I wish I didn't procrastinate* or *I wish I could stop*.
- **"would rather" with "to"**: ~~I'd rather to work from home~~ — *would rather* takes a bare infinitive, never *to*: *I'd rather work from home.*
- **mistaking "it's time + past simple" for real past time**: *It's time we left* is about right now, not something that already happened — the past form only marks unreality/distance, exactly like the second conditional.
- **using past simple instead of past perfect for a past regret**: ~~I wish I started this earlier~~ should be *I wish I had started this earlier* — a regret about something already finished needs past perfect, matching the third conditional.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identify what each sentence wishes for and when: 1) I wish I had more time today. 2) I wish we had hired a second reviewer last year. 3) I wish this meeting would end. 4) I'd rather you sent me the doc tonight.",
        reference: "1) A present wish (not true now) — wish + past simple. 2) A past regret (didn't happen) — wish + past perfect. 3) Wanting something external to change — wish + would. 4) A preference about someone else's action — would rather + past-simple form.",
        points: ["wish + past simple is about now", "wish + past perfect is a past regret", "wish + would is only for someone/something else changing"],
      },
      {
        kind: "transform",
        prompt: "Fix the errors: 1) I wish I would know more about Kubernetes. 2) I wish I would stop checking my phone so much. 3) I'd rather to finish this tomorrow. 4) I wish we documented the API properly back then.",
        reference: "1) *I wish I knew more about Kubernetes.* (present wish about yourself needs past simple, not would) 2) *I wish I could stop checking my phone so much.* (wish + would never for your own habit) 3) *I'd rather finish this tomorrow.* (no to after would rather) 4) *I wish we had documented the API properly back then.* (past regret needs past perfect)",
        points: ["wish + would never applies to your own habits", "would rather takes a bare infinitive", "a past regret needs wish + past perfect"],
      },
      {
        kind: "produce",
        prompt: "Write one sentence of each: (1) a present wish about your own skills, (2) a past regret about a decision at work, (3) a wish + would about something external that annoys you, (4) a preference using would rather.",
        reference: "For example: (1) *I wish I had more experience with system design.* (2) *I wish we had load-tested this before launch.* (3) *I wish the CI pipeline would run faster.* (4) *I'd rather pair on this than work alone.*",
        points: ["the present wish uses past simple", "the past regret uses past perfect", "wish + would targets something outside yourself"],
      },
      {
        kind: "translate",
        prompt: "Translate into English: «Жалею, что мы не протестировали это на стейджинге. Хотел бы я лучше знать этот фреймворк. Хочу, чтобы эта сборка побыстрее закончилась. Я бы предпочёл закончить это завтра.»",
        reference: "*I wish we had tested this on staging. I wish I knew this framework better. I wish this build would finish faster. I'd rather finish this tomorrow.*",
        points: ["a past regret needs wish + past perfect", "a present wish needs wish + past simple", "would rather takes a bare infinitive, no to"],
      },
      {
        kind: "speak",
        prompt: "In 30–40 seconds, say one thing you wish were different about your current project (present wish), one thing you regret not doing earlier (past regret), and one preference using would rather.",
        reference: "For example: *I wish our test coverage were better — right now too much relies on manual QA. I wish we had set up proper monitoring from day one; we lost a lot of time debugging blind. Given the choice, I'd rather refactor this module before adding new features.*",
        points: ["the present wish uses past simple", "the past regret uses past perfect", "would rather is followed by a bare infinitive"],
      },
    ],
    cards: [
      {
        slug: "en-b2-26-wish-past-simple",
        cardType: "grammar",
        prompt: "Why does «I wish I knew Python better» use past tense if the wish is about right now?",
        shortAnswer: "Wish + past simple is the same unreal-past trick as the second conditional: the past form marks unreality, not past time.",
        answer: "The sentence is entirely about the present — you don't know Python well *now*. English borrows the second conditional's logic: a past-tense verb form, present meaning, to mark something that isn't true.",
        say: "I wish I knew Python better.",
        tags: ["wishes"],
      },
      {
        slug: "en-b2-26-wish-past-perfect",
        cardType: "grammar",
        prompt: "What's the difference between «I wish I knew» and «I wish I had known»?",
        shortAnswer: "*I wish I knew* is a present wish (I don't know now); *I wish I had known* is a past regret (I didn't know then, and it's over).",
        answer: "Same pattern as the conditionals: wish + past simple mirrors the second conditional (present unreal), wish + past perfect mirrors the third (past unreal, unchangeable).",
        say: "I wish I had known about this bug before we shipped.",
        tags: ["wishes"],
      },
      {
        slug: "en-b2-26-wish-would-others",
        cardType: "grammar",
        prompt: "Why can't you say «I wish I would stop procrastinating» to mean you want to change your own habit?",
        shortAnswer: "Wish + would is reserved for wanting someone or something *else* to change — never yourself.",
        answer: "For your own habits, use wish + past simple (*I wish I didn't procrastinate*) or wish + could (*I wish I could focus better*). Wish + would is for external annoyances: *I wish he would answer emails faster.*",
        say: "I wish the build would finish faster.",
        tags: ["wishes"],
      },
      {
        slug: "en-b2-26-would-rather",
        cardType: "grammar",
        prompt: "What's the pattern for would rather, and how does it change for someone else's action?",
        shortAnswer: "A bare infinitive for your own action (*I'd rather work from home*); a past-simple form for someone else's (*I'd rather you called first*), even though the meaning is present or future.",
        answer: "Never add *to* after would rather. The past-simple form for other people's actions is another unreal-past pattern, like wish and the second conditional.",
        say: "I'd rather you sent me the document tonight.",
        tags: ["wishes"],
      },
      {
        slug: "en-b2-26-its-time",
        cardType: "grammar",
        prompt: "Does «It's time we fixed this bug» mean we already fixed it?",
        shortAnswer: "No — it means we should fix it now. The past-simple form after \"it's time\" marks urgency, not past time.",
        answer: "This is the same unreal-past pattern as wish and the second conditional: a past-tense verb form carrying present meaning, used to say something is overdue right now.",
        say: "It's time we automated this deployment.",
        tags: ["wishes"],
      },
    ],
  },
  // ------------------------------------------------------------------ EN-B2-05
  {
    moduleId: "EN-B2-05",
    videos: [
      { id: "CzoxIVPtPgI", title: "Indirect Questions - 6 Minute Grammar", channel: "BBC Learning English" },
      { id: "RpunLrghIjo", title: "Question Tags: The Grammar Gameshow Episode 22", channel: "BBC Learning English" },
      { id: "zNUhMBmPbTU", title: "Question Tags | Easily Speak Like a Native!*", channel: "English with Lucy" },
    ],
    goal: "Ask a clear, polite question in a meeting or an interview, and check you understood.",
    body: `## Direct questions: the word order that inverts

A direct question inverts the subject and the auxiliary: *Have you finished the report?*, *Did she call back?*, *What are you working on?* Russian marks a question mainly by intonation and «ли» — word order barely moves. English moves the auxiliary in front of the subject every time, and adds *do/does/did* when there's no other auxiliary: *You work here* → *Do you work here?*

## Indirect questions: no inversion, and a connector instead of a question word order

Inside a bigger sentence — *Could you tell me…*, *I was wondering…*, *Do you know…* — the embedded question keeps statement word order, not question order, and uses *if/whether* when there's no question word:
*Could you tell me where the meeting is?* (not ~~where is the meeting~~)
*I was wondering if you had time this week.* (not ~~did you have~~)
*Do you know whether the client approved it?*

This is the opposite instinct from Russian, where a reported/embedded question can keep the same order as the direct one more freely.

## Question tags: checking, not really asking

A tag turns a statement into a soft question, usually to confirm something you already believe: positive statement, negative tag (*You've tested this, haven't you?*); negative statement, positive tag (*You haven't deployed yet, have you?*). The auxiliary in the tag matches the main verb's tense.

## Clarifying what you heard

*Sorry, could you say that again? / What do you mean by "blocked"? / So, if I understood correctly, you need this by Friday?* — these let you check understanding without admitting you weren't listening, which matters in a meeting or an interview.

## More examples

- *Why didn't the build pass?* (direct, inverted)
- *Can you explain why the build didn't pass?* (indirect, statement order inside)
- *This is the final version, isn't it?* (tag, checking)
- *Sorry, when exactly do you need this?* (clarifying)`,
    traps: `- **Indirect questions keeping question word order**: ~~Could you tell me where is the meeting?~~ — the embedded clause stays in statement order: *where the meeting is*.
- **Missing *if/whether* when there's no question word**: ~~I don't know did he call~~ → *I don't know if he called.*
- **Tag auxiliary mismatch**: the tag must match the main verb's tense/auxiliary — *You've finished, haven't you?* not ~~didn't you~~.
- **Forgetting *do/does/did* for inversion with no other auxiliary**: ~~You work here?~~ as a real question needs *Do you work here?*
- **Over-direct clarifying questions sounding abrupt**: *What?* is blunter than *Sorry, could you repeat that?* — softer forms matter more in professional contexts than in casual Russian.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Say which is direct, indirect, or a tag, and why: 1) Where do you live? 2) Could you tell me where you live? 3) You live downtown, don't you?",
        reference: "1) Direct — auxiliary inverted before the subject. 2) Indirect — embedded, statement word order, no inversion. 3) Tag — checking an assumption, auxiliary matches the main verb.",
        points: ["direct questions invert the auxiliary", "indirect questions keep statement order", "tags match the main verb's auxiliary and polarity flips"],
      },
      {
        kind: "transform",
        prompt: "Turn into indirect questions starting with \"Could you tell me...\": 1) Where is the server located? 2) Did the client approve the proposal? 3) Why is the build failing?",
        reference: "1) *Could you tell me where the server is located?* 2) *Could you tell me if the client approved the proposal?* 3) *Could you tell me why the build is failing?*",
        points: ["no inversion inside the embedded clause", "if/whether replaces a yes/no question word"],
      },
      {
        kind: "produce",
        prompt: "Write: one direct question you'd ask in a stand-up, one indirect question you'd ask a client politely, and one tag question checking an assumption about your project.",
        reference: "For example: *Did the deploy go through?* / *Could you let me know whether the budget has been approved?* / *We're still on track for Friday, aren't we?*",
        points: ["direct question inverted", "indirect question in statement order", "tag matches the statement's polarity and tense"],
      },
      {
        kind: "translate",
        prompt: "Translate: «Скажите, пожалуйста, когда будет готов отчёт? Вы уже протестировали это, не так ли? Я не знаю, одобрил ли клиент это.»",
        reference: "*Could you tell me when the report will be ready? You've already tested this, haven't you? I don't know if the client approved it.*",
        points: ["embedded question keeps statement order", "tag matches the main verb's tense", "if replaces a missing question word"],
      },
      {
        kind: "speak",
        prompt: "In 30 seconds, ask a colleague (imagined) three questions about a project: one direct, one polite indirect one, and one tag to confirm something.",
        reference: "For example: *When's the deadline? Could you tell me who's reviewing the PR? We're still using the old API, aren't we?*",
        points: ["direct question inverted correctly", "indirect question embedded without inversion", "tag question matches tense and polarity"],
      },
    ],
    cards: [
      {
        slug: "en-b2-05-indirect-order",
        cardType: "grammar",
        prompt: "Why is «Could you tell me where is the meeting?» wrong?",
        shortAnswer: "An indirect question keeps statement word order inside the embedded clause: *where the meeting is*, not *where is the meeting*.",
        answer: "Only the outer question (Could you tell me…) inverts; everything inside it reverts to plain subject-verb order, the opposite of what Russian speakers often expect from a question.",
        say: "Could you tell me where the meeting is?",
        tags: ["questions"],
      },
      {
        slug: "en-b2-05-if-whether",
        cardType: "grammar",
        prompt: "What replaces a missing question word in an indirect yes/no question?",
        shortAnswer: "*if* or *whether*: *I don't know if/whether he called.*",
        answer: "Direct yes/no questions have no question word at all (*Did he call?*); embedding them needs *if* or *whether* to mark that it's still a question.",
        say: "I don't know whether the client approved it.",
        tags: ["questions"],
      },
      {
        slug: "en-b2-05-tag-match",
        cardType: "grammar",
        prompt: "How do you build a question tag correctly?",
        shortAnswer: "Match the main verb's auxiliary and tense, and flip the polarity: positive statement → negative tag, negative statement → positive tag.",
        answer: "*You've tested this, haven't you?* / *You haven't deployed yet, have you?* The tag is really a check, not a real question — the speaker already believes the statement.",
        say: "You've already tested this, haven't you?",
        tags: ["questions"],
      },
      {
        slug: "en-b2-05-do-inversion",
        cardType: "grammar",
        prompt: "Why does «You work here?» need «Do» to become a proper question?",
        shortAnswer: "English questions invert the auxiliary and the subject; with no other auxiliary present, *do/does/did* is inserted to carry that inversion.",
        answer: "*Do you work here?* — *do* appears purely to allow inversion, carrying no meaning of its own, unlike in Russian where word order barely shifts for a question.",
        say: "Do you work here?",
        tags: ["questions"],
      },
      {
        slug: "en-b2-05-clarify",
        cardType: "dialogue",
        prompt: "What's a polite way to ask someone to repeat themselves in a meeting?",
        shortAnswer: "*Sorry, could you say that again?* or *Sorry, what do you mean by that?* — softer than a blunt *What?*",
        answer: "In professional English, softening a clarifying question matters more than in casual Russian speech, where a bare «что?» is common and not considered rude.",
        say: "Sorry, could you say that again?",
        tags: ["questions", "work"],
      },
    ],
  },
  // ------------------------------------------------------------------ EN-B2-06
  {
    moduleId: "EN-B2-06",
    videos: [
      { id: "36wG9pSYu7Q", title: "MODAL VERBS: All you need to know about CAN, COULD, MAY, MIGHT, MUST, SHOULD, SHALL, WILL and WOULD", channel: "English with Lucy" },
      { id: "BT3JbwlpQxU", title: "Modal Verbs | MUST CAN WOULD SHOULD MIGHT WILL COULD SHALL MAY", channel: "English with Lucy" },
      { id: "O-jJPd5ZYo4", title: "Modal Verbs: Have to and Must: The Grammar Gameshow Episode 5", channel: "BBC Learning English" },
    ],
    goal: "Say how necessary, likely or advisable something is.",
    body: `## Four jobs modals do

Russian splits these meanings across separate words and constructions (должен, нужно, наверное, не мог) that don't map one-to-one onto English modals, which is why this group is a frequent source of small but noticeable errors. English groups them by the *kind* of judgment: obligation, advice, possibility, deduction.

| Job | Modal | Example |
|---|---|---|
| **Obligation (external rule)** | have to / must | *You have to submit this by Friday.* (a rule) |
| **Obligation (speaker's own)** | must | *I must call him back today.* (I feel it's necessary) |
| **No obligation** | don't have to | *You don't have to attend; it's optional.* |
| **Prohibition** | mustn't / can't | *You mustn't share this password.* |
| **Advice** | should / ought to | *You should back this up first.* |
| **Possibility** | might / may / could | *This might be the cause.* |
| **Deduction, confident** | must | *The server must be down — nothing's responding.* |
| **Deduction, confident negative (past)** | can't have | *He can't have sent it — it's not in my inbox.* |

**have to vs. must**: *have to* usually points to an external rule or requirement (a policy, a law, a deadline someone else set); *must* more often marks the speaker's own sense of necessity or a strong recommendation. Both work for rules, but in British English *have to* is the more neutral default for an outside rule.

**mustn't vs. don't have to**: these are opposite meanings that look similar — *mustn't* is prohibition (you may not), *don't have to* is absence of obligation (you may, but it's not required). Confusing them reverses the meaning entirely.

**must vs. can't have (deduction)**: for a confident guess about the past, *must have + past participle* for "I'm sure it happened," *can't have + past participle* for "I'm sure it didn't."
*She must have left already — her desk is empty.*
*He can't have read the email — he's asking the same question again.*

## More examples

- *You don't have to come in on Saturday.* (not required)
- *You mustn't commit directly to main.* (prohibited)
- *This could be a caching issue.* (possibility)
- *They must have deployed overnight — the version number changed.* (confident deduction)`,
    traps: `- **mustn't confused with don't have to**: these mean opposite things — check which one the sentence actually needs.
- **must have for a negative deduction**: ~~He must not have sent it~~ sounds odd for "I'm sure he didn't" — use *can't have* instead: *He can't have sent it.*
- **have to with modal "to" doubled**: ~~I have to to finish this~~ — only one *to*.
- **should for strong obligation**: *should* is advice, not a rule — don't use it where *must/have to* is meant (a legal or contractual requirement).
- **might/may/could with past participle for a weak guess**: for an uncertain past guess, it's *might have / could have + past participle*, not plain past: ~~might sent~~ → *might have sent*.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Name the job each modal does: 1) You have to badge in before 9. 2) You don't have to attend the optional session. 3) This must be a config issue. 4) She can't have seen my message — she'd have replied.",
        reference: "1) Obligation (external rule). 2) Absence of obligation. 3) Confident deduction (present). 4) Confident negative deduction (past).",
        points: ["have to marks an external rule", "don't have to marks absence of obligation, not prohibition", "must/can't have mark confident deductions"],
      },
      {
        kind: "transform",
        prompt: "Fix: 1) You don't have to share your password with anyone (meaning: it's forbidden). 2) He must not have finished the report (meaning: I'm sure he didn't). 3) This could being a timeout.",
        reference: "1) *You mustn't share your password with anyone.* (prohibition, not absence of obligation) 2) *He can't have finished the report.* (confident negative deduction) 3) *This could be a timeout.*",
        points: ["mustn't for prohibition, not don't have to", "can't have for a confident negative past deduction", "could + bare infinitive, not -ing"],
      },
      {
        kind: "produce",
        prompt: "Write one sentence each: an external rule at your job (have to), something forbidden (mustn't), a possibility about a current bug (might/could), and a confident deduction about something that already happened (must have).",
        reference: "For example: *We have to get code review before merging. You mustn't push directly to main. This might be a race condition. The deploy must have failed — the version didn't change.*",
        points: ["have to for an external rule", "mustn't for prohibition", "must have for a confident past deduction"],
      },
      {
        kind: "translate",
        prompt: "Translate: «Ты не обязан приходить в субботу. Тебе нельзя делиться этим паролем. Наверное, это ошибка конфигурации. Он, наверное, не видел моё сообщение.»",
        reference: "*You don't have to come in on Saturday. You mustn't share this password. This must be a config error. He can't have seen my message.*",
        points: ["don't have to for absence of obligation", "mustn't for prohibition", "can't have for a confident negative deduction"],
      },
      {
        kind: "speak",
        prompt: "In 30 seconds, describe one rule at your workplace (have to/mustn't), one thing you'd advise a new hire (should), and a confident guess about why something broke (must have / can't have).",
        reference: "For example: *You have to get sign-off before deploying to prod. You mustn't skip the staging environment. New hires should read the onboarding doc first. The outage must have started with the config push — nothing else changed.*",
        points: ["have to/mustn't for rules", "should for advice", "must have for a confident deduction"],
      },
    ],
    cards: [
      {
        slug: "en-b2-06-must-vs-have-to",
        cardType: "grammar",
        prompt: "What's the usual difference between «must» and «have to»?",
        shortAnswer: "*have to* usually points to an external rule; *must* more often marks the speaker's own sense of necessity.",
        answer: "Both can describe obligation, but the source differs by default: *have to* for a policy or deadline someone else set, *must* for a feeling of personal necessity or a strong recommendation.",
        say: "You have to submit this by Friday. I must call him back today.",
        tags: ["modals"],
      },
      {
        slug: "en-b2-06-mustnt-vs-dont-have-to",
        cardType: "grammar",
        prompt: "Why are «you mustn't» and «you don't have to» opposite in meaning?",
        shortAnswer: "*mustn't* = prohibited (you may not); *don't have to* = not required (you may, but it's optional).",
        answer: "They're easy to confuse because both contain a negative modal verb, but they answer different questions: is it forbidden, or is it just not mandatory.",
        say: "You mustn't share this password. You don't have to attend the optional session.",
        tags: ["modals"],
      },
      {
        slug: "en-b2-06-deduction-must",
        cardType: "grammar",
        prompt: "How do you make a confident guess about the present with a modal?",
        shortAnswer: "*must* + bare infinitive: *The server must be down.*",
        answer: "This is deduction, not obligation — the speaker is reasoning from evidence (nothing is responding) to a confident conclusion, not stating a rule.",
        say: "The server must be down — nothing's responding.",
        tags: ["modals"],
      },
      {
        slug: "en-b2-06-cant-have",
        cardType: "grammar",
        prompt: "How do you make a confident negative guess about the past?",
        shortAnswer: "*can't have* + past participle: *He can't have sent it.*",
        answer: "*must have* is the positive counterpart for the past (*He must have sent it already*); *can't have* is reserved for a confident \"I'm sure this didn't happen,\" never *must not have*.",
        say: "He can't have sent it — it's not in my inbox.",
        tags: ["modals"],
      },
      {
        slug: "en-b2-06-should-advice",
        cardType: "grammar",
        prompt: "What does «should» add that «must» doesn't?",
        shortAnswer: "Advice, not obligation — a recommendation the listener can reasonably ignore.",
        answer: "*You should back this up first* suggests a good idea; *You must back this up first* states a requirement. Using *should* for an actual rule understates it.",
        say: "You should back this up before you deploy.",
        tags: ["modals"],
      },
    ],
  },
  // ------------------------------------------------------------------ EN-B2-07
  {
    moduleId: "EN-B2-07",
    videos: [
      { id: "38QqDrckyxM", title: "How to use the active and passive voice - 6 Minute Grammar", channel: "BBC Learning English" },
      { id: "HHLfkHkUc14", title: "Neil's difficult summer job in Canada 🫛 | Practise your listening with Real Easy English", channel: "BBC Learning English" },
      { id: "owzPL9jaSU8", title: "What English people SAY vs What English people MEAN! | Passive Aggressive Business English!", channel: "English with Lucy" },
    ],
    goal: "Describe what a system does and what was done, without a person as subject.",
    body: `## The passive: moving the focus off who did it

Russian has a passive too (возвратные глаголы, страдательные причастия), but English uses it far more often in technical and formal writing, precisely because it lets you describe a process without naming an agent — useful when the agent is unknown, obvious, or simply not the point.

Form: **be + past participle**. *The job is retried automatically.* (present passive) *The certificate was renewed last week.* (past passive) *The data will be archived.* (future passive)

Keep the agent only when it matters, with *by*: *The request was rejected by the rate limiter* — otherwise drop it: *The request was rejected.*

## The causative: you didn't do it, you arranged for it

The causative (*have/get something done*) says someone else performed the action *for* you, which you arranged: *I had the certificate renewed.* (someone renewed it, at my request) This is different from the simple passive — it keeps a hint of agency (you caused it) while still not naming who actually did the work.

Form: **have/get + object + past participle**. *We had the server migrated last month.* *I need to get this reviewed before merging.* *They had the pipeline rebuilt from scratch.*

## Choosing active, passive, or causative

- **Active**, when the agent matters and is the point: *The on-call engineer fixed the outage.*
- **Passive**, when the process matters more than who did it: *The outage was fixed within 20 minutes.*
- **Causative**, when you arranged for someone else to do it: *We had the outage investigated by the vendor.*

## More examples

- *The job is retried up to three times before it fails.*
- *The database was migrated over the weekend.*
- *We had the whole pipeline audited by an external team.*
- *This feature will be deprecated next quarter.*`,
    traps: `- **Passive without "be"**: ~~The job retried automatically~~ is missing the auxiliary — needs *is retried*.
- **Causative confused with plain passive**: *I had it fixed* (you arranged it) vs. *It was fixed* (just states the fact, no hint of who arranged it) — pick based on whether arranging matters.
- **Wrong participle after have/get**: the object takes a *past* participle, not a bare infinitive — ~~I had him fix it~~ changes meaning (that's a different causative, with a person as the agent, not get/have + thing done); for *get something done*, keep the past participle: *I got it fixed*, not *I got it fix*.
- **Overusing "by + agent" when it's not needed**: naming an obvious or irrelevant agent clutters a sentence — *The ticket was closed (by me)* usually drops the agent.
- **Active overused in technical writing where passive fits the convention**: documentation and bug reports in English lean passive more than Russian technical writing does — *the function is called*, not always *we call the function*.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identify active, passive, or causative, and why: 1) The autoscaler adds instances under load. 2) Instances are added automatically under load. 3) We had the whole system load-tested before launch.",
        reference: "1) Active — the autoscaler is the agent and the point. 2) Passive — the process matters, agent dropped as obvious/unimportant. 3) Causative — someone else did the testing, arranged by \"we\".",
        points: ["active names the agent as the focus", "passive drops the agent when it doesn't matter", "causative marks that you arranged the action, not performed it"],
      },
      {
        kind: "transform",
        prompt: "Rewrite as passive, dropping the agent where it's not needed: 1) Someone deploys the code every night. 2) The team fixed the bug yesterday. 3) They will archive the old logs next month.",
        reference: "1) *The code is deployed every night.* 2) *The bug was fixed yesterday.* 3) *The old logs will be archived next month.*",
        points: ["be + past participle in the right tense", "the agent is dropped when it's not the point"],
      },
      {
        kind: "produce",
        prompt: "Write: a present passive sentence about something your system does automatically, a past passive about something that was fixed or changed recently, and a causative sentence about something you arranged for someone else to do.",
        reference: "For example: *Failed jobs are retried up to three times. The authentication bug was patched last week. We had the database migrated by the infrastructure team.*",
        points: ["present passive uses is/are + past participle", "past passive uses was/were + past participle", "causative uses have/get + object + past participle"],
      },
      {
        kind: "translate",
        prompt: "Translate: «Запрос отклоняется, если токен устарел. Сертификат был обновлён на прошлой неделе. Мы попросили внешнюю команду провести аудит системы.»",
        reference: "*The request is rejected if the token has expired. The certificate was renewed last week. We had the system audited by an external team.*",
        points: ["present passive for a general rule", "past passive for a completed past event", "causative for arranging someone else's work"],
      },
      {
        kind: "speak",
        prompt: "In 30 seconds, describe how a system you work with handles errors (passive), and one thing you had someone else do for you recently (causative).",
        reference: "For example: *Errors are logged and retried automatically; if they fail three times, an alert is sent to the on-call engineer. I had the staging environment rebuilt last week after it got corrupted.*",
        points: ["passive used naturally for a system's behavior", "causative correctly marks arranged, not performed, action"],
      },
    ],
    cards: [
      {
        slug: "en-b2-07-passive-form",
        cardType: "grammar",
        prompt: "What's the form of the English passive, and when do you keep the agent?",
        shortAnswer: "be + past participle; keep the agent with *by* only when it matters, otherwise drop it.",
        answer: "*The request was rejected by the rate limiter* names the agent because it explains why; *The request was rejected* alone is enough when the cause isn't the point.",
        say: "The job is retried automatically if it fails.",
        tags: ["passive"],
      },
      {
        slug: "en-b2-07-causative-form",
        cardType: "grammar",
        prompt: "What does the causative (have/get something done) add that the plain passive doesn't?",
        shortAnswer: "It marks that you arranged for someone else to do it, not just that it was done.",
        answer: "*I had the certificate renewed* keeps a trace of your own agency (you caused it to happen) while still not naming who did the actual work — useful for describing delegated or outsourced work.",
        say: "We had the pipeline rebuilt from scratch.",
        tags: ["passive", "causative"],
      },
      {
        slug: "en-b2-07-active-vs-passive-choice",
        cardType: "grammar",
        prompt: "When should you choose active over passive in technical writing?",
        shortAnswer: "When the agent is the point of the sentence — otherwise passive is usually the more natural, convention-following choice.",
        answer: "English technical writing leans passive more than Russian does for describing what a system does, specifically to keep the focus on the process rather than on who or what triggers it.",
        say: "The on-call engineer fixed the outage within 20 minutes.",
        tags: ["passive"],
      },
      {
        slug: "en-b2-07-get-something-done",
        cardType: "grammar",
        prompt: "What's the participle form after «get» in the causative?",
        shortAnswer: "A past participle: *I got it fixed*, not *I got it fix*.",
        answer: "*get + object + past participle* works the same way as *have + object + past participle*, just slightly more informal — both keep the past participle, never a bare or to-infinitive.",
        say: "I need to get this reviewed before merging.",
        tags: ["causative"],
      },
      {
        slug: "en-b2-07-dropping-agent",
        cardType: "grammar",
        prompt: "Why would you drop «by the team» from «The bug was fixed by the team»?",
        shortAnswer: "Because the agent isn't the point — just say *The bug was fixed* unless naming who did it adds something.",
        answer: "Over-naming an obvious or unimportant agent clutters a sentence; the passive's whole advantage is being able to describe the process without that detail.",
        say: "The bug was fixed before the next release.",
        tags: ["passive"],
      },
    ],
  },

  // ------------------------------------------------------------------ EN-B2-08
  {
    moduleId: "EN-B2-08",
    videos: [
      { id: "1iC_rULeuZc", title: "Defining relative clauses - 6 Minute Grammar", channel: "BBC Learning English" },
      { id: "ppyws3GdZ2E", title: "GRAMMAR: Using defining and non-defining relative clauses", channel: "BBC Learning English" },
      { id: "Kmxd_nej-wk", title: "WHO | WHOM | WHOSE | WHO'S - Important English Grammar Lesson!", channel: "English with Lucy" },
    ],
    goal: "Join ideas into longer sentences that stay clear.",
    body: `## Relative clauses: attaching extra information to a noun

A relative clause adds information about a noun without starting a new sentence: *The engineer who fixed the bug is on leave.* Russian uses «который» the same way, which maps fairly directly onto *who/which/that*, but English splits the choice by what the noun is and whether the information is essential.

| Pronoun | Refers to | Example |
|---|---|---|
| **who** | people | *The reviewer who approved it left the company.* |
| **which** | things | *The service which handles payments is down.* |
| **that** | people or things, defining clauses only | *The bug that broke production is fixed.* |
| **whose** | possession | *The engineer whose PR caused this is fixing it now.* |

**Defining vs. non-defining**: a defining clause identifies *which one* you mean (no commas, *that* allowed); a non-defining clause adds extra, droppable detail about something already identified (commas required, *that* not allowed).
*The engineer who wrote this left the team.* (defining — tells you which engineer)
*The engineer, who joined us last year, wrote this.* (non-defining — extra detail, the engineer is already known)

## Linking contrast: although, whereas, despite, however

- **although/though** + clause: *Although the fix was simple, it took hours to deploy.*
- **despite/in spite of** + noun or gerund (not a full clause): *Despite the delay, we shipped on time.* / *Despite being delayed, we shipped on time.*
- **whereas** contrasts two facts evenly: *The old system was synchronous, whereas the new one is event-driven.*
- **however** starts a new sentence (or follows a semicolon), not a clause joiner like *although*: *The fix worked. However, it introduced a new bug.*

## More examples

- *The API that we built last year is being deprecated.*
- *Despite the extra testing, the bug slipped through.*
- *The frontend team ships daily, whereas the backend team ships weekly.*
- *The migration succeeded; however, performance dropped slightly.*`,
    traps: `- ***that* in a non-defining clause**: ~~The engineer, that joined last year,…~~ is wrong — non-defining clauses need *who/which*, never *that*.
- **despite + full clause**: ~~Despite we were delayed~~ — *despite* takes a noun or gerund, not a clause: *despite the delay* / *despite being delayed*. For a full clause, use *although*.
- **however joining two clauses like although**: ~~The fix worked, however it caused a bug~~ reads as a run-on — *however* starts its own sentence or follows a semicolon: *The fix worked; however, it caused a bug.*
- **missing commas around a non-defining clause**: dropping the commas can make a non-defining clause look defining and change the meaning.
- **whose misused for things**: *whose* works for both people and things in English (*the service whose logs are missing*), unlike in Russian where this feels unnatural — don't avoid it for inanimate nouns.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Say whether each relative clause is defining or non-defining, and why: 1) The engineer who wrote this left the team. 2) The engineer, who joined last year, wrote this. 3) The bug that broke production is fixed.",
        reference: "1) Defining — identifies which engineer, no commas. 2) Non-defining — extra detail, commas required, engineer already identified. 3) Defining — identifies which bug.",
        points: ["defining clauses identify which one, no commas", "non-defining clauses add extra detail, commas required", "that is only for defining clauses"],
      },
      {
        kind: "transform",
        prompt: "Fix: 1) Despite we tested it carefully, a bug slipped through. 2) The fix worked, however it caused a regression. 3) The lead developer, that built this, is on leave.",
        reference: "1) *Despite testing it carefully, a bug slipped through.* (or *Although we tested it carefully*) 2) *The fix worked; however, it caused a regression.* 3) *The lead developer, who built this, is on leave.*",
        points: ["despite takes a gerund or noun, not a clause", "however starts its own clause after a semicolon or full stop", "who, not that, in a non-defining clause"],
      },
      {
        kind: "produce",
        prompt: "Write: a defining relative clause about a tool you use, a non-defining one about a colleague, and a contrast sentence using whereas.",
        reference: "For example: *The tool that we use for monitoring is open source. My manager, who used to be a backend engineer, reviews all our architecture docs. The old pipeline ran nightly, whereas the new one runs on every commit.*",
        points: ["defining clause with no commas", "non-defining clause with commas", "whereas contrasts two parallel facts"],
      },
      {
        kind: "translate",
        prompt: "Translate: «Инженер, который написал этот сервис, уже уволился. Несмотря на задержку, мы выпустили релиз вовремя. Старая система была синхронной, тогда как новая — событийная.»",
        reference: "*The engineer who wrote this service has already left. Despite the delay, we shipped the release on time. The old system was synchronous, whereas the new one is event-driven.*",
        points: ["who for a defining clause about a person", "despite + noun, not a clause", "whereas for an even contrast"],
      },
      {
        kind: "speak",
        prompt: "In 30 seconds, describe a project using one defining relative clause, one contrast with although or despite, and one with whereas.",
        reference: "For example: *The service that handles notifications is the one I maintain. Although it's old, it's very stable. The notification service is synchronous, whereas the new events service is async.*",
        points: ["defining clause used correctly", "although/despite used with the right structure", "whereas for a balanced contrast"],
      },
    ],
    cards: [
      {
        slug: "en-b2-08-defining-vs-nondefining",
        cardType: "grammar",
        prompt: "What's the difference between «The engineer who wrote this left» and «The engineer, who wrote this, left»?",
        shortAnswer: "The first identifies which engineer (defining, no commas); the second adds extra detail about an already-known engineer (non-defining, commas required).",
        answer: "This distinction barely exists in spoken Russian, which is why it's easy to miss — in English, dropping or adding the commas changes what the sentence is actually claiming.",
        say: "The engineer who wrote this left the company.",
        tags: ["relative-clauses"],
      },
      {
        slug: "en-b2-08-that-restriction",
        cardType: "grammar",
        prompt: "Why can't you use «that» in a non-defining relative clause?",
        shortAnswer: "English reserves *that* for defining clauses only — a non-defining clause always needs *who* or *which*.",
        answer: "*The engineer, who joined last year, wrote this* is correct; *The engineer, that joined last year, wrote this* is not — a small but noticeable error for a Russian speaker generalizing «который» too broadly.",
        say: "My manager, who used to be a backend engineer, reviews our architecture docs.",
        tags: ["relative-clauses"],
      },
      {
        slug: "en-b2-08-despite-vs-although",
        cardType: "grammar",
        prompt: "What's the structural difference between «despite» and «although»?",
        shortAnswer: "*despite* takes a noun or gerund (*despite the delay*, *despite being delayed*); *although* takes a full clause (*although we were delayed*).",
        answer: "Mixing them up is one of the most common linking errors: *despite we were delayed* is not valid English, even though it feels parallel to *although we were delayed*.",
        say: "Despite the delay, we shipped on time.",
        tags: ["linking"],
      },
      {
        slug: "en-b2-08-however-punctuation",
        cardType: "grammar",
        prompt: "Why is «The fix worked, however it caused a bug» a punctuation error?",
        shortAnswer: "*however* doesn't join two clauses like *although* does — it needs a semicolon or full stop before it: *The fix worked; however, it caused a bug.*",
        answer: "This is a very common run-on error for learners who treat *however* as a direct substitute for *but* or *although* — it behaves more like a separate sentence's adverb.",
        say: "The migration succeeded; however, performance dropped slightly.",
        tags: ["linking"],
      },
      {
        slug: "en-b2-08-whereas",
        cardType: "grammar",
        prompt: "What kind of contrast does «whereas» introduce?",
        shortAnswer: "An even, parallel contrast between two facts — neither side is framed as surprising.",
        answer: "Unlike *although* or *despite*, which frame one side as unexpected given the other, *whereas* just lays two facts side by side for comparison.",
        say: "The frontend team ships daily, whereas the backend team ships weekly.",
        tags: ["linking"],
      },
    ],
  },
  // ------------------------------------------------------------------ EN-B2-30
  {
    moduleId: "EN-B2-30",
    videos: [
      { id: "bpYTihB4bqc", title: "Relative Clauses: The Grammar Gameshow Episode 11", channel: "BBC Learning English" },
      { id: "H8E5EF0IEN0", title: "How to use participle clauses - improve your grammar with English Masterclass from the BBC", channel: "BBC Learning English" },
      { id: "0gRJXeK0UIc", title: "Grammar for IELTS Writing Task 2: Adding a Clause", channel: "IELTS Liz" },
    ],
    goal: "Write compact sentences with participle clauses.",
    body: `## Reducing a clause to a participle

A participle clause compresses a full clause into a shorter phrase, by dropping the subject and conjunction and turning the verb into a participle. This is far more common in English writing than in Russian, where a full clause or a participle construction with a different, less flexible form is more usual.

**-ing (present participle)** for an active, ongoing or simultaneous action:
*Having deployed the fix, we monitored the dashboards.* (= After we had deployed the fix, …)
*The service running on port 8080 handles auth.* (= The service that runs on port 8080…)
*Checking the logs, I noticed the timeout error.* (= While I was checking the logs, …)

**-ed / past participle** for a passive meaning:
*Deployed last night, the fix is already live.* (= The fix, which was deployed last night, …)
*Written in Go, the service handles high concurrency well.* (= The service, which is written in Go, …)

**Having + past participle** for a completed action before another one, replacing a perfect-tense clause:
*Having reviewed the PR twice, she approved it.* (= After she had reviewed the PR twice, …)

## When to use one

Reduce a relative clause (which/that + be + participle) to a participle phrase when the subject is the same and the meaning stays clear — this is the main case in technical writing, describing a thing by what it does or what was done to it:
*The job that runs every night* → *The job running every night*
*The data that was collected last month* → *The data collected last month*

## More examples

- *Having fixed the bug, the engineer closed the ticket.*
- *The function returning null causes the crash.*
- *Built on top of Postgres, the new service scales better.*
- *Noticing the spike, the on-call engineer paged the team.*`,
    traps: `- **Different subjects between the main clause and the participle clause**: ~~Checking the logs, the error appeared~~ is a dangling participle — *the error* didn't check the logs, *I* did; keep the subject consistent, or don't reduce the clause.
- **-ing used for a passive meaning**: ~~The fix deploying last night is live~~ should be *the fix deployed last night* (past participle, passive) — *deploying* implies it's still in progress.
- **Missing "having" for a completed prior action**: a bare past participle alone (*Reviewed the PR, she approved it*) isn't standard for a completed action by the same subject — use *Having reviewed the PR, she approved it.*
- **Overusing participle clauses in speech**: these read naturally in writing but can sound stiff and overly formal in casual spoken English — plain clauses with *after/while/because* are often more natural when speaking.
- **Reducing a clause with a different subject into an ambiguous participle**: if the reduction makes it unclear who's doing what, keep the full clause instead.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identify the participle type and what full clause it replaces: 1) Having fixed the bug, the engineer closed the ticket. 2) The service running on port 8080 handles auth. 3) Deployed last night, the fix is already live.",
        reference: "1) Having + past participle, completed prior action — \"After the engineer had fixed the bug.\" 2) -ing, active ongoing — \"The service that runs on port 8080.\" 3) past participle, passive — \"The fix, which was deployed last night.\"",
        points: ["having + past participle for a completed prior action", "-ing for active/ongoing meaning", "past participle for passive meaning"],
      },
      {
        kind: "transform",
        prompt: "Reduce to a participle clause: 1) The job that runs every night backs up the database. 2) The data that was collected last month needs cleaning. 3) After she had reviewed the code twice, she approved it.",
        reference: "1) *The job running every night backs up the database.* 2) *The data collected last month needs cleaning.* 3) *Having reviewed the code twice, she approved it.*",
        points: ["which/that + verb reduces to a participle with the same subject", "passive meaning takes the past participle", "a completed prior action takes having + past participle"],
      },
      {
        kind: "produce",
        prompt: "Write: an -ing participle clause describing something your system does, a past-participle clause describing something that was done to it, and a having + past participle clause about something you completed before another action.",
        reference: "For example: *The function returning the wrong status code causes the retry loop. Built last year, the service is already outdated. Having tested the fix locally, I pushed it to staging.*",
        points: ["-ing clause for active/ongoing meaning", "past participle for passive meaning", "having + past participle for a completed prior action"],
      },
      {
        kind: "translate",
        prompt: "Translate, using a participle clause where natural: «Исправив баг, инженер закрыл тикет. Сервис, работающий на порту 8080, обрабатывает авторизацию. Написанный на Go, этот сервис хорошо масштабируется.»",
        reference: "*Having fixed the bug, the engineer closed the ticket. The service running on port 8080 handles authorization. Written in Go, this service scales well.*",
        points: ["having + past participle for a completed action", "-ing for an ongoing/defining description", "past participle for a passive description"],
      },
      {
        kind: "speak",
        prompt: "In 30 seconds, describe a recent task using one having + past participle clause and one -ing participle clause.",
        reference: "For example: *Having finished the migration last week, I spent this week monitoring performance. The service handling authentication needed a small config change.*",
        points: ["having + past participle used correctly for sequence", "-ing clause attached to the right noun, same subject"],
      },
    ],
    cards: [
      {
        slug: "en-b2-30-having-past-participle",
        cardType: "grammar",
        prompt: "What does «Having deployed the fix, we monitored the dashboards» replace?",
        shortAnswer: "A full clause with the past perfect: *After we had deployed the fix, we monitored the dashboards.*",
        answer: "This pattern compresses a completed-before-another-action sequence into a short opening phrase — very common in English narrative and technical writing, less so in Russian.",
        say: "Having reviewed the PR twice, she approved it.",
        tags: ["participle-clauses"],
      },
      {
        slug: "en-b2-30-ing-active",
        cardType: "grammar",
        prompt: "What does «the service running on port 8080» mean, and what full clause does it stand for?",
        shortAnswer: "An active, defining description — \"the service that runs on port 8080.\"",
        answer: "The -ing form here isn't about an ongoing action in time; it's reducing a relative clause (which/that + verb) to a shorter phrase, keeping the active meaning.",
        say: "The service running on port 8080 handles authentication.",
        tags: ["participle-clauses"],
      },
      {
        slug: "en-b2-30-past-participle-passive",
        cardType: "grammar",
        prompt: "Why is «Written in Go, the service handles concurrency well» correct, but «Writing in Go…» would change the meaning?",
        shortAnswer: "The past participle marks a passive meaning (the service *was written*); the -ing form would wrongly imply an active, ongoing action.",
        answer: "Choosing the right participle form hinges on whether the noun does the action or has it done to it — here, the service didn't write itself, so it needs the past participle.",
        say: "Written in Go, the service handles high concurrency well.",
        tags: ["participle-clauses"],
      },
      {
        slug: "en-b2-30-dangling-participle",
        cardType: "grammar",
        prompt: "What's wrong with «Checking the logs, the error appeared»?",
        shortAnswer: "It's a dangling participle — the error didn't check the logs, so the subject of the participle clause doesn't match the main clause's subject.",
        answer: "Fix it by matching the subjects: *Checking the logs, I noticed the error* (I checked, I noticed) — or by not reducing the clause at all.",
        say: "Checking the logs, I noticed the timeout error.",
        tags: ["participle-clauses"],
      },
      {
        slug: "en-b2-30-when-to-reduce",
        cardType: "grammar",
        prompt: "When should you reduce a relative clause to a participle phrase?",
        shortAnswer: "When the subject stays the same and the meaning remains clear — common for describing a thing by what it does or what was done to it.",
        answer: "*The job that runs every night* → *The job running every night* works because the reduction doesn't lose or confuse any meaning; if it would, keep the full clause.",
        say: "The data collected last month needs cleaning.",
        tags: ["participle-clauses"],
      },
    ],
  },
  // ------------------------------------------------------------------ EN-B2-09
  {
    moduleId: "EN-B2-09",
    videos: [
      { id: "LfDWCcbIjDg", title: "Gerund or infinitive? Ask BBC Learning English", channel: "BBC Learning English" },
      { id: "nngxmfuIoeU", title: "❓ Preposition 'to' + '-ing' or 'infinitive'? - Improve your English with Learners' Questions", channel: "BBC Learning English" },
      { id: "1VaoDZpzWTw", title: "GERUND (-ing) or INFINITIVE (to) - When & How to Use them! (+ Free PDF & Quiz)", channel: "English with Lucy" },
    ],
    goal: "Pick the verb pattern and the preposition that follow a word.",
    body: `## Gerund or infinitive: the verb decides

Some English verbs take a gerund (*-ing*) after them, some take a *to*-infinitive, and a handful take either with a meaning change. Russian doesn't force this choice the same way — an infinitive after a verb is the default — so this is a pure memorization point, not something logic alone will solve.

| Pattern | Example verbs | Example |
|---|---|---|
| **verb + gerund** | enjoy, avoid, suggest, consider, finish, keep, mind | *I enjoy debugging tricky issues.* |
| **verb + to-infinitive** | want, decide, agree, promise, manage, afford, refuse | *We decided to refactor the module.* |
| **verb + either, different meaning** | stop, remember, try, regret | *Stop checking your phone* (stop the habit) vs. *Stop to check your phone* (pause in order to check) |

**remember/forget + gerund vs. infinitive**: *I remember deploying this* (I have a memory of doing it, past action) vs. *I remembered to deploy this* (I didn't forget the task, future-oriented obligation).

**try + gerund vs. infinitive**: *Try restarting the service* (as an experiment, to see if it helps) vs. *Try to restart the service* (make an effort, which might fail).

## Dependent prepositions: the preposition a word requires

Many adjectives and verbs come with a fixed preposition that doesn't always match Russian's equivalent construction: *responsible for* (not ~~responsible of~~), *depend on* (not ~~depend of~~ or ~~depend from~~), *good at*, *interested in*, *used to doing* (not *used to do*, when *used to* means "accustomed to" rather than the past-habit form).

- *She's responsible for the deployment pipeline.*
- *This depends on how much traffic we get.*
- *He's good at debugging race conditions.*
- *I'm used to working late during a release.* (accustomed to, + gerund — different from "I used to work late," a past habit)

## More examples

- *We're considering migrating to a new provider.*
- *She managed to fix it before the deadline.*
- *I'm interested in learning more about distributed systems.*
- *The outcome depends on how the test goes.*`,
    traps: `- **to-infinitive after a gerund-only verb**: ~~I enjoy to debug~~ → *I enjoy debugging.*
- **gerund after a to-infinitive-only verb**: ~~We decided refactoring~~ → *We decided to refactor.*
- **remember/stop/try confused between gerund and infinitive meanings**: these change meaning depending on the pattern — check which sense is intended.
- **"used to" confused between past habit and accustomed-to**: *I used to work late* (past habit, + bare infinitive) vs. *I'm used to working late* (accustomed to now, + gerund) — different structures, different meanings.
- **wrong preposition on a fixed phrase**: *responsible for*, *depend on*, *interested in* — these need memorizing individually; a direct translation from Russian's preposition often picks the wrong one.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Say which pattern each verb takes, and the meaning if it changes: 1) I enjoy ___ (debug) tricky bugs. 2) We decided ___ (migrate) to a new provider. 3) Remember ___ (send) the report tomorrow. 4) He's responsible ___ the pipeline.",
        reference: "1) *enjoy debugging* (gerund only). 2) *decided to migrate* (to-infinitive only). 3) *Remember to send* (future obligation — don't forget to do it). 4) *responsible for* the pipeline (fixed preposition).",
        points: ["enjoy takes a gerund", "decide takes a to-infinitive", "remember + to-infinitive is a future obligation", "responsible is followed by for"],
      },
      {
        kind: "transform",
        prompt: "Fix: 1) I enjoy to read documentation. 2) We decided migrating to Postgres. 3) This feature depends of the config flag. 4) I'm used to work late during releases.",
        reference: "1) *I enjoy reading documentation.* 2) *We decided to migrate to Postgres.* 3) *This feature depends on the config flag.* 4) *I'm used to working late during releases.*",
        points: ["enjoy + gerund, decide + to-infinitive", "depend on, not depend of", "used to + gerund for \"accustomed to\""],
      },
      {
        kind: "produce",
        prompt: "Write four sentences using: enjoy + gerund, manage + to-infinitive, responsible for, and interested in.",
        reference: "For example: *I enjoy pairing on hard problems. She managed to fix the leak before the demo. He's responsible for the on-call rotation. I'm interested in learning Rust.*",
        points: ["gerund correctly after enjoy", "to-infinitive correctly after manage", "the fixed prepositions for and in used correctly"],
      },
      {
        kind: "translate",
        prompt: "Translate: «Мне нравится решать сложные задачи. Мы решили переписать этот модуль. Это зависит от того, сколько у нас времени. Я отвечаю за эту систему.»",
        reference: "*I enjoy solving hard problems. We decided to rewrite this module. It depends on how much time we have. I'm responsible for this system.*",
        points: ["enjoy + gerund", "decide + to-infinitive", "depend on, responsible for"],
      },
      {
        kind: "speak",
        prompt: "In 30 seconds, describe what you enjoy doing at work, something you decided to do recently, and what you're responsible for.",
        reference: "For example: *I enjoy debugging tricky production issues. We decided to split the monolith into smaller services. I'm responsible for the CI pipeline and most of the backend.*",
        points: ["gerund after enjoy", "to-infinitive after decide", "the fixed preposition for after responsible"],
      },
    ],
    cards: [
      {
        slug: "en-b2-09-gerund-verbs",
        cardType: "grammar",
        prompt: "Which pattern follows «enjoy», and what's a common error?",
        shortAnswer: "A gerund: *I enjoy debugging.* The common error is adding a to-infinitive instead: ~~I enjoy to debug~~.",
        answer: "Other common gerund-only verbs: avoid, suggest, consider, finish, keep, mind. There's no logical rule for which verbs take which pattern — it has to be learned per verb.",
        say: "I enjoy debugging tricky issues.",
        tags: ["verb-patterns"],
      },
      {
        slug: "en-b2-09-infinitive-verbs",
        cardType: "grammar",
        prompt: "Which pattern follows «decide», «manage», «agree»?",
        shortAnswer: "A to-infinitive: *decided to migrate, managed to fix it, agreed to help.*",
        answer: "These verbs describe a decision, achievement, or commitment aimed at a future action, which the to-infinitive naturally expresses.",
        say: "We decided to refactor the module.",
        tags: ["verb-patterns"],
      },
      {
        slug: "en-b2-09-remember-meaning-change",
        cardType: "grammar",
        prompt: "What's the difference between «I remember deploying this» and «I remembered to deploy this»?",
        shortAnswer: "Gerund = a memory of a past action (I recall doing it). To-infinitive = didn't forget the task (future-oriented obligation met).",
        answer: "Several verbs (remember, stop, try) change meaning entirely depending on the pattern — this is one of the more subtle B2 points, since both sentences are grammatically fine but mean different things.",
        say: "I remembered to deploy this before the weekend.",
        tags: ["verb-patterns"],
      },
      {
        slug: "en-b2-09-used-to-doing",
        cardType: "grammar",
        prompt: "What's the difference between «I used to work late» and «I'm used to working late»?",
        shortAnswer: "The first is a past habit (+ bare infinitive, no longer true); the second means accustomed to now (+ gerund, still true).",
        answer: "These look alike but are unrelated structures: past-habit *used to* vs. *be used to* (accustomed to), which behaves like an adjective followed by a gerund.",
        say: "I'm used to working late during a release.",
        tags: ["verb-patterns"],
      },
      {
        slug: "en-b2-09-dependent-preposition",
        cardType: "grammar",
        prompt: "What preposition follows «depend» and «responsible»?",
        shortAnswer: "*depend on* (never *of* or *from*), *responsible for*.",
        answer: "Dependent prepositions have to be memorized per word, since they rarely translate directly from Russian's equivalent construction.",
        say: "This depends on how much traffic we get.",
        tags: ["verb-patterns", "prepositions"],
      },
    ],
  },
  // ------------------------------------------------------------------ EN-B2-29
  {
    moduleId: "EN-B2-29",
    videos: [
      { id: "5UxMyCxQThE", title: "'Too', 'very' and 'enough' - 6 Minute Grammar", channel: "BBC Learning English" },
      { id: "jF9ixidDj5k", title: "Live English Class: The difference between 'enough' and 'too'", channel: "BBC Learning English" },
      { id: "TizxLEYhhQM", title: "Stop overusing 'I think...' - say THIS instead - 21 more advanced alternative phrases", channel: "English with Lucy" },
    ],
    goal: "Compare with precision and degree.",
    body: `## Beyond "more than": comparing with precision

B1 covers *more/less/as...as*; B2 adds precision — how much more, by what degree, and whether something falls short of or exceeds a threshold.

**the + comparative, the + comparative** — two things changing together:
*The more traffic we get, the slower the response time.*
*The earlier we catch a bug, the cheaper it is to fix.*

**far / much / a lot / slightly / a little + comparative** — grading the size of a difference:
*This approach is far more reliable.* / *It's only slightly faster.*

**nowhere near as...as** — a strong negative comparison:
*This isn't nowhere near as fast as the old version* is wrong — don't double the negative; say: *This is nowhere near as fast as the old version.* (i.e., much slower)

**so / such** — intensifying with a result clause:
*The outage was so bad that we paged the whole team.* (so + adjective + that)
*It was such a bad outage that we paged the whole team.* (such + a/an + adjective + noun + that)

**too / enough** — a threshold that's exceeded or not met:
*This is too complex to maintain alone.* (exceeds a workable threshold)
*We don't have enough context to decide.* (falls short of a threshold)
*enough* follows an adjective but precedes a noun: *fast enough*, but *enough time*.

## More examples

- *The more tests we write, the more confident we are in a release.*
- *This version is far more stable than the last one.*
- *It's such a complex system that no one fully understands it alone.*
- *We don't have enough data to be sure.*`,
    traps: `- **double negative with nowhere near as**: ~~isn't nowhere near as fast~~ — *nowhere near as* is already negative; don't add *isn't*: *This is nowhere near as fast.*
- **so vs. such confused**: *so* goes directly before an adjective (*so bad*); *such* needs *a/an* before an adjective + noun (*such a bad outage*) — mixing them up (~~such bad~~, ~~so a bad outage~~) is a common error.
- **enough word order**: *enough* follows an adjective (*fast enough*) but precedes a noun (*enough time*) — the opposite order of both is wrong.
- **missing "the" in double comparatives**: ~~More traffic we get, slower it is~~ is missing both *the*s — it's *The more… the more/slower…*
- **far/much misused with a plain adjective (no comparative)**: *far* and *much* intensify a comparative, not a plain adjective — ~~far fast~~ is wrong; it needs *far faster*.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identify the comparison structure: 1) The more context you give, the better the answer. 2) This is far more reliable than before. 3) It's such a complex system that no one understands it fully. 4) We don't have enough time to review this properly.",
        reference: "1) Double comparative (the + comparative, the + comparative). 2) far + comparative, grading the difference. 3) such + a + adjective + noun + that (result clause). 4) enough + noun, falling short of a threshold.",
        points: ["the + comparative, the + comparative links two changing things", "far/much grade a comparative's size", "such + a + adjective + noun before a that-clause"],
      },
      {
        kind: "transform",
        prompt: "Fix: 1) This isn't nowhere near as fast as the old version. 2) It was so bad outage that we paged everyone. 3) We don't have time enough to review this. 4) More users we get, slower the site gets.",
        reference: "1) *This is nowhere near as fast as the old version.* (no double negative) 2) *It was such a bad outage that we paged everyone.* 3) *We don't have enough time to review this.* 4) *The more users we get, the slower the site gets.*",
        points: ["nowhere near as is already negative", "such + a + adjective + noun, not so", "enough before a noun", "the + comparative, the + comparative"],
      },
      {
        kind: "produce",
        prompt: "Write: a double comparative about your system (the more... the more/less), a sentence with far/much + comparative, and a sentence with enough.",
        reference: "For example: *The more load we get, the more instances spin up. This architecture is far easier to maintain. We don't have enough test coverage to be confident yet.*",
        points: ["double comparative built correctly", "far/much before a comparative, not a plain adjective", "enough in the right position relative to noun/adjective"],
      },
      {
        kind: "translate",
        prompt: "Translate: «Чем больше трафика, тем медленнее отклик. Это намного надёжнее старой версии. У нас недостаточно данных, чтобы быть уверенными.»",
        reference: "*The more traffic, the slower the response. This is far more reliable than the old version. We don't have enough data to be sure.*",
        points: ["the + comparative, the + comparative", "far + comparative", "enough + noun"],
      },
      {
        kind: "speak",
        prompt: "In 30 seconds, describe a trade-off in your work using a double comparative, and say whether you have enough of something (time, data, context) to make a decision.",
        reference: "For example: *The more features we add, the harder the system is to test. Right now, we don't have enough monitoring to know exactly where the bottleneck is.*",
        points: ["double comparative used naturally", "enough positioned correctly relative to its noun"],
      },
    ],
    cards: [
      {
        slug: "en-b2-29-double-comparative",
        cardType: "grammar",
        prompt: "What's the structure for «the more traffic we get, the slower it gets»?",
        shortAnswer: "*the + comparative, the + comparative* — two things changing together.",
        answer: "Both halves need *the* before the comparative, even though it can feel redundant to a Russian speaker: *The earlier we catch a bug, the cheaper it is to fix.*",
        say: "The more tests we write, the more confident we are in a release.",
        tags: ["comparison"],
      },
      {
        slug: "en-b2-29-nowhere-near",
        cardType: "grammar",
        prompt: "Why is «This isn't nowhere near as fast» wrong?",
        shortAnswer: "*nowhere near as* is already a strong negative comparison — adding *isn't* creates a double negative.",
        answer: "Correct: *This is nowhere near as fast as the old version*, meaning it's much slower. The structure itself carries the negative meaning.",
        say: "This approach is nowhere near as reliable as the old one.",
        tags: ["comparison"],
      },
      {
        slug: "en-b2-29-so-vs-such",
        cardType: "grammar",
        prompt: "What's the structural difference between «so» and «such» before a result clause?",
        shortAnswer: "*so + adjective* (*so bad*) vs. *such + a/an + adjective + noun* (*such a bad outage*).",
        answer: "Both can lead into a *that*-clause, but *such* requires the article and the noun; dropping the noun and keeping *such* (~~such bad~~) is ungrammatical.",
        say: "The outage was so bad that we paged the whole team.",
        tags: ["comparison"],
      },
      {
        slug: "en-b2-29-enough-position",
        cardType: "grammar",
        prompt: "Where does «enough» go relative to an adjective versus a noun?",
        shortAnswer: "After an adjective (*fast enough*), before a noun (*enough time*).",
        answer: "The word order flips depending on part of speech — a common small error is putting *enough* before an adjective or after a noun by analogy with the other pattern.",
        say: "We don't have enough context to decide yet.",
        tags: ["comparison"],
      },
      {
        slug: "en-b2-29-far-plus-comparative",
        cardType: "grammar",
        prompt: "Why can't you say «far fast» to mean «much faster»?",
        shortAnswer: "*far* and *much* intensify a comparative form, not a plain adjective — you need *far faster*, not *far fast*.",
        answer: "These intensifiers only attach to the comparative or superlative degree: *far more reliable, much faster, slightly better* — never the base adjective alone.",
        say: "This version is far more stable than the last one.",
        tags: ["comparison"],
      },
    ],
  },
  // ------------------------------------------------------------------ EN-B2-31
  {
    moduleId: "EN-B2-31",
    videos: [
      { id: "g1WvQsHIQV4", title: "10 'TURN' PHRASAL VERBS - turn in, turn on, turn off, turn into, turn up, turn out + Free PDF & Quiz", channel: "English with Lucy" },
      { id: "S2Dyi7qf4k4", title: "BOX SET: Learn EIGHT English phrasal verbs in this English vocabulary mega-class! 🤩", channel: "BBC Learning English" },
      { id: "66vxRgBJfdo", title: "Learn words and phrases: exploring, tracked, identify, monitored, carry out", channel: "BBC Learning English" },
    ],
    goal: "Use the common phrasal verbs of work and daily life.",
    body: `## Why phrasal verbs matter at B2

A phrasal verb (verb + particle) often has a meaning you can't guess from its parts: *carry out* ≠ "carry" + "out" in any literal sense — it means *perform, execute*. Russian has verb prefixes that shift meaning similarly (вы-, за-, про-), but the mapping onto English particles isn't predictable, so these have to be learned as whole units, not decoded piece by piece.

| Phrasal verb | Meaning | Example |
|---|---|---|
| **carry out** | perform, execute | *We carried out a full audit.* |
| **set up** | establish, arrange | *She set up the new environment.* |
| **put off** | postpone | *We put off the release until next week.* |
| **come up with** | invent, produce (an idea) | *He came up with a clever workaround.* |
| **look into** | investigate | *I'll look into why this is slow.* |
| **sort out** | resolve, organize | *We finally sorted out the permissions issue.* |
| **go over** | review, check again | *Let's go over the proposal before the meeting.* |
| **bring up** | raise (a topic) | *She brought up a good point about scaling.* |
| **fall behind** | fail to keep pace | *We fell behind schedule after the outage.* |
| **catch up (on)** | reach the same point after falling behind | *I need to catch up on the backlog.* |

## Separable vs. inseparable

Some phrasal verbs can split around a pronoun object (*put it off*, *sort it out*); others can't (*look into it*, never ~~look it into~~). With a pronoun object, separable ones usually must split: *put it off*, not *put off it*. There's no shortcut rule here either — it's memorized per verb, same as the meaning.

## More examples

- *We need to look into this before the client notices.*
- *They came up with a workaround over the weekend.*
- *Let's go over the numbers one more time.*
- *I fell behind on code reviews while I was on leave.*`,
    traps: `- **Guessing the meaning from the individual words**: *carry out* has nothing to do with physically carrying anything — treat the whole phrase as one vocabulary item.
- **Splitting an inseparable phrasal verb**: ~~look it into~~ is wrong — *look into it* is the only order.
- **Forgetting to split a separable one with a pronoun**: ~~put off it~~ should be *put it off*.
- **Using the wrong preposition/particle**: *catch up on* (the backlog) vs. *catch up with* (a person) — these take different particles depending on the object.
- **Overusing one phrasal verb for everything**: Russian speakers sometimes lean on *do* or *make* where a specific phrasal verb is more natural and precise — *carry out an audit*, not just *do an audit*, sounds more native in formal contexts.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Match the phrasal verb to its meaning: 1) put off 2) come up with 3) look into 4) fall behind — a) postpone b) investigate c) invent (an idea) d) fail to keep pace.",
        reference: "1-a (postpone), 2-c (invent), 3-b (investigate), 4-d (fail to keep pace).",
        points: ["each phrasal verb's meaning is fixed, not guessable from the parts"],
      },
      {
        kind: "transform",
        prompt: "Fix: 1) We need to look it into. 2) Let's put off it until next week. 3) I need to catch up with the backlog (meaning the tasks, not a person).",
        reference: "1) *We need to look into it.* (inseparable) 2) *Let's put it off until next week.* (separable, splits with a pronoun) 3) *I need to catch up on the backlog.* (catch up on for tasks, catch up with for a person)",
        points: ["look into never splits", "put off splits with a pronoun object", "catch up on for tasks, catch up with for people"],
      },
      {
        kind: "produce",
        prompt: "Write four sentences using: set up, come up with, go over, and fall behind, about your own work.",
        reference: "For example: *We set up a new staging environment last month. The team came up with a clever fix for the race condition. Let's go over the design doc together. We fell behind after two engineers went on leave.*",
        points: ["each phrasal verb used with its correct meaning", "natural, work-relevant context"],
      },
      {
        kind: "translate",
        prompt: "Translate: «Мы отложили релиз на неделю. Он придумал хороший обходной путь. Я разберусь, почему это так медленно работает. Мы немного отстали от графика.»",
        reference: "*We put off the release for a week. He came up with a good workaround. I'll look into why this is so slow. We fell behind schedule a little.*",
        points: ["put off for postpone", "come up with for invent/produce an idea", "look into for investigate", "fall behind for failing to keep pace"],
      },
      {
        kind: "speak",
        prompt: "In 30 seconds, describe a recent work situation using at least three phrasal verbs from this lesson.",
        reference: "For example: *We fell behind on the migration after an engineer left, so we put off the deadline by two weeks. I looked into what was slowing things down and came up with a plan to split the work.*",
        points: ["phrasal verbs used naturally and with correct meaning", "separable ones split correctly if a pronoun is used"],
      },
    ],
    cards: [
      {
        slug: "en-b2-31-carry-out",
        cardType: "grammar",
        prompt: "What does «carry out» mean, and why can't you guess it from the words?",
        shortAnswer: "To perform or execute something — *carry* and *out* give no hint of this meaning on their own.",
        answer: "This is why phrasal verbs are learned as whole units, like a single vocabulary item, rather than decoded from their parts — the same way a Russian prefix verb's exact meaning isn't always predictable from the prefix alone.",
        say: "We carried out a full security audit last month.",
        tags: ["phrasal-verbs"],
      },
      {
        slug: "en-b2-31-separable",
        cardType: "grammar",
        prompt: "What's wrong with «put off it»?",
        shortAnswer: "A separable phrasal verb with a pronoun object must split: *put it off*, never *put off it*.",
        answer: "This rule applies specifically to pronoun objects; with a full noun object, either order can work (*put off the meeting* / *put the meeting off*), but a pronoun forces the split.",
        say: "Let's put it off until next week.",
        tags: ["phrasal-verbs"],
      },
      {
        slug: "en-b2-31-inseparable",
        cardType: "grammar",
        prompt: "Can you split «look into» with a pronoun?",
        shortAnswer: "No — *look into* is inseparable: *look into it*, never *look it into*.",
        answer: "Whether a phrasal verb is separable or not has to be learned per verb; there's no reliable shortcut from the meaning or the particle alone.",
        say: "I'll look into why this is so slow.",
        tags: ["phrasal-verbs"],
      },
      {
        slug: "en-b2-31-catch-up",
        cardType: "grammar",
        prompt: "What's the difference between «catch up on» and «catch up with»?",
        shortAnswer: "*catch up on* + tasks/news (*catch up on the backlog*); *catch up with* + a person (*catch up with a colleague*).",
        answer: "The particle changes depending on what kind of object follows — a reminder that phrasal verbs often have more than one valid particle, each with a specific use.",
        say: "I need to catch up on the backlog this week.",
        tags: ["phrasal-verbs"],
      },
      {
        slug: "en-b2-31-come-up-with",
        cardType: "grammar",
        prompt: "What does «come up with» mean?",
        shortAnswer: "To invent or produce an idea, plan or solution.",
        answer: "A very common collocation in work English for crediting someone with a solution: *She came up with a workaround*, *They came up with a new pricing model*.",
        say: "He came up with a clever workaround over the weekend.",
        tags: ["phrasal-verbs"],
      },
    ],
  },
  // ------------------------------------------------------------------ EN-B2-25
  {
    moduleId: "EN-B2-25",
    videos: [
      { id: "Pu_3OgQxe2s", title: "6 Minute Vocabulary: How to use English reporting verbs like 'insist', 'demand' and 'advise'", channel: "BBC Learning English" },
      { id: "L-wTVCByxzk", title: "How to use reported speech - 6 Minute Grammar", channel: "BBC Learning English" },
      { id: "eplQBhE0-Hg", title: "REPORTED SPEECH in English - Indirect Speech | Reported Speech | Direct Speech (+ Free PDF & Quiz)", channel: "English with Lucy" },
    ],
    goal: "Report what people said and choose a reporting verb with the right pattern.",
    body: `## Backshift: moving the tense back one step

When you report what someone said in the past, English usually shifts the tense back one step from the original: present → past, past → past perfect, will → would. Russian reported speech doesn't shift tense this way — the original tense is kept, with the time reference adjusted by context instead.

| Direct speech | Reported speech |
|---|---|
| *"I'm busy."* | She said she **was** busy. |
| *"I finished the report."* | She said she **had finished** the report. |
| *"I'll call you back."* | She said she **would** call me back. |
| *"I can help."* | She said she **could** help. |

Backshift doesn't apply to general truths or still-current facts: *She said water boils at 100°C* (still true, no need to shift), and often doesn't apply if you're reporting something immediately, in the same conversation: *She says she's busy* (present reporting verb, no shift needed).

Pronouns and time/place words shift too: *"I'll see you tomorrow"* → *She said she would see me the next day.*

## Reporting verbs: each with its own pattern

Not every reporting verb works like *say* or *tell*. Several have a fixed pattern that doesn't match a literal Russian translation:

| Verb | Pattern | Example |
|---|---|---|
| **suggest** | suggest + gerund / suggest + (that) + subject + bare infinitive | *She suggested postponing the release.* / *She suggested we postpone the release.* |
| **deny** | deny + gerund | *He denied breaking the build.* |
| **admit** | admit + gerund | *She admitted missing the deadline.* |
| **insist** | insist + (that) + clause | *He insisted that the fix was correct.* |
| **recommend** | recommend + gerund / + (that) + bare infinitive | *I recommend testing this more.* / *I recommend that we test this more.* |

Note *suggest/recommend/insist + that + bare infinitive (no -s, even for he/she)* — a subjunctive-like pattern Russian has no equivalent for: *She suggested that he review the PR* (not *reviews*).

## More examples

- *He said he was working on it.*
- *They told us they had already deployed the fix.*
- *She suggested we split the work.*
- *He denied knowing about the outage.*`,
    traps: `- **No backshift when reported speech needs it**: ~~She said she is busy~~ (reported later, in a different context) should usually be *She said she was busy.*
- **suggest/deny/admit + to-infinitive instead of gerund**: ~~He denied to break the build~~ → *He denied breaking the build.*
- **"that" clause with a normal present tense instead of bare infinitive**: ~~She suggested that he reviews the PR~~ should be *She suggested that he review the PR* (subjunctive-like bare form).
- **forgetting pronoun/time-word shifts**: *"I'll see you tomorrow"* reported later needs *she would see me the next day*, not *tomorrow* (which no longer points to the right day).
- **using "said" + "that" + a direct question word order**: reported questions still need the indirect-question word order (no inversion), the same as module EN-B2-05.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identify the backshift and the reporting pattern: 1) \"I'm reviewing the PR.\" → He said he was reviewing the PR. 2) \"I'll fix it today.\" → She said she would fix it today. 3) \"Let's postpone the release.\" → She suggested postponing the release.",
        reference: "1) Present → past backshift. 2) will → would backshift. 3) suggest + gerund pattern.",
        points: ["present shifts to past", "will shifts to would", "suggest takes a gerund"],
      },
      {
        kind: "transform",
        prompt: "Fix: 1) He denied to cause the outage. 2) She suggested that he reviews the code first. 3) She said she is busy right now (reporting it the next day).",
        reference: "1) *He denied causing the outage.* (deny + gerund) 2) *She suggested that he review the code first.* (bare infinitive after suggest + that) 3) *She said she was busy.* (backshift, since it's reported later)",
        points: ["deny takes a gerund, not a to-infinitive", "suggest + that takes a bare infinitive", "backshift when reporting later, in a different context"],
      },
      {
        kind: "produce",
        prompt: "Report, in your own words, something a colleague recently told you (using said/told), something they suggested (using suggest), and something they denied or admitted.",
        reference: "For example: *She told me she had already fixed the bug. He suggested we split the ticket into two. He admitted missing the original estimate.*",
        points: ["correct backshift", "suggest + gerund or + that + bare infinitive", "deny/admit + gerund"],
      },
      {
        kind: "translate",
        prompt: "Translate: «Он сказал, что уже исправил баг. Она предложила перенести релиз. Он отрицал, что пропустил дедлайн.»",
        reference: "*He said he had already fixed the bug. She suggested postponing the release. He denied missing the deadline.*",
        points: ["past perfect for an earlier completed action in reported speech", "suggest + gerund", "deny + gerund"],
      },
      {
        kind: "speak",
        prompt: "In 30 seconds, report a short conversation you had recently at work, using at least one backshifted tense and one reporting verb other than said/told.",
        reference: "For example: *My manager told me she had reviewed the proposal and suggested we simplify the first phase. She admitted the original timeline was too tight.*",
        points: ["backshift applied correctly", "a reporting verb like suggest or admit used with its correct pattern"],
      },
    ],
    cards: [
      {
        slug: "en-b2-25-backshift",
        cardType: "grammar",
        prompt: "What happens to the tense when you report speech in the past?",
        shortAnswer: "It usually shifts back one step: present → past, past → past perfect, will → would.",
        answer: "Russian reported speech keeps the original tense and relies on context for timing, which is why English backshift feels like an extra, easy-to-skip step for a Russian speaker.",
        say: "She said she was working on it.",
        tags: ["reported-speech"],
      },
      {
        slug: "en-b2-25-suggest-pattern",
        cardType: "grammar",
        prompt: "What two patterns can follow «suggest»?",
        shortAnswer: "*suggest + gerund* (*suggested postponing*) or *suggest + that + bare infinitive* (*suggested that he postpone*).",
        answer: "Never *suggest + to-infinitive* — that's the one pattern it doesn't take, unlike many other reporting verbs.",
        say: "She suggested we postpone the release.",
        tags: ["reported-speech"],
      },
      {
        slug: "en-b2-25-deny-admit",
        cardType: "grammar",
        prompt: "What pattern follows «deny» and «admit»?",
        shortAnswer: "A gerund: *deny breaking it*, *admit missing the deadline*.",
        answer: "Both verbs report an action already done (or not done), which is why the gerund (an action as a thing/fact) fits rather than the to-infinitive (typically a future action).",
        say: "She admitted missing the original deadline.",
        tags: ["reported-speech"],
      },
      {
        slug: "en-b2-25-subjunctive-that",
        cardType: "grammar",
        prompt: "Why does «She suggested that he review the PR» use «review», not «reviews»?",
        shortAnswer: "After suggest/recommend/insist + that, the verb stays in the bare infinitive form regardless of subject — a subjunctive-like pattern.",
        answer: "This has no real equivalent in Russian grammar, which is exactly why it's easy to default to a normal present-tense verb here by mistake.",
        say: "He insisted that the fix was tested properly before it was that she suggest the PR be reviewed again.",
        tags: ["reported-speech"],
      },
      {
        slug: "en-b2-25-no-backshift-still-true",
        cardType: "grammar",
        prompt: "When does backshift NOT apply?",
        shortAnswer: "For a still-current fact or a general truth, or when reporting something immediately in the same conversation.",
        answer: "*She said water boils at 100°C* keeps the present tense, since it's a timeless fact, not something whose truth is tied to the moment it was said.",
        say: "She said the deploy script still works the same way.",
        tags: ["reported-speech"],
      },
    ],
  },

  // ------------------------------------------------------------------ EN-B2-10
  {
    moduleId: "EN-B2-10",
    videos: [
      { id: "-tqeI9t4x9E", title: "B2 First Speaking test - Florine and Maria | Cambridge English", channel: "English with Cambridge" },
      { id: "as6l3Nw5eSs", title: "IELTS Listening Multiple Choice with Alex", channel: "E2 IELTS" },
      { id: "XuRfzG7zRzE", title: "IELTS Reading: Multiple Choice PRACTICE QUESTIONS with Jay!", channel: "E2 IELTS" },
    ],
    goal: "Do each Use of English task type in the exam's time.",
    body: `## B2 First Use of English: four tasks, 1 hour 15 minutes total (shared with Reading)

**Part 1 — Multiple-choice cloze** (8 gaps). A text with four options per gap, usually testing collocations, phrasal verbs or fixed phrases rather than grammar alone. Read the whole sentence, not just the gap — the answer often depends on a word several positions away.

**Part 2 — Open cloze** (8 gaps, no options). Pure grammar words: articles, prepositions, pronouns, linking words, auxiliary verbs. Read the surrounding clause structure to decide what part of speech is missing.

**Part 3 — Word formation** (8 gaps). You're given a root word and must change its form (noun → adjective, verb → noun, add a prefix/suffix) to fit the gap: *CARE → She was extremely careless with the data.*

**Part 4 — Key word transformation** (6 items). Rewrite a sentence using a given key word, keeping the meaning, in 3–6 words. This tests exactly the structures covered across this track — conditionals, passives, reported speech, comparison.
*"I haven't been to Berlin before." (EVER)* → *"This is the first time I have ever been to Berlin."*

## Exam technique

- **Part 1–3**: read the whole text once before filling anything in — context from later sentences often disambiguates an earlier gap.
- **Part 4**: count your words; going over or under the limit loses the point even with a correct structure. Keep the key word's form unchanged unless told otherwise.
- **Time**: don't spend more than ~3 minutes per Part 4 item — if stuck, write your best guess and move on; partial credit doesn't exist, but a blank answer guarantees zero.

## More examples

- Part 1: *She ___ up with a great idea. (A) came (B) went (C) got (D) took* → *came*
- Part 3: HAPPY → *To my great happiness, the fix worked first time.*
- Part 4: *"It's possible he missed the email." (MAY)* → *"He may have missed the email."*`,
    traps: `- **Filling Part 2 gaps with content words**: open cloze only tests grammar words (prepositions, articles, pronouns, linking words) — never a noun, verb, or adjective.
- **Changing the key word's form in Part 4**: unless the task explicitly allows it, keep the given word's exact form.
- **Ignoring the word limit in Part 4**: an otherwise-correct answer with the wrong word count scores zero.
- **Picking a Part 1 option that fits the gap alone, ignoring the rest of the sentence**: Part 1 tests collocations across the whole sentence, not just local grammar.
- **Leaving gaps blank under time pressure**: always write something — a guessed noun form or preposition has a chance; a blank has none.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Say which Part (1–4) each task is from, and why: 1) Fill the gap with the correct form of CARE. 2) Choose the best word from four options for a collocation. 3) Rewrite a sentence using the word MUST, keeping the meaning in 6 words.",
        reference: "1) Part 3 — word formation (changing CARE's form). 2) Part 1 — multiple-choice cloze (collocation choice). 3) Part 4 — key word transformation.",
        points: ["word formation changes a root word's part of speech", "multiple-choice cloze tests collocations", "key word transformation keeps meaning within a word limit"],
      },
      {
        kind: "transform",
        prompt: "Do these Part 4 transformations: 1) \"It's possible she forgot the meeting.\" (MAY) 2) \"I haven't tried this approach before.\" (NEVER) 3) \"They started the project two years ago.\" (FOR)",
        reference: "1) *She may have forgotten the meeting.* 2) *I have never tried this approach before.* 3) *They have been working on the project for two years.*",
        points: ["may have + past participle for a possible past event", "never + present perfect", "for + present perfect for a duration"],
      },
      {
        kind: "produce",
        prompt: "Write the correct word-formation answer for: 1) SUCCESS → Despite the setbacks, the launch was a ___. 2) DECIDE → The team's ___ to delay the release surprised everyone. 3) RELY → This service is extremely ___.",
        reference: "1) *success* (noun, unchanged here — check context, sometimes no change is needed). 2) *decision* (noun). 3) *reliable* (adjective).",
        points: ["word formation can sometimes require no visible change if the base form fits", "correct suffix for noun/adjective forms"],
      },
      {
        kind: "translate",
        prompt: "Translate, then try a Part 4-style rewrite with the key word given: «Возможно, он пропустил письмо.» (MAY) «У неё больше опыта, чем у меня.» (MORE)",
        reference: "*He may have missed the email.* / *She has more experience than I do* (or *than me*).",
        points: ["may have + past participle for a possibility about the past", "comparative structure with more"],
      },
      {
        kind: "speak",
        prompt: "In 30 seconds, explain the exam strategy you'd use for Part 4 (key word transformation) under time pressure.",
        reference: "For example: *I'd read the original sentence and the key word first, think about which structure that word usually triggers — like 'may' for possibility — then write the rewrite and count the words before moving on.*",
        points: ["mentions reading the key word to anticipate the structure", "mentions checking the word count"],
      },
    ],
    cards: [
      {
        slug: "en-b2-10-part1-cloze",
        cardType: "grammar",
        prompt: "What does B2 First Use of English Part 1 mainly test?",
        shortAnswer: "Collocations and fixed phrases across a whole sentence, chosen from four options per gap.",
        answer: "The trap is picking an option that fits the gap locally but breaks the sentence's collocation — always read the full sentence, not just the words right next to the gap.",
        say: "She came up with a great idea.",
        tags: ["b2-first", "use-of-english"],
      },
      {
        slug: "en-b2-10-part2-grammar-words",
        cardType: "grammar",
        prompt: "What kind of word does Part 2 (open cloze) ever ask for?",
        shortAnswer: "Only grammar words: prepositions, articles, pronouns, linking words, auxiliaries — never a content word.",
        answer: "Knowing this in advance narrows your guesses considerably when you're unsure — a noun or verb is never the right answer here.",
        say: "This depends on how much time we have.",
        tags: ["b2-first", "use-of-english"],
      },
      {
        slug: "en-b2-10-part3-word-formation",
        cardType: "grammar",
        prompt: "What do you do with the root word given in Part 3?",
        shortAnswer: "Change its form (add a prefix/suffix, switch part of speech) to fit the gap grammatically and in meaning.",
        answer: "The change is sometimes a simple suffix (CARE → careless), sometimes a prefix too (POSSIBLE → impossible) — read the whole sentence to know which part of speech is needed.",
        say: "She was extremely careless with the data.",
        tags: ["b2-first", "use-of-english"],
      },
      {
        slug: "en-b2-10-part4-key-word",
        cardType: "grammar",
        prompt: "What's the strict rule about the word limit in Part 4?",
        shortAnswer: "An otherwise correct rewrite loses the point if it's over or under the given word count.",
        answer: "This part tests exactly the grammar covered across the B2 track — conditionals, passives, comparison, reported speech — disguised as a word-count puzzle.",
        say: "This is the first time I have ever been to Berlin.",
        tags: ["b2-first", "use-of-english"],
      },
    ],
  },
  // ------------------------------------------------------------------ EN-B2-32
  {
    moduleId: "EN-B2-32",
    videos: [
      { id: "2NEhEyusaEs", title: "B2 First for Schools Speaking test - Kok Wee and Chris | Cambridge English", channel: "English with Cambridge" },
      { id: "EdeZp0n0JHw", title: "B2 First Speaking test - Victoria and Edward | Cambridge English", channel: "English with Cambridge" },
      { id: "sWZ9LNXZSvA", title: "7 ways to IMPROVE ENGLISH READING skills and comprehension | Learning English Technique Lesson", channel: "English with Lucy" },
    ],
    goal: "Handle the three B2 First reading tasks on time.",
    body: `## B2 First Reading: Parts 5–7, about 45 minutes total

**Part 5 — Multiple choice** (a long text, 6 questions, 4 options each). Tests detailed understanding, inference, writer's attitude and purpose, not just fact-finding. Read the question stem carefully — "why does the writer mention X" is different from "what does X mean".

**Part 6 — Gapped text** (a text with 6 paragraphs removed, given separately plus one extra). Match paragraphs back using linking clues: pronouns referring back (*this, it, they*), time markers, and logical flow — not just topic similarity.

**Part 7 — Multiple matching** (several short texts, 10 questions matching a statement to the text it applies to). Skim the texts first for their general angle, then scan for the specific detail each question asks about.

## Exam technique

- **Part 5**: read the whole text once before answering, then go question by question, finding the exact line that supports your answer — don't rely on memory or a general impression.
- **Part 6**: for each gap, read the text immediately before and after it, then look for a paragraph that picks up the same thread (a pronoun, a name, a continued idea) — this is more reliable than matching by topic alone.
- **Part 7**: underline key words in each question first, then scan (not read in full) each short text for those words or their synonyms.
- **Time**: don't spend more than ~15 minutes on any one part; if a Part 5 question is taking too long, mark your best guess and move on.

## More examples

- Part 6 clue: a paragraph starting *"This decision, however, wasn't popular..."* must follow a paragraph that actually describes a decision.
- Part 7: a question about "a company that changed its approach after negative feedback" should send you scanning for feedback/criticism language, not company names.`,
    traps: `- **Answering Part 5 from a general impression instead of a specific line**: the exam rewards precise textual evidence, not gist alone.
- **Matching Part 6 by topic rather than by linking clues**: two paragraphs can be about the same topic but not actually connect — pronouns and time markers are more reliable.
- **Reading every word of every short text in Part 7**: this wastes time; scan for the specific detail each question names.
- **Ignoring the question stem's exact wording in Part 5**: "why does the writer mention X" asks about purpose, not meaning — answering the wrong question type loses the point even with good comprehension.
- **Spending equal time on every question regardless of difficulty**: skip and return to a hard question rather than losing minutes on one item.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Say which reading part each task describes: 1) Match 6 removed paragraphs back into a text. 2) Answer 6 detailed, inference-based questions about one long text. 3) Match 10 statements to one of several short texts.",
        reference: "1) Part 6 — gapped text. 2) Part 5 — multiple choice. 3) Part 7 — multiple matching.",
        points: ["gapped text restores removed paragraphs using linking clues", "multiple choice tests detailed and inferential understanding", "multiple matching needs scanning across several short texts"],
      },
      {
        kind: "transform",
        prompt: "Improve this exam strategy: \"I read every word of all the texts in Part 7 before answering any question.\"",
        reference: "Better strategy: underline key words in each question first, then scan each text for those words or synonyms, rather than reading everything in full first.",
        points: ["scanning for specific details is faster and more reliable than full reading in Part 7"],
      },
      {
        kind: "produce",
        prompt: "Write a short paragraph (3-4 sentences) that could plausibly be the missing piece before this one: \"This decision, however, wasn't popular with everyone on the team.\"",
        reference: "For example: *The company announced it would move to a four-day work week starting in January. Management framed it as a trial, with a review planned after six months.*",
        points: ["the written paragraph logically leads into the given continuation", "a clear referent for \"this decision\" is present"],
      },
      {
        kind: "translate",
        prompt: "Translate: «Автор упоминает это, чтобы показать, насколько решение было непопулярным. Нужно найти конкретную строку, подтверждающую ответ.»",
        reference: "*The writer mentions this to show how unpopular the decision was. You need to find the specific line that supports the answer.*",
        points: ["purpose language (\"to show\") rendered correctly", "exam-technique vocabulary used accurately"],
      },
      {
        kind: "speak",
        prompt: "In 30 seconds, explain your time-management strategy across Parts 5-7 of the reading paper.",
        reference: "For example: *I'd spend about 15 minutes on each part, skim before answering in Part 7, and mark a guess and move on rather than getting stuck on one hard question.*",
        points: ["mentions a rough time budget per part", "mentions not getting stuck on one question"],
      },
    ],
    cards: [
      {
        slug: "en-b2-32-part5-evidence",
        cardType: "grammar",
        prompt: "What should you base a Part 5 answer on?",
        shortAnswer: "A specific line in the text that supports it, not a general impression.",
        answer: "B2 First reading questions are designed to have one clearly correct answer traceable to the text — relying on memory of the gist often leads to the wrong, more 'obvious'-sounding option.",
        say: "Why does the writer mention the delay in paragraph two?",
        tags: ["b2-first", "reading"],
      },
      {
        slug: "en-b2-32-part6-linking-clues",
        cardType: "grammar",
        prompt: "What's the most reliable way to match a removed paragraph back into a gapped text?",
        shortAnswer: "Linking clues — pronouns, names, and continued ideas — not topic similarity alone.",
        answer: "Two paragraphs can share a topic without actually connecting; a pronoun like \"this\" or \"it\" in the paragraph right after the gap usually points to something specific in the paragraph you're trying to place.",
        say: "This decision, however, wasn't popular with everyone.",
        tags: ["b2-first", "reading"],
      },
      {
        slug: "en-b2-32-part7-scanning",
        cardType: "grammar",
        prompt: "Why is scanning better than full reading for Part 7?",
        shortAnswer: "Part 7 asks for specific details across several short texts — scanning for the exact detail a question names is faster and just as accurate.",
        answer: "Reading every short text in full before starting the questions wastes time that's better spent re-scanning with each question's specific key words in mind.",
        say: "A company that changed its approach after negative feedback.",
        tags: ["b2-first", "reading"],
      },
      {
        slug: "en-b2-32-time-budget",
        cardType: "grammar",
        prompt: "What should you do if one Part 5 question is taking too long?",
        shortAnswer: "Mark your best guess and move on — don't let one hard question eat into the time for the rest of the paper.",
        answer: "There's no partial credit, but a guess has a real chance; time lost on one question is time taken from questions you could otherwise get right.",
        say: "I'll mark my best guess and come back if there's time.",
        tags: ["b2-first", "reading"],
      },
    ],
  },

  // ------------------------------------------------------------------ EN-B2-11
  {
    moduleId: "EN-B2-11",
    videos: [
      { id: "-JXMYJX9KqM", title: "Stop Writing BAD Essays! Use This Band 9 IELTS Method Instead", channel: "E2 IELTS" },
      { id: "aSng9I0LwjY", title: "How to Write a Perfect IELTS Writing Task 2 Essay in 15 Minutes (Step-by-Step Guide for 2025)", channel: "E2 IELTS" },
      { id: "q4vAhBBRdHk", title: "Tip 3 for teaching English online: Planning and drafting your writing", channel: "English with Cambridge" },
    ],
    goal: "Write a clear, organised essay and email for a given reader.",
    body: `## B2 First Writing Part 1: the essay (always compulsory)

140–190 words, responding to a given title with two supporting notes and your own third idea. The expected structure:

1. **Introduction** — restate the question in your own words, state your position or preview the two sides.
2. **Body paragraph 1** — the first given point, with your own example or reasoning.
3. **Body paragraph 2** — the second given point (or your own third idea), with support.
4. **Conclusion** — a brief restatement of your view, not a new argument.

Use linking words to organize, not just to fill space: *Firstly, ... In addition, ... However, ... On the other hand, ... In conclusion, ...* — but don't start every sentence with one; vary the connection (a relative clause, a participle clause, or no connector at all) as covered in earlier modules.

## Writing an email or report (Part 2 choice, sometimes)

An email needs the right register for its reader (a colleague vs. a client vs. a manager) and should cover every point in the prompt — missing a bullet point loses marks even if the writing itself is good. A report needs clear headings and a more impersonal, structured tone than an email.

## Scoring: what the examiner actually checks

- **Content**: every point in the prompt addressed.
- **Communicative achievement**: register and tone match the task and reader.
- **Organisation**: clear paragraphing, logical flow, linking words used naturally.
- **Language**: range of grammar and vocabulary at B2, with accuracy — a few errors are fine, as long as they don't block understanding.

## More examples

- Introduction: *There are many opinions about whether remote work improves productivity. In my view, the answer depends heavily on the type of job.*
- Linking without overusing connectors: *Working from home removes commute time, which many people reinvest in actual work. Some, however, find it harder to separate work from rest.*`,
    traps: `- **Missing a bullet point from the prompt**: content scoring is partly mechanical — every given point must appear, even briefly.
- **Wrong register for the reader**: a casual tone to a client, or an overly formal tone to a close colleague, both cost communicative-achievement marks.
- **Starting every sentence with a linking word**: this reads mechanically; vary your connectors with other structures (relative clauses, participle clauses) from earlier modules.
- **A conclusion that introduces a new argument**: the conclusion should restate your position, not add fresh content.
- **Writing well under or over the word count**: 140–190 words is a real constraint — too short risks underdeveloped content, too long risks running out of time for proofreading.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identify the structural problem: 1) An essay with no clear position stated anywhere. 2) An email to a client that opens with \"Hey, what's up.\" 3) A conclusion that introduces a brand new third argument.",
        reference: "1) Missing a clear overall position (content/organisation issue). 2) Wrong register for a client (communicative achievement issue). 3) Conclusion shouldn't introduce new content — it should restate the position.",
        points: ["an essay needs a clear position", "register must match the reader", "a conclusion restates, it doesn't introduce"],
      },
      {
        kind: "transform",
        prompt: "Improve this essay opening: \"Some people think remote work is good. Other people think it is bad. I will talk about both.\"",
        reference: "For example: *Opinions on remote work are sharply divided. While some argue it boosts productivity by removing distractions, others believe it weakens collaboration — in my view, the outcome depends heavily on the nature of the job.*",
        points: ["restates the question with more range and a clearer stance", "avoids flat, repetitive sentence structure"],
      },
      {
        kind: "produce",
        prompt: "Write a 2-sentence conclusion for an essay arguing that remote work suits some jobs better than others.",
        reference: "For example: *Ultimately, whether remote work is beneficial depends on the role and the person doing it. A flexible policy, rather than a single rule for everyone, seems the most sensible approach.*",
        points: ["restates the position rather than introducing new content", "concise, roughly 2 sentences"],
      },
      {
        kind: "translate",
        prompt: "Translate, suitable for a formal email opening: «Пишу, чтобы сообщить о задержке с проектом и предложить новый срок.»",
        reference: "*I am writing to inform you of a delay with the project and to propose a new deadline.*",
        points: ["formal register (\"I am writing to...\") suitable for a professional email"],
      },
      {
        kind: "speak",
        prompt: "In 30 seconds, outline the four-part structure you'd use for a B2 First essay on a topic of your choice.",
        reference: "For example: *I'd start with an introduction restating the question, then one paragraph on the first given point, one on the second or my own idea, and a short conclusion restating my view.*",
        points: ["mentions introduction, two body paragraphs, and a conclusion that restates rather than introduces"],
      },
    ],
    cards: [
      {
        slug: "en-b2-11-essay-structure",
        cardType: "grammar",
        prompt: "What's the standard four-part structure for a B2 First essay?",
        shortAnswer: "Introduction (restate the question), body paragraph 1 (first point), body paragraph 2 (second point or your own idea), conclusion (restate your view).",
        answer: "This structure maps directly onto how the essay is scored — content (every point covered) and organisation (clear paragraphing) are both checked against it.",
        say: "In my view, the answer depends heavily on the type of job.",
        tags: ["b2-first", "writing"],
      },
      {
        slug: "en-b2-11-register",
        cardType: "grammar",
        prompt: "Why does register matter so much in the B2 First Part 2 email/letter task?",
        shortAnswer: "Communicative achievement is scored separately from grammar accuracy — the wrong tone for the given reader loses marks even in a grammatically correct email.",
        answer: "A client needs a more formal register than a close colleague; the task always specifies who you're writing to, and that choice should shape your vocabulary and tone throughout.",
        say: "I am writing to inform you of a delay with the project.",
        tags: ["b2-first", "writing"],
      },
      {
        slug: "en-b2-11-every-point",
        cardType: "grammar",
        prompt: "What happens if you miss one bullet point from the task prompt?",
        shortAnswer: "You lose content marks, even if the rest of the writing is strong.",
        answer: "Content is partly a checklist: every given point needs to appear in the response, however briefly — this is one of the most avoidable ways to lose marks.",
        say: "There are three points I need to cover in this email.",
        tags: ["b2-first", "writing"],
      },
      {
        slug: "en-b2-11-conclusion-restate",
        cardType: "grammar",
        prompt: "What should a B2 First essay conclusion do?",
        shortAnswer: "Restate your overall position briefly — not introduce a new argument.",
        answer: "A conclusion that brings in fresh content signals weak planning; restating the position shows the essay had a clear argument running through it.",
        say: "Ultimately, the outcome depends on the nature of the role.",
        tags: ["b2-first", "writing"],
      },
    ],
  },
  // ------------------------------------------------------------------ EN-B2-33
  {
    moduleId: "EN-B2-33",
    videos: [
      { id: "2hHgfkH04x8", title: "Countries try to change UN climate report: BBC News Review", channel: "BBC Learning English" },
      { id: "AwjcGTtwSiU", title: "Olympics: First transgender athlete: BBC News Review", channel: "BBC Learning English" },
      { id: "DZWsQyRDKJw", title: "5-Day English Shadowing Challenge | Day 5: Review + Final Test", channel: "English with Lucy" },
    ],
    goal: "Write each B2 First Part 2 genre in its own register.",
    body: `## Part 2: choose one of four genres

B2 First Writing Part 2 offers a choice among an article, a review, an email/letter, or a report (the exact options vary by exam version). Each has its own expected shape and register.

**Article** — for a magazine or website, aimed at general readers. Needs an engaging title and opening, a more personal and descriptive style, often with a rhetorical question or anecdote to open.
*Have you ever wondered what makes a workplace truly productive?*

**Review** — of a book, film, product, app, etc. States an opinion clearly, gives reasons and examples, usually recommends (or doesn't) at the end. More evaluative language than an article: *impressive, disappointing, well worth the price*.

**Email/letter** — register depends entirely on the stated reader (formal to a company, informal to a friend). Must respond to every point in the prompt, in a natural order.

**Report** — for a manager or committee, impersonal and structured with clear headings (*Introduction, Findings, Recommendations*). No personal anecdotes; findings are presented as facts, often in bullet points, with a final recommendation.

## Picking the right genre under time pressure

If you're unsure between two options, pick the one whose expected content you can fill most completely and specifically — a thin, generic review scores worse than a detailed, well-organised report on a topic you actually know.

## More examples

- Article opening: *Remote work has changed the way we think about the office — but is it really here to stay?*
- Review closing: *Overall, despite its flaws, I'd still recommend it to anyone starting out with the language.*
- Report heading structure: *Introduction / Current situation / Recommendations*`,
    traps: `- **Writing an article like a report**: an article needs personal, engaging language; a flat, fact-by-fact report style undersells it.
- **A review with no clear opinion**: the task expects an evaluative stance (recommend or not), not just a neutral description.
- **A report with personal anecdotes or informal tone**: reports are impersonal and structured — anecdotes and casual language belong in articles or informal emails.
- **Choosing a genre you don't have enough content for**: pick based on what you can write about specifically, not what sounds easiest in the abstract.
- **No headings in a report**: a report without clear section headings loses organisation marks even with good content.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identify the genre from its opening line, and why: 1) \"Have you ever wondered what makes a team truly productive?\" 2) \"Introduction: This report summarises feedback from the recent survey.\" 3) \"I was genuinely impressed by how intuitive this app is.\"",
        reference: "1) Article — engaging rhetorical question, aimed at a general reader. 2) Report — impersonal, structured heading. 3) Review — a clear evaluative opinion.",
        points: ["article openings are personal and engaging", "reports open with structured, impersonal headings", "reviews state a clear opinion early"],
      },
      {
        kind: "transform",
        prompt: "Rewrite this report-style sentence as a more suitable article opening: \"This article will discuss the advantages and disadvantages of remote work.\"",
        reference: "For example: *Remote work has changed the way we think about the office — but is it really here to stay?*",
        points: ["more engaging, personal tone with a rhetorical question", "avoids the flat \"this article will discuss\" formula"],
      },
      {
        kind: "produce",
        prompt: "Write a 2-sentence closing for a review of a tool or app you use, that gives a clear recommendation.",
        reference: "For example: *Overall, despite the occasional bug, I'd recommend it to anyone who needs to manage a small team's tasks. It's not perfect, but it saves far more time than it costs.*",
        points: ["clear recommendation stated", "evaluative language used"],
      },
      {
        kind: "translate",
        prompt: "Translate, suitable for a report's recommendation section: «Рекомендуется провести дополнительное тестирование перед релизом.»",
        reference: "*It is recommended that further testing be carried out before the release.*",
        points: ["impersonal, formal report register", "passive/recommendation structure"],
      },
      {
        kind: "speak",
        prompt: "In 30 seconds, explain how you'd decide between writing a review and a report, given a choice, under time pressure.",
        reference: "For example: *I'd pick whichever topic I could write about with more specific detail — if I have a strong opinion about a product, I'd choose the review; if I have concrete data or feedback to summarise, I'd choose the report.*",
        points: ["decision based on available specific content, not genre difficulty alone"],
      },
    ],
    cards: [
      {
        slug: "en-b2-33-article-register",
        cardType: "grammar",
        prompt: "What tone and opening style suits a B2 First article?",
        shortAnswer: "Personal, engaging, often with a rhetorical question or anecdote to open — aimed at general readers.",
        answer: "This is the most informal of the four genres besides a casual email, and the one where showing personality in your writing is actually rewarded.",
        say: "Have you ever wondered what makes a workplace truly productive?",
        tags: ["b2-first", "writing"],
      },
      {
        slug: "en-b2-33-review-opinion",
        cardType: "grammar",
        prompt: "What must a review always include, besides description?",
        shortAnswer: "A clear evaluative opinion, with reasons, and usually a final recommendation.",
        answer: "A purely descriptive review without a stance reads as incomplete — the task expects you to judge, not just describe.",
        say: "I was genuinely impressed by how intuitive this app is.",
        tags: ["b2-first", "writing"],
      },
      {
        slug: "en-b2-33-report-structure",
        cardType: "grammar",
        prompt: "What structural features does a report need that an article doesn't?",
        shortAnswer: "Clear headings (Introduction, Findings, Recommendations), impersonal tone, often bullet points.",
        answer: "A report's format is scored partly on organisation — missing headings or using a personal, anecdotal tone both undercut this genre specifically.",
        say: "Introduction: This report summarises feedback from the recent survey.",
        tags: ["b2-first", "writing"],
      },
      {
        slug: "en-b2-33-genre-choice",
        cardType: "grammar",
        prompt: "How should you choose between two Part 2 genre options under time pressure?",
        shortAnswer: "Pick the one you have the most specific content for, not the one that sounds easiest in the abstract.",
        answer: "A detailed, well-organised report on a topic you know beats a thin, generic review — specificity scores better than genre difficulty.",
        say: "I'd rather write the report, since I have real data to summarise.",
        tags: ["b2-first", "writing"],
      },
    ],
  },
  // ------------------------------------------------------------------ EN-B2-34
  {
    moduleId: "EN-B2-34",
    videos: [
      { id: "3Gj2EGaLbrk", title: "IELTS Listening Form Completion with Alex", channel: "E2 IELTS" },
      { id: "aQAcJbZ7Iyg", title: "IELTS Listening Note Completion in 2026 for Band 9 Success", channel: "E2 IELTS" },
      { id: "YP874AKCbsQ", title: "Ten tips to pass B2 First and C1 Advanced", channel: "English with Cambridge" },
    ],
    goal: "Handle the four B2 First listening tasks.",
    body: `## B2 First Listening: four parts, about 40 minutes, each heard twice

**Part 1 — Short extracts** (8 unrelated short recordings, one multiple-choice question each). Tests gist, attitude, or a specific detail. The question and options are printed, so read them before each extract starts.

**Part 2 — Sentence completion** (one longer monologue, 10 gaps to fill with a word or short phrase). Listen for the exact word used — paraphrasing the idea in your own words won't fit the gap, since it must match what's said and fit the sentence grammatically.

**Part 3 — Multiple matching** (5 short related monologues, matching each speaker to one of 8 options). Speakers share a topic but differ in their specific opinion or experience — listen for what's different between them, not the shared topic.

**Part 4 — Interview or discussion** (one longer recording, 7 multiple-choice questions). Tests detailed understanding and inference, similar in style to Part 5 of the reading paper but heard, not read.

## Exam technique

- Read the question/options *before* each recording starts — you only get a few seconds, but knowing what to listen for changes what you notice.
- Don't try to catch every word; listen for the information the question actually needs.
- For Part 2, write exactly what you hear, even if it feels incomplete — a near-exact phrase, correctly spelled, beats a paraphrase.
- Use the second listening to confirm or fix an answer you weren't sure about the first time, not to start from scratch.

## More examples

- Part 1 attitude question: the speaker's tone ("I suppose it was alright, but...") signals mild disappointment, not enthusiasm, even if the words themselves are neutral.
- Part 3 distinguishing clue: two speakers both talk about "starting a new job," but one focuses on nerves, the other on excitement — the question asks which one felt confident.`,
    traps: `- **Trying to understand every word**: this causes you to miss the specific detail a question needs while focused on a different part of the sentence.
- **Paraphrasing instead of writing the exact word heard in Part 2**: the gap needs the word actually spoken, spelled correctly, not a synonym.
- **Answering Part 3 by topic alone**: all five speakers often share a topic — the question is about what's different, usually a specific opinion or feeling.
- **Not reading the questions before the recording starts**: you only get a short preview; skipping it wastes the chance to focus your listening.
- **Changing a confident first answer without a good reason on the second listening**: use the second listening to fill gaps or check uncertain answers, not to second-guess answers you were sure about.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identify the listening part being described: 1) Eight short unrelated recordings, one question each. 2) Five speakers on a shared topic, matched to different statements. 3) One long interview, seven detailed multiple-choice questions.",
        reference: "1) Part 1 — short extracts. 2) Part 3 — multiple matching. 3) Part 4 — interview/discussion.",
        points: ["short extracts are unrelated, gist/attitude/detail", "multiple matching needs distinguishing speakers on a shared topic", "the interview part tests detailed understanding and inference"],
      },
      {
        kind: "transform",
        prompt: "Improve this exam strategy: \"I try to understand every single word in the recording, then answer the questions afterward.\"",
        reference: "Better: read the questions first, listen specifically for the information each one needs, and don't worry about understanding every word that isn't relevant to a question.",
        points: ["focus listening on what the question needs, not full comprehension"],
      },
      {
        kind: "produce",
        prompt: "Write a short Part 2-style sentence with a gap, plus the exact word or phrase that would fill it, based on a sentence like: \"The course covers three main areas: grammar, vocabulary, and ___.\"",
        reference: "For example: the gap could be filled with *pronunciation* — the answer must be the exact word/phrase as it would be spoken, fitting the sentence grammatically.",
        points: ["the gap-filler fits grammatically and matches what would actually be said"],
      },
      {
        kind: "translate",
        prompt: "Translate: «Слушай внимательно именно то слово, которое говорят, а не перефразируй его. Используй второе прослушивание, чтобы проверить неуверенные ответы.»",
        reference: "*Listen carefully for the exact word that's said, rather than paraphrasing it. Use the second listening to check the answers you weren't sure about.*",
        points: ["exact word vs. paraphrase distinction rendered correctly"],
      },
      {
        kind: "speak",
        prompt: "In 30 seconds, explain your strategy for Part 3 (multiple matching) when several speakers talk about the same general topic.",
        reference: "For example: *I'd focus on what makes each speaker's experience or opinion different from the others, since the questions are usually about that difference, not the shared topic itself.*",
        points: ["mentions distinguishing speakers' specific opinions rather than shared topic"],
      },
    ],
    cards: [
      {
        slug: "en-b2-34-part2-exact-word",
        cardType: "grammar",
        prompt: "Why does Part 2 sentence completion need the exact word heard, not a paraphrase?",
        shortAnswer: "The gap has to fit grammatically into a printed sentence — only the word actually spoken will fit correctly.",
        answer: "Paraphrasing the idea, even correctly, usually produces a word that doesn't fit the sentence's structure, so it's marked wrong even if the understanding is right.",
        say: "The course covers grammar, vocabulary, and pronunciation.",
        tags: ["b2-first", "listening"],
      },
      {
        slug: "en-b2-34-part3-distinguishing",
        cardType: "grammar",
        prompt: "What should you listen for in Part 3, when all speakers share a topic?",
        shortAnswer: "What's different between them — usually a specific opinion, feeling, or experience, not the shared topic itself.",
        answer: "The questions are designed around the one thing each speaker says differently from the others, so focusing on the shared topic alone won't help you choose.",
        say: "One speaker focuses on nerves, another on excitement.",
        tags: ["b2-first", "listening"],
      },
      {
        slug: "en-b2-34-preview-questions",
        cardType: "grammar",
        prompt: "Why is it worth reading the questions before each recording starts?",
        shortAnswer: "It tells you what to listen for, which changes what you notice during a recording you only hear twice.",
        answer: "Without this preview, your attention is unfocused and you're more likely to miss the specific detail a question actually needs.",
        say: "I'll read the question before the recording starts.",
        tags: ["b2-first", "listening"],
      },
      {
        slug: "en-b2-34-second-listening",
        cardType: "grammar",
        prompt: "What's the best use of the second listening?",
        shortAnswer: "Confirming or filling in uncertain answers, not restarting from scratch or second-guessing confident ones.",
        answer: "Changing a confident answer without new evidence usually makes things worse — the second listening is for gaps, not for doubting answers you were sure about.",
        say: "I'll use the second listening to check my uncertain answers.",
        tags: ["b2-first", "listening"],
      },
    ],
  },
  // ------------------------------------------------------------------ EN-B2-12
  {
    moduleId: "EN-B2-12",
    videos: [
      { id: "3lP6c89NDC4", title: "BEC Qualifications: Preparing for Listening and Speaking", channel: "English with Cambridge" },
      { id: "rrszlCkxUqg", title: "Term 1, Episode 1: Empowering learners to take control of their exam preparation for B2 First", channel: "English with Cambridge" },
      { id: "VFA53-P4yPo", title: "Tips for feeling confident in job interviews 🤝 | Improve your listening with Real Easy English", channel: "BBC Learning English" },
    ],
    goal: "Follow a work call and talk about your projects for two minutes with few long pauses.",
    body: `## Following a call: the signals that carry the meaning

In a real work call, meaning often rides on signals beyond the words themselves: stress on the key word, a pause before an important point, a rising tone for a question disguised as a statement (*"You tested this already?"*). Train your ear for these alongside vocabulary.

Useful listening phrases for a call you're following:
*Sorry, you're cutting out a bit. Could you repeat that? / Just to confirm, you're saying we should delay the release? / Can we circle back to that point later?*

## Describing your job and projects for two minutes

Structure a two-minute answer the way you'd structure a short Part 2 Speaking long turn (next module): a brief overview, then 2-3 specific points with examples, then a closing line. Avoid long, unbroken sentences — short, clear ones with natural pauses between ideas sound more confident than one long run-on sentence searching for the next word.

*I work as a backend engineer on a logistics platform. Most of my day is split between two things: maintaining the core API, and working on a new event-driven pipeline we're building. The pipeline project has been the more interesting one lately — we moved from a batch system to something closer to real time, which meant rethinking a lot of our data model. One challenge was handling out-of-order events, which took a few iterations to get right.*

## Reducing long pauses: filler that buys time, without losing fluency

*Well, let me think... / That's a good question... / So, basically... / The way I'd put it is...* — short fillers that sound natural, buy a second to think, and keep the turn going instead of a silent gap.

## More examples

- *Sorry, could you say that again? The line's a bit unclear.*
- *So if I understood correctly, the deadline moved to Friday?*
- *I've mainly been focused on the migration project this quarter.*`,
    traps: `- **Silent long pauses instead of a filler phrase**: a silent gap reads as hesitation or not understanding; a short filler (*well, let me think*) sounds more natural and buys time.
- **One long run-on sentence instead of several short ones**: short, clearly punctuated spoken sentences are easier to follow and sound more confident than one sentence stretched to avoid stopping.
- **Not checking understanding on a call**: asking to confirm (*"So you're saying..."*) is normal professional practice, not a sign of weak listening.
- **Overusing a single filler phrase**: repeating "basically" or "you know" too often becomes noticeable — vary your fillers.
- **Describing a job with no specific examples**: a generic description ("I write code") doesn't fill two minutes naturally — specific projects and challenges give you real content to speak about.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identify the function of each phrase: 1) \"Sorry, you're cutting out a bit.\" 2) \"Just to confirm, you're saying we should delay?\" 3) \"Well, let me think...\"",
        reference: "1) Flagging a technical/audio problem on a call. 2) Checking understanding. 3) A filler buying time to think, not a sign of not knowing the answer.",
        points: ["these are standard call-management phrases, not signs of weakness"],
      },
      {
        kind: "transform",
        prompt: "Break this run-on description into shorter, clearer sentences: \"I work on the backend team and we maintain the API and also I've been working on this new pipeline project which has been interesting because we had to rethink how we handle events which come in out of order sometimes.\"",
        reference: "For example: *I work on the backend team, where we maintain the core API. Lately I've also been working on a new pipeline project — it's been interesting, since we had to rethink how we handle events that arrive out of order.*",
        points: ["broken into shorter sentences with clear pauses", "meaning preserved, easier to follow aloud"],
      },
      {
        kind: "produce",
        prompt: "Write a 3-sentence overview of your current main project, as if starting a 2-minute description.",
        reference: "For example: *I work as a backend engineer on a logistics platform. Most of my time right now goes into a new event-driven pipeline we're building. It's been a big shift from the old batch system we used before.*",
        points: ["brief overview followed by one specific detail", "short, clear sentences"],
      },
      {
        kind: "translate",
        prompt: "Translate: «Прости, связь прерывается. Правильно ли я понял, что дедлайн перенесли на пятницу? Можем вернуться к этому позже?»",
        reference: "*Sorry, you're cutting out a bit. Did I understand correctly that the deadline moved to Friday? Can we circle back to that later?*",
        points: ["call-management phrases rendered naturally", "checking-understanding structure used correctly"],
      },
      {
        kind: "speak",
        prompt: "In two minutes, describe your current job and one project you're working on, using at least one filler phrase and short, clear sentences.",
        reference: "For example: *I work as a [role] at [company]. Most of my time goes into [main responsibility]. Lately, I've also been working on [a specific project] — well, let me think how to put this — it's been interesting because [one specific challenge or detail].*",
        points: ["uses a natural filler rather than a silent pause", "structured as overview then specific detail", "stays close to two minutes with few long pauses"],
      },
    ],
    cards: [
      {
        slug: "en-b2-12-filler-phrases",
        cardType: "grammar",
        prompt: "Why is a short filler phrase better than a silent pause on a call?",
        shortAnswer: "A silent gap reads as hesitation or confusion; a filler like \"well, let me think\" sounds natural and buys you time without losing fluency.",
        answer: "Native speakers use fillers constantly in real conversation — using one isn't a sign of weak English, it's a normal part of thinking aloud.",
        say: "Well, let me think about how to put this.",
        tags: ["speaking", "work"],
      },
      {
        slug: "en-b2-12-checking-understanding",
        cardType: "dialogue",
        prompt: "What's a natural way to check you understood something on a call?",
        shortAnswer: "\"Just to confirm, you're saying...\" or \"So if I understood correctly...\"",
        answer: "This is standard professional practice, not a sign of poor listening — native speakers check understanding on calls constantly, especially over a bad connection.",
        say: "Just to confirm, you're saying we should delay the release?",
        tags: ["speaking", "work"],
      },
      {
        slug: "en-b2-12-short-sentences",
        cardType: "grammar",
        prompt: "Why do short, clear sentences sound more confident than one long run-on sentence?",
        shortAnswer: "Short sentences have natural pauses and clear structure; a long run-on sentence while searching for the next word sounds hesitant, even with correct grammar.",
        answer: "Breaking a long description into shorter pieces — overview, then specific points — also makes it easier for the listener to follow, which matters as much as fluency.",
        say: "I work on the backend team. Lately I've been building a new pipeline.",
        tags: ["speaking"],
      },
      {
        slug: "en-b2-12-two-minute-structure",
        cardType: "grammar",
        prompt: "What's a good structure for describing your job and projects for two minutes?",
        shortAnswer: "A brief overview, then 2-3 specific points with examples, then a short closing line.",
        answer: "This mirrors the structure of the B2 First Speaking long turn — a clear shape helps you fill the time naturally instead of running out of things to say or rambling.",
        say: "I work as a backend engineer on a logistics platform.",
        tags: ["speaking", "work"],
      },
    ],
  },
  // ------------------------------------------------------------------ EN-B2-35
  {
    moduleId: "EN-B2-35",
    videos: [
      { id: "Pfc81cLseAU", title: "Live IELTS Band 9 Speaking Simulation w/ Expert Assistance", channel: "E2 IELTS" },
      { id: "3Q-imlaEK6c", title: "B2 First for Schools Lara, Agustina and Mateo", channel: "English with Cambridge" },
      { id: "4pb-2fpRhgg", title: "Solar and wind beat coal for first time: BBC Learning English from the News", channel: "BBC Learning English" },
    ],
    goal: "Handle the four B2 First speaking tasks.",
    body: `## B2 First Speaking: four parts, about 14 minutes, usually with another candidate

**Part 1 — Interview** (2 minutes). The examiner asks each candidate personal questions (work, studies, free time, plans). Give a full sentence with a little extra detail, not a one-word answer: *"What do you do?"* → *"I work as a backend developer at a logistics company — I've been there about two years."*

**Part 2 — Long turn** (1 minute each, with photos). Compare two photos and answer a specific question about them (not just describe them). Structure: a quick comparison, then directly answer the question given, using language of speculation (*it looks like, they might be, I imagine*) since you often can't be certain from a photo.

**Part 3 — Collaborative task** (2 minutes). You and the other candidate discuss a set of options together, working toward a decision. This tests interaction: agreeing, disagreeing politely, inviting the other person's opinion.
*What do you think about this one? / I see your point, but I'd lean toward... / Shall we go with this one, then?*

**Part 4 — Discussion** (4 minutes). The examiner asks follow-up questions related to Part 3's topic, now addressed to both candidates, sometimes individually, sometimes together.

## Exam technique per part

- **Part 1**: extend every answer by one sentence; don't over-elaborate either.
- **Part 2**: answer the specific question asked, not just "describe the photos" — many candidates lose marks by only describing.
- **Part 3**: actively involve the other candidate (*what do you think?*); don't just state your own opinion and stop.
- **Part 4**: give a reasoned opinion, not just yes/no — "why" matters more than the answer itself.

## More examples

- Part 2 speculation language: *This one looks like it's at a conference — they might be taking a break between sessions.*
- Part 3 polite disagreement: *I see what you mean, but I think the second option solves the problem more directly.*`,
    traps: `- **One-word answers in Part 1**: these sound unprepared and waste the chance to show range — always extend with one extra detail.
- **Only describing the photos in Part 2, not answering the question**: the task always asks a specific question about the photos — answering it directly matters more than a full description.
- **Dominating or ignoring the other candidate in Part 3**: this is an interactive task; not inviting their opinion, or not responding to it, loses interaction marks regardless of your own fluency.
- **Flat yes/no answers in Part 4**: the examiner wants a reasoned opinion with a "because," not just agreement or disagreement.
- **Memorized, generic answers that don't fit the actual question asked**: this is noticeable to examiners and scores worse than an imperfect but genuine, on-topic answer.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identify the Part (1-4) and what it tests: 1) Comparing two photos and answering a specific question about them. 2) The examiner asks about your work and free time. 3) Discussing options together with the other candidate to reach a decision.",
        reference: "1) Part 2 — long turn, individual speaking with speculation language. 2) Part 1 — interview, personal questions. 3) Part 3 — collaborative task, interaction.",
        points: ["Part 2 needs speculation language and a direct answer to the given question", "Part 1 is personal, individual Q&A", "Part 3 tests interaction, not just individual fluency"],
      },
      {
        kind: "transform",
        prompt: "Extend this Part 1 answer: \"What do you do?\" — \"I'm a developer.\"",
        reference: "For example: *I'm a backend developer at a logistics company — I've been there for about two years, mostly working on our core API.*",
        points: ["extends with one or two extra specific details, not just a bare fact"],
      },
      {
        kind: "produce",
        prompt: "Write a 2-sentence response to a Part 3-style prompt, inviting the other candidate's opinion: you're discussing which of three tools to recommend for a new team.",
        reference: "For example: *I'd lean toward the first option, since it's the easiest to set up. What do you think — does that match what your team would need?*",
        points: ["states an opinion with a reason", "actively invites the other person's view"],
      },
      {
        kind: "translate",
        prompt: "Translate, suitable for Part 2 speculation: «Похоже, что это конференция — возможно, они на перерыве между сессиями.»",
        reference: "*It looks like a conference — they might be on a break between sessions.*",
        points: ["speculation language (looks like, might be) rendered correctly for an uncertain photo-based guess"],
      },
      {
        kind: "speak",
        prompt: "In 1 minute, answer this Part 2-style prompt: compare two work situations you can imagine (e.g. working in an office vs. working remotely) and say which looks more productive and why.",
        reference: "For example: *Both of these seem like reasonable ways to work. The office setup looks more collaborative, since people can ask quick questions in person. I'd say the remote one looks more productive for focused tasks, though, since there are fewer interruptions.*",
        points: ["directly answers the comparative question, not just describes", "uses speculation language appropriately"],
      },
    ],
    cards: [
      {
        slug: "en-b2-35-part1-extend",
        cardType: "grammar",
        prompt: "How should you answer a Part 1 interview question?",
        shortAnswer: "With a full sentence plus one extra detail — not a one-word answer, and not an over-long one either.",
        answer: "A one-word answer gives the examiner nothing to assess; a full sentence with a small extra detail shows natural range without rambling.",
        say: "I work as a backend developer — I've been there about two years.",
        tags: ["b2-first", "speaking"],
      },
      {
        slug: "en-b2-35-part2-answer-the-question",
        cardType: "grammar",
        prompt: "What's the most common mistake in Part 2 (the long turn with photos)?",
        shortAnswer: "Only describing the photos, instead of directly answering the specific question the task asks about them.",
        answer: "The task always includes a comparative or evaluative question beyond \"describe these\" — answering it is where most of the marks actually come from.",
        say: "This one looks more relaxed — they might be on a lunch break.",
        tags: ["b2-first", "speaking"],
      },
      {
        slug: "en-b2-35-part3-interaction",
        cardType: "dialogue",
        prompt: "What does Part 3 test that Parts 1 and 2 don't?",
        shortAnswer: "Interaction — actively inviting and responding to the other candidate's opinion, not just stating your own.",
        answer: "A strong individual opinion with no interaction still loses marks here, since the task is explicitly collaborative, working toward a joint decision.",
        say: "What do you think about this one? I see your point, but I'd lean toward the other option.",
        tags: ["b2-first", "speaking"],
      },
      {
        slug: "en-b2-35-part4-reasoned-opinion",
        cardType: "grammar",
        prompt: "What matters more in Part 4: your opinion, or your reason for it?",
        shortAnswer: "The reason — a flat yes/no answer scores worse than a reasoned opinion with a clear \"because.\"",
        answer: "Part 4 continues the Part 3 topic in a more discussion-like format, and the examiner is listening for how you justify a position, not just which side you take.",
        say: "I think that's the better option, mainly because it's easier to maintain long-term.",
        tags: ["b2-first", "speaking"],
      },
    ],
  },

  // ------------------------------------------------------------------ EN-B2-36
  {
    moduleId: "EN-B2-36",
    videos: [
      { id: "-4nV6CnQFQY", title: "IELTS Writing Task 2: How to Finally Break Through Band 6.5", channel: "E2 IELTS" },
      { id: "yG0VhICSLqk", title: "E2 IELTS Writing | 7 Steps to Achieve Band 7+", channel: "E2 IELTS" },
      { id: "MYjUEFeQv7w", title: "IELTS Writing Task 1: Vocabulary for Accurate Data", channel: "IELTS Liz" },
    ],
    goal: "Know what IELTS Academic asks for and what a 6.5 needs in each paper.",
    body: `## IELTS Academic: four papers, one overall band score

IELTS scores each paper 1–9, then averages (with rounding) to an overall band. A 6.5 overall is a common requirement for jobs and some visas, roughly comparable to a strong B2.

**Listening** (40 questions, 4 sections, increasing difficulty, heard once). A 6.5 needs roughly 23–26 correct out of 40. Unlike B2 First, you only hear it once — note-taking while listening matters more here.

**Reading** (40 questions, 3 passages, increasing difficulty, 60 minutes). Task types include matching headings, True/False/Not Given, and sentence completion. A 6.5 needs roughly 23–27 correct out of 40. *Not Given* is the trap category: it means the text simply doesn't address the claim, not that the claim is false.

**Writing** (2 tasks, 60 minutes). Task 1: describe a graph, chart, process, or diagram objectively, in at least 150 words — no opinions, just data and trends. Task 2: a 250-word essay responding to a statement or question, more heavily weighted than Task 1. Both are scored on Task Achievement, Coherence and Cohesion, Lexical Resource, and Grammatical Range and Accuracy.

**Speaking** (3 parts, 11–14 minutes, one-on-one with an examiner). Part 1: short personal questions. Part 2: a 2-minute long turn on a given topic card, after 1 minute to prepare notes. Part 3: a discussion extending Part 2's theme with more abstract questions.

## How a 6.5 differs from a B2 First pass

Both sit around the B2 level, but IELTS gives a single number per skill with no fixed pass/fail threshold — a 6.5 is a target you choose to aim for, not a binary result. IELTS Writing Task 1 (describing a graph) has no equivalent at all in B2 First, and needs its own specific practice: objective, data-focused language (*rose sharply, remained stable, fluctuated*), never opinions.

## More examples

- Reading trap: *"The study was conducted in 2020"* when the text only says *"a study was conducted recently"* with no year → **Not Given**, not False.
- Task 1 language: *Sales rose sharply between 2019 and 2021, before levelling off in 2022.*`,
    traps: `- **Confusing "False" and "Not Given" in Reading**: False means the text contradicts the statement; Not Given means the text simply doesn't mention it either way — a very common source of lost points.
- **Giving opinions in Writing Task 1**: Task 1 is purely descriptive — no "I think" or evaluative language, only objective description of the data.
- **Underwriting Task 2's word count or running out of time for it**: Task 2 counts for more of the writing score than Task 1, so time (and words) should be allocated accordingly — roughly 20 minutes for Task 1, 40 for Task 2.
- **Treating Speaking Part 2 as a memorized script**: examiners notice over-rehearsed, generic answers that don't fit the actual topic card given.
- **Assuming a 6.5 is a pass/fail threshold like B2 First**: IELTS has no pass or fail — a 6.5 is simply the band score a particular job or visa requires, and each paper is scored and reported separately.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identify the IELTS paper and task type: 1) Describing a line graph showing sales trends, no opinions. 2) 40 questions including True/False/Not Given, three passages. 3) A 2-minute talk on a given topic card after 1 minute of preparation.",
        reference: "1) Writing Task 1. 2) Reading. 3) Speaking Part 2 (the long turn).",
        points: ["Writing Task 1 is objective graph/data description", "Reading includes the True/False/Not Given task type", "Speaking Part 2 is a prepared long turn"],
      },
      {
        kind: "transform",
        prompt: "Decide True, False, or Not Given, given the text says \"A study was conducted recently on this topic\": the claim is \"The study was conducted in 2020.\"",
        reference: "*Not Given* — the text doesn't specify a year, so there's no basis to call the claim true or false.",
        points: ["Not Given applies when the text simply doesn't address the specific claim"],
      },
      {
        kind: "produce",
        prompt: "Write 2 objective sentences describing a trend, suitable for IELTS Writing Task 1 (no opinions): imagine a graph showing website traffic rising then levelling off.",
        reference: "For example: *Website traffic rose sharply between January and March, before levelling off for the remainder of the year. Overall, traffic more than doubled over the period shown.*",
        points: ["purely descriptive, data-focused language, no personal opinion"],
      },
      {
        kind: "translate",
        prompt: "Translate, suitable for Task 1: «Продажи резко выросли между 2019 и 2021 годом, а затем стабилизировались в 2022.»",
        reference: "*Sales rose sharply between 2019 and 2021, before levelling off in 2022.*",
        points: ["objective trend-description vocabulary used correctly"],
      },
      {
        kind: "speak",
        prompt: "In 30 seconds, explain the main structural difference between B2 First Speaking and IELTS Speaking.",
        reference: "For example: *B2 First Speaking has two candidates and a collaborative task; IELTS Speaking is one-on-one with the examiner the whole time, and Part 2 is a prepared long turn from a topic card rather than photos.*",
        points: ["mentions the one-on-one format and the prepared long turn from a topic card"],
      },
    ],
    cards: [
      {
        slug: "en-b2-36-false-vs-not-given",
        cardType: "grammar",
        prompt: "What's the difference between False and Not Given in IELTS Reading?",
        shortAnswer: "False means the text contradicts the claim; Not Given means the text simply never addresses it.",
        answer: "This is one of the most common point losses in IELTS Reading — test-takers often mark Not Given as False because the claim \"feels\" unsupported, when the real issue is the text never mentions it at all.",
        say: "The text doesn't mention the exact year, so that claim is Not Given.",
        tags: ["ielts"],
      },
      {
        slug: "en-b2-36-task1-objective",
        cardType: "grammar",
        prompt: "What's the one firm rule for IELTS Writing Task 1?",
        shortAnswer: "Stay purely descriptive — no opinions, just objective description of the data and its trends.",
        answer: "This is the one IELTS task with no B2 First equivalent at all, and the error most specific to it is slipping into evaluative language that belongs in Task 2, not Task 1.",
        say: "Sales rose sharply before levelling off in 2022.",
        tags: ["ielts"],
      },
      {
        slug: "en-b2-36-band-score",
        cardType: "grammar",
        prompt: "How does IELTS scoring differ from B2 First's pass/fail?",
        shortAnswer: "IELTS reports a band score (1-9) per paper and overall, with no pass or fail — the required band depends on what you need it for.",
        answer: "A 6.5 isn't a universal threshold; it's simply the number a particular job, university, or visa application happens to require.",
        say: "I need an overall band of 6.5 for this application.",
        tags: ["ielts"],
      },
      {
        slug: "en-b2-36-speaking-format",
        cardType: "grammar",
        prompt: "How does IELTS Speaking Part 2 differ from B2 First Speaking Part 2?",
        shortAnswer: "IELTS gives a topic card and 1 minute to prepare notes before a 2-minute talk, one-on-one with the examiner — no photos, no second candidate.",
        answer: "This preparation time changes the technique: use it to jot down a few key points rather than full sentences, so you're speaking naturally rather than reading notes.",
        say: "I'll use the minute to jot down a few key points before I start talking.",
        tags: ["ielts"],
      },
    ],
  },
];
