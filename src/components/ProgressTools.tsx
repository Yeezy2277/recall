"use client";

import { useRef, useState } from "react";
import { exportProgress, replaceProgress, sanitize, useProgress } from "@/lib/progress";

function readText(f: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ""));
    reader.onerror = () => reject(reader.error);
    reader.readAsText(f);
  });
}

/** Progress is per browser; export and import are how it moves between devices. */
export function ProgressTools() {
  const progress = useProgress();
  const file = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const count = Object.keys(progress).length;

  function download() {
    const blob = new Blob([exportProgress()], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `recall-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    setMessage({ kind: "ok", text: `Exported ${count} cards.` });
  }

  async function load(f: File) {
    try {
      const cards = sanitize(JSON.parse(await readText(f)));
      const n = Object.keys(cards).length;
      if (n === 0) {
        setMessage({ kind: "error", text: "That file has no Recall progress in it. Choose a file exported from Recall." });
        return;
      }
      replaceProgress(cards);
      setMessage({ kind: "ok", text: `Imported ${n} cards. This browser now has the same progress.` });
    } catch {
      setMessage({ kind: "error", text: "Couldn't read that file as JSON. Choose a file exported from Recall." });
    }
  }

  function reset() {
    if (!window.confirm(`Reset progress for all ${count} cards in this browser? Export first if you want a copy.`)) return;
    replaceProgress({});
    setMessage({ kind: "ok", text: "Progress reset." });
  }

  return (
    <section className="section" aria-labelledby="progress-title">
      <div className="panel">
        <h2 id="progress-title">Your progress</h2>
        <p>
          Saved in this browser only ({count} cards reviewed). Export it to move to another device or keep a backup.
        </p>
        <div className="today__actions">
          <button type="button" className="btn" onClick={download} disabled={count === 0}>
            Export
          </button>
          <button type="button" className="btn" onClick={() => file.current?.click()}>
            Import
          </button>
          <button type="button" className="btn" onClick={reset} disabled={count === 0}>
            Reset
          </button>
          <input
            ref={file}
            type="file"
            accept="application/json,.json"
            className="sr-only"
            tabIndex={-1}
            aria-label="Progress file to import"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void load(f);
              e.target.value = "";
            }}
          />
        </div>
        <p role={message?.kind === "error" ? "alert" : "status"} className={message?.kind === "error" ? "error" : undefined}>
          {message?.text ?? ""}
        </p>
      </div>
    </section>
  );
}
