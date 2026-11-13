// Industry cards: talking about iGaming, the market map, the vocabulary, and
// the "why are you leaving" answer. Market facts are as of mid-2026; M&A moves
// fast in this industry, so re-check before an interview.
export const market = [
  {
    slug: "igaming-talk", topic: "interview-meta", kind: "behavioral", difficulty: "medium",
    prompt: "You work in iGaming. How do you feel about that? / How do you talk about the domain?",
    tags: ["igaming", "framing", "anakatech"],
    shortAnswer: "Calm and short, then straight to the engineering: \"It's a B2B platform for licensed operators. I work on the back office: reporting, permissions, multi-brand data, and the time-zone changes Brazil's licensing rules required. The problems are the ones any admin product with compliance requirements has.\" No apologies, no hiding, no renaming it to \"gaming\".",
    answer: `**The line:**
> "It's a B2B platform for **licensed operators**. I work on the back office: reporting, permissions, multi-brand data, and the time-zone changes Brazil's licensing rules required. The engineering problems are the ones any admin product with compliance requirements has."

**Why this works:** B2B (an internal tool for operators, not consumer casino marketing), regulated (licensed markets, not grey ones), compliance (Brazil work reads as regulatory engineering). Every bullet under the role is domain-neutral.

**If they push ("are you comfortable with gambling?"):**
> "I build tools for regulated operators, where licensing, reporting and responsible-gambling rules are the point of the work. What I'm looking for next is the engineering: owning a product surface. The domain is open."

**Inside iGaming** the same role is an advantage: say "operators", "back office", "aggregator", "jackpots and tournaments", "Brazil's regulated market" without explaining them. See \`igaming-terms\`.

> ⚠️ Never rename it to "gaming": interviewers hear video games, and the first product question exposes it.
> ⚠️ Don't defend the industry or argue ethics. One calm sentence, then the work.
> ⚠️ Public portfolio: Podium shifts the domain to e-commerce promos because of the NDA. If asked: "the original is tournaments and jackpots for iGaming; publicly I moved the pattern to e-commerce."`,
    related: ["exp-anakatech", "exp-anakatech-brazil-tz", "igaming-terms", "exp-why-leaving"],
  },
  {
    slug: "igaming-map", topic: "interview-meta", kind: "behavioral", difficulty: "easy",
    prompt: "Who are the main players in iGaming, and where does Anakatech sit?",
    tags: ["igaming", "market", "research"],
    shortAnswer: "Three layers. Operators run the sites and hold the licences (Flutter, Entain, bet365, DraftKings, Evoke, Betsson, Allwyn, FDJ United; Betano and Superbet in Brazil). Suppliers make the content (Evolution, Playtech, Light & Wonder, IGT, Aristocrat, Pragmatic Play, Games Global, Hacksaw) or the sports data (Sportradar, Genius, Kambi). Platforms and aggregators connect them (SoftSwiss, EveryMatrix, GiG, BetConstruct, Altenar). Anakatech is a B2B aggregator with a promo layer: the middle layer.",
    answer: `**As of mid-2026; re-check before an interview, deals happen every quarter.**

| Layer | What they do | Examples |
|---|---|---|
| **Operators (B2C)** | Hold the licence, run the brands, own the players | Flutter (FanDuel, Paddy Power, Betfair, PokerStars, Sisal), Entain (Ladbrokes, Coral; BetMGM JV), bet365, DraftKings, Evoke (888, William Hill), Betsson, LeoVegas (MGM), Allwyn, FDJ United (Kindred/Unibet), Super Group (Betway) |
| **Brazil** | The newly regulated market (licences from 2025) | Betano (Kaizen Gaming), Superbet, bet365 |
| **Content suppliers** | Build the games | Evolution (live casino, NetEnt, Red Tiger, Nolimit City), Playtech, Light & Wonder, IGT, Aristocrat (NeoGames), Pragmatic Play, Games Global, Hacksaw |
| **Sports & data** | Odds, feeds, sportsbook engines | Sportradar, Genius Sports, Kambi |
| **Platforms / aggregators** | PAM, back office, one integration to many studios | SoftSwiss, EveryMatrix, GiG, BetConstruct, Altenar; **Anakatech** sits here |

**How to use it:**
- Before an interview, place the company in a layer. "You're a supplier, so your clients are operators like the ones I build the back office for" is a strong opener.
- Moving "up" (Evolution, Playtech, Flutter): pitch scale and process. Moving to a smaller company: pitch ownership. See \`exp-why-leaving\`.
- Prefer **regulated-market** companies. Crypto and grey-market casinos hire contractors easily, but they break the "regulated operators" story on your résumé.`,
    related: ["igaming-terms", "igaming-talk", "exp-why-leaving", "meta-why-company"],
  },
  {
    slug: "igaming-terms", topic: "interview-meta", kind: "technical", difficulty: "medium",
    prompt: "iGaming vocabulary: what are PAM, RGS, an aggregator, GGR/NGR, RTP, seamless wallet, KYC/AML?",
    tags: ["igaming", "glossary"],
    shortAnswer: "PAM = player account management (registration, wallet, KYC, bonuses, limits): the operator's core. RGS = remote game server that runs certified game logic. Aggregator = one integration that gives an operator many studios' games. GGR = stakes minus wins; NGR = GGR minus bonuses and taxes (exact definition is contractual). RTP = share of stakes a game returns over time. Seamless wallet = the game calls the operator's wallet per bet. KYC/AML = identity and money-laundering checks. Know these; claim only what you built.",
    answer: `**Architecture**
- **Operator:** licensed B2C business; owns players and brands.
- **PAM (Player Account Management):** registration, wallet, KYC, bonuses, limits, self-exclusion. The operator's system of record.
- **RGS (Remote Game Server):** runs a game's maths and outcomes; certified by test labs.
- **Aggregator:** one API to many game studios, so an operator integrates once. Anakatech is one, with promo tools on top.
- **Wallet integration:** *seamless* (the game calls the operator's wallet on every bet/win) vs *transfer* (move a balance into the game first). Needs idempotent transaction ids and rollbacks.

**Money and reporting**
- **GGR** (gross gaming revenue) = stakes minus wins. **NGR** = GGR minus bonuses, taxes and some fees; the exact formula is in each contract. Supplier revenue share is usually on one of them.
- **RTP** (return to player): % of stakes a game pays back over the long run; **volatility**: how bursty the wins are.
- Money in **minor units**, reports by the operator's **legal day** (what the Brazil time-zone work was about).

**Regulation**
- **KYC / AML:** identity verification and anti-money-laundering checks.
- **Responsible gambling:** deposit/loss limits, cool-off, self-exclusion.
- **Regulators:** UKGC (UK), MGA (Malta), Brazil's Secretariat of Prizes and Bets (SPA, Ministry of Finance), iGaming Ontario.
- **Test labs:** GLI, BMM, eCOGRA certify games and RNGs.

**Promotions (your area):** tournaments with leaderboards and prize tiers, jackpots (fixed, progressive, network), free rounds.

> ⚠️ Know all of these; **claim** only back office, reporting, promo tools, multi-brand permissions and the Brazil work. PAM, wallets and KYC you understand, you didn't build.`,
    related: ["igaming-map", "igaming-talk", "exp-anakatech", "exp-anakatech-prize-migration"],
  },
  {
    slug: "exp-why-leaving", topic: "my-experience", kind: "behavioral", difficulty: "hard",
    prompt: "Why are you leaving Anakatech? / Why us?",
    tags: ["transitions", "framing", "anakatech", "why-us"],
    shortAnswer: "Contract framing: \"I'm on that project through an outstaffing vendor. I'd rather contract directly with a product team, closer to the decisions.\" Then one sentence tailored to them: scale and process for a bigger company, ownership for a smaller one, the CMS/media domain outside iGaming. Never criticise Anakatech or InDevLabs, never cite money, no NDA details.",
    answer: `**Base (true and strong):**
> "I'm on that project through an **outstaffing vendor**. I'd like to contract **directly** with a product team, where I'm closer to the decisions and the users. As a B2B contractor, moving between engagements is normal."

**Then tailor one sentence:**
- **Bigger (Evolution, Playtech, Flutter, a large agency):** "I want to work at a bigger scale: more users, mature review and release processes."
- **Smaller / startup:** "I want to own the whole frontend and shape the product, not a slice of it."
- **Outside iGaming (media, e-commerce, Contentful partners):** "My Paris Match work on Contentful is the part I want to grow: editor tooling, content pipelines, headless front ends."
- **"Why us"** always ends with something specific to them (see \`meta-why-company\`).

**"Isn't this a step down?"** (rare, since Anakatech isn't a household name):
> "I pick engagements for the work, not the logo. Here I'd own X, which is what I'm after."

> ⚠️ No criticism of Anakatech, InDevLabs or colleagues. No "the money is better". No NDA details.
> ⚠️ Notice: about a month (see \`meta-availability\`). Keep the search confidential: ask agencies never to send your profile to Anakatech or InDevLabs.`,
    related: ["exp-anakatech", "exp-leaving-media", "meta-why-company", "igaming-map", "meta-availability"],
  },
];
