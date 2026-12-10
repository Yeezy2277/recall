"use client";

import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { AUDIT_PASS, AUDIT_STRONG, STEPS, commandFor, hasStep, scoreExam, skillLabel, toSlug, trackStatuses, trackSummary, type Exam, type LangModule, type LangTrack, type ModuleState } from "@/core/languages";
import { completeModule, saveAudit, saveExam, tickStep, useLanguageProgress } from "@/lib/languageProgress";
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
          {m.kind === "exam" ? "Mock exam" : m.kind === "audit" ? "Checkpoint" : "Your progress"}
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
      ) : m.kind === "exam" && m.exam ? (
        <ExamForm module={m} exam={m.exam} track={track} state={st} disabled={locked} />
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
        enter it here. {AUDIT_PASS}% passes; under {AUDIT_STRONG}% comes with a repair week. The level itself closes on its mock exam.
      </p>
      {score !== null && (
        <p className="mpanel__score" aria-live="polite">
          Last score: <strong>{score}%</strong>, {score >= AUDIT_STRONG ? "strong pass" : score >= AUDIT_PASS ? "passed; repair the weak spots this week" : "not passed; review and retake on Sunday"}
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

/**
 * One score per paper, scored by the exam's own rule (total and per-part
 * floor). The next level stays locked until a mock passes.
 */
function ExamForm({ module: m, exam, track, state, disabled }: { module: LangModule; exam: Exam; track: LangTrack; state: ModuleState | undefined; disabled: boolean }) {
  const id = useId();
  const [values, setValues] = useState<string[]>(() => exam.parts.map(() => ""));
  const [error, setError] = useState<string | null>(null);
  const [weak, setWeak] = useState<string[]>([]);

  function submit(e: FormEvent) {
    e.preventDefault();
    const nums = values.map((v) => Number(v));
    if (values.some((v, i) => v.trim() === "" || !Number.isInteger(nums[i]) || nums[i]! < 0 || nums[i]! > exam.partMax)) {
      setError(`Enter every part as a whole number from 0 to ${exam.partMax}.`);
      return;
    }
    setError(null);
    const v = scoreExam(exam, nums);
    setWeak(v.weak);
    saveExam(m.id, v);
    setValues(exam.parts.map(() => ""));
  }

  const rule =
    exam.partMin > 0 ? `${exam.pass}/100 overall and at least ${exam.partMin}/${exam.partMax} in every part` : `${exam.pass}/100 overall`;
  const passed = state?.doneAt != null;

  return (
    <>
      <p className="mpanel__note">
        Run <code>{commandFor(m)}</code> in Claude Code. It sets the papers in the official format, marks them against the exam&apos;s criteria and
        records the result itself; you can also enter it here. Pass: {rule}.{" "}
        {exam.final ? `Passing confirms ${exam.certifies ?? "the track"} and closes the track.` : exam.certifies ? `Passing confirms ${exam.certifies} and opens the next level.` : "Passing opens the next block."}
      </p>
      {state?.score != null && (
        <p className="mpanel__score" aria-live="polite">
          Last result: <strong>{state.score}/100</strong>, {passed ? (exam.certifies ? `passed, ${exam.certifies} confirmed` : "passed") : "not passed; review the weak parts and retake"}
          {!passed && weak.length > 0 && <> (below the floor in {weak.map((w) => skillLabel(track, w)).join(", ")})</>}
        </p>
      )}
      <form className="exam-form" onSubmit={submit} noValidate aria-describedby={error ? `${id}-err` : undefined}>
        <fieldset disabled={disabled}>
          <legend className="sr-only">Score per part</legend>
          <div className="exam-form__parts">
            {exam.parts.map((p, i) => (
              <label key={p} className="exam-form__part">
                <span title={skillLabel(track, p)}>
                  {p} <span className="exam-form__max">/ {exam.partMax}</span>
                </span>
                <input
                  inputMode="numeric"
                  value={values[i]}
                  aria-label={`${skillLabel(track, p)}, out of ${exam.partMax}`}
                  aria-invalid={error && (values[i] ?? "").trim() === "" ? true : undefined}
                  onChange={(e) => setValues((cur) => cur.map((x, j) => (j === i ? e.target.value : x)))}
                />
              </label>
            ))}
          </div>
          <button type="submit" className="btn btn--primary">
            Save the result
          </button>
        </fieldset>
      </form>
      {error && (
        <p id={`${id}-err`} role="alert" className="form-error">
          {error}
        </p>
      )}
    </>
  );
}
