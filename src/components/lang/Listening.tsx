"use client";

import { useEffect, useRef, useState } from "react";
import type { PublicSection, SectionResult } from "@/core/assess";
import type { LangModule } from "@/core/languages";
import { useT } from "@/i18n/client";
import { Section } from "./AssessPanel";

type Props = {
  moduleId: string;
  module: LangModule;
  claude: boolean;
  database: boolean;
  /** The stored check couldn't be read. */
  failed: boolean;
  section: PublicSection | null;
};

async function json<T>(res: Response, fallback: string): Promise<T> {
  const body = (await res.json().catch(() => ({}))) as T & { message?: string };
  if (!res.ok) throw new Error(body.message ?? fallback);
  return body;
}

/**
 * A module's listening check: one recording built only from this module's
 * own material, with two or three comprehension items. Claude writes it
 * once and it's kept, like a lesson; the grade itself isn't — retaking it
 * is the practice, the same choice role-play makes.
 */
export function Listening({ moduleId, module: m, claude, database, failed, section: initial }: Props) {
  const [section, setSection] = useState(initial);
  const [writing, setWriting] = useState<number | null>(null);
  const [writeError, setWriteError] = useState<string | null>(null);
  const [confirmRewrite, setConfirmRewrite] = useState(false);
  const L = useT().lang.listening;
  const busy = writing !== null;

  useEffect(() => {
    if (writing === null) return;
    const t = setInterval(() => setWriting((s) => (s === null ? s : s + 1)), 1000);
    return () => clearInterval(t);
  }, [writing === null]); // eslint-disable-line react-hooks/exhaustive-deps

  async function write(fresh: boolean) {
    setWriting(0);
    setWriteError(null);
    setConfirmRewrite(false);
    try {
      const { section: s } = await json<{ section: PublicSection }>(
        await fetch("/api/languages/listening", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ module: moduleId, fresh }) }),
        L.loadFailed,
      );
      setSection(s);
    } catch (e) {
      setWriteError(e instanceof TypeError ? L.unreachable : e instanceof Error ? e.message : L.loadFailed);
    } finally {
      setWriting(null);
    }
  }

  if (!section) {
    return (
      <section className="section listening" aria-labelledby="listening-title">
        <h2 id="listening-title">{L.title}</h2>
        <div className="lesson__empty">
          <p role={failed ? "alert" : undefined}>{failed ? L.loadFailed : !claude ? L.claudeOff : !database ? L.noDatabase : L.lede}</p>
          {claude && database && (
            <div className="today__actions">
              <button type="button" className="btn btn--primary" onClick={() => void write(false)} disabled={busy} aria-describedby="listening-writing">
                {busy ? L.writing(writing!) : L.write}
              </button>
            </div>
          )}
          <p id="listening-writing" className="lesson__meta" aria-live="polite">
            {busy ? L.writingNote : ""}
          </p>
          {writeError && (
            <p className="error" role="alert">
              {writeError}
            </p>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="section listening" aria-labelledby="listening-title">
      <h2 id="listening-title">{L.title}</h2>
      <Check key={section.title} moduleId={moduleId} module={m} claude={claude} initial={section} />
      <div className="lesson__rewrite">
        {confirmRewrite ? (
          <>
            <button type="button" className="btn" onClick={() => void write(true)} disabled={busy}>
              {L.rewriteConfirm}
            </button>
            <button type="button" className="linklike" onClick={() => setConfirmRewrite(false)}>
              {L.cancel}
            </button>
          </>
        ) : (
          <button type="button" className="linklike" onClick={() => setConfirmRewrite(true)} disabled={busy}>
            {busy ? L.writing(writing!) : L.rewrite}
          </button>
        )}
        {writeError && (
          <p className="error" role="alert">
            {writeError}
          </p>
        )}
      </div>
    </section>
  );
}

/** One attempt at the check: answer, mark (Claude, or self after revealing the key), done. Nothing here is persisted. */
function Check({ moduleId, module: m, claude, initial }: { moduleId: string; module: LangModule; claude: boolean; initial: PublicSection }) {
  const [section, setSection] = useState(initial);
  const [answers, setAnswers] = useState<string[]>(() => initial.items.map(() => ""));
  const [plays, setPlays] = useState<number[]>(() => initial.recordings.map(() => 0));
  const [revealed, setRevealed] = useState(false);
  const [result, setResult] = useState<SectionResult | null>(null);
  const [marking, setMarking] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const L = useT().lang.listening;
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  function startTimer() {
    setMarking(0);
    timer.current = setInterval(() => setMarking((s) => (s === null ? s : s + 1)), 1000);
  }
  function stopTimer() {
    if (timer.current) clearInterval(timer.current);
    setMarking(null);
  }
  useEffect(() => () => stopTimer(), []); // eslint-disable-line react-hooks/exhaustive-deps

  async function post(body: Record<string, unknown>) {
    return json<{ section?: PublicSection; result?: SectionResult }>(
      await fetch("/api/languages/listening/grade", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ module: moduleId, ...body }) }),
      L.gradeFailed,
    );
  }

  async function reveal() {
    setError(null);
    try {
      const { section: full } = await post({ reveal: true });
      if (full) setSection(full);
      setRevealed(true);
    } catch (e) {
      setError(e instanceof TypeError ? L.unreachable : e instanceof Error ? e.message : L.gradeFailed);
    }
  }

  async function submit(marks?: number[]) {
    setError(null);
    startTimer();
    try {
      const { result: r } = await post({ answers, ...(marks ? { marks } : {}) });
      if (r) setResult(r);
    } catch (e) {
      setError(e instanceof TypeError ? L.unreachable : e instanceof Error ? e.message : L.gradeFailed);
    } finally {
      stopTimer();
    }
  }

  function again() {
    setSection(initial);
    setAnswers(initial.items.map(() => ""));
    setPlays(initial.recordings.map(() => 0));
    setRevealed(false);
    setResult(null);
    setError(null);
  }

  return (
    <>
      <Section
        module={m}
        section={section}
        answers={answers}
        plays={plays}
        result={result}
        revealed={revealed}
        frozen={marking !== null}
        single={false}
        claude={claude}
        marking={marking}
        error={error}
        onAnswer={(i, v) => setAnswers((cur) => cur.map((a, j) => (j === i ? (typeof v === "function" ? v(a) : v) : a)))}
        onPlay={(r) => setPlays((cur) => cur.map((n, j) => (j === r ? n + 1 : n)))}
        onSubmit={(marks) => void submit(marks)}
        onReveal={() => void reveal()}
      />
      {result && (
        <div className="today__actions">
          <button type="button" className="btn" onClick={again}>
            {L.again}
          </button>
        </div>
      )}
    </>
  );
}
