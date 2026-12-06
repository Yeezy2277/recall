"use client";

import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { AUDIT_LEVEL_UP, AUDIT_PASS, STEPS, hasStep, toSlug, trackStatuses, trackSummary, type LangModule, type LangTrack } from "@/core/languages";
import { completeModule, saveAudit, tickStep, useLanguageProgress } from "@/lib/languageProgress";
import { StatusTag } from "./TrackPath";

/** Steps, completion and checkpoint score for one module, saved to the synced store as you click. */
export function ModulePanel({ module: m, track }: { module: LangModule; track: LangTrack }) {
  const lp = useLanguageProgress();
  const status = trackStatuses(track, lp).get(m.id)!;
  const st = lp[m.id];
  const current = trackSummary(track, lp).current;
  const locked = status === "locked";
  const done = status === "completed";

  return (
    <section className="panel mpanel" aria-labelledby="mpanel-title">
      <div className="mpanel__head">
        <h2 id="mpanel-title" className="mpanel__title">
          {m.kind === "audit" ? "Checkpoint" : "Your progress"}
        </h2>
        <span aria-live="polite">
          <StatusTag status={status} />
        </span>
      </div>

      {locked && current && (
        <p className="mpanel__note">
          This one opens after <Link href={`/lang/${track.id}/${toSlug(current.id)}`}>{current.id}</Link>. The path is sequential so there is never a
          choice to make about what comes next.
        </p>
      )}

      {m.kind === "module" ? (
        <>
          <fieldset className="steps" disabled={locked}>
            <legend className="sr-only">Steps</legend>
            {STEPS.map((s, i) => (
              <label key={s.id} className="steps__item">
                <input type="checkbox" checked={hasStep(st, s.id)} onChange={() => tickStep(m.id, s.id)} />
                <span className="steps__n" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>
                  <strong>{s.label}</strong>
                  <span className="steps__hint">{s.hint}</span>
                </span>
              </label>
            ))}
          </fieldset>
          <div className="today__actions">
            {done ? (
              <button type="button" className="btn" onClick={() => completeModule(m.id, false)}>
                Reopen the module
              </button>
            ) : (
              <button type="button" className="btn btn--primary" disabled={locked} onClick={() => completeModule(m.id, true)}>
                Mark the module complete
              </button>
            )}
          </div>
        </>
      ) : (
        <AuditForm module={m} score={st?.score ?? null} disabled={locked} />
      )}
    </section>
  );
}

function AuditForm({ module: m, score, disabled }: { module: LangModule; score: number | null; disabled: boolean }) {
  const id = useId();
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);

  function submit(e: FormEvent) {
    e.preventDefault();
    const n = Number(value);
    if (value.trim() === "" || !Number.isInteger(n) || n < 0 || n > 100) {
      setError("Enter the score as a whole number from 0 to 100.");
      return;
    }
    setError(null);
    saveAudit(m.id, n);
    setValue("");
  }

  return (
    <>
      <p className="mpanel__note">
        Run <code>/audit {m.track.toUpperCase()}</code> in Claude Code: ten tasks on {m.covers.join(", ")}. It records the score itself; you can also
        enter it here. {AUDIT_PASS}% passes, {AUDIT_LEVEL_UP}% or more closes the level.
      </p>
      {score !== null && (
        <p className="mpanel__score" aria-live="polite">
          Last score: <strong>{score}%</strong>, {score >= AUDIT_LEVEL_UP ? "level-up pass" : score >= AUDIT_PASS ? "passed; repair the weak spots this week" : "not passed; review and retake on Sunday"}
        </p>
      )}
      <form className="audit-form" onSubmit={submit} noValidate>
        <label htmlFor={id}>Score, %</label>
        <input
          id={id}
          inputMode="numeric"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-err` : undefined}
        />
        <button type="submit" className="btn btn--primary" disabled={disabled}>
          Save the score
        </button>
      </form>
      {error && (
        <p id={`${id}-err`} role="alert" className="form-error">
          {error}
        </p>
      )}
    </>
  );
}
