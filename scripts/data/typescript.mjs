// High-frequency TypeScript interview questions.
export const typescript = [
  {
    slug: "ts-never", topic: "typescript", kind: "technical", difficulty: "medium",
    prompt: "What is the `never` type and where is it useful?",
    tags: ["types"],
    shortAnswer: "never = the type with no values: functions that never return (throw/infinite), impossible branches. Great for exhaustiveness checks in switches — assign the value to never in the default and the compiler errors if a case is missed.",
    answer: `\`never\` is the **empty type** — no value is assignable to it. It's the type of functions that never return (throw / infinite loop) and of impossible branches.

Killer use: **exhaustiveness checking**:
\`\`\`ts
function area(s: Shape) {
  switch (s.kind) {
    case "circle": return ...;
    case "square": return ...;
    default: const _exhaustive: never = s; return _exhaustive; // errors if a kind is unhandled
  }
}
\`\`\``,
    related: ["ts-discriminated-unions", "ts-unknown-any"],
  },
  {
    slug: "ts-utility-types", topic: "typescript", kind: "technical", difficulty: "easy",
    prompt: "Name the utility types you use most.",
    tags: ["utility-types"],
    shortAnswer: "Partial<T>, Required<T>, Readonly<T>, Pick<T,K>, Omit<T,K>, Record<K,V>, Exclude/Extract, NonNullable<T>, ReturnType<F>, Parameters<F>, Awaited<T>. They derive types instead of duplicating them.",
    answer: `Built-ins that derive types instead of duplicating them:
- **\`Partial<T>\` / \`Required<T>\` / \`Readonly<T>\`** — flip optionality/mutability.
- **\`Pick<T, K>\` / \`Omit<T, K>\`** — subset by keys.
- **\`Record<K, V>\`** — a map type.
- **\`Exclude<U, X>\` / \`Extract<U, X>\` / \`NonNullable<T>\`** — filter unions.
- **\`ReturnType<F>\` / \`Parameters<F>\` / \`Awaited<T>\`** — extract from functions/promises.

Deriving keeps types in sync with a single source of truth.`,
    related: ["ts-mapped-types", "ts-conditional-types"],
  },
  {
    slug: "ts-union-intersection", topic: "typescript", kind: "technical", difficulty: "easy",
    prompt: "Union vs intersection types.",
    tags: ["types"],
    shortAnswer: "Union A | B = either type (you can only use members common to both until you narrow). Intersection A & B = both at once (has all members). Union = OR, intersection = AND.",
    answer: `- **Union \`A | B\`** — the value is **one of**; you can only access members **common** to both until you **narrow**.
- **Intersection \`A & B\`** — the value is **both**; it has **all** members of A and B (used to compose/merge types).

Union = OR, intersection = AND. Narrowing (typeof, \`in\`, discriminant) turns a union into a specific member.`,
    related: ["ts-discriminated-unions", "ts-narrowing"],
  },
  {
    slug: "ts-discriminated-unions", topic: "typescript", kind: "technical", difficulty: "medium",
    prompt: "What is a discriminated (tagged) union?",
    tags: ["types", "narrowing"],
    shortAnswer: "A union of object types sharing a literal 'tag' field (e.g. kind). Switching on the tag narrows to the exact variant, giving type-safe, exhaustive handling — the idiomatic way to model 'one of these shapes'.",
    answer: `A union where each member has a shared **literal discriminant** field:
\`\`\`ts
type Shape =
  | { kind: "circle"; r: number }
  | { kind: "square"; side: number };

function area(s: Shape) {
  if (s.kind === "circle") return Math.PI * s.r ** 2; // narrowed
}
\`\`\`
Switching on \`kind\` narrows to the exact variant. Combine with a \`never\` default for **exhaustiveness**. This is the idiomatic "one of these shapes" model.`,
    related: ["ts-never", "ts-narrowing"],
  },
  {
    slug: "ts-type-vs-interface", topic: "typescript", kind: "technical", difficulty: "easy",
    prompt: "type alias vs interface — when to use which?",
    tags: ["types"],
    shortAnswer: "Both describe object shapes. interface: extendable, supports declaration merging, conventional for public object/class contracts. type: can express unions, tuples, mapped/conditional types, primitives. Use interface for objects you extend; type for everything else.",
    answer: `Largely interchangeable for object shapes. Differences:
- **\`interface\`** — supports **declaration merging** (reopening), \`extends\`, and is the convention for public object/class contracts.
- **\`type\`** — can express **unions, tuples, mapped/conditional types, primitives, function types** — things interfaces can't.

Heuristic: \`interface\` for object shapes you might extend; \`type\` for unions and anything computed.`,
    related: ["ts-declaration-merging"],
  },
  {
    slug: "ts-enums", topic: "typescript", kind: "technical", difficulty: "medium",
    prompt: "Enums — and why do many teams avoid them?",
    tags: ["enums"],
    shortAnswer: "Enums create a runtime object + type. Numeric enums are unsafe (any number assignable, reverse-mapping bloat). Many prefer a union of string literals or `as const` objects — zero runtime cost, safer. const enums inline but have their own caveats.",
    answer: `\`enum\` generates both a **type** and a **runtime object**. Downsides: numeric enums accept any number, emit reverse-mapping code, and don't tree-shake well; \`const enum\` inlines but breaks under isolatedModules/some bundlers.

Common modern alternative — a **union of string literals** or an \`as const\` object:
\`\`\`ts
const Role = { Admin: "admin", Editor: "editor" } as const;
type Role = typeof Role[keyof typeof Role]; // "admin" | "editor"
\`\`\`
Zero runtime surprises, fully type-safe.`,
    related: ["ts-as-const", "ts-literal-types"],
  },
  {
    slug: "ts-literal-types", topic: "typescript", kind: "technical", difficulty: "easy",
    prompt: "What are literal types and template literal types?",
    tags: ["types"],
    shortAnswer: "A literal type is an exact value ('admin', 42, true). Combined in unions they model finite sets. Template literal types build string types from others: `type Route = `/api/${Resource}``.",
    answer: `A **literal type** is a single exact value: \`"admin"\`, \`42\`, \`true\`. Unions of literals model finite sets (\`type Dir = "up" | "down"\`).

**Template literal types** compose strings at the type level:
\`\`\`ts
type Method = "GET" | "POST";
type Route = \`/api/\${string}\`;
type Event = \`on\${Capitalize<"click" | "hover">}\`; // "onClick" | "onHover"
\`\`\``,
    related: ["ts-enums", "ts-as-const"],
  },
  {
    slug: "ts-narrowing", topic: "typescript", kind: "technical", difficulty: "medium",
    prompt: "How does type narrowing work? What's a type guard?",
    tags: ["narrowing"],
    shortAnswer: "TS narrows a union by control-flow analysis: typeof, instanceof, `in`, truthiness, equality, discriminants. A custom type guard is a function returning `x is T` that tells the compiler the narrowed type.",
    answer: `TS narrows types via **control-flow analysis** — \`typeof\`, \`instanceof\`, \`in\`, truthiness, \`===\` to a literal, and discriminant checks all refine a union inside a branch.

A **user-defined type guard** returns a **predicate**:
\`\`\`ts
function isString(x: unknown): x is string {
  return typeof x === "string";
}
if (isString(v)) v.toUpperCase(); // v: string
\`\`\``,
    related: ["ts-discriminated-unions", "ts-unknown-any"],
  },
  {
    slug: "ts-keyof-typeof", topic: "typescript", kind: "technical", difficulty: "medium",
    prompt: "keyof and typeof at the type level.",
    tags: ["types"],
    shortAnswer: "`keyof T` = union of T's keys. `typeof value` (in a type position) = the type of a runtime value. Together they derive types from data: `type K = keyof typeof config`.",
    answer: `- **\`keyof T\`** → union of \`T\`'s property keys (\`keyof {a; b}\` = \`"a" | "b"\`).
- **\`typeof x\`** (in a *type* position) → the type of a runtime value.

Combined, you derive types from real data:
\`\`\`ts
const config = { host: "x", port: 1 };
type Key = keyof typeof config;     // "host" | "port"
function get<K extends Key>(k: K): typeof config[K] { return config[k]; }
\`\`\``,
    related: ["ts-indexed-access", "ts-generics"],
  },
  {
    slug: "ts-indexed-access", topic: "typescript", kind: "technical", difficulty: "medium",
    prompt: "Indexed access types.",
    tags: ["types"],
    shortAnswer: "`T[K]` looks up the type of a property. `Obj['id']` gives id's type; `Arr[number]` gives the element type. Great for deriving one type from another without repeating it.",
    answer: `\`T[K]\` reads a property's type from another type:
\`\`\`ts
type User = { id: string; roles: Role[] };
type Id = User["id"];        // string
type Role = User["roles"][number]; // element type of the array
\`\`\`
Keeps derived types in sync with the source shape.`,
    related: ["ts-keyof-typeof", "ts-mapped-types"],
  },
  {
    slug: "ts-mapped-types", topic: "typescript", kind: "technical", difficulty: "hard",
    prompt: "What are mapped types?",
    tags: ["types"],
    shortAnswer: "Types that iterate keys to build a new type: `{ [K in keyof T]: ... }`. Modifiers `+/-?` and `+/-readonly` add/remove optionality/mutability. Utility types like Partial/Readonly are mapped types.",
    answer: `Mapped types transform every key of a type:
\`\`\`ts
type Optional<T> = { [K in keyof T]?: T[K] };       // ≈ Partial
type Mutable<T>  = { -readonly [K in keyof T]: T[K] }; // strips readonly
type Getters<T>  = { [K in keyof T as \`get\${Capitalize<string & K>}\`]: () => T[K] };
\`\`\`
Modifiers \`?\`/\`readonly\` (with \`+\`/\`-\`) and **key remapping** via \`as\` make them powerful. Most utility types are mapped types under the hood.`,
    related: ["ts-utility-types", "ts-conditional-types"],
  },
  {
    slug: "ts-conditional-types", topic: "typescript", kind: "technical", difficulty: "hard",
    prompt: "Conditional types and `infer`.",
    tags: ["types"],
    shortAnswer: "`T extends U ? X : Y` picks a type by a condition. `infer R` captures a type in the extends clause. Together they extract types: `type Return<F> = F extends (...a:any)=>infer R ? R : never`.",
    answer: `\`A extends B ? X : Y\` chooses a type conditionally. **\`infer\`** captures a piece of the matched type:
\`\`\`ts
type ElementType<T> = T extends (infer U)[] ? U : T;
type Return<F> = F extends (...args: any[]) => infer R ? R : never;
\`\`\`
Over a union, conditionals **distribute** (\`T extends any ? ... \` runs per member). This is how \`ReturnType\`, \`Awaited\`, \`Exclude\` are built.`,
    related: ["ts-mapped-types", "ts-utility-types"],
  },
  {
    slug: "ts-as-const", topic: "typescript", kind: "technical", difficulty: "medium",
    prompt: "What does `as const` do?",
    tags: ["types"],
    shortAnswer: "A const assertion: infers the narrowest, deeply-readonly literal type. Strings become their literal, arrays become readonly tuples. Great for config objects and deriving unions from data.",
    answer: `\`as const\` tells TS to infer the **narrowest, deeply \`readonly\`** type:
\`\`\`ts
const roles = ["admin", "editor"] as const; // readonly ["admin","editor"]
type Role = typeof roles[number];           // "admin" | "editor"

const cfg = { env: "prod" } as const;        // env: "prod" (not string)
\`\`\`
Ideal for config and for deriving literal unions from runtime data.`,
    related: ["ts-literal-types", "ts-enums", "ts-satisfies"],
  },
  {
    slug: "ts-satisfies", topic: "typescript", kind: "technical", difficulty: "medium",
    prompt: "What problem does the `satisfies` operator solve?",
    tags: ["types"],
    shortAnswer: "It checks a value matches a type WITHOUT widening the inferred type. You get validation + keep the narrow literal types — unlike a type annotation, which widens.",
    answer: `\`satisfies\` validates a value against a type **without widening** its inferred type:
\`\`\`ts
const routes = {
  home: "/", user: "/u/:id",
} satisfies Record<string, string>;
// keys stay literal ("home" | "user"), values checked as strings
routes.home; // still the exact literal "/"
\`\`\`
A plain \`: Record<string,string>\` annotation would **widen** and lose the specific keys/values. \`satisfies\` = "check but don't widen".`,
    related: ["ts-as-const"],
  },
  {
    slug: "ts-overloads", topic: "typescript", kind: "technical", difficulty: "medium",
    prompt: "Function overloads — when and how?",
    tags: ["functions"],
    shortAnswer: "Declare multiple call signatures above one implementation to give callers precise return types per argument shape. The implementation signature isn't visible to callers. Often a union/generic is simpler.",
    answer: `Overloads give **different return types for different argument shapes**:
\`\`\`ts
function get(id: number): User;
function get(ids: number[]): User[];
function get(x: number | number[]): User | User[] { /* impl */ }
\`\`\`
Callers only see the declared signatures; the implementation signature is internal. Reach for overloads when a **union return** or **generic** can't express the mapping cleanly — otherwise prefer those (simpler).`,
    related: ["ts-generics", "ts-union-intersection"],
  },
  {
    slug: "ts-readonly-tuples", topic: "typescript", kind: "technical", difficulty: "easy",
    prompt: "readonly and tuple types.",
    tags: ["types"],
    shortAnswer: "readonly marks properties/arrays immutable at compile time (not runtime). Tuples are fixed-length, positionally-typed arrays: [string, number], with optional/rest elements. Useful for typed pairs like useState's return.",
    answer: `- **\`readonly\`** — compile-time immutability for properties or \`readonly T[]\`/\`ReadonlyArray<T>\`. Not enforced at runtime.
- **Tuples** — fixed-length arrays with a type **per position**: \`[string, number]\`; support optional \`[a, b?]\` and rest \`[head, ...tail]\`.

Tuples model typed pairs — e.g. React's \`useState\` returns \`[T, Dispatch<T>]\`.`,
    related: ["ts-as-const"],
  },
  {
    slug: "ts-declaration-merging", topic: "typescript", kind: "technical", difficulty: "medium",
    prompt: "Declaration merging and module augmentation.",
    tags: ["types"],
    shortAnswer: "Interfaces (and namespaces) with the same name merge into one. Module augmentation reopens a module's types to add members — e.g. extend Express's Request, or add a field to a library's types.",
    answer: `Same-named **interfaces** merge into one declaration. **Module augmentation** reopens another module's types:
\`\`\`ts
declare module "express" {
  interface Request { userId?: string; }
}
\`\`\`
Used to extend third-party types (Express \`Request\`, \`window\`, library configs) without forking them. \`type\` aliases can't merge — that's an interface-only power.`,
    related: ["ts-type-vs-interface"],
  },
  {
    slug: "ts-strict-flags", topic: "typescript", kind: "technical", difficulty: "easy",
    prompt: "What does `strict` turn on, and why enable it?",
    tags: ["config"],
    shortAnswer: "`strict` enables strictNullChecks, noImplicitAny, strictFunctionTypes, strictBindCallApply, and more. It surfaces null/undefined bugs and implicit anys at compile time. Always on for new projects; I also add noUncheckedIndexedAccess.",
    answer: `\`"strict": true\` bundles the strict family: **strictNullChecks** (null/undefined must be handled), **noImplicitAny**, **strictFunctionTypes**, **strictBindCallApply**, **strictPropertyInitialization**, etc.

The big win is \`strictNullChecks\` — it forces you to handle "might be missing", eliminating a huge class of runtime bugs. I go further with **\`noUncheckedIndexedAccess\`** (array/index access is \`T | undefined\`). Always on for new code.`,
    related: ["ts-non-null-assertion"],
  },
  {
    slug: "ts-non-null-assertion", topic: "typescript", kind: "technical", difficulty: "easy",
    prompt: "The non-null assertion `!` — and when NOT to use it.",
    tags: ["types", "safety"],
    shortAnswer: "`x!` tells the compiler 'this isn't null/undefined' — it removes the check but does NOTHING at runtime. Use sparingly when you know more than TS; prefer real narrowing/guards, because a wrong `!` becomes a runtime crash.",
    answer: `\`x!\` asserts non-null to the type-checker but emits **no runtime check** — if you're wrong, you get a runtime \`TypeError\`.

Prefer genuine narrowing:
\`\`\`ts
const el = document.getElementById("x");
if (!el) return;   // ✅ narrows
el.focus();
// vs. document.getElementById("x")!.focus(); // 💥 if missing
\`\`\`
\`!\` is a smell unless you truly have knowledge the compiler can't.`,
    related: ["ts-strict-flags", "ts-narrowing"],
  },
];
