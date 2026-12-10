"use client";

import { useEffect, useId, useRef } from "react";
import Link from "next/link";
import { search, type SearchDoc } from "@/core/search";
import { setUrlParam, useUrlParam } from "@/lib/url";
import { useT } from "@/i18n/client";

export type SearchItem = SearchDoc & { code: string };

export function Search({ items }: { items: SearchItem[] }) {
  // The query lives in the URL so a reload or the back button keeps it.
  const query = useUrlParam("q") ?? "";
  const t = useT();
  const input = useRef<HTMLInputElement>(null);
  const id = useId();
  const results = search(items, query);
  const active = query.trim().length > 0;

  // "/" jumps to search from anywhere on the page, unless you're already typing.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      e.preventDefault();
      input.current?.focus();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function change(value: string) {
    setUrlParam("q", value || null);
  }

  return (
    <section className="search" aria-labelledby={`${id}-label`}>
      <label id={`${id}-label`} htmlFor={`${id}-input`} className="sr-only">
        {t.search.label}
      </label>
      <div className="search__field">
        <input
          ref={input}
          id={`${id}-input`}
          className="search__input"
          type="search"
          placeholder={t.search.placeholder}
          value={query}
          onChange={(e) => change(e.target.value)}
          onKeyDown={(e) => e.key === "Escape" && change("")}
          autoComplete="off"
          spellCheck={false}
        />
        {!active && (
          <span className="search__hint" aria-hidden="true">
            {t.search.press} <kbd>/</kbd>
          </span>
        )}
      </div>
      <p className="search__status" aria-live="polite">
        {active ? (results.length ? t.search.matches(results.length) : t.search.none(query.trim())) : ""}
      </p>
      {active && results.length > 0 && (
        <ul className="rows">
          {results.map((r) => (
            <li key={r.slug} className="rows__item">
              <span>
                <span className="code code--sm" aria-hidden="true">
                  {r.code}
                </span>
              </span>
              <Link className="rows__link" href={`/q/${r.slug}`}>
                {r.prompt}
              </Link>
              <span className="rows__meta">{r.topic}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
