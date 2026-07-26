// Web security interview questions.
export const security = [
  {
    slug: "sec-xss", topic: "security", kind: "technical", difficulty: "medium",
    prompt: "What is XSS and how do you prevent it?",
    tags: ["xss", "owasp"],
    shortAnswer: "Cross-Site Scripting: injecting malicious JS that runs in a victim's browser (stored, reflected, DOM-based). Prevent by escaping/encoding output by context, avoiding innerHTML/dangerouslySetInnerHTML with untrusted data (sanitize with DOMPurify), and a Content-Security-Policy as defense in depth.",
    answer: `**XSS** runs attacker JS in a victim's session (steal cookies/tokens, act as them). Types: **stored** (persisted, e.g. a comment), **reflected** (in a URL/param echoed back), **DOM-based** (client writes untrusted data to the DOM).

Prevent:
- **Contextual output encoding/escaping** — frameworks like React escape by default in JSX.
- **Avoid \`innerHTML\` / \`dangerouslySetInnerHTML\`** with untrusted input; if you must render HTML, **sanitize** (DOMPurify).
- **CSP** as defense-in-depth (blocks inline/unknown scripts).
- Set cookies **\`httpOnly\`** so stolen script can't read them.`,
    related: ["sec-csp", "sec-cookies", "sec-sanitization"],
  },
  {
    slug: "sec-csrf", topic: "security", kind: "technical", difficulty: "medium",
    prompt: "What is CSRF and how do you defend against it?",
    tags: ["csrf", "owasp"],
    shortAnswer: "Cross-Site Request Forgery: a malicious site makes the victim's browser send an authenticated request (cookies auto-attach) to your site to perform an action. Defend with SameSite cookies (Lax/Strict), anti-CSRF tokens, and checking Origin/Referer. JWT-in-header (not cookie) auth isn't CSRF-prone.",
    answer: `**CSRF** tricks a logged-in victim's browser into sending a state-changing request to your site — cookies are attached **automatically**, so the request looks authentic.

Defenses:
- **\`SameSite\` cookies** (\`Lax\` default, \`Strict\`) — the browser won't send the cookie on cross-site requests. Biggest lever today.
- **Anti-CSRF tokens** — a per-session token in a form/header the attacker can't read.
- **Check \`Origin\`/\`Referer\`** on state-changing requests.

Note: auth via **Authorization header (JWT)** rather than cookies isn't CSRF-prone, because the token isn't auto-sent cross-site.`,
    related: ["sec-cookies", "sec-cors", "depot-two-auth"],
  },
  {
    slug: "sec-cors", topic: "security", kind: "technical", difficulty: "medium",
    prompt: "What does CORS actually protect, and what does it NOT?",
    tags: ["cors"],
    shortAnswer: "CORS is a browser mechanism controlling which origins can READ cross-origin responses (via Access-Control-Allow-Origin). It protects users' browsers, not your server — it's not authorization. curl/servers ignore it. Don't confuse a permissive ACAO with an open security hole; auth still guards the data.",
    answer: `**CORS** relaxes the browser's same-origin policy: it lets a server declare which **origins** may **read** a cross-origin response (\`Access-Control-Allow-Origin\`), with a **preflight** (OPTIONS) for non-simple requests.

Key misconceptions:
- It's a **browser** control — \`curl\`/server-to-server ignore it. It's **not authorization**; your API still needs auth.
- \`ACAO: *\` isn't inherently a hole — the data is still guarded by tokens/auth.

In Depot I made CORS **per-token** (allowlist of origins, echoed back, else 403) — but I'm clear that's *browser* scoping, and the real gate is the token.`,
    related: ["depot-cors", "sec-csrf"],
  },
  {
    slug: "sec-csp", topic: "security", kind: "technical", difficulty: "medium",
    prompt: "What is a Content Security Policy (CSP)?",
    tags: ["csp", "xss"],
    shortAnswer: "A response header allowlisting where resources (scripts, styles, images, connections) may load from — a strong defense-in-depth against XSS. e.g. script-src 'self' blocks inline and third-party scripts. Use nonces/hashes for needed inline scripts; start in report-only mode.",
    answer: `A **CSP** header tells the browser which sources are allowed for each resource type (\`script-src\`, \`style-src\`, \`img-src\`, \`connect-src\`…). It's the strongest **defense-in-depth** against XSS: even if injection happens, an inline/unknown script won't execute.

- \`script-src 'self'\` blocks inline + third-party scripts; allow specific needed ones via **nonce** or **hash**.
- Roll out with **\`Content-Security-Policy-Report-Only\`** first to catch breakage before enforcing.

(Artifacts/strict CSP environments are why inline scripts need nonces.)`,
    related: ["sec-xss"],
  },
  {
    slug: "sec-password-storage", topic: "security", kind: "technical", difficulty: "medium",
    prompt: "How should passwords be stored?",
    tags: ["auth", "hashing"],
    shortAnswer: "Never plaintext or fast hashes (MD5/SHA). Use a slow, salted, adaptive hash: bcrypt, scrypt, or argon2. Salt (built into these) defeats rainbow tables; the work factor slows brute force. Verify by hashing the input and comparing. Depot uses bcrypt (cost 10).",
    answer: `Never store plaintext, and never a **fast** hash (MD5/SHA-256) — GPUs brute-force those.

Use a **slow, salted, adaptive** password hash: **bcrypt**, **scrypt**, or **argon2**:
- **Salt** (per-password, built in) defeats rainbow tables and makes identical passwords hash differently.
- A tunable **work factor** keeps it slow as hardware improves.

Verify by hashing the attempt and comparing. (Depot: **bcrypt cost 10**. And note: for high-entropy **tokens** — not passwords — a fast **SHA-256** is correct, since brute force is already infeasible.)`,
    related: ["depot-two-auth", "sec-auth-tokens"],
  },
  {
    slug: "sec-auth-tokens", topic: "security", kind: "technical", difficulty: "medium",
    prompt: "How do you store and handle auth tokens safely on the client?",
    tags: ["auth", "tokens"],
    shortAnswer: "Prefer httpOnly + Secure + SameSite cookies (JS can't read them → XSS can't steal them; SameSite mitigates CSRF). Avoid localStorage for tokens (readable by any XSS). Short-lived access tokens + refresh, and revocation strategy. Never expose secrets in the bundle.",
    answer: `- **httpOnly + Secure + SameSite cookie** is usually safest: JavaScript **can't read it**, so an XSS can't exfiltrate it, and \`SameSite\` mitigates CSRF. (Depot's admin session works this way.)
- **Avoid \`localStorage\`** for auth tokens — **any XSS** can read it.
- **Short-lived** access tokens + **refresh** tokens, plus a revocation plan (JWTs can't be revoked before expiry).
- Never ship secrets in client bundles (they're public); keep them server-side.`,
    related: ["sec-cookies", "sec-password-storage", "sd-auth-scale"],
  },
  {
    slug: "sec-cookies", topic: "security", kind: "technical", difficulty: "easy",
    prompt: "Explain the important cookie security flags.",
    tags: ["cookies"],
    shortAnswer: "httpOnly: JS can't read it (XSS protection). Secure: only sent over HTTPS. SameSite (Lax/Strict/None): controls cross-site sending (CSRF protection). Set an appropriate expiry/Max-Age and scope with Domain/Path. Sensitive session cookies should be all three: httpOnly, Secure, SameSite.",
    answer: `- **\`HttpOnly\`** — inaccessible to JavaScript → an XSS can't steal it.
- **\`Secure\`** — only sent over **HTTPS**.
- **\`SameSite\`** — \`Lax\` (default, blocks most cross-site), \`Strict\`, or \`None\` (requires \`Secure\`) → **CSRF** control.
- **\`Max-Age\`/\`Expires\`**, **\`Domain\`/\`Path\`** — lifetime and scope.

A session cookie should be **HttpOnly + Secure + SameSite=Lax** at minimum.`,
    related: ["sec-auth-tokens", "sec-csrf"],
  },
  {
    slug: "sec-injection", topic: "security", kind: "technical", difficulty: "medium",
    prompt: "What is SQL injection and how do you prevent it?",
    tags: ["injection", "database"],
    shortAnswer: "Injecting SQL via unsanitized input to alter a query (read/modify/drop data). Prevent with parameterized queries / prepared statements (never string-concatenate user input), an ORM/query builder that parameterizes, least-privilege DB accounts, and input validation. The same idea applies to NoSQL and OS command injection.",
    answer: `**SQLi** injects SQL through unsanitized input (\`'; DROP TABLE users;--\`) to read/modify data or bypass auth.

Prevent:
- **Parameterized queries / prepared statements** — the #1 fix; the input is data, never concatenated into the query string. (Drizzle/an ORM parameterizes for you — Depot never string-builds SQL.)
- **Least-privilege** DB credentials.
- **Validate/whitelist** input shapes.

Same principle for **NoSQL injection** and **OS command injection** — never interpolate untrusted input into an interpreter.`,
    related: ["depot-schema", "sec-sanitization"],
  },
  {
    slug: "sec-sanitization", topic: "security", kind: "technical", difficulty: "easy",
    prompt: "Validation vs sanitization vs output encoding.",
    tags: ["input", "validation"],
    shortAnswer: "Validate on input (reject bad shapes early — e.g. Zod at the boundary). Sanitize when you must accept rich input (strip dangerous HTML with DOMPurify). Encode on output per context (HTML/attr/URL/JS) so data can't be interpreted as code. Different jobs — do the right one at the right layer.",
    answer: `Three distinct jobs:
- **Validate (input)** — reject malformed data at the boundary (a Zod schema on the request — exactly what Depot does). Fail fast.
- **Sanitize (accept-but-clean)** — when you must store/render rich input, strip dangerous parts (DOMPurify for HTML).
- **Encode/escape (output)** — render data safely for its **context** (HTML, attribute, URL, JS) so it can't become code. React JSX auto-escapes HTML context.

"Validate input, encode output" — and never rely on client-side validation for security (re-check on the server).`,
    related: ["sec-xss", "sec-injection"],
  },
  {
    slug: "sec-https", topic: "security", kind: "technical", difficulty: "easy",
    prompt: "Why HTTPS/TLS, and what is HSTS?",
    tags: ["tls", "https"],
    shortAnswer: "TLS encrypts traffic (confidentiality), verifies the server (authentication), and detects tampering (integrity) — preventing eavesdropping and man-in-the-middle. HSTS is a header forcing browsers to always use HTTPS for your domain, preventing downgrade/SSL-strip attacks.",
    answer: `**HTTPS (TLS)** gives:
- **Confidentiality** — traffic is encrypted (no eavesdropping on public Wi-Fi),
- **Authentication** — the certificate proves you're talking to the real server,
- **Integrity** — tampering is detected.

Without it, tokens/passwords travel in the clear and MITM is trivial.

**HSTS** (\`Strict-Transport-Security\`) tells browsers to **always** use HTTPS for your domain for a period — preventing **downgrade / SSL-strip** attacks and stray http→https redirects.`,
    related: ["sec-cookies"],
  },
  {
    slug: "sec-dependencies", topic: "security", kind: "technical", difficulty: "easy",
    prompt: "How do you handle dependency / supply-chain security?",
    tags: ["dependencies", "supply-chain"],
    shortAnswer: "Pin with a lockfile, audit regularly (npm audit, Dependabot/Renovate), minimize dependency count, review new deps before adding, and scan in CI (CodeQL, audit). Most breaches come through vulnerable/compromised packages, so keep the surface small and patched.",
    answer: `Most real-world breaches enter through **dependencies**:
- **Lockfile** (\`package-lock.json\`) for reproducible, pinned installs.
- **Automated updates + audits** — Dependabot/Renovate, \`npm audit\` in CI.
- **Minimize** the dependency surface; **review** a package (maintenance, popularity) before adding.
- **Scan** in CI — **CodeQL** for your code, audit for deps.
- Watch for **typosquats** and postinstall-script risks.

Small, patched, reviewed dependency tree = smaller supply-chain surface. (My portfolio runs CodeQL on every repo.)`,
    related: ["quality-codeql-vs-sonar", "cicd-secrets"],
  },
  {
    slug: "sec-owasp", topic: "security", kind: "technical", difficulty: "medium",
    prompt: "What's on the OWASP Top 10 (the ones a frontend/full-stack dev should know)?",
    tags: ["owasp"],
    shortAnswer: "Broken access control (#1), cryptographic failures, injection (incl. XSS), insecure design, security misconfiguration, vulnerable/outdated components, identification/auth failures, SSRF, and more. As a frontend/full-stack dev: access control, XSS, auth, CSRF, secrets, and dependency risk are the daily ones.",
    answer: `The OWASP Top 10 is the industry list of common web risks. The ones a frontend/full-stack dev touches daily:
- **Broken Access Control** (#1) — check authorization on **every** request server-side (Depot checks ownership on every mutation).
- **Cryptographic Failures** — TLS, proper password hashing.
- **Injection** — SQLi and **XSS**.
- **Identification/Auth Failures** — sessions, tokens, rate-limiting login.
- **Security Misconfiguration** — headers (CSP/HSTS), CORS, exposed secrets.
- **Vulnerable Components** — dependency hygiene.

You don't need to recite all 10 — show you **design with these in mind**.`,
    related: ["sec-xss", "sec-auth-tokens", "sec-dependencies", "sd-rate-limit"],
  },
];
