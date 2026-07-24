"use client";

import { useEffect, useState } from "react";
import { getConfidence, setConfidence } from "@/lib/progress";

const LEVELS = [
  { n: 1, label: "Again" },
  { n: 2, label: "Hard" },
  { n: 3, label: "OK" },
  { n: 4, label: "Good" },
  { n: 5, label: "Solid" },
];

export function Confidence({ slug, onRate }: { slug: string; onRate?: (n: number) => void }) {
  const [value, setValue] = useState(0);

  useEffect(() => setValue(getConfidence(slug)), [slug]);

  function rate(n: number) {
    setConfidence(slug, n);
    setValue(n);
    onRate?.(n);
  }

  return (
    <div>
      <div className="tag" style={{ marginBottom: 6 }}>How confident are you?</div>
      <div className="conf">
        {LEVELS.map((l) => (
          <button key={l.n} data-active={value === l.n} onClick={() => rate(l.n)}>
            {l.label}
          </button>
        ))}
      </div>
    </div>
  );
}
