"use client";

import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { AUDIT_PASS, AUDIT_STRONG, STEPS, commandFor, hasStep, moduleCode, scoreExam, skillLabel, toSlug, trackStatuses, trackSummary, type Exam, type LangModule, type LangTrack, type ModuleState } from "@/core/languages";
import { completeModule, saveAudit, saveExam, tickStep, useLanguageProgress } from "@/lib/languageProgress";
import { StatusTag } from "./TrackPath";
import { useT } from "@/i18n/client";

/** Steps, completion and checkpoint score for one module, saved to the synced store as you click. */
export function ModulePanel({ module: m, track }: { module: LangModule; track: LangTrack }) {
  const lp = useLanguageProgress();
  const status = trackStatuses(track, lp).get(m.id)!;
  const st = lp[m.id];
  const current = trackSummary(track, lp).current;
  const locked = status === "locked";
  const done = status === "completed";
  const t = useT();
  const P = t.lang.panel;

  return (
    <section className="panel mpanel" aria-labelledby="mpanel-title">
      <div className="mpanel__head">
        <h2 id="mpanel-title" className="mpanel__title">
          {m.kind === "exam" ? P.mock : m.kind === "audit" ? P.checkpoint : P.progress}
        </h2>
        <span aria-live="polite">
          <StatusTag status={status} />
        </span>
      </div>

      {locked && current && (
        <p className="mpanel__note">
          {P.lockedNote} <Link href={`/lang/${track.id}/${toSlug(current.id)}`}>{moduleCode(current)}</Link>
          {P.lockedWhy}
        </p>
      )}

      {m.kind === "module" ? (
        <>
          <fieldset className="steps" disabled={locked}>
            <legend className="sr-only">{t.lang.stepsLegend}</legend>
            {STEPS.map((s, i) => (
              <label key={s.id} className="steps__item">
                <input type="checkbox" checked={hasStep(st, s.id)} onChange={() => tickStep(m.id, s.id)} />
                <span className="steps__n" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>
                  <strong>{t.lang.steps[s.id].label}</strong>
                  <span className="steps__hint">{t.lang.steps[s.id].hint}</span>
                </span>
              </label>
            ))}
          </fieldset>
          <div className="today__actions">
            {done ? (
              <button type="button" className="btn" onClick={() => completeModule(m.id, false)}>
                {P.reopen}
              </button>
            ) : (
              <button type="button" className="btn btn--primary" disabled={locked} onClick={() => completeModule(m.id, true)}>
                {P.complete}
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
  const P = useT().lang.panel;
  const A = useT().lang.assess;

  function submit(e: FormEvent) {
    e.preventDefault();
    const n = Number(value);
    if (value.trim() === "" || !Number.isInteger(n) || n < 0 || n > 100) {
      setError(P.scoreError);
      return;
    }
    setError(null);
    saveAudit(m.id, n);
    setValue("");
  }

  return (
    <>
      <p className="mpanel__note">
        {P.run}
        <code>/audit {m.track.toUpperCase()}</code>
        {P.auditAfter(m.covers.join(", "))}
        {P.auditRule(AUDIT_PASS, AUDIT_STRONG)}
      </p>
      {score !== null && (
        <p className="mpanel__score" aria-live="polite">
          {P.lastScore}
          <strong>{score}%</strong>, {score >= AUDIT_STRONG ? P.strong : score >= AUDIT_PASS ? P.passedRepair : P.notPassed}
        </p>
      )}
      <details className="mpanel__manual">
        <summary>{A.manual}</summary>
        <form className="audit-form" onSubmit={submit} noValidate>
          <label htmlFor={id}>{P.scoreLabel}</label>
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
            {P.saveScore}
          </button>
        </form>
        {error && (
          <p id={`${id}-err`} role="alert" className="form-error">
            {error}
          </p>
        )}
      </details>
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
  const t = useT();
  const P = t.lang.panel;
  const A = t.lang.assess;
  const skill = (s: string) => t.lang.skillGloss[s] ?? skillLabel(track, s);

  function submit(e: FormEvent) {
    e.preventDefault();
    const nums = values.map((v) => Number(v));
    if (values.some((v, i) => v.trim() === "" || !Number.isInteger(nums[i]) || nums[i]! < 0 || nums[i]! > exam.partMax)) {
      setError(P.partsError(exam.partMax));
      return;
    }
    setError(null);
    const v = scoreExam(exam, nums);
    setWeak(v.weak);
    saveExam(m.id, v);
    setValues(exam.parts.map(() => ""));
  }

  const rule = exam.partMin > 0 ? P.ruleParts(exam.pass, exam.partMin, exam.partMax) : P.ruleTotal(exam.pass);
  const passed = state?.doneAt != null;

  return (
    <>
      <p className="mpanel__note">
        {P.run}
        <code>{commandFor(m)}</code>
        {P.inClaude}
        {P.examRun} {P.pass(rule)} {exam.final ? P.closesTrack(exam.certifies ?? track.title) : exam.certifies ? P.opensLevel(exam.certifies) : P.opensBlock}
      </p>
      {state?.score != null && (
        <p className="mpanel__score" aria-live="polite">
          {P.lastResult}
          <strong>{state.score}/100</strong>, {passed ? (exam.certifies ? P.passedConfirmed(exam.certifies) : P.passed) : P.failed}
          {!passed && weak.length > 0 && P.belowFloor(weak.map(skill).join(", "))}
        </p>
      )}
      <details className="mpanel__manual">
        <summary>{A.manual}</summary>
        <form className="exam-form" onSubmit={submit} noValidate aria-describedby={error ? `${id}-err` : undefined}>
          <fieldset disabled={disabled}>
            <legend className="sr-only">{P.perPart}</legend>
            <div className="exam-form__parts">
              {exam.parts.map((p, i) => (
                <label key={p} className="exam-form__part">
                  <span title={skill(p)}>
                    {p} <span className="exam-form__max">/ {exam.partMax}</span>
                  </span>
                  <input
                    inputMode="numeric"
                    value={values[i]}
                    aria-label={P.outOf(skill(p), exam.partMax)}
                    aria-invalid={error && (values[i] ?? "").trim() === "" ? true : undefined}
                    onChange={(e) => setValues((cur) => cur.map((x, j) => (j === i ? e.target.value : x)))}
                  />
                </label>
              ))}
            </div>
            <button type="submit" className="btn btn--primary">
              {P.saveResult}
            </button>
          </fieldset>
        </form>
        {error && (
          <p id={`${id}-err`} role="alert" className="form-error">
            {error}
          </p>
        )}
      </details>
    </>
  );
}
