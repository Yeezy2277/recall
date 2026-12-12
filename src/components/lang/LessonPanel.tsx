"use client";

import { useEffect, useId, useRef, useState, useTransition, type FormEvent, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import type { LangDomain } from "@/core/content";
import { hasStep, trackStatuses, type LangTrack } from "@/core/languages";
import type { LessonSource, LessonVideo as Video, PracticeResult, TaskKind, Verdict } from "@/core/tutor";
import { ensureStep, useLanguageProgress } from "@/lib/languageProgress";
import { useLocale, useT } from "@/i18n/client";
import { Dictate } from "./Dictate";
import { LessonVideo } from "./LessonVideo";
import { Pronunciation } from "./Pronunciation";

/** The lesson with its markdown already rendered on the server (react-markdown stays there). */
export type LessonView = {
  /** "course": pre-written and reviewed, its cards already in Review; "claude": written on request. */
  source: LessonSource;
  createdAt: number | null;
  goal: ReactNode;
  body: ReactNode;
  traps: ReactNode;
  /** `canScorePronunciation`: this speak task has one fixed sentence to read aloud (extracted server-side; most speak tasks are open-ended production and can't be scored). */
  tasks: { kind: TaskKind; prompt: ReactNode; reference: ReactNode; canScorePronunciation: boolean }[];
  cards: { prompt: string; shortAnswer: ReactNode }[];
};

type Props = {
  moduleId: string;
  track: LangTrack;
  claude: boolean;
  /** Azure Pronunciation Assessment is connected. */
  pronunciation?: boolean;
  database: boolean;
  /** The stored lesson couldn't be read. */
  failed: boolean;
  lesson: LessonView | null;
  practice: PracticeResult | null;
  /** The lesson's video candidates and the ones marked unfit. */
  videos?: readonly Video[];
  skipped?: string[];
  /** What to search YouTube for when no candidate is left. */
  videoTopic?: string;
};

async function json<T>(res: Response, fallback: string): Promise<T> {
  const body = (await res.json().catch(() => ({}))) as T & { message?: string };
  if (!res.ok) throw new Error(body.message ?? fallback);
  return body;
}

/**
 * A module's lesson, written by Claude on first request and kept in the
 * database, then its five practice tasks, checked by Claude (or by you against
 * the key when Claude isn't connected). Ticks the lesson and practice steps.
 * The page reads the stored lesson; after writing one this asks it to re-render.
 */
export function LessonPanel({ moduleId, track: trackData, claude, pronunciation = false, database, failed, lesson, practice, videos = [], skipped = [], videoTopic = "" }: Props) {
  const router = useRouter();
  const [refreshing, startRefresh] = useTransition();
  const [writing, setWriting] = useState<number | null>(null);
  const [writeError, setWriteError] = useState<string | null>(null);
  const [confirmRewrite, setConfirmRewrite] = useState(false);
  const L = useT().lang.lesson;
  const locale = useLocale();
  const lp = useLanguageProgress();
  const st = lp[moduleId];
  const track: LangDomain = trackData.id;
  const locked = trackStatuses(trackData, lp).get(moduleId) === "locked";
  const busy = writing !== null || refreshing;

  // A visible seconds counter: writing takes a minute or two and a bare spinner reads as stuck.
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
      await json(
        await fetch("/api/languages/lesson", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ module: moduleId, fresh }),
        }),
        L.loadFailed,
      );
      startRefresh(() => router.refresh());
    } catch (e) {
      setWriteError(e instanceof TypeError ? L.unreachable : e instanceof Error ? e.message : L.loadFailed);
    } finally {
      setWriting(null);
    }
  }

  const status = writing !== null ? L.writing(writing) : refreshing ? L.loading : null;

  if (!lesson) {
    const why = failed ? L.loadFailed : !claude ? L.claudeOff : !database ? L.noDatabase : L.none;
    return (
      <section className="section lesson" aria-labelledby="lesson-title">
        <h2 id="lesson-title">{L.title}</h2>
        <div className="lesson__empty">
          <p role={failed ? "alert" : undefined}>{why}</p>
          {failed ? (
            <div className="today__actions">
              <button type="button" className="btn" onClick={() => startRefresh(() => router.refresh())} disabled={refreshing}>
                {L.retry}
              </button>
            </div>
          ) : (
            claude &&
            database && (
              <div className="today__actions">
                <button type="button" className="btn btn--primary" onClick={() => void write(false)} disabled={locked || busy} aria-describedby="lesson-writing">
                  {status ?? L.write}
                </button>
              </div>
            )
          )}
          <p id="lesson-writing" className="lesson__meta" aria-live="polite">
            {writing !== null ? L.writingNote : ""}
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

  const fromClaude = lesson.source === "claude";
  const date = lesson.createdAt === null ? "" : new Date(lesson.createdAt).toLocaleDateString(locale === "ru" ? "ru-RU" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

  return (
    <section className="section lesson" aria-labelledby="lesson-title">
      <div className="section__head">
        <h2 id="lesson-title">{L.title}</h2>
        <span className="eyebrow">{fromClaude ? L.written(date) : L.fromCourse}</span>
      </div>
      <div className="lesson__goal">
        <span className="eyebrow">{L.goal}</span>
        {lesson.goal}
      </div>
      <LessonVideo moduleId={moduleId} topic={videoTopic} videos={videos} skipped={skipped} database={database} />
      {lesson.body}

      <div className="lesson__traps">
        <h3>{L.traps}</h3>
        {lesson.traps}
      </div>

      <div className="today__actions">
        {hasStep(st, "lesson") ? (
          <span className="lesson__ticked" role="status">
            ✓ {L.lessonDone}
          </span>
        ) : (
          <button type="button" className="btn" disabled={locked} onClick={() => ensureStep(moduleId, "lesson")}>
            {L.doneLesson}
          </button>
        )}
      </div>

      <Practice key={`${lesson.source}-${lesson.createdAt}`} moduleId={moduleId} track={track} lesson={lesson} claude={claude} pronunciation={pronunciation} previous={practice} locked={locked} />

      {fromClaude && (
        <div className="lesson__cards">
          <h3>{L.cards}</h3>
          <ul className="rows">
            {lesson.cards.map((c) => (
              <li key={c.prompt} className="rows__item lesson__card">
                <details>
                  <summary>{c.prompt}</summary>
                  {c.shortAnswer}
                </details>
              </li>
            ))}
          </ul>
        </div>
      )}

      {fromClaude && claude && database && (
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
              {status ?? L.rewrite}
            </button>
          )}
          <span className="lesson__meta" aria-live="polite">
            {writing !== null ? L.writingNote : ""}
          </span>
          {writeError && (
            <p className="error" role="alert">
              {writeError}
            </p>
          )}
        </div>
      )}
    </section>
  );
}

type PState =
  | { kind: "answering"; error?: string }
  | { kind: "checking" }
  | { kind: "self" }
  | { kind: "result"; result: PracticeResult };

function Practice({ moduleId, track, lesson, claude, pronunciation, previous, locked }: { moduleId: string; track: LangDomain; lesson: LessonView; claude: boolean; pronunciation: boolean; previous: PracticeResult | null; locked: boolean }) {
  const [state, setState] = useState<PState>(previous ? { kind: "result", result: previous } : { kind: "answering" });
  const [answers, setAnswers] = useState<string[]>(() => lesson.tasks.map(() => ""));
  const [marks, setMarks] = useState<boolean[]>(() => lesson.tasks.map(() => false));
  const [lastAudio, setLastAudio] = useState<Blob | null>(null);
  const result = useRef<HTMLDivElement>(null);
  const id = useId();
  const L = useT().lang.lesson;

  async function send(body: { marks?: boolean[] }) {
    setState({ kind: "checking" });
    try {
      const res = await fetch("/api/languages/practice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ module: moduleId, answers, ...body }),
      });
      const { practice } = await json<{ practice: PracticeResult }>(res, L.gradeFailed);
      ensureStep(moduleId, "practice");
      setState({ kind: "result", result: practice });
      requestAnimationFrame(() => result.current?.focus());
    } catch (e) {
      setState({ kind: "answering", error: e instanceof TypeError ? L.unreachable : e instanceof Error ? e.message : L.gradeFailed });
    }
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    if (claude) void send({});
    else setState({ kind: "self" });
  }

  const head = <h3>{L.practice}</h3>;

  if (state.kind === "result") {
    const r = state.result;
    return (
      <div className="lesson__practice">
        {head}
        <div ref={result} tabIndex={-1} className="quiz-result" role="region" aria-label={L.practice}>
          <p className="lesson__score">
            <strong>{L.result(r.score, lesson.tasks.length)}</strong> · {r.graded === "claude" ? L.byClaude : L.bySelf}
          </p>
          {lesson.tasks.some((t) => t.kind === "speak") && <p className="lesson__meta">{L.pronunciationNote}</p>}
          <ol className="quiz">
            {lesson.tasks.map((t, i) => {
              const v: Verdict = r.results[i] ?? { correct: false, feedback: "" };
              return (
                <li key={i} className={v.correct ? "quiz__item quiz__item--right" : "quiz__item quiz__item--wrong"}>
                  <span className="eyebrow">{L.kinds[t.kind]}</span>
                  <div className="quiz__q">{t.prompt}</div>
                  <p className="quiz__verdict">{v.correct ? L.right : L.missed}</p>
                  <p className="quiz__mine">
                    <span className="eyebrow">{L.youWrote} </span>
                    {r.answers[i]?.trim() || L.nothing}
                  </p>
                  {v.feedback && <p>{v.feedback}</p>}
                  <details>
                    <summary>{L.key}</summary>
                    {t.reference}
                  </details>
                </li>
              );
            })}
          </ol>
          <button
            type="button"
            className="btn"
            disabled={locked}
            onClick={() => {
              setAnswers(lesson.tasks.map(() => ""));
              setMarks(lesson.tasks.map(() => false));
              setState({ kind: "answering" });
            }}
          >
            {L.again}
          </button>
        </div>
      </div>
    );
  }

  if (state.kind === "self") {
    return (
      <div className="lesson__practice">
        {head}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void send({ marks });
          }}
        >
          <p className="lede">{L.selfLede}</p>
          <ol className="quiz">
            {lesson.tasks.map((t, i) => (
              <li key={i} className="quiz__item">
                <span className="eyebrow">{L.kinds[t.kind]}</span>
                <div className="quiz__q">{t.prompt}</div>
                <p className="quiz__mine">
                  <span className="eyebrow">{L.youWrote} </span>
                  {answers[i]?.trim() || L.nothing}
                </p>
                <div>
                  <span className="eyebrow">{L.key}</span>
                  {t.reference}
                </div>
                <label className="quiz__tick">
                  <input type="checkbox" checked={marks[i]} onChange={(e) => setMarks(marks.map((m, j) => (j === i ? e.target.checked : m)))} />
                  {L.gotIt}
                </label>
              </li>
            ))}
          </ol>
          <button type="submit" className="btn btn--primary">
            {L.saveMarks}
          </button>
        </form>
      </div>
    );
  }

  const checking = state.kind === "checking";
  return (
    <div className="lesson__practice">
      {head}
      <p className="lede">{L.practiceLede}</p>
      <form onSubmit={submit} aria-busy={checking}>
        <fieldset disabled={locked || checking} className="lesson__fieldset">
          <legend className="sr-only">{L.practice}</legend>
          <ol className="quiz">
            {lesson.tasks.map((t, i) => (
              <li key={i} className="quiz__item">
                <span className="eyebrow">{L.kinds[t.kind]}</span>
                <div id={`${id}-${i}-q`} className="quiz__q">
                  {t.prompt}
                </div>
                <textarea
                  aria-labelledby={`${id}-${i}-q`}
                  className="input quiz__answer"
                  rows={t.kind === "recognize" ? 2 : 4}
                  maxLength={4000}
                  value={answers[i]}
                  placeholder={t.kind === "speak" ? L.speakPlaceholder : L.placeholder}
                  onChange={(e) => setAnswers(answers.map((a, j) => (j === i ? e.target.value : a)))}
                />
                {t.kind === "speak" && <Dictate lang={track} onText={(text) => setAnswers((cur) => cur.map((a, j) => (j === i ? (a ? `${a} ${text}` : text) : a)))} onAudio={setLastAudio} />}
                {t.kind === "speak" && pronunciation && t.canScorePronunciation && <Pronunciation moduleId={moduleId} task={i} lang={track} audio={lastAudio} />}
              </li>
            ))}
          </ol>
        </fieldset>
        {state.kind === "answering" && state.error && (
          <p className="error" role="alert">
            {state.error}{" "}
            <button type="button" className="linklike" onClick={() => setState({ kind: "self" })}>
              {L.checkSelf}
            </button>
          </p>
        )}
        <div className="today__actions">
          <button type="submit" className="btn btn--primary" disabled={locked || checking || answers.every((a) => !a.trim())}>
            {checking ? L.checking : claude ? L.check : L.checkSelf}
          </button>
        </div>
      </form>
    </div>
  );
}
