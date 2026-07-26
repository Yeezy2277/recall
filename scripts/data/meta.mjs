// Interview meta — the non-STAR questions every loop includes.
export const meta = [
  {
    slug: "meta-why-company", topic: "interview-meta", kind: "behavioral", difficulty: "easy",
    prompt: "Why do you want to work here?",
    tags: ["why-us", "motivation"],
    shortAnswer: "Research-based: name something specific about THIS company (product, tech, engineering culture, a blog/talk) + connect it to what you do and want. Generic enthusiasm reads as 'I applied everywhere'. 2–3 sentences, specific.",
    answer: `Never generic. Structure:
1. **One specific thing about them** — the product/problem, their tech stack, an engineering blog post/talk, how they work.
2. **Connect it to you** — why it fits your strengths and what you want (US remote, own a frontend surface end-to-end, strong practices).

> ⚠️ Do the homework: skim their product, careers page, eng blog, and the JD. Mentioning something concrete ("I saw you're doing X on Y") beats any amount of generic enthusiasm. Prepare this **per company** — it's the easiest question to fail by winging.`,
    related: ["exp-why-us", "meta-questions-to-ask"],
  },
  {
    slug: "meta-questions-to-ask", topic: "interview-meta", kind: "behavioral", difficulty: "easy",
    prompt: "Do you have any questions for us?",
    tags: ["questions", "closing"],
    shortAnswer: "Always yes — it signals engagement and lets you evaluate them. Ask about the team's biggest challenge, how work is planned/shipped, code review & testing culture, how remote/async works, and what success looks like in 90 days. Avoid asking things a 30-sec site visit answers.",
    answer: `**Always** have 3–5 ready — "no questions" reads as disinterest, and this is how *you* vet *them*. Strong ones:
- "What's the team's **biggest challenge** right now?"
- "How does work get **planned and shipped** — review, testing, deploy cadence?"
- "How does **remote/async** actually work here across timezones?"
- "What does **success in the first 90 days** look like for this role?"
- "How do engineers **grow** here — is there a path toward tech-lead?"
- (To an engineer) "What do you like / what would you change?"

> Tailor 1–2 to something they said earlier in the loop. Avoid questions answered by their homepage.`,
    related: ["meta-why-company", "meta-remote"],
  },
  {
    slug: "meta-salary", topic: "interview-meta", kind: "behavioral", difficulty: "medium",
    prompt: "What are your compensation expectations?",
    tags: ["salary", "negotiation"],
    shortAnswer: "Anchor with a researched range for the role/market, stay flexible, and try to get THEIR range first. For US-remote/B2B contract, know your target (monthly/annual) and frame it as 'looking for X range, open to discussing the whole package'. Don't lowball or blurt a single number early.",
    answer: `Approach:
- **Deflect early if you can:** "I'd love to understand the **range you have budgeted** — I'm confident we can align if the role's a fit."
- **If pushed, give a researched range** for the role/seniority/market (US-remote rates differ from local). Anchor at a number you'd be happy with, and stay **flexible on the package** (base, contract rate, equity, etc.).
- Know your **walk-away** and your **target** before the call.

> ⚠️ Don't name a single low number early — it caps you. Research US-remote / nearshore contract rates for senior FE so your range is credible. Keep it collaborative, not adversarial.`,
    related: ["meta-availability", "exp-why-us"],
  },
  {
    slug: "meta-remote", topic: "interview-meta", kind: "behavioral", difficulty: "easy",
    prompt: "How do you work effectively as a remote engineer?",
    tags: ["remote", "communication"],
    shortAnswer: "I'm on UTC-3 with full US-East overlap, so I'm reachable in real time. I over-communicate in writing (clear PRs, status, decisions), work async-friendly (docs over meetings), flag blockers early, and keep a predictable schedule. Remote works when communication is proactive, not on-demand.",
    answer: `Concrete habits (and lead with the timezone):
- **Overlap:** "I'm on **UTC-3** — 1–2h ahead of US Eastern with a full working day of overlap with US East, so I'm reachable in real time, not offset."
- **Written-first:** clear **PR descriptions**, decisions written down, proactive **status updates** — reduce the need for meetings.
- **Async-friendly:** default to docs/threads so people in other timezones aren't blocked on me.
- **Flag blockers early**, keep a predictable schedule.

> Remote success = **proactive communication**. Frame it as a strength you've deliberately built your setup around.`,
    related: ["exp-why-us", "exp-sao-paulo"],
  },
  {
    slug: "meta-closing", topic: "interview-meta", kind: "behavioral", difficulty: "easy",
    prompt: "Anything else you'd like to add? / Why should we hire you?",
    tags: ["closing", "pitch"],
    shortAnswer: "A 2-sentence close: reaffirm the fit (I own frontend end-to-end incl. the pipeline, and everything I claim is inspectable in my portfolio), express genuine interest, and — for anything you flubbed — briefly correct it. End confident, not desperate.",
    answer: `Use the opening they give you:
- **Reaffirm fit (2 sentences):** "To close — I own a frontend surface end-to-end, including the pipeline that ships it, and unusually, **everything on my résumé is inspectable** in my public portfolio. I'd be excited to bring that ownership here."
- **Repair:** if you fumbled an answer earlier, this is your chance to add the point you missed — briefly.
- **Interest:** a genuine one-liner on why this role/team.

> Confident and concise. Don't ramble or sound needy. This is the last thing they remember.`,
    related: ["exp-proudest", "meta-why-company"],
  },
  {
    slug: "meta-availability", topic: "interview-meta", kind: "behavioral", difficulty: "easy",
    prompt: "When could you start? / logistics (notice, contract vs full-time).",
    tags: ["logistics", "contract"],
    shortAnswer: "Know your answer cold: availability/start date, full-time vs B2B contract preference (you're open to both), that you work US East Coast hours from São Paulo (UTC-3), and your setup for invoicing/contracting if relevant. Keep it simple and confident.",
    answer: `Have the practical answers ready so you're not caught off guard:
- **Start date / availability** — a clear answer.
- **Full-time vs B2B contract** — "open to both" (you are), and you can invoice as a contractor if that suits them.
- **Hours/location** — "I work **US East Coast hours from São Paulo (UTC-3)** — 1–2h ahead of US Eastern, full overlap."
- Anything about equipment, tax/contracting logistics — handle briefly; don't over-share.

> These are easy points to lose by fumbling. Rehearse a clean, confident 1-liner for each.`,
    related: ["exp-why-us", "meta-salary"],
  },
  {
    slug: "meta-star-structure", topic: "interview-meta", kind: "behavioral", difficulty: "easy",
    prompt: "How should you structure a behavioral answer?",
    tags: ["star", "technique"],
    shortAnswer: "STAR: Situation (brief context) → Task (your goal) → Action (what YOU did — the bulk) → Result (outcome + learning). Keep S/T short, spend 60–70% on Action, quantify the Result if you can. Use 'I', not 'we'. ~1.5–2.5 min.",
    answer: `**STAR**:
- **S**ituation — brief context (1–2 sentences).
- **T**ask — your specific goal/responsibility.
- **A**ction — what **you** did; the bulk (60–70%). Say "**I**", not "we".
- **R**esult — outcome + what you learned; **quantify** if honest to.

Delivery: **~1.5–2.5 minutes**. Don't front-load a 90-second Situation. If they want more, they'll ask — end by inviting ("happy to go deeper").

> Prep 6–8 flexible stories; most prompts map to one you already have. Practice **out loud** — reading ≠ saying it smoothly.`,
    related: ["exp-pitch", "beh-quantify-impact"],
  },
];
