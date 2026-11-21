"use client";

import { useRef, useState } from "react";
import { clearLearning } from "@/lib/learning";
import { exportProgress, importProgress, resetAll, sanitize, useProgress, useSyncStatus, type SyncStatus } from "@/lib/progress";

function readText(f: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ""));
    reader.onerror = () => reject(reader.error);
    reader.readAsText(f);
  });
}

const WHERE: Record<SyncStatus, string> = {
  idle: "Checking the server…",
  syncing: "Saving to the server…",
  synced: "Saved on the server, the same on every device you sign in on.",
  local: "Saved in this browser only: the server has no database configured.",
  offline: "Saved in this browser; the server couldn't be reached, so it will catch up on the next change or reload.",
};

/** Progress syncs through the server; export and import stay for backups. */
export function ProgressTools() {
  const progress = useProgress();
  const sync = useSyncStatus();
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
      await importProgress(cards);
      setMessage({ kind: "ok", text: `Imported ${n} cards, merged with your progress (the newer rating of each card wins).` });
    } catch {
      setMessage({ kind: "error", text: "Couldn't read that file as JSON. Choose a file exported from Recall." });
    }
  }

  async function reset() {
    if (!window.confirm(`Reset progress for all ${count} cards and the roadmap, here and on the server? This can't be undone; export first if you want a copy.`)) return;
    await resetAll();
    clearLearning();
    setMessage({ kind: "ok", text: "Progress reset." });
  }

  return (
    <section className="section" aria-labelledby="progress-title">
      <div className="panel">
        <h2 id="progress-title">Your progress</h2>
        <p>
          {count} {count === 1 ? "card" : "cards"} studied. <span aria-live="polite">{WHERE[sync]}</span> Export keeps a backup file.
        </p>
        <div className="today__actions">
          <button type="button" className="btn" onClick={download} disabled={count === 0}>
            Export
          </button>
          <button type="button" className="btn" onClick={() => file.current?.click()}>
            Import
          </button>
          <button type="button" className="btn" onClick={() => void reset()} disabled={count === 0}>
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
