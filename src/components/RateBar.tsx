"use client";

import { useEffect, useState } from "react";
import { formatInterval, preview, RATINGS, type Rating } from "@/core/schedule";
import { record, useNow, useProgress } from "@/lib/progress";
import { statusText } from "./status";
import { useLocale, useT } from "@/i18n/client";

type Props = {
  slug: string;
  /** Number keys 1–4 rate the card (review mode). */
  shortcuts?: boolean;
  onRated?: (rating: Rating) => void;
};

export function RateBar({ slug, shortcuts = false, onRated }: Props) {
  const progress = useProgress();
  const now = useNow();
  const t = useT();
  const locale = useLocale();
  const LABELS = t.rate.labels;
  const state = progress[slug];
  const [saved, setSaved] = useState("");
  const hints = now ? preview(state, now) : null;

  function choose(r: Rating) {
    // One clock reading for both, or a millisecond in between turns "1d" into "24h".
    const at = Date.now();
    const next = record(slug, r, at);
    setSaved(t.rate.saved(LABELS[r], formatInterval(next.due - at, locale)));
    onRated?.(r);
  }

  useEffect(() => {
    if (!shortcuts) return;
    function onKey(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const r = RATINGS[Number(e.key) - 1];
      if (!r) return;
      e.preventDefault();
      choose(r);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const current = now ? statusText(state, now, t, locale) : null;

  return (
    <section className="ratebar" aria-labelledby={`rate-${slug}`}>
      <div className="ratebar__head">
        <h2 id={`rate-${slug}`} style={{ fontSize: "1rem" }}>
          {t.rate.title}
        </h2>
        {current && <span className={`status status--${current.status}`}>{current.text}</span>}
      </div>
      <div className="ratebar__buttons">
        {RATINGS.map((r, i) => (
          <button key={r} type="button" className={`rate rate--${r}`} onClick={() => choose(r)}>
            <span className="rate__name">
              {LABELS[r]}
              {shortcuts && <kbd aria-hidden="true">{i + 1}</kbd>}
            </span>
            <span className="rate__when">{hints ? t.rate.nextIn(formatInterval(hints[r], locale)) : " "}</span>
          </button>
        ))}
      </div>
      <p className="saved" role="status">
        {saved}
      </p>
    </section>
  );
}
