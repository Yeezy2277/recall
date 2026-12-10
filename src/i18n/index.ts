import { notFound } from "next/navigation";
import { LOCALES, parseLocale, type Locale } from "@/core/locale";
import { en, type Dict } from "./en";
import { ru } from "./ru";

export type { Dict };
const DICTS: Record<Locale, Dict> = { en, ru };

export const dict = (locale: Locale): Dict => DICTS[locale];

/** generateStaticParams for the [locale] segment: every page is prerendered once per language. */
export const localeParams = () => LOCALES.map((locale) => ({ locale }));

/** The [locale] param of a page, or a 404 for anything else in that position. */
export async function localeOf(params: Promise<{ locale: string }>): Promise<Locale> {
  const l = parseLocale((await params).locale);
  if (!l || l !== (await params).locale) notFound();
  return l;
}

/** Locale and dictionary in one call, for server components. */
export async function i18n(params: Promise<{ locale: string }>): Promise<{ locale: Locale; t: Dict }> {
  const locale = await localeOf(params);
  return { locale, t: dict(locale) };
}
