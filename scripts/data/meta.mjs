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
    related: ["exp-why-europe", "meta-questions-to-ask"],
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
    slug: "meta-salary", topic: "interview-meta", kind: "behavioral", difficulty: "hard",
    prompt: "What are your compensation expectations? / What are you making now?",
    tags: ["salary", "negotiation", "contract"],
    shortAnswer: "Get their range first. If pushed, give a range whose bottom you'd be happy with: ~$6,000–7,500/month (≈$37–45/h) for senior fullstack contract work from LatAm, scaled to the employer type. Never anchor on your current rate (it's below market); answer 'current' questions with expectations. Contract ≠ salary: you cover taxes, vacation and equipment, so price that in.",
    answer: `**Your numbers (estimates from 2026 LatAm-remote postings; re-check every few weeks):**

| Employer type | Typical range | Your ask |
|---|---|---|
| LatAm agency / nearshore (BairesDev-style) | ~$3,600–5,800/mo | **$5,000–6,000** |
| US startup hiring in LatAm directly / via EOR | ~$4,500–7,000+/mo | **$6,000–7,500** |
| Hourly contract | ~$30–50/h | **$38–45/h** |
| EU / Russian-speaking companies abroad | ~€3,500–5,500/mo | **€4,500–5,500** |

- **Walk-away:** decide it before the call (e.g. **$4,500/mo**). Below it, say no politely.
- **Contract math:** as a contractor you pay your own taxes, vacation, sick days, hardware. A contract rate should be ~20–30% above an equivalent salary.

**Scripts:**
- *Early ("What are your expectations?"):* "I'd like to learn more about the scope first. Could you share the budgeted range for this role? If it's in a reasonable market range for a senior fullstack contractor, I'm confident we'll align."
- *Pushed for a number (Europe):* "For a senior frontend contract role, I'm targeting **€4,500 to €5,500 a month**, depending on scope and the overall package." Then **stop talking**. (Review this range for each market before the call: Lisbon-local salaries run lower than remote EU contracts.)
- *Hourly:* "Around **$40–45 an hour**, depending on scope and hours."
- *"What are you making now?":* "My current contract isn't a useful benchmark for this role. Based on the market for this level, I'm targeting $X–Y." Never say the number.
- *"That's above our budget":* "What range do you have? I'm flexible on structure: rate, hours, a review after 3 months." Don't drop more than ~10% on the spot; ask for time to think.
- *Offer received:* "Thank you, I'm excited about it. Can I get back to you by {day}?" Always take a day. Counter once, politely, with a reason (scope, the three-tier experience, competing process if true).

> ⚠️ The first number said out loud becomes the ceiling. Range bottom = a number you'd be happy with, not your minimum.
> ⚠️ Your current rate is well below the US-remote market: treat it as irrelevant, never as a reference point.
> Ask agencies what the **client** pays vs. what you get; a 40–60% markup is common, and knowing it helps you negotiate.`,
    related: ["meta-availability", "exp-why-europe"],
  },
  {
    slug: "meta-remote", topic: "interview-meta", kind: "behavioral", difficulty: "easy",
    prompt: "How do you work effectively as a remote engineer?",
    tags: ["remote", "communication"],
    shortAnswer: "I'm in Lisbon on the European working day, so I'm reachable in real time. I over-communicate in writing (clear PRs, status, decisions), work async-friendly, flag blockers early, and keep a predictable schedule. I already work remotely with a team spread across Europe.",
    answer: `Concrete habits (and lead with the timezone):
- **Overlap:** "I'm in **Lisbon** (UTC+0, +1 in summer): the same day as London, one hour behind Paris and Berlin."
- **Written-first:** clear **PR descriptions**, decisions written down, proactive **status updates**.
- **Async-friendly:** default to docs/threads so people in other timezones aren't blocked on me. I do this today with a team in Europe.
- **Flag blockers early**, keep a predictable schedule.

> Remote success = **proactive communication**. Frame it as a strength you've deliberately built your setup around.`,
    related: ["exp-why-europe", "exp-lisbon"],
  },
  {
    slug: "meta-closing", topic: "interview-meta", kind: "behavioral", difficulty: "easy",
    prompt: "Anything else you'd like to add? / Why should we hire you?",
    tags: ["closing", "pitch"],
    shortAnswer: "A 2-sentence close: reaffirm the fit (I own features end-to-end, UI to API to release, and the patterns are inspectable in my public projects), express genuine interest, and — for anything you flubbed — briefly correct it. End confident, not desperate.",
    answer: `Use the opening they give you:
- **Reaffirm fit (2 sentences):** "To close: I own features end-to-end, from the React UI through the Node or Java service to the release, and I've rebuilt the patterns from my NDA work in **public, inspectable** projects. I'd be excited to bring that ownership here."
- **Repair:** if you fumbled an answer earlier, this is your chance to add the point you missed — briefly.
- **Interest:** a genuine one-liner on why this role/team.

> Confident and concise. Don't ramble or sound needy. This is the last thing they remember.`,
    related: ["exp-proudest", "meta-why-company"],
  },
  {
    slug: "meta-availability", topic: "interview-meta", kind: "behavioral", difficulty: "easy",
    prompt: "When could you start? / logistics (notice, contract vs full-time).",
    tags: ["logistics", "contract"],
    shortAnswer: "Know your answer cold: ~1 month notice, a start date, a registered sole proprietorship for B2B invoicing, full-time vs B2B contract (open to both), European working hours from Lisbon (UTC+0/+1). Keep it simple and confident.",
    answer: `Have the practical answers ready so you're not caught off guard:
- **Start date / notice:** "About a month: my current contract has a one-month notice period."
- **Contracting setup:** "I already invoice as a registered sole proprietor, so a B2B contract is straightforward; I'm also open to full-time through an EOR."
- **Full-time vs B2B contract:** "open to both", and you can invoice as a contractor if that suits them.
- **Hours/location:** "I'm in **Lisbon, Portugal**, on UTC+0 (UTC+1 in summer): full overlap with UK and EU working hours."
- **Right to work:** state your exact status in one sentence (residence permit, or B2B contracting so no sponsorship is needed). Have it ready; it's the first screening question in Europe.
- Anything about equipment, tax/contracting logistics: handle briefly; don't over-share.

> These are easy points to lose by fumbling. Rehearse a clean, confident 1-liner for each.`,
    related: ["exp-why-europe", "meta-salary"],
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
