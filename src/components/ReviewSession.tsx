"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Markdown } from "./Markdown";
import { reviewOrder, setConfidence } from "@/lib/progress";

type Card = {
  slug: string;
  prompt: string;
  kind: string;
  shortAnswer: string;
  answer: string;
};

const RATINGS = [
  { n: 1, label: "Again" },
  { n: 2, label: "Hard" },
  { n: 3, label: "OK" },
  { n: 4, label: "Good" },
  { n: 5, label: "Solid" },
];

export function ReviewSession({ cards }: { cards: Card[] }) {
  // Order by confidence on the client (localStorage) after mount to avoid a
  // hydration mismatch; SSR renders the source order.
  const [ordered, setOrdered] = useState<Card[]>(cards);
  const [i, setI] = useState(0);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => setOrdered(reviewOrder(cards)), [cards]);

  if (cards.length === 0) {
    return (
      <main className="wrap">
        <p className="muted">No cards to review yet.</p>
        <Link href="/">← Home</Link>
      </main>
    );
  }

  if (i >= ordered.length) {
    return (
      <main className="wrap" style={{ textAlign: "center", marginTop: 80 }}>
        <h1>Done ✅</h1>
        <p className="muted">You reviewed {ordered.length} cards.</p>
        <div className="row" style={{ justifyContent: "center", marginTop: 16 }}>
          <button className="btn" onClick={() => { setI(0); setRevealed(false); setOrdered(reviewOrder(cards)); }}>
            Again
          </button>
          <Link className="btn ghost" href="/">Home</Link>
        </div>
      </main>
    );
  }

  const card = ordered[i]!;

  function rate(n: number) {
    setConfidence(card.slug, n);
    setRevealed(false);
    setI((x) => x + 1);
  }

  return (
    <main className="wrap">
      <div className="topbar">
        <Link href="/">← Exit</Link>
        <span className="muted">
          {i + 1} / {ordered.length}
        </span>
      </div>

      <span className={`pill pill--${card.kind}`}>{card.kind}</span>
      <h1 style={{ fontSize: "1.4rem", marginTop: 10 }}>{card.prompt}</h1>

      {!revealed ? (
        <div style={{ marginTop: 28 }}>
          <button className="btn" onClick={() => setRevealed(true)}>
            Reveal answer
          </button>
          <p className="muted" style={{ marginTop: 10, fontSize: "0.85rem" }}>
            Say your answer out loud first, then reveal.
          </p>
        </div>
      ) : (
        <>
          {card.shortAnswer && (
            <div className="short">
              <strong>TL;DR — </strong>
              {card.shortAnswer}
            </div>
          )}
          {card.answer && <Markdown>{card.answer}</Markdown>}

          <hr style={{ border: "none", borderTop: "1px solid var(--border)", margin: "24px 0" }} />
          <div className="tag" style={{ marginBottom: 6 }}>Rate your recall:</div>
          <div className="conf">
            {RATINGS.map((r) => (
              <button key={r.n} onClick={() => rate(r.n)}>
                {r.label}
              </button>
            ))}
          </div>
        </>
      )}
    </main>
  );
}
