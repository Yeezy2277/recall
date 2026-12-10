/**
 * Interface languages. The UI is translated; card content (prompts, answers,
 * lessons, the syllabus) stays in the language it was written in.
 */

export const LOCALES = ["en", "ru"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_COOKIE = "recall-locale";

/** Tolerant: " RU ", "ru-RU" and "ru_RU" all read as ru. */
export function parseLocale(value: string | null | undefined): Locale | null {
  const v = value?.trim().toLowerCase().split(/[-_]/)[0];
  return (LOCALES as readonly string[]).includes(v ?? "") ? (v as Locale) : null;
}

/** The first supported language in an Accept-Language header, by its q weight. */
export function fromAcceptLanguage(header: string | null | undefined): Locale | null {
  if (!header) return null;
  const ranked = header
    .split(",")
    .map((part, i) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      const weight = q ? Number(q.slice(2)) : 1;
      return { tag: tag ?? "", weight: Number.isFinite(weight) ? weight : 0, i };
    })
    .filter((x) => x.tag && x.weight > 0)
    .sort((a, b) => b.weight - a.weight || a.i - b.i);
  for (const r of ranked) {
    const l = parseLocale(r.tag);
    if (l) return l;
  }
  return null;
}

/** A saved choice wins; otherwise the browser's language; otherwise English. */
export function pickLocale(cookie: string | null | undefined, acceptLanguage: string | null | undefined): Locale {
  return parseLocale(cookie) ?? fromAcceptLanguage(acceptLanguage) ?? DEFAULT_LOCALE;
}

export type PluralForms = { one: string; few?: string; many?: string; other: string };

const rules = new Map<Locale, Intl.PluralRules>();

/**
 * The right noun form for a count: English has one/other, Russian
 * one/few/many (1 карточка, 3 карточки, 5 карточек).
 */
export function plural(locale: Locale, n: number, forms: PluralForms): string {
  let r = rules.get(locale);
  if (!r) rules.set(locale, (r = new Intl.PluralRules(locale)));
  const cat = r.select(n) as keyof PluralForms;
  return forms[cat] ?? forms.other;
}
