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
];
