// High-frequency React interview questions.
export const react = [
  {
    slug: "react-keys", topic: "react", kind: "technical", difficulty: "easy",
    prompt: "Why do lists need a `key`, and why not the array index?",
    tags: ["reconciliation", "lists"],
    shortAnswer: "Keys give each element a stable identity so React can match items across renders instead of re-creating them. Index as key breaks on reorder/insert/delete — it ties state to position, causing wrong state and DOM reuse bugs.",
    answer: `Keys let React's reconciler **match elements to previous renders by identity**, so it moves/updates rather than destroys and rebuilds.

Using the **array index** is fine only for static lists. For lists that reorder/insert/delete it's a bug: the key = position, so React reuses the wrong DOM/state (e.g. an input's value sticks to the slot, not the item). Use a **stable id** from the data.`,
    related: ["react-reconciliation", "react-why-not-mutate"],
  },
  {
    slug: "react-controlled", topic: "react", kind: "technical", difficulty: "easy",
    prompt: "Controlled vs uncontrolled components.",
    tags: ["forms", "state"],
    shortAnswer: "Controlled: React state is the source of truth (value + onChange). Uncontrolled: the DOM holds the value, you read it via a ref (defaultValue). Controlled gives validation/derived UI; uncontrolled is simpler for basic forms.",
    answer: `- **Controlled** — React state drives the input: \`value={x} onChange={e => setX(e.target.value)}\`. State is the single source of truth → easy validation, formatting, conditional UI.
- **Uncontrolled** — the DOM keeps the value; you read it with a **ref** and set \`defaultValue\`.

Default to controlled; go uncontrolled for simple/perf-sensitive forms or when integrating non-React widgets.`,
    related: ["react-refs", "rte-round-trip"],
  },
  {
    slug: "react-state-updates", topic: "react", kind: "technical", difficulty: "medium",
    prompt: "How do state updates work? Batching and functional updates.",
    tags: ["state", "hooks"],
    shortAnswer: "setState is async and batched — multiple calls in one event coalesce into one re-render, and you read the OLD state until the next render. Use the functional form setX(prev => ...) when the next value depends on the previous.",
    answer: `\`setState\` schedules a re-render; it doesn't mutate the variable now. React **batches** updates in an event handler (and, in React 18, everywhere) into one render.

Pitfall — reading stale state:
\`\`\`js
setCount(count + 1);
setCount(count + 1); // both use the SAME count → +1, not +2
setCount((c) => c + 1);
setCount((c) => c + 1); // +2 ✅
\`\`\`
Use the **functional updater** when the next value depends on the previous.`,
    related: ["react-why-not-mutate", "js-closures"],
  },
  {
    slug: "react-refs", topic: "react", kind: "technical", difficulty: "easy",
    prompt: "What is useRef for?",
    tags: ["hooks", "refs"],
    shortAnswer: "A mutable box (.current) that persists across renders WITHOUT causing re-renders. Two uses: accessing DOM nodes, and holding mutable values (timers, previous values, instance-like data) that shouldn't trigger renders.",
    answer: `\`useRef\` gives a stable, mutable \`{ current }\` object that survives re-renders but **doesn't trigger** them when changed.

Two uses:
1. **DOM access** — \`<input ref={inputRef} />\` then \`inputRef.current.focus()\`.
2. **Mutable instance data** — timer ids, previous values, "latest" callbacks — anything you need to persist without re-rendering.

If changing it should update the UI, use state instead.`,
    related: ["react-controlled", "react-useeffect"],
  },
  {
    slug: "react-context", topic: "react", kind: "technical", difficulty: "medium",
    prompt: "useContext — what it solves and its perf caveat.",
    tags: ["context", "state"],
    shortAnswer: "Context passes data through the tree without prop-drilling. Caveat: every consumer re-renders when the provider's value changes — so memoize the value and split contexts, or a global store (Zustand/Redux) for high-frequency updates.",
    answer: `Context avoids **prop drilling** by making a value available to any descendant via \`useContext\`.

Caveat: **all consumers re-render** when the provider \`value\` changes (reference). Mitigations:
- \`useMemo\` the provider value so it's stable.
- **Split** contexts by update frequency (theme vs. fast-changing data).
- For high-frequency/global state, a store (Zustand/Redux) with selectors avoids over-rendering.

Context is for low-frequency "ambient" data (theme, auth, locale), not a general state manager.`,
    related: ["react-when-not-memo", "react-state-mgmt"],
  },
  {
    slug: "react-reducer", topic: "react", kind: "technical", difficulty: "medium",
    prompt: "useState vs useReducer.",
    tags: ["state", "hooks"],
    shortAnswer: "useReducer centralizes state transitions in a pure reducer(state, action) — better when updates are complex, interdependent, or the next state depends on the previous. useState is fine for simple independent values.",
    answer: `\`useReducer\` moves transitions into a **pure \`reducer(state, action)\`**, so all the ways state changes live in one testable function.

Prefer it when:
- multiple sub-values change together,
- the next state depends on the previous in non-trivial ways,
- you want to **dispatch** semantic actions and test transitions in isolation.

\`useState\` is fine for simple, independent values.`,
    related: ["react-state-updates", "js-immutability"],
  },
  {
    slug: "react-custom-hooks", topic: "react", kind: "technical", difficulty: "easy",
    prompt: "What are custom hooks and what's the rule?",
    tags: ["hooks"],
    shortAnswer: "A function starting with `use` that composes other hooks to share stateful LOGIC (not UI) between components. Each call gets its own isolated state. Must obey the Rules of Hooks (top level, only in components/hooks).",
    answer: `A custom hook is a \`use*\` function that **composes built-in hooks** to reuse **stateful logic** (not markup). Each component that calls it gets its **own** independent state.

\`\`\`js
function useDebounced(value, ms) {
  const [v, setV] = useState(value);
  useEffect(() => { const t = setTimeout(() => setV(value), ms); return () => clearTimeout(t); }, [value, ms]);
  return v;
}
\`\`\`
They must follow the **Rules of Hooks**.`,
    related: ["react-rules-of-hooks", "react-useeffect"],
  },
  {
    slug: "react-rules-of-hooks", topic: "react", kind: "technical", difficulty: "easy",
    prompt: "What are the Rules of Hooks and why do they exist?",
    tags: ["hooks"],
    shortAnswer: "Call hooks only at the top level (never in conditions/loops/nested functions) and only from React functions (components or custom hooks). React matches hook state by CALL ORDER, so the order must be stable every render.",
    answer: `Two rules:
1. **Only call hooks at the top level** — not inside conditions, loops, or nested functions.
2. **Only call them from React functions** — components or other hooks.

Why: React tracks each hook's state by its **call index** per render. If the order changes between renders (e.g. a hook behind an \`if\`), state gets mismatched. Stable order = stable identity.`,
    related: ["react-custom-hooks"],
  },
  {
    slug: "react-reconciliation", topic: "react", kind: "technical", difficulty: "medium",
    prompt: "How does reconciliation / the virtual DOM work?",
    tags: ["reconciliation", "rendering"],
    shortAnswer: "Render produces a virtual tree; React diffs it against the previous one and applies the minimal real-DOM changes. It assumes different element types = replace, and uses keys to match children. This is why keys and stable types matter.",
    answer: `On render, React builds a **virtual tree** and **diffs** it against the previous render, then mutates only the changed real DOM (batched).

Heuristics that make it O(n):
- **Different element type** → tear down and rebuild that subtree.
- **Same type** → update props in place.
- **Lists** → match children by **key**.

Implications: stable component types and correct keys keep diffs cheap and preserve state/DOM.`,
    related: ["react-keys", "react-when-not-memo"],
  },
  {
    slug: "react-memo-usecallback", topic: "react", kind: "technical", difficulty: "medium",
    prompt: "React.memo, useMemo, useCallback — how do they relate?",
    tags: ["performance", "memoization"],
    shortAnswer: "React.memo skips a child's re-render if props are shallow-equal. useMemo caches a computed VALUE; useCallback caches a FUNCTION reference. You pair memo with useCallback/useMemo so the memoized child's props stay referentially stable.",
    answer: `- **\`React.memo(Component)\`** — skips re-render if props are **shallow-equal**.
- **\`useMemo(fn, deps)\`** — caches a **value**.
- **\`useCallback(fn, deps)\`** — caches a **function reference** (\`useMemo\` for functions).

They work together: a \`memo\`'d child re-renders anyway if you pass a **new** function/object each render, so you stabilize those props with \`useCallback\`/\`useMemo\`. Only reach for this when you've measured a problem (see "when NOT to memoize").`,
    related: ["react-when-not-memo", "react-reconciliation"],
  },
  {
    slug: "react-lazy-suspense", topic: "react", kind: "technical", difficulty: "medium",
    prompt: "Code-splitting with React.lazy and Suspense.",
    tags: ["performance", "suspense"],
    shortAnswer: "React.lazy(() => import(...)) defers loading a component's code until render; Suspense shows a fallback while it (or data) loads. Splits the bundle so users download only what they need.",
    answer: `\`React.lazy\` turns a dynamic \`import()\` into a component whose code loads **on demand**; wrap it in \`<Suspense fallback={...}>\` to show a placeholder while it (or, with data frameworks, its data) loads.

\`\`\`jsx
const Editor = React.lazy(() => import("./Editor"));
<Suspense fallback={<Spinner/>}><Editor/></Suspense>
\`\`\`
Result: smaller initial bundle, faster first paint; the heavy route loads only when visited.`,
    related: ["react-server-components", "cicd-what-in-pipeline"],
  },
  {
    slug: "react-error-boundary", topic: "react", kind: "technical", difficulty: "medium",
    prompt: "What's an error boundary?",
    tags: ["errors"],
    shortAnswer: "A class component with getDerivedStateFromError/componentDidCatch that catches render-time errors in its subtree and shows a fallback instead of crashing the whole app. Doesn't catch event handlers or async errors.",
    answer: `An **error boundary** catches errors thrown during **rendering / lifecycle / constructors** of its subtree and renders a fallback UI instead of unmounting the whole tree.

It's a **class** component implementing \`static getDerivedStateFromError\` (set fallback state) and/or \`componentDidCatch\` (log). It does **not** catch errors in event handlers, async code, or SSR — handle those with try/catch. (Next.js provides \`error.tsx\` route boundaries.)`,
    related: ["react-server-components"],
  },
  {
    slug: "react-effect-vs-layouteffect", topic: "react", kind: "technical", difficulty: "medium",
    prompt: "useEffect vs useLayoutEffect.",
    tags: ["hooks", "effects"],
    shortAnswer: "useEffect runs AFTER paint (async, non-blocking) — the default. useLayoutEffect runs synchronously AFTER DOM mutations but BEFORE paint — use only to read layout / mutate the DOM to avoid a visible flicker.",
    answer: `- **\`useEffect\`** — runs **after the browser paints**, asynchronously. Non-blocking; the default for data fetching, subscriptions, side effects.
- **\`useLayoutEffect\`** — runs **synchronously after DOM changes but before paint**. Use it only when you must **measure layout** or **mutate the DOM** to prevent a visible flash (e.g. positioning a tooltip). It blocks paint, so keep it cheap.`,
    related: ["react-useeffect"],
  },
  {
    slug: "react-server-components", topic: "react", kind: "technical", difficulty: "hard",
    prompt: "Server Components vs Client Components (App Router).",
    tags: ["nextjs", "rsc"],
    shortAnswer: "Server Components render on the server, ship zero JS, and can fetch/access secrets directly — the default in App Router. Client Components ('use client') run in the browser for interactivity (state, effects, events). Compose: server shells with client islands.",
    answer: `- **Server Components (default)** — render on the server, send **no JS** to the client, can \`await\` data and read secrets directly. Great for content and data-fetching.
- **Client Components** (\`"use client"\`) — hydrate and run in the browser; needed for **state, effects, event handlers, browser APIs**.

Pattern: keep pages as **server** components and push interactivity into small **client islands**. This is exactly how I built the portfolio (Lumen/Depot): server data-fetching shells, client components only where interaction lives.`,
    related: ["react-hydration", "lumen-isr-webhook", "depot-lazy-db"],
  },
  {
    slug: "react-hydration", topic: "react", kind: "technical", difficulty: "medium",
    prompt: "What is hydration, and what causes hydration mismatches?",
    tags: ["ssr", "hydration"],
    shortAnswer: "Hydration attaches React (events/state) to server-rendered HTML. A mismatch = server and client render different markup — from Date/locale formatting, Math.random, `typeof window` branches, or reading localStorage during render. Fix: deterministic render, or defer client-only bits to useEffect.",
    answer: `**Hydration** makes static server HTML interactive by attaching React's event listeners and state — reusing the DOM instead of re-creating it.

A **mismatch** happens when server and client produce **different markup**. Common causes: locale/timezone \`Date\` formatting, \`Math.random()\`, \`typeof window !== "undefined"\` branches, reading \`localStorage\` during render. I hit exactly this in Depot's admin (\`toLocaleString\`) and fixed it with **deterministic UTC formatting**. General fix: render deterministically, or move client-only values into \`useEffect\`/post-mount state.`,
    related: ["react-server-components", "react-useeffect"],
  },
  {
    slug: "react-strict-mode", topic: "react", kind: "technical", difficulty: "easy",
    prompt: "What does React StrictMode do (and the double-invoke)?",
    tags: ["react"],
    shortAnswer: "A dev-only wrapper that surfaces problems: it double-invokes renders and effects (mount→unmount→mount) to expose impure renders and missing effect cleanups. No effect in production.",
    answer: `\`<StrictMode>\` is **development-only**. It intentionally **double-invokes** render functions and, in React 18, runs the mount/cleanup cycle twice for effects — to surface **impure renders** and **missing cleanup** in subscriptions/timers.

If your code breaks under it (e.g. duplicated side effects), that's a real bug it's revealing. It's a no-op in production builds.`,
    related: ["react-useeffect"],
  },
  {
    slug: "react-why-not-mutate", topic: "react", kind: "technical", difficulty: "easy",
    prompt: "Why can't you mutate state directly in React?",
    tags: ["state", "immutability"],
    shortAnswer: "React detects changes by reference (===). Mutating an object/array keeps the same reference, so React (and memo/useMemo) may skip the re-render. Always create a NEW object/array via spread/map/filter.",
    answer: `React (and \`React.memo\`/\`useMemo\`/selectors) decide what changed via **referential equality**. Mutating in place keeps the **same reference**, so the update can be **missed** — the UI doesn't update, or a memoized child doesn't re-render.

Always produce a **new** value:
\`\`\`js
setUser({ ...user, name });      // not user.name = name
setItems(items.filter(keep));    // not items.splice(...)
\`\`\``,
    related: ["js-immutability", "react-state-updates", "react-memo-usecallback"],
  },
  {
    slug: "react-state-mgmt", topic: "react", kind: "technical", difficulty: "medium",
    prompt: "How do you decide where state should live / which tool to use?",
    tags: ["state", "architecture"],
    shortAnswer: "Colocate state as low as possible; lift only when shared. Server data → a data lib (React Query/RSC), not global state. Ambient low-frequency → Context. High-frequency global → a store with selectors (Zustand/Redux). Avoid one big global blob.",
    answer: `Decision order:
1. **Colocate** — keep state in the component that uses it; lift up only when siblings share it.
2. **Server data** (lists, entities) → a **data-fetching** layer (React Query / RSC), not global client state — it needs caching/invalidation, not \`useState\`.
3. **Ambient, low-frequency** (theme, auth) → **Context**.
4. **High-frequency global** → a **store with selectors** (Zustand/Redux) to avoid over-rendering.

Anti-pattern: dumping everything into one global object.`,
    related: ["react-context", "sd-cache-invalidation"],
  },
  {
    slug: "react-forwardref", topic: "react", kind: "technical", difficulty: "medium",
    prompt: "What is forwardRef for?",
    tags: ["refs", "components"],
    shortAnswer: "Refs don't pass through custom components like props. forwardRef lets a component forward a ref to a child DOM node (or expose an imperative API via useImperativeHandle) — needed for reusable inputs/buttons. (React 19 lets you take ref as a prop.)",
    answer: `A \`ref\` isn't a normal prop — it won't reach a custom component's inner DOM by default. **\`forwardRef\`** forwards it:
\`\`\`jsx
const Input = forwardRef((props, ref) => <input ref={ref} {...props} />);
\`\`\`
Pair with \`useImperativeHandle\` to expose a **controlled imperative API** (\`focus()\`, \`scrollTo()\`) instead of the raw node. (React 19 simplifies this — \`ref\` can be a regular prop.)`,
    related: ["react-refs", "react-controlled"],
  },
];
