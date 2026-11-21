"use client";

import { useEffect, useState } from "react";
import { formatInterval, preview, RATINGS, type Rating } from "@/core/schedule";
import { record, useNow, useProgress } from "@/lib/progress";
import { statusText } from "./status";

const LABELS: Record<Rating, string> = { again: "Again", hard: "Hard", good: "Good", easy: "Easy" };

type Props = {
  slug: string;
  /** Number keys 1–4 rate the card (review mode). */
  shortcuts?: boolean;
  onRated?: (rating: Rating) => void;
};

export function RateBar({ slug, shortcuts = false, onRated }: Props) {
  const progress = useProgress();
  const now = useNow();
  const state = progress[slug];
  const [saved, setSaved] = useState("");
  const hints = now ? preview(state, now) : null;

  function choose(r: Rating) {
    // One clock reading for both, or a millisecond in between turns "1d" into "24h".
    const at = Date.now();
    const next = record(slug, r, at);
    setSaved(`Saved as ${LABELS[r]}. Next review in ${formatInterval(next.due - at)}.`);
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

  const current = now ? statusText(state, now) : null;

  return (
    <section className="ratebar" aria-labelledby={`rate-${slug}`}>
      <div className="ratebar__head">
        <h2 id={`rate-${slug}`} style={{ fontSize: "1rem" }}>
          How well did you know it?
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
            <span className="rate__when">{hints ? `next in ${formatInterval(hints[r])}` : " "}</span>
          </button>
        ))}
      </div>
      <p className="saved" role="status">
        {saved}
      </p>
    </section>
  );
}
