// Accessibility (a11y) interview questions.
export const accessibility = [
  {
    slug: "a11y-semantic-html", topic: "accessibility", kind: "technical", difficulty: "easy",
    prompt: "Why does semantic HTML matter for accessibility?",
    tags: ["semantic-html", "aria"],
    shortAnswer: "Native elements (button, a, nav, main, h1-h6, label, ul) come with built-in roles, keyboard behavior, and focus for free — screen readers and keyboards just work. A <div onClick> gives none of that. 'The first rule of ARIA: don't use ARIA — use the right element.'",
    answer: `Semantic elements carry **built-in accessibility**: a \`<button>\` is focusable, keyboard-activatable (Enter/Space), and announced as a button. A \`<div onClick>\` is none of those — you'd have to re-add \`role\`, \`tabindex\`, and key handlers manually (and usually get it wrong).

Landmarks (\`<nav>\`, \`<main>\`, \`<header>\`), headings (\`<h1>–<h6>\`), lists, and \`<label>\` give screen-reader users **structure and navigation** for free.

> "The first rule of ARIA is **don't use ARIA** — use the native element that already has the semantics."`,
    related: ["a11y-aria", "a11y-keyboard"],
  },
  {
    slug: "a11y-aria", topic: "accessibility", kind: "technical", difficulty: "medium",
    prompt: "What is ARIA and when should you use it?",
    tags: ["aria"],
    shortAnswer: "ARIA (roles, states, properties) adds accessibility semantics where HTML can't express them — e.g. aria-expanded on a custom disclosure, aria-live for dynamic updates, aria-label for an icon button. Use it only when native HTML falls short; bad ARIA is worse than none.",
    answer: `**ARIA** = Accessible Rich Internet Applications: **roles** (\`role="dialog"\`), **states** (\`aria-expanded\`, \`aria-checked\`), and **properties** (\`aria-label\`, \`aria-describedby\`) that expose semantics to assistive tech.

Use it **only when native HTML can't** — e.g. a custom combobox/tabs, \`aria-live\` regions for dynamic content, \`aria-label\` for an icon-only button.

> "**No ARIA is better than bad ARIA**" — a wrong role/state actively misleads screen readers. Reach for the native element first.`,
    related: ["a11y-semantic-html", "a11y-live-regions"],
  },
  {
    slug: "a11y-keyboard", topic: "accessibility", kind: "technical", difficulty: "medium",
    prompt: "How do you ensure keyboard accessibility?",
    tags: ["keyboard", "focus"],
    shortAnswer: "Everything interactive must be reachable and operable by keyboard: logical tab order (source order), visible focus indicators (never remove outline without a replacement), Enter/Space activation, Escape to close, and arrow keys for composite widgets. Test by unplugging your mouse.",
    answer: `Keyboard users (and screen readers) need:
- **Reachable** — all interactive elements in the **tab order** (native elements are; \`tabindex="0"\` for custom, \`-1\` to focus programmatically).
- **Logical order** — follows DOM/source order; avoid positive \`tabindex\`.
- **Visible focus** — never \`outline: none\` without a clear replacement (\`:focus-visible\`).
- **Expected keys** — Enter/Space activate, **Escape** closes overlays, arrows navigate composite widgets (menus, tabs).

> Test by putting the mouse away and Tab-ing through the whole flow.`,
    related: ["a11y-focus-trap", "a11y-semantic-html"],
  },
  {
    slug: "a11y-focus-trap", topic: "accessibility", kind: "technical", difficulty: "medium",
    prompt: "How do you make an accessible modal dialog?",
    tags: ["modal", "focus"],
    shortAnswer: "role=dialog + aria-modal, move focus INTO it on open, TRAP focus inside (Tab cycles within), close on Escape and backdrop, RETURN focus to the trigger on close, and label it (aria-labelledby). Also inert/aria-hidden the background. <dialog> gives much of this natively.",
    answer: `An accessible modal:
- **Roles:** \`role="dialog"\` + \`aria-modal="true"\`, labelled via \`aria-labelledby\`/\`aria-label\`.
- **Focus in:** move focus into the dialog on open (first focusable / the dialog).
- **Trap focus:** Tab/Shift+Tab cycle **within** the dialog only.
- **Close:** Escape and backdrop click.
- **Focus return:** send focus back to the **triggering element** on close.
- **Background:** \`inert\`/\`aria-hidden\` so SR users don't wander behind it.

The native \`<dialog>\` element provides focus trapping + Escape + backdrop for much of this.`,
    related: ["a11y-keyboard", "a11y-aria"],
  },
  {
    slug: "a11y-images-alt", topic: "accessibility", kind: "technical", difficulty: "easy",
    prompt: "How do you write good alt text?",
    tags: ["images", "alt"],
    shortAnswer: "Describe the image's PURPOSE/content in context, concisely. Decorative images get empty alt='' (so SR skips them). Functional images (an icon that's a link) describe the action, not the picture. Don't start with 'image of'.",
    answer: `\`alt\` depends on the image's **role**:
- **Informative** — describe the content/purpose concisely ("Bar chart: revenue up 20% in Q4").
- **Decorative** — \`alt=""\` (empty) so screen readers **skip** it. (Never omit \`alt\` entirely.)
- **Functional** (icon-as-link/button) — describe the **action** ("Search"), not the graphic.
- **Complex** (charts) — short alt + a longer description nearby.

Don't prefix "image of" (the SR already says "image"), and don't stuff keywords.`,
    related: ["a11y-semantic-html"],
  },
  {
    slug: "a11y-contrast", topic: "accessibility", kind: "technical", difficulty: "easy",
    prompt: "What are the color contrast requirements?",
    tags: ["contrast", "wcag", "color"],
    shortAnswer: "WCAG AA: 4.5:1 for normal text, 3:1 for large text (≥24px or 19px bold) and UI components/graphics. AAA is 7:1. Also never rely on color ALONE to convey meaning (add icons/text/patterns) for color-blind users.",
    answer: `**WCAG AA** (the common bar):
- **4.5:1** for normal text,
- **3:1** for large text (≥ 24px, or 19px bold) and for **UI components / meaningful graphics**.
- **AAA** raises text to 7:1.

Also: **don't rely on color alone** to convey information (error = red only) — add an icon, text, or pattern for color-blind users. Check with a contrast tool / DevTools.`,
    related: ["a11y-forms"],
  },
  {
    slug: "a11y-forms", topic: "accessibility", kind: "technical", difficulty: "medium",
    prompt: "How do you make forms accessible?",
    tags: ["forms", "labels"],
    shortAnswer: "Every input has a programmatic <label> (for/id or wrapping), group related fields with fieldset/legend, mark required, associate errors with aria-describedby and announce them, and don't rely on placeholder as a label. Native inputs + labels get you most of the way.",
    answer: `- **Labels** — every control has a \`<label for="id">\` (or wraps it). Placeholder is **not** a label (disappears, low contrast).
- **Grouping** — \`<fieldset>\`+\`<legend>\` for radio groups/related fields.
- **Required/validation** — mark required, and tie error messages to the input via \`aria-describedby\`; announce errors (\`aria-live\` / focus the first error).
- **Types** — correct \`type\` (email/tel) for mobile keyboards + validation.

Native \`<input>\` + \`<label>\` does most of the work.`,
    related: ["a11y-live-regions", "a11y-contrast"],
  },
  {
    slug: "a11y-live-regions", topic: "accessibility", kind: "technical", difficulty: "medium",
    prompt: "How do screen readers announce dynamic content (aria-live)?",
    tags: ["aria", "dynamic"],
    shortAnswer: "aria-live regions announce updates without moving focus: polite (waits for a pause — status, toasts) or assertive (interrupts — errors). The region must exist in the DOM before you update its text. Use role=status/alert as shortcuts.",
    answer: `Screen readers don't automatically notice DOM changes. **\`aria-live\`** regions announce them:
- **\`aria-live="polite"\`** — announce at the next pause (status messages, "3 results", toasts).
- **\`aria-live="assertive"\`** — interrupt immediately (critical errors) — use sparingly.
- **\`role="status"\`** (= polite) and **\`role="alert"\`** (= assertive) are shortcuts.

Gotcha: the live region must be **present in the DOM before** you change its content, or the update won't be announced.`,
    related: ["a11y-forms", "a11y-aria"],
  },
  {
    slug: "a11y-testing", topic: "accessibility", kind: "technical", difficulty: "easy",
    prompt: "How do you test accessibility?",
    tags: ["testing", "tooling"],
    shortAnswer: "Automated (axe/Lighthouse/eslint-jsx-a11y) catches ~30-50% — contrast, missing labels, roles. The rest is manual: keyboard-only pass, a real screen reader (VoiceOver/NVDA), zoom to 200%, and prefers-reduced-motion. Automated + manual together.",
    answer: `Layered:
- **Automated** — axe-core / Lighthouse / \`eslint-plugin-jsx-a11y\` in CI. Fast, but only catches **~30–50%** (contrast, missing alt/labels, bad roles).
- **Manual** — the rest needs a human:
  - **keyboard-only** pass (Tab/Shift-Tab/Enter/Esc),
  - a real **screen reader** (VoiceOver on macOS, NVDA on Windows),
  - **zoom to 200%** / reflow,
  - **\`prefers-reduced-motion\`**.

Automated catches regressions cheaply; manual catches the real UX issues.`,
    related: ["a11y-keyboard", "a11y-testing-motion"],
  },
  {
    slug: "a11y-testing-motion", topic: "accessibility", kind: "technical", difficulty: "easy",
    prompt: "What is prefers-reduced-motion and why respect it?",
    tags: ["motion", "media-query"],
    shortAnswer: "A media query exposing the user's OS 'reduce motion' setting. Some users get nausea/vestibular issues from large animations/parallax. Respect it by disabling or toning down non-essential motion: @media (prefers-reduced-motion: reduce) { … }.",
    answer: `\`prefers-reduced-motion\` reflects the OS "reduce motion" setting. Large animations, parallax, and auto-playing motion can cause **vestibular discomfort / nausea** for some users.

Respect it:
\`\`\`css
@media (prefers-reduced-motion: reduce) {
  * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
}
\`\`\`
Keep essential feedback, remove decorative motion. (Same pattern: \`prefers-color-scheme\` for theming.)`,
    related: ["a11y-testing"],
  },
  {
    slug: "a11y-focus-management-spa", topic: "accessibility", kind: "technical", difficulty: "medium",
    prompt: "How do you handle focus on route changes in an SPA?",
    tags: ["spa", "focus", "routing"],
    shortAnswer: "SPA navigations don't reload, so focus stays put and screen readers don't announce the new page. On route change, move focus to the new page's heading (or a top-level element) and/or announce via a live region, and provide a skip-to-content link.",
    answer: `A full page load resets focus and announces the new page; an **SPA route change doesn't**, so SR users are stranded on the old element.

On navigation:
- **Move focus** to the new view's \`<h1>\` (or a wrapper with \`tabindex="-1"\`), and/or
- **announce** the new page title via an \`aria-live\` region.
- Provide a **skip-to-content** link for keyboard users.

Otherwise keyboard/SR users don't know the page changed.`,
    related: ["a11y-keyboard", "a11y-live-regions"],
  },
];
