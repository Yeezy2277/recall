"use client";

import { useState } from "react";
import type { LangDomain } from "@/core/content";
import type { PronunciationResult } from "@/core/pronunciation";
import { useT } from "@/i18n/client";

type State = { kind: "idle" } | { kind: "scoring" } | { kind: "done"; result: PronunciationResult } | { kind: "error"; message: string };

const band = (n: number) => (n >= 80 ? "good" : n >= 60 ? "ok" : "poor");

/** Scores a "read this aloud" task's last recording against its fixed sentence, looked up server-side. */
export function Pronunciation({ moduleId, task, lang, audio }: { moduleId: string; task: number; lang: LangDomain; audio: Blob | null }) {
  const [state, setState] = useState<State>({ kind: "idle" });
  const P = useT().lang.pronunciation;

  async function score() {
    if (!audio) return;
    setState({ kind: "scoring" });
    try {
      const form = new FormData();
      form.set("audio", audio, "answer.webm");
      form.set("lang", lang);
      form.set("module", moduleId);
      form.set("task", String(task));
      const res = await fetch("/api/languages/pronunciation", { method: "POST", body: form });
      if (!res.ok) throw new Error();
      setState({ kind: "done", result: (await res.json()) as PronunciationResult });
    } catch {
      setState({ kind: "error", message: P.failed });
    }
  }

  return (
    <div className="pron">
      <p className="pron__row">
        <button type="button" className="btn btn--small" disabled={!audio || state.kind === "scoring"} onClick={() => void score()}>
          {state.kind === "scoring" ? P.scoring : P.score}
        </button>
        {!audio && <span className="lesson__meta">{P.recordFirst}</span>}
      </p>
      {state.kind === "error" && (
        <p className="assess__note" role="alert">
          {state.message}
        </p>
      )}
      {state.kind === "done" && (
        <div className="pron__result" role="region" aria-label={P.title}>
          <p className="pron__scores">
            <strong>{P.overall(Math.round(state.result.overall))}</strong>
            <span>{P.accuracy(Math.round(state.result.accuracy))}</span>
            <span>{P.fluency(Math.round(state.result.fluency))}</span>
            <span>{P.completeness(Math.round(state.result.completeness))}</span>
          </p>
          <p className="pron__words">
            {state.result.words.map((w, i) => (
              <span key={i} className={`pron__word pron__word--${band(w.accuracy)}`} title={`${Math.round(w.accuracy)}%${w.errorType !== "None" ? ` · ${w.errorType}` : ""}`}>
                {w.word}
              </span>
            ))}
          </p>
          <p className="lesson__meta">{P.heard(state.result.text)}</p>
        </div>
      )}
    </div>
  );
}
