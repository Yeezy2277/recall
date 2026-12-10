"use client";

import { LOCALE_COOKIE, type Locale } from "@/core/locale";
import { useLocale, useT } from "@/i18n/client";

/**
 * EN ⇄ RU. The choice is a cookie the middleware reads to pick the prerendered
 * language; URLs stay the same. A full reload, so no page from the client
 * router's cache shows the old language.
 */
export function LocaleSwitch() {
  const locale = useLocale();
  const t = useT();
  const next: Locale = locale === "en" ? "ru" : "en";

  function choose() {
    document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
    window.location.reload();
  }

  return (
    <button type="button" className="icon-btn locale-btn" onClick={choose} aria-label={t.shell.locale.switchTo} lang={next} title={t.shell.locale.otherName}>
      {t.shell.locale.other}
    </button>
  );
}
