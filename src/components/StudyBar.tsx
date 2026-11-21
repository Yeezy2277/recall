"use client";

import { useEffect } from "react";
import { formatInterval, study, type StudyChoice } from "@/core/schedule";
import { studyCard } from "@/lib/progress";

/**
 * The first look at a card: the answer is already open. "Got it" queues the
 * first real recall ten minutes later in the same session; "I knew this"
 * skips ahead so known material doesn't eat study time.
 */
export function StudyBar({ slug, shortcuts = false, onDone }: { slug: string; shortcuts?: boolean; onDone?: (c: StudyChoice) => void }) {
  function choose(c: StudyChoice) {
    studyCard(slug, c);
    onDone?.(c);
  }

  useEffect(() => {
    if (!shortcuts) return;
    function onKey(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if ((e.target as HTMLElement).tagName === "BUTTON" && e.key === "Enter") return;
      if (e.key === "1" || e.key === "Enter") {
        e.preventDefault();
        choose("studied");
      } else if (e.key === "2") {
        e.preventDefault();
        choose("knew");
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const quiz = formatInterval(study("studied", 0).due);
  const skip = formatInterval(study("knew", 0).due);

  return (
    <section className="ratebar studybar" aria-labelledby={`study-${slug}`}>
      <div className="ratebar__head">
        <h2 id={`study-${slug}`} style={{ fontSize: "1rem" }}>
          New card: read it, then say it back in your own words
        </h2>
        <span className="status status--new">Studying</span>
      </div>
      <div className="studybar__buttons">
        <button type="button" className="rate rate--good" onClick={() => choose("studied")}>
          <span className="rate__name">
            Got it, quiz me later
            {shortcuts && <kbd aria-hidden="true">1</kbd>}
          </span>
          <span className="rate__when">first question in {quiz}</span>
        </button>
        <button type="button" className="rate rate--easy" onClick={() => choose("knew")}>
          <span className="rate__name">
            I already knew this
            {shortcuts && <kbd aria-hidden="true">2</kbd>}
          </span>
          <span className="rate__when">next in {skip}</span>
        </button>
      </div>
    </section>
  );
}
