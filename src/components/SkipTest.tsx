"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { PASS_MARK, passed } from "@/core/roadmap";
import { testOutNode, useLearning } from "@/lib/learning";

type Question = { q: string; reference: string; points: string[] };
type Props = { nodeId: string; nodeTitle: string; quiz: Question[]; cardSlugs: string[]; lessons: { id: string; title: string }[] };

type Verdict = { correct: boolean; feedback: string };
type State =
  | { kind: "answering" }
  | { kind: "grading" }
  | { kind: "self" } // no Claude: compare with the reference yourself
  | { kind: "result"; verdicts: Verdict[]; by: "claude" | "self" }
  | { kind: "error"; message: string };

/**
 * The skip test: five questions in your own words. Claude grades against the
 * reference answers; without it you tick the ones you got. Four of five
 * counts the node as known and sends its cards to light maintenance.
 */
export function SkipTest({ nodeId, nodeTitle, quiz, cardSlugs, lessons }: Props) {
  const learning = useLearning();
  const [answers, setAnswers] = useState<string[]>(() => quiz.map(() => ""));
  const [state, setState] = useState<State>({ kind: "answering" });
  const [ticks, setTicks] = useState<boolean[]>(() => quiz.map(() => false));
  const result = useRef<HTMLDivElement>(null);
  const baseId = useId();
  const previous = learning.nodes[nodeId];

  function finish(verdicts: Verdict[], by: "claude" | "self") {
    const correct = verdicts.map((v) => v.correct);
    if (passed(correct)) testOutNode(nodeId, correct.filter(Boolean).length, cardSlugs);
    setState({ kind: "result", verdicts, by });
    requestAnimationFrame(() => result.current?.focus());
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState({ kind: "grading" });
    try {
      const res = await fetch("/api/roadmap/grade", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ node: nodeId, answers }),
      });
      const body = (await res.json()) as { mode?: string; results?: Verdict[]; message?: string };
      if (!res.ok) {
        setState({ kind: "error", message: body.message ?? "Grading failed. Try again, or grade yourself against the reference." });
        return;
      }
      if (body.mode === "self") setState({ kind: "self" });
      else if (body.results) finish(body.results, "claude");
    } catch {
      setState({ kind: "error", message: "Couldn't reach Recall to grade the test. Check your connection and try again." });
    }
  }

  if (state.kind === "result") {
    const right = state.verdicts.filter((v) => v.correct).length;
    const ok = right >= PASS_MARK;
    return (
      <div ref={result} tabIndex={-1} className="quiz-result" role="region" aria-label="Test result">
        <h2>
          {right} of {quiz.length}
          {ok ? ": tested out" : ": not yet"}
        </h2>
        <p className="lede">
          {ok
            ? `${nodeTitle} counts as known. Its cards you hadn't studied are in Review, three days out, to keep it fresh.`
            : `You need ${PASS_MARK} of ${quiz.length}. Read the lessons below for the ones you missed; the cards come with them.`}
        </p>
        <ol className="quiz">
          {quiz.map((q, i) => {
            const v = state.verdicts[i]!;
            return (
              <li key={q.q} className={v.correct ? "quiz__item quiz__item--right" : "quiz__item quiz__item--wrong"}>
                <p className="quiz__q">{q.q}</p>
                <p className="quiz__verdict">{v.correct ? "Right" : "Missed"}</p>
                {v.feedback && <p>{v.feedback}</p>}
                <details>
                  <summary>Reference answer</summary>
                  <p>{q.reference}</p>
                </details>
              </li>
            );
          })}
        </ol>
        <div className="today__actions">
          {ok ? (
            <Link href="/roadmap" className="btn btn--primary">
              Back to the roadmap
            </Link>
          ) : (
            lessons[0] && (
              <Link href={`/roadmap/${nodeId}/${lessons[0].id}`} className="btn btn--primary">
                Start the lessons
              </Link>
            )
          )}
          <button
            type="button"
            className="btn"
            onClick={() => {
              setState({ kind: "answering" });
              setTicks(quiz.map(() => false));
            }}
          >
            Try again
          </button>
        </div>
        {state.by === "self" && <p className="lede">Graded by you against the reference answers.</p>}
      </div>
    );
  }

  if (state.kind === "self") {
    return (
      <form
        className="quiz-self"
        onSubmit={(e) => {
          e.preventDefault();
          finish(
            ticks.map((t) => ({ correct: t, feedback: "" })),
            "self",
          );
        }}
      >
        <p className="lede">Claude isn&apos;t set up here, so compare your answers with the reference and tick the ones you really got.</p>
        <ol className="quiz">
          {quiz.map((q, i) => (
            <li key={q.q} className="quiz__item">
              <p className="quiz__q">{q.q}</p>
              <p className="quiz__mine">
                <span className="eyebrow">You wrote </span>
                {answers[i]?.trim() || "(nothing)"}
              </p>
              <p>
                <span className="eyebrow">Reference </span>
                {q.reference}
              </p>
              <label className="quiz__tick">
                <input type="checkbox" checked={ticks[i]} onChange={(e) => setTicks(ticks.map((t, j) => (j === i ? e.target.checked : t)))} /> I
                covered the key points: {q.points.join("; ")}
              </label>
            </li>
          ))}
        </ol>
        <button type="submit" className="btn btn--primary">
          Count my result
        </button>
      </form>
    );
  }

  return (
    <form onSubmit={submit} aria-busy={state.kind === "grading"}>
      {previous && (
        <p className="lede">
          You tested out of this node before ({previous.score}/5). Taking it again keeps your best score.
        </p>
      )}
      <ol className="quiz">
        {quiz.map((q, i) => (
          <li key={q.q} className="quiz__item">
            <label htmlFor={`${baseId}-${i}`} className="quiz__q">
              {q.q}
            </label>
            <textarea
              id={`${baseId}-${i}`}
              className="input quiz__answer"
              rows={4}
              maxLength={4000}
              value={answers[i]}
              onChange={(e) => setAnswers(answers.map((a, j) => (j === i ? e.target.value : a)))}
              placeholder="Your answer, as you'd say it in an interview"
            />
          </li>
        ))}
      </ol>
      {state.kind === "error" && (
        <p className="error" role="alert">
          {state.message}{" "}
          <button type="button" className="linklike" onClick={() => setState({ kind: "self" })}>
            Grade it myself
          </button>
        </p>
      )}
      <button type="submit" className="btn btn--primary" disabled={state.kind === "grading" || answers.every((a) => !a.trim())}>
        {state.kind === "grading" ? "Grading… (up to a minute)" : "Check my answers"}
      </button>
    </form>
  );
}
