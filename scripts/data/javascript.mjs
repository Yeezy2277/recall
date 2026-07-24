// High-frequency JavaScript interview questions. Add more freely.
export const javascript = [
  {
    slug: "js-var-let-const", topic: "javascript", kind: "technical", difficulty: "easy",
    prompt: "var vs let vs const — scope, hoisting, TDZ.",
    tags: ["scope", "hoisting"],
    shortAnswer: "var: function-scoped, hoisted & initialized to undefined. let/const: block-scoped, hoisted but in the Temporal Dead Zone until declared (ReferenceError if used early). const can't be reassigned (but objects stay mutable).",
    answer: `- **var** — function-scoped, hoisted and initialized to \`undefined\`, so using it early gives \`undefined\`, not an error.
- **let / const** — block-scoped, hoisted but **not initialized**: the **Temporal Dead Zone** means touching them before the declaration throws \`ReferenceError\`.
- **const** — the *binding* can't be reassigned, but the value can still mutate (\`const a = []; a.push(1)\` is fine).

Default to \`const\`, use \`let\` when you reassign, avoid \`var\`.`,
    related: ["js-hoisting", "js-closures"],
  },
  {
    slug: "js-hoisting", topic: "javascript", kind: "technical", difficulty: "easy",
    prompt: "What is hoisting?",
    tags: ["hoisting"],
    shortAnswer: "Declarations are processed before execution. Function declarations are fully hoisted (callable above). var is hoisted as undefined. let/const are hoisted but in the TDZ. Function expressions/arrows follow their variable's rules.",
    answer: `The engine registers **declarations** before running code:
- **Function declarations** are fully hoisted — callable before their line.
- **var** is hoisted and set to \`undefined\`.
- **let/const** are hoisted but uninitialized (TDZ).
- **Function expressions / arrows** hoist only the *variable*, so calling early fails per that variable's rules.

\`\`\`js
foo();            // ✅ works
function foo() {}
bar();            // ❌ TypeError: bar is not a function
var bar = () => {};
\`\`\``,
    related: ["js-var-let-const"],
  },
  {
    slug: "js-equality", topic: "javascript", kind: "technical", difficulty: "easy",
    prompt: "== vs === and coercion pitfalls.",
    tags: ["equality", "coercion"],
    shortAnswer: "=== compares type + value (no coercion). == coerces types first, with surprising rules (null == undefined is true; NaN == NaN is false; [] == ![] is true). Use === always, except the deliberate `x == null` to catch null+undefined.",
    answer: `\`===\` (strict) compares **type and value** — no coercion. \`==\` (loose) **coerces** first, with footguns:

\`\`\`js
0 == "";        // true
null == undefined; // true
NaN == NaN;     // false
[] == ![];      // true (!)
\`\`\`

Rule: **always \`===\`**. The one common exception is \`x == null\`, a concise check for "null **or** undefined".`,
    related: ["js-coercion", "js-null-undefined"],
  },
  {
    slug: "js-this", topic: "javascript", kind: "technical", difficulty: "medium",
    prompt: "How is `this` determined?",
    tags: ["this", "binding"],
    shortAnswer: "By call-site, in priority: new (the new object) → explicit call/apply/bind → method call (the object before the dot) → default (undefined in strict mode, else global). Arrow functions have no own `this` — they capture it lexically.",
    answer: `\`this\` is set by **how a function is called**, in precedence order:
1. **\`new Fn()\`** → the freshly created object.
2. **\`fn.call/apply/bind(obj)\`** → \`obj\`.
3. **\`obj.fn()\`** → \`obj\` (the thing left of the dot).
4. **Plain \`fn()\`** → \`undefined\` in strict mode, else the global object.

**Arrow functions** ignore all of this — they have **no own \`this\`** and capture it from the enclosing scope. That's why arrows are great for callbacks but wrong for object methods that need \`this\`.`,
    related: ["js-arrow-vs-function", "js-call-apply-bind"],
  },
  {
    slug: "js-arrow-vs-function", topic: "javascript", kind: "technical", difficulty: "easy",
    prompt: "Arrow functions vs regular functions.",
    tags: ["functions", "this"],
    shortAnswer: "Arrows have no own this/arguments/prototype and can't be called with new; they capture this lexically. Regular functions get this from the call-site and have arguments. Use arrows for callbacks, regular functions for methods/constructors.",
    answer: `**Arrow functions:** no own \`this\` (lexical), no \`arguments\`, no \`prototype\`, can't be a constructor (\`new\` throws), can't be generators.

**Regular functions:** \`this\` bound by call-site, have \`arguments\`, usable with \`new\`.

Use arrows for callbacks/closures where you want the surrounding \`this\`; use regular functions for object methods and constructors.`,
    related: ["js-this"],
  },
  {
    slug: "js-call-apply-bind", topic: "javascript", kind: "technical", difficulty: "easy",
    prompt: "call vs apply vs bind.",
    tags: ["functions", "this"],
    shortAnswer: "All set `this`. call(thisArg, a, b) invokes now with args listed; apply(thisArg, [a,b]) invokes now with an array; bind(thisArg, ...) returns a NEW function with this (and optional args) fixed, to call later.",
    answer: `All three fix \`this\`:
- **\`call(thisArg, a, b)\`** — invoke **now**, args listed.
- **\`apply(thisArg, [a, b])\`** — invoke **now**, args as an **array**.
- **\`bind(thisArg, ...args)\`** — return a **new function** with \`this\` (and any leading args) permanently bound; call it later.

\`\`\`js
const greet = function (g) { return g + " " + this.name; };
greet.call({name:"A"}, "hi");   // "hi A"
const b = greet.bind({name:"B"});
b("hey");                        // "hey B"
\`\`\``,
    related: ["js-this"],
  },
  {
    slug: "js-prototypes", topic: "javascript", kind: "technical", difficulty: "medium",
    prompt: "Explain prototypal inheritance and the prototype chain.",
    tags: ["prototypes", "inheritance"],
    shortAnswer: "Objects link to a prototype via [[Prototype]]. Property lookup walks the chain until found or null. Functions have a .prototype used by `new`. `class` is syntactic sugar over this.",
    answer: `Every object has an internal **\`[[Prototype]]\`** link (exposed via \`Object.getPrototypeOf\` / \`__proto__\`). On property access, the engine walks the **prototype chain** until it finds the property or hits \`null\`.

Constructor functions/classes have a **\`.prototype\`** object; \`new\` sets the instance's \`[[Prototype]]\` to it, so methods defined once on the prototype are shared by all instances (memory-efficient). \`class\` is sugar over this same mechanism.`,
    related: ["js-new-operator"],
  },
  {
    slug: "js-new-operator", topic: "javascript", kind: "technical", difficulty: "medium",
    prompt: "What does the `new` operator do?",
    tags: ["objects", "constructors"],
    shortAnswer: "Creates a new object, links its [[Prototype]] to the constructor's .prototype, calls the constructor with `this` = the new object, and returns it (unless the constructor returns its own object).",
    answer: `\`new Fn(args)\`:
1. Creates a fresh empty object.
2. Sets its \`[[Prototype]]\` to \`Fn.prototype\`.
3. Calls \`Fn\` with \`this\` = the new object.
4. Returns that object — **unless** the constructor explicitly returns a non-null *object*, in which case that wins.`,
    related: ["js-prototypes", "js-this"],
  },
  {
    slug: "js-promises", topic: "javascript", kind: "technical", difficulty: "medium",
    prompt: "How do Promises work? States and chaining.",
    tags: ["async", "promises"],
    shortAnswer: "A Promise is pending → fulfilled or rejected (settled, immutable after). .then/.catch/.finally return NEW promises so you chain; a value returned in .then resolves the next, a throw rejects it. Callbacks run as microtasks.",
    answer: `A Promise represents a future value with three states: **pending → fulfilled | rejected** (once settled it never changes).

\`.then\`/\`.catch\`/\`.finally\` each return a **new** promise, enabling chains:
- returning a value in \`.then\` fulfills the next;
- \`throw\` (or returning a rejected promise) rejects it, jumping to the next \`.catch\`.

Callbacks run on the **microtask** queue (before the next macrotask). \`async/await\` is sugar over this.`,
    related: ["js-async-await", "js-promise-combinators", "js-event-loop"],
  },
  {
    slug: "js-async-await", topic: "javascript", kind: "technical", difficulty: "medium",
    prompt: "async/await: error handling and sequential vs parallel.",
    tags: ["async"],
    shortAnswer: "`await` pauses the async fn until the promise settles; wrap in try/catch for errors. Awaiting in a loop runs sequentially — for independent work, start promises first and `await Promise.all([...])` to run in parallel.",
    answer: `\`await\` suspends the async function until the promise settles; a rejection **throws**, so use \`try/catch\`.

The classic mistake — **accidental serialization**:
\`\`\`js
for (const url of urls) await fetch(url);      // sequential (slow)
await Promise.all(urls.map((u) => fetch(u)));  // parallel (fast)
\`\`\`
Await sequentially only when each step **depends** on the previous.`,
    related: ["js-promises", "js-promise-combinators"],
  },
  {
    slug: "js-promise-combinators", topic: "javascript", kind: "technical", difficulty: "medium",
    prompt: "Promise.all vs allSettled vs race vs any.",
    tags: ["async", "promises"],
    shortAnswer: "all: resolves with all values, rejects on the first rejection. allSettled: never rejects — array of {status,value/reason}. race: settles with the first to settle (resolve OR reject). any: first fulfilment, rejects only if all reject.",
    answer: `- **\`all\`** — all values, but **fails fast** on the first rejection.
- **\`allSettled\`** — never rejects; returns \`{status, value | reason}\` for each. Use when you want *every* result regardless of failures.
- **\`race\`** — settles with the **first to settle**, resolve or reject (good for timeouts).
- **\`any\`** — first **fulfilment**; rejects only if **all** reject (\`AggregateError\`).`,
    related: ["js-async-await"],
  },
  {
    slug: "js-debounce-throttle", topic: "javascript", kind: "technical", difficulty: "medium",
    prompt: "Debounce vs throttle.",
    tags: ["performance", "events"],
    shortAnswer: "Debounce: run only after activity STOPS for N ms (search-as-you-type). Throttle: run at most once per N ms during activity (scroll/resize). Both cap how often a handler fires.",
    answer: `Both limit how often a function runs:
- **Debounce** — wait until events **stop** for N ms, then fire once. Great for search-as-you-type, autosave.
- **Throttle** — fire at most **once per N ms** while events keep coming. Great for scroll/resize/mousemove.

\`\`\`js
const debounce = (fn, ms) => {
  let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); };
};
\`\`\``,
    related: ["js-closures", "pulse-decoupled"],
  },
  {
    slug: "js-shallow-deep-copy", topic: "javascript", kind: "technical", difficulty: "medium",
    prompt: "Shallow vs deep copy — how do you copy an object safely?",
    tags: ["objects", "immutability"],
    shortAnswer: "Spread/Object.assign copy one level (nested refs shared). For deep copies use structuredClone (built-in) — JSON.parse(JSON.stringify()) works but drops functions, undefined, Dates→strings, and breaks on cycles.",
    answer: `- **Shallow** (\`{...obj}\`, \`Object.assign\`) copies the top level; nested objects are still **shared references**.
- **Deep** — use **\`structuredClone(obj)\`** (built-in, handles cycles, Maps, Dates).

\`JSON.parse(JSON.stringify(obj))\` deep-copies but **loses** functions/\`undefined\`, turns \`Date\` into strings, and throws on cyclic references.`,
    related: ["js-spread-rest", "js-immutability"],
  },
  {
    slug: "js-spread-rest", topic: "javascript", kind: "technical", difficulty: "easy",
    prompt: "Spread vs rest operator.",
    tags: ["syntax"],
    shortAnswer: "Same `...` token, opposite jobs. Spread EXPANDS an iterable/object into elements (copy, merge, pass args). Rest COLLECTS the remaining items into an array/object (function params, destructuring).",
    answer: `Same syntax, opposite direction:
- **Spread** *expands*: \`[...a, ...b]\`, \`{...o, x: 1}\`, \`fn(...args)\`.
- **Rest** *collects*: \`function f(...args)\`, \`const [first, ...others] = arr\`, \`const { a, ...rest } = obj\`.

Both do shallow copies for objects/arrays.`,
    related: ["js-destructuring", "js-shallow-deep-copy"],
  },
  {
    slug: "js-null-undefined", topic: "javascript", kind: "technical", difficulty: "easy",
    prompt: "null vs undefined.",
    tags: ["types"],
    shortAnswer: "undefined = a variable declared but not assigned, or a missing property/return (engine's default absence). null = an intentional 'no value' you set. typeof null is 'object' (a historical bug); typeof undefined is 'undefined'.",
    answer: `- **\`undefined\`** — the engine's "absence": unassigned variables, missing properties, no \`return\`.
- **\`null\`** — a **deliberate** empty value you assign.

Quirks: \`typeof undefined === "undefined"\` but \`typeof null === "object"\` (a legacy bug). \`null == undefined\` is \`true\`, \`null === undefined\` is \`false\`. Nullish coalescing \`??\` treats both as "empty".`,
    related: ["js-optional-chaining", "js-equality"],
  },
  {
    slug: "js-optional-chaining", topic: "javascript", kind: "technical", difficulty: "easy",
    prompt: "Optional chaining `?.` and nullish coalescing `??`.",
    tags: ["syntax"],
    shortAnswer: "`a?.b` short-circuits to undefined if a is null/undefined (no crash). `x ?? y` returns y only when x is null/undefined — unlike `||`, which also falls back on 0, '', false.",
    answer: `- **\`?.\`** safely accesses/calls: \`a?.b?.c\`, \`fn?.()\`, \`arr?.[i]\` → \`undefined\` instead of throwing when the left side is nullish.
- **\`??\`** falls back **only** on \`null\`/\`undefined\`:

\`\`\`js
0 || 5    // 5  (|| treats 0 as falsy)
0 ?? 5    // 0  (?? only nullish)
\`\`\`
Use \`??\` when \`0\`/\`""\`/\`false\` are valid values.`,
    related: ["js-null-undefined"],
  },
  {
    slug: "js-coercion", topic: "javascript", kind: "technical", difficulty: "medium",
    prompt: "What are the falsy values, and how does truthiness work?",
    tags: ["coercion"],
    shortAnswer: "Falsy: false, 0, -0, 0n, '', null, undefined, NaN. Everything else is truthy — including [], {}, '0', 'false'. In boolean contexts values are coerced via these rules.",
    answer: `The **falsy** values are exactly: \`false\`, \`0\`, \`-0\`, \`0n\`, \`""\`, \`null\`, \`undefined\`, \`NaN\`. **Everything else is truthy** — notably \`[]\`, \`{}\`, \`"0"\`, \`"false"\`, and any function.

So \`if (arr.length)\` checks non-empty, but \`if ([])\` is always true. Convert explicitly with \`Boolean(x)\` or \`!!x\`.`,
    related: ["js-equality"],
  },
  {
    slug: "js-typeof-instanceof", topic: "javascript", kind: "technical", difficulty: "easy",
    prompt: "typeof vs instanceof.",
    tags: ["types"],
    shortAnswer: "typeof returns a primitive-type string ('string','number','object','function'…) — good for primitives, but 'object' for null/arrays. instanceof checks the prototype chain — good for classes/arrays (Array.isArray is safer for arrays across frames).",
    answer: `- **\`typeof x\`** → a string for the primitive type. Gotchas: \`typeof null === "object"\`, \`typeof [] === "object"\`, \`typeof function(){} === "function"\`.
- **\`x instanceof C\`** → walks the prototype chain to see if \`C.prototype\` is in it. Works for classes; fails across realms/iframes.

For arrays specifically, prefer **\`Array.isArray(x)\`** (realm-safe).`,
    related: ["js-prototypes"],
  },
  {
    slug: "js-set-map", topic: "javascript", kind: "technical", difficulty: "medium",
    prompt: "When would you use Map/Set over object/array? And WeakMap?",
    tags: ["collections"],
    shortAnswer: "Map: any key type, insertion order, size, no prototype collisions — better for dictionaries. Set: unique values, O(1) has(). WeakMap/WeakSet: keys are objects held weakly (GC-able) — good for private data / caches without leaks.",
    answer: `- **\`Map\`** — keys of **any type**, preserves insertion order, has \`.size\`, no inherited-key collisions. Use over a plain object for real dictionaries.
- **\`Set\`** — unique values with O(1) \`has\`; dedupe with \`[...new Set(arr)]\`.
- **\`WeakMap\`/\`WeakSet\`** — keys must be objects and are held **weakly**, so entries are garbage-collected when the key is unreachable. Great for attaching private/cache data to objects without leaks.`,
    related: ["js-immutability"],
  },
  {
    slug: "js-modules", topic: "javascript", kind: "technical", difficulty: "medium",
    prompt: "ESM vs CommonJS.",
    tags: ["modules"],
    shortAnswer: "CJS (require/module.exports): synchronous, dynamic, value-copied exports — Node's legacy. ESM (import/export): static (hoisted, tree-shakeable), asynchronous, live bindings. ESM is the standard; interop has edge cases.",
    answer: `- **CommonJS** — \`require\`/\`module.exports\`, **synchronous**, resolved at runtime (dynamic), exports are **copied by value**. Node's original system.
- **ES Modules** — \`import\`/\`export\`, **static** (analyzable → tree-shaking), asynchronous, exports are **live bindings** (importers see updates).

ESM is the standard (browser + modern Node). Interop gotcha: you can't \`require()\` an ESM module directly; default exports and named exports don't always map cleanly.`,
    related: [],
  },
  {
    slug: "js-immutability", topic: "javascript", kind: "technical", difficulty: "medium",
    prompt: "How do you work immutably in JS?",
    tags: ["immutability", "state"],
    shortAnswer: "Create new values instead of mutating: spread/map/filter/reduce, structuredClone for deep. Object.freeze prevents top-level mutation (shallow). Immutability makes change detection cheap (===) — the basis of React/Redux updates.",
    answer: `Produce **new** values rather than mutating in place:
\`\`\`js
const next = { ...state, count: state.count + 1 };
const list = arr.filter((x) => x.id !== id);
\`\`\`
\`Object.freeze\` blocks top-level mutation (shallow only). \`structuredClone\` for deep copies.

Why it matters: immutable updates make change detection a cheap **\`===\`** reference check — exactly what React/Redux rely on to know what re-rendered.`,
    related: ["js-shallow-deep-copy", "react-why-not-mutate"],
  },
];
