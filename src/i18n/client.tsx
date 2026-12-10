"use client";

import { createContext, useContext } from "react";
import { DEFAULT_LOCALE, type Locale } from "@/core/locale";
import { en, type Dict } from "./en";
import { ru } from "./ru";

// Both dictionaries ship to the client: they hold functions (plurals,
// interpolation), which can't cross the server/client boundary as props.
const DICTS: Record<Locale, Dict> = { en, ru };
const Ctx = createContext<Locale>(DEFAULT_LOCALE);

export function LocaleProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return <Ctx.Provider value={locale}>{children}</Ctx.Provider>;
}

export const useLocale = (): Locale => useContext(Ctx);
export const useT = (): Dict => DICTS[useContext(Ctx)];
