"use client";

import { useRef, useState } from "react";
import { clearLearning } from "@/lib/learning";
import { useT } from "@/i18n/client";
import { exportProgress, importProgress, resetAll, sanitize, useProgress, useSyncStatus } from "@/lib/progress";

function readText(f: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ""));
    reader.onerror = () => reject(reader.error);
    reader.readAsText(f);
  });
}

/** Progress syncs through the server; export and import stay for backups. */
export function ProgressTools() {
  const progress = useProgress();
  const t = useT();
  const P = t.progressTools;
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
    setMessage({ kind: "ok", text: P.exported(count) });
  }

  async function load(f: File) {
    try {
      const cards = sanitize(JSON.parse(await readText(f)));
      const n = Object.keys(cards).length;
      if (n === 0) {
        setMessage({ kind: "error", text: P.empty });
        return;
      }
      await importProgress(cards);
      setMessage({ kind: "ok", text: P.imported(n) });
    } catch {
      setMessage({ kind: "error", text: P.badFile });
    }
  }

  async function reset() {
    if (!window.confirm(P.confirmReset(count))) return;
    await resetAll();
    clearLearning();
    setMessage({ kind: "ok", text: P.resetDone });
  }

  return (
    <section className="section" aria-labelledby="progress-title">
      <div className="panel">
        <h2 id="progress-title">{P.title}</h2>
        <p>
          {P.studied(count)} <span aria-live="polite">{P.where[sync]}</span> {P.backup}
        </p>
        <div className="today__actions">
          <button type="button" className="btn" onClick={download} disabled={count === 0}>
            {P.export}
          </button>
          <button type="button" className="btn" onClick={() => file.current?.click()}>
            {P.import}
          </button>
          <button type="button" className="btn" onClick={() => void reset()} disabled={count === 0}>
            {P.reset}
          </button>
          <input
            ref={file}
            type="file"
            accept="application/json,.json"
            className="sr-only"
            tabIndex={-1}
            aria-label={P.fileLabel}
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
