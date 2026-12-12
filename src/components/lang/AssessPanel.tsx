"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore, useTransition, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import {
  AUDIT_ITEMS,
  auditBand,
  auditPercent,
  countWords,
  examVerdict,
  isOpen,
  partPoints,
  wordStatus,
  type Attempt,
  type ItemKind,
  type PublicAttempt,
  type Recording,
  type SectionResult,
} from "@/core/assess";
import { skillLabel, trackStatuses, type LangModule, type LangTrack, type ModuleState } from "@/core/languages";
import { applyModuleState, useLanguageProgress } from "@/lib/languageProgress";
import { canPlayAudio, speak, stopSpeaking } from "@/lib/speech";
import { useT } from "@/i18n/client";
import { Dictate } from "./Dictate";

/** A paper with its markdown already rendered on the server (react-markdown stays there). */
export type ItemView = {
  kind: ItemKind;
  points: number;
  options: string[];
  minWords: number | null;
  maxWords: number | null;
  criteria: string[];
  prompt: ReactNode;
  /** Null until the part is marked or revealed. */
  key: ReactNode | null;
  answer: number | null;
};
export type SectionView = {
  part: string;
  title: string;
  minutes: number;
  instructions: ReactNode;
  texts: { label: string; body: ReactNode }[];
  recordings: Recording[];
  items: ItemView[];
};
export type AttemptView = Omit<Attempt, "paper"> & { title: string; sections: SectionView[] };

type Props = {
  module: LangModule;
  track: LangTrack;
  claude: boolean;
  database: boolean;
  /** The stored attempt couldn't be read. */
  failed: boolean;
  attempt: AttemptView | null;
};

type Reply = { attempt: PublicAttempt; progress: ModuleState | null };

async function post(body: Record<string, unknown>, fallback: string): Promise<Reply> {
  const res = await fetch("/api/languages/attempt", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const json = (await res.json().catch(() => ({}))) as Reply & { message?: string };
  if (!res.ok) throw new Error(json.message ?? fallback);
  return json;
}

/** A visible seconds counter: setting or marking takes a while and a bare spinner reads as stuck. */
function useSeconds(): [number | null, (on: boolean) => void] {
  const [s, setS] = useState<number | null>(null);
  const running = s !== null;
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setS((x) => (x === null ? x : x + 1)), 1000);
    return () => clearInterval(t);
  }, [running]);
  return [s, (on) => setS(on ? 0 : null)];
}

const fmt = (x: number) => String(Math.round(x * 10) / 10);

/**
 * A checkpoint or mock exam taken in the app: Claude sets the paper once per
 * attempt (kept in the database, so a reload loses nothing), the learner
 * answers part by part, Claude marks each part, and the last part records the
 * score in the progress store.
 */
export function AssessPanel({ module: m, track, claude, database, failed, attempt }: Props) {
  const router = useRouter();
  const [refreshing, startRefresh] = useTransition();
  const [writing, setWriting] = useSeconds();
  const [error, setError] = useState<string | null>(null);
  const [full, setFull] = useState(false);
  const fullId = useId();
  const lp = useLanguageProgress();
  const locked = trackStatuses(track, lp).get(m.id) === "locked";
  const A = useT().lang.assess;
  const refresh = () => startRefresh(() => router.refresh());

  async function start() {
    setWriting(true);
    setError(null);
    try {
      await post({ action: "start", module: m.id, ...(m.kind === "exam" && full ? { full: true } : {}) }, A.failed);
      refresh();
    } catch (e) {
      setError(e instanceof TypeError ? A.unreachable : e instanceof Error ? e.message : A.failed);
    } finally {
      setWriting(false);
    }
  }

  const finished = !attempt || attempt.status === "done";
  const why = failed ? A.loadFailed : !claude ? A.claudeOff : !database ? A.noDatabase : null;

  return (
    <section className="section assess" aria-labelledby="assess-title">
      <h2 id="assess-title">{A.title}</h2>
      {attempt && <Paper key={attempt.id} module={m} track={track} attempt={attempt} claude={claude} locked={locked} refreshing={refreshing} onChanged={refresh} />}
      {finished && (
        <div className="lesson__empty assess__start">
          {!attempt && <p>{m.kind === "exam" ? A.introExam : A.introAudit(AUDIT_ITEMS)}</p>}
          {why ? (
            <p role={failed ? "alert" : undefined}>{why}</p>
          ) : (
            <>
              {m.kind === "exam" && (
                <p className="assess__full">
                  <label htmlFor={fullId}>
                    <input id={fullId} type="checkbox" checked={full} onChange={(e) => setFull(e.target.checked)} disabled={writing !== null || refreshing} />
                    {A.full}
                  </label>
                  <span className="lesson__meta">{A.fullNote}</span>
                </p>
              )}
              <div className="today__actions">
                <button type="button" className="btn btn--primary" onClick={() => void start()} disabled={locked || writing !== null || refreshing} aria-describedby="assess-writing">
                  {writing !== null ? A.writing(writing) : refreshing ? A.loading : attempt ? A.again : A.start}
                </button>
              </div>
            </>
          )}
          {failed && (
            <div className="today__actions">
              <button type="button" className="btn" onClick={refresh} disabled={refreshing}>
                {A.retry}
              </button>
            </div>
          )}
          <p id="assess-writing" className="lesson__meta" aria-live="polite">
            {writing !== null ? A.writingNote : ""}
          </p>
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
        </div>
      )}
    </section>
  );
}

type PaperProps = { module: LangModule; track: LangTrack; attempt: AttemptView; claude: boolean; locked: boolean; refreshing: boolean; onChanged: () => void };

function Paper({ module: m, track, attempt, claude, locked, refreshing, onChanged }: PaperProps) {
  const [answers, setAnswers] = useState(attempt.answers);
  const [plays, setPlays] = useState(attempt.plays);
  const [current, setCurrent] = useState(() =>
    Math.max(
      0,
      attempt.results.findIndex((r) => r === null),
    ),
  );
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved" | "failed">("idle");
  const [marking, setMarking] = useSeconds();
  const [error, setError] = useState<string | null>(null);
  const [confirmDrop, setConfirmDrop] = useState(false);
  const dirty = useRef(false);
  const latest = useRef({ answers, plays });
  latest.current = { answers, plays };
  const A = useT().lang.assess;
  const t = useT();
  const open = attempt.status === "open";
  // Finished while on the page: the result takes focus. A finished paper opened later doesn't.
  const startedOpen = useRef(open).current;
  const busy = marking !== null || refreshing;

  async function saveNow() {
    if (!open) return;
    dirty.current = false;
    setSaveState("saving");
    try {
      await post({ action: "save", module: m.id, id: attempt.id, ...latest.current }, A.failed);
      setSaveState("saved");
    } catch {
      setSaveState("failed");
    }
  }

  // Answers are kept as they're typed, so a reload or a closed tab loses at most a second.
  useEffect(() => {
    if (!dirty.current) return;
    const timer = setTimeout(() => void saveNow(), 800);
    return () => clearTimeout(timer);
  }, [answers]); // eslint-disable-line react-hooks/exhaustive-deps

  function setAnswer(s: number, i: number, v: string | ((cur: string) => string)) {
    dirty.current = true;
    setAnswers((cur) => cur.map((sec, j) => (j === s ? sec.map((a, k) => (k === i ? (typeof v === "function" ? v(a) : v) : a)) : sec)));
  }

  function played(s: number, r: number) {
    const next = plays.map((sec, j) => (j === s ? sec.map((n, k) => (k === r ? n + 1 : n)) : sec));
    setPlays(next);
    latest.current = { answers, plays: next };
    void saveNow();
  }

  async function act(body: Record<string, unknown>, after?: (r: Reply) => void) {
    setError(null);
    setMarking(body.action === "submit" && !body.marks);
    try {
      const r = await post({ module: m.id, id: attempt.id, ...body }, A.failed);
      if (r.progress) applyModuleState(m.id, r.progress);
      after?.(r);
      onChanged();
    } catch (e) {
      setError(e instanceof TypeError ? A.unreachable : e instanceof Error ? e.message : A.failed);
    } finally {
      setMarking(false);
    }
  }

  const submit = (s: number, marks?: number[]) =>
    act({ action: "submit", section: s, answers: answers[s], ...(marks ? { marks } : {}) }, (r) => {
      const next = r.attempt.results.findIndex((x) => x === null);
      if (next >= 0) setCurrent(next);
    });

  const sections = attempt.sections;
  const s = Math.min(current, sections.length - 1);
  const section = sections[s]!;

  return (
    <div className="assess__paper">
      {/* A one-part paper's own heading says it all; a mock names itself and says it is a mock. */}
      {sections.length > 1 && (
        <p className="assess__title">
          <strong>{attempt.title}</strong>
          {m.kind === "exam" && <span className="lesson__meta"> · {A.mockNote}</span>}
        </p>
      )}

      {attempt.status === "done" && <Summary module={m} track={track} attempt={attempt} focus={startedOpen} />}

      {sections.length > 1 && (
        <nav aria-label={A.parts} className="assess__nav">
          <ol>
            {sections.map((x, i) => {
              const r = attempt.results[i];
              return (
                <li key={x.part}>
                  <button type="button" className={i === s ? "assess__tab assess__tab--on" : "assess__tab"} aria-current={i === s ? "step" : undefined} onClick={() => setCurrent(i)}>
                    <span className="assess__tab-part">{x.part}</span>
                    <span className="assess__tab-state">{r ? (m.exam ? `${Math.round(partPoints(r, m.exam.partMax))}/${m.exam.partMax}` : A.partState(true)) : A.partState(false)}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>
      )}

      <Section
        key={s}
        module={m}
        section={section}
        answers={answers[s] ?? []}
        plays={plays[s] ?? []}
        result={attempt.results[s] ?? null}
        revealed={attempt.revealed[s] === true}
        frozen={!open || locked || busy}
        single={sections.length === 1}
        claude={claude}
        marking={marking}
        error={error}
        onAnswer={(i, v) => setAnswer(s, i, v)}
        onPlay={(r) => played(s, r)}
        onSubmit={(marks) => void submit(s, marks)}
        onReveal={() => void act({ action: "reveal", section: s, answers: answers[s] })}
      />

      {open && (
        <div className="assess__foot">
          <span className="lesson__meta" aria-live="polite">
            {saveState === "saving" ? A.saving : saveState === "saved" ? A.saved : saveState === "failed" ? A.notSaved : ""}
          </span>
          {confirmDrop ? (
            <span className="assess__drop">
              <button type="button" className="btn" onClick={() => void act({ action: "abandon" })} disabled={busy}>
                {A.discardConfirm}
              </button>
              <button type="button" className="linklike" onClick={() => setConfirmDrop(false)}>
                {A.cancel}
              </button>
            </span>
          ) : (
            <button type="button" className="linklike" onClick={() => setConfirmDrop(true)} disabled={busy}>
              {A.discard}
            </button>
          )}
        </div>
      )}
      {refreshing && <p className="lesson__meta">{t.lang.assess.loading}</p>}
    </div>
  );
}

function Summary({ module: m, track, attempt, focus }: { module: LangModule; track: LangTrack; attempt: AttemptView; focus: boolean }) {
  const A = useT().lang.assess;
  const t = useT();
  const skill = (p: string) => t.lang.skillGloss[p] ?? skillLabel(track, p);
  const results = attempt.results.filter((r): r is SectionResult => r !== null);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (focus) ref.current?.focus();
  }, [focus]);

  let body: ReactNode;
  if (m.kind === "exam" && m.exam) {
    const exam = m.exam;
    // Parts show whole points, as scoreExam rounds them, so they add up to the recorded total.
    const v = examVerdict(exam, results);
    body = (
      <>
        <p className="assess__big">
          <strong>{v.score}/100</strong> · {v.passed ? A.examPassed(exam.certifies) : A.examFailed}
        </p>
        {v.weak.length > 0 && <p>{A.belowFloor(v.weak.map(skill).join(", "))}</p>}
        <ul className="assess__parts">
          {exam.parts.map((p, i) => (
            <li key={p}>
              <span title={skill(p)}>{p}</span> <strong>{Math.round(partPoints(results[i]!, exam.partMax))}</strong>/{exam.partMax}
            </li>
          ))}
        </ul>
      </>
    );
  } else {
    const total = results.reduce((a, r) => ({ score: a.score + r.score, max: a.max + r.max }), { score: 0, max: 0 });
    const pct = auditPercent(total);
    body = (
      <p className="assess__big">
        <strong>{A.auditResult(pct)}</strong> · {A.band[auditBand(pct)]}
      </p>
    );
  }
  return (
    <div ref={ref} tabIndex={-1} className="assess__summary" role="region" aria-label={A.resultTitle}>
      <span className="eyebrow">{A.resultTitle}</span>
      {body}
      <p className="lesson__meta">{A.recorded}</p>
    </div>
  );
}

export type SectionProps = {
  module: LangModule;
  section: SectionView;
  answers: string[];
  plays: number[];
  result: SectionResult | null;
  revealed: boolean;
  frozen: boolean;
  single: boolean;
  claude: boolean;
  marking: number | null;
  error: string | null;
  onAnswer: (i: number, v: string | ((cur: string) => string)) => void;
  onPlay: (r: number) => void;
  onSubmit: (marks?: number[]) => void;
  onReveal: () => void;
};

export function Section({ module: m, section, answers, plays, result, revealed, frozen, single, claude, marking, error, onAnswer, onPlay, onSubmit, onReveal }: SectionProps) {
  const A = useT().lang.assess;
  const id = useId();
  const openItems = section.items.map((it, i) => ({ it, i })).filter(({ it }) => isOpen(it));
  const [marks, setMarks] = useState<string[]>(() => openItems.map(() => ""));
  const [marksError, setMarksError] = useState<string | null>(null);
  const empty = section.items.filter((_, i) => !answers[i]?.trim()).length;
  const answering = !result && !revealed;
  const slow = m.level === "A1" || m.level === "A2";

  function saveMarks() {
    const nums = marks.map(Number);
    const bad = openItems.some(({ it }, k) => marks[k]!.trim() === "" || !Number.isFinite(nums[k]) || nums[k]! < 0 || nums[k]! > it.points || (nums[k]! * 2) % 1 !== 0);
    if (bad) {
      setMarksError(A.marksError(Math.max(...openItems.map(({ it }) => it.points))));
      return;
    }
    setMarksError(null);
    onSubmit(nums);
  }

  return (
    <div className="assess__section" aria-labelledby={`${id}-h`}>
      <div className="section__head">
        <h3 id={`${id}-h`}>{single ? section.title : `${section.part} · ${section.title}`}</h3>
        <span className="eyebrow">
          {A.minutes(section.minutes)}
          {result && ` · ${A.score(fmt(result.score), result.max)}`}
        </span>
      </div>
      <div className="assess__instructions">{section.instructions}</div>
      {section.items.some((it) => it.kind === "speak") && <p className="assess__note">{A.speakNote}</p>}

      {section.recordings.length > 0 && (
        <div className="assess__recs" role="group" aria-label={A.recordings}>
          {section.recordings.map((r, k) => (
            <div key={k} className="assess__rec">
              <Player rec={r} lang={m.track} rate={slow ? 0.85 : 0.95} used={plays[k] ?? 0} free={result !== null} disabled={frozen && !result} onPlay={() => onPlay(k)} />
              {result ? (
                <details className="assess__transcript">
                  <summary>{A.transcript}</summary>
                  {r.lines.map((l, j) => (
                    <p key={j}>
                      <strong>{l.speaker}:</strong> {l.text}
                    </p>
                  ))}
                </details>
              ) : (
                <p className="lesson__meta">{A.transcriptHidden}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {section.texts.map((x, k) => (
        <article key={k} className="assess__text" aria-label={x.label}>
          <span className="eyebrow">{x.label}</span>
          {x.body}
        </article>
      ))}

      <ol className="quiz">
        {section.items.map((it, i) => {
          const g = result?.items[i];
          const k = openItems.findIndex((o) => o.i === i);
          const qid = `${id}-${i}-q`;
          return (
            <li key={i} className={g ? (g.score >= it.points ? "quiz__item quiz__item--right" : g.score > 0 ? "quiz__item quiz__item--half" : "quiz__item quiz__item--wrong") : "quiz__item"}>
              <span className="eyebrow">{A.points(it.points)}</span>
              <div id={qid} className="quiz__q">
                {it.prompt}
              </div>
              {answering ? (
                <Answer item={it} qid={qid} value={answers[i] ?? ""} lang={m.track} disabled={frozen} name={`${id}-${i}`} onChange={(v) => onAnswer(i, v)} />
              ) : (
                <>
                  <p className="quiz__mine">
                    <span className="eyebrow">{A.youWrote} </span>
                    {shown(it, answers[i], A)}
                  </p>
                  {g && (
                    <>
                      <p className="quiz__verdict">{it.kind === "choice" ? (g.score > 0 ? A.right : A.wrong) : A.score(fmt(g.score), it.points)}</p>
                      {g.feedback && <p>{g.feedback}</p>}
                      {g.criteria.length > 0 && (
                        <table className="assess__criteria">
                          <caption className="sr-only">{A.criteria}</caption>
                          <tbody>
                            {g.criteria.map((c) => (
                              <tr key={c.name}>
                                <th scope="row">{c.name}</th>
                                <td className="assess__crit-score">
                                  {fmt(c.score)}/{fmt(c.max)}
                                </td>
                                <td>{c.note}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      )}
                    </>
                  )}
                  {it.key &&
                    (g ? (
                      <details>
                        <summary>{A.key}</summary>
                        {it.kind === "choice" && it.answer !== null ? <p>{it.options[it.answer]}</p> : it.key}
                      </details>
                    ) : (
                      <div>
                        <span className="eyebrow">{A.key}</span>
                        {it.kind === "choice" && it.answer !== null ? <p>{it.options[it.answer]}</p> : it.key}
                      </div>
                    ))}
                  {!result && revealed && k >= 0 && (
                    <label className="assess__mark">
                      {A.selfMark(it.points)}
                      <input
                        className="input"
                        inputMode="decimal"
                        value={marks[k]}
                        aria-invalid={marksError && marks[k]!.trim() === "" ? true : undefined}
                        onChange={(e) => setMarks((cur) => cur.map((x, j) => (j === k ? e.target.value : x)))}
                      />
                    </label>
                  )}
                </>
              )}
            </li>
          );
        })}
      </ol>

      {!result && (
        <div className="assess__submit">
          {revealed ? (
            <>
              <p className="lede">{A.selfLede}</p>
              <button type="button" className="btn btn--primary" onClick={saveMarks} disabled={frozen}>
                {A.saveMarks}
              </button>
              {marksError && (
                <p className="form-error" role="alert">
                  {marksError}
                </p>
              )}
            </>
          ) : (
            <>
              {empty > 0 && <p className="lesson__meta">{A.empty(empty)}</p>}
              <div className="today__actions">
                <button type="button" className="btn btn--primary" onClick={() => (claude || !openItems.length ? onSubmit() : onReveal())} disabled={frozen}>
                  {marking !== null ? A.marking(marking) : claude || !openItems.length ? (single ? A.submitAudit : A.submit) : A.markSelf}
                </button>
              </div>
            </>
          )}
          {error && (
            <p className="error" role="alert">
              {error}{" "}
              {!revealed && openItems.length > 0 && (
                <button type="button" className="linklike" onClick={onReveal}>
                  {A.markSelf}
                </button>
              )}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

type Dict = ReturnType<typeof useT>["lang"]["assess"];

function shown(it: ItemView, a: string | undefined, A: Dict): string {
  if (!a?.trim()) return A.nothing;
  if (it.kind === "choice") return it.options[Number(a)] ?? A.nothing;
  return a;
}

function Answer({
  item: it,
  qid,
  value,
  lang,
  disabled,
  name,
  onChange,
}: {
  item: ItemView;
  qid: string;
  value: string;
  lang: LangModule["track"];
  disabled: boolean;
  name: string;
  onChange: (v: string | ((cur: string) => string)) => void;
}) {
  const A = useT().lang.assess;
  if (it.kind === "choice") {
    return (
      <fieldset className="assess__choices" disabled={disabled} aria-labelledby={qid}>
        {it.options.map((o, j) => (
          <label key={j} className="assess__choice">
            <input type="radio" name={name} value={String(j)} checked={value === String(j)} onChange={() => onChange(String(j))} />
            <span>{o}</span>
          </label>
        ))}
      </fieldset>
    );
  }
  const words = countWords(value);
  const ranged = it.kind === "write" && it.minWords !== null && it.maxWords !== null;
  const state = ranged ? wordStatus(words, it.minWords!, it.maxWords!) : null;
  return (
    <>
      <textarea
        aria-labelledby={qid}
        aria-describedby={ranged ? `${name}-words` : undefined}
        className="input quiz__answer"
        rows={it.kind === "short" ? 2 : it.kind === "write" ? 8 : 5}
        maxLength={8000}
        value={value}
        disabled={disabled}
        placeholder={it.kind === "speak" ? A.speakAnswer : A.answer}
        onChange={(e) => onChange(e.target.value)}
      />
      {ranged && (
        <p id={`${name}-words`} className={`assess__words assess__words--${state}`}>
          <strong>{A.words(words)}</strong> · {A.range(it.minWords!, it.maxWords!)} · {A.wordState[state!]}
        </p>
      )}
      {it.kind === "speak" && !disabled && <Dictate lang={lang} onText={(text) => onChange((cur) => (cur ? `${cur} ${text}` : text))} />}
    </>
  );
}

const noop = () => () => {};
const PITCH = [1, 0.8, 1.25];

/** One recording, read aloud by the browser at most `rec.plays` times; the count is saved with the draft. */
function Player({ rec, lang, rate, used, free, disabled, onPlay }: { rec: Recording; lang: LangModule["track"]; rate: number; used: number; free: boolean; disabled: boolean; onPlay: () => void }) {
  const ok = useSyncExternalStore(noop, canPlayAudio, () => false);
  const [playing, setPlaying] = useState(false);
  const [wrongVoice, setWrongVoice] = useState(false);
  const A = useT().lang.assess;
  useEffect(() => () => stopSpeaking(), []);
  // Once the part is marked, play it as often as you like, next to the transcript.
  const left = free ? Infinity : Math.max(0, rec.plays - used);
  if (!ok) return <p className="assess__note">{A.noVoice}</p>;

  function play() {
    const speakers = [...new Set(rec.lines.map((l) => l.speaker))];
    if (!free) onPlay();
    setPlaying(true);
    void speak(
      rec.lines.map((l) => {
        const i = speakers.indexOf(l.speaker);
        return { text: l.text, pitch: PITCH[i % PITCH.length], voice: i };
      }),
      lang,
      rate,
      () => setPlaying(false),
    ).then((hasVoice) => setWrongVoice(!hasVoice));
  }

  return (
    <div className="assess__player">
      <span className="eyebrow">{rec.label}</span>
      <button
        type="button"
        className="btn speak__btn"
        disabled={!playing && (disabled || left === 0)}
        onClick={() => {
          if (playing) {
            stopSpeaking();
            setPlaying(false);
          } else play();
        }}
      >
        <svg viewBox="0 0 20 20" aria-hidden="true" width="16" height="16">
          {playing ? <rect x="5" y="5" width="10" height="10" fill="currentColor" /> : <path d="M6 4v12l10-6Z" fill="currentColor" />}
        </svg>
        {playing ? A.stop : A.play}
      </button>
      <span className="lesson__meta" aria-live="polite">
        {playing ? A.playing : free ? "" : left > 0 ? A.playsLeft(left, rec.plays) : A.noPlays}
      </span>
      {wrongVoice && !playing && (
        <span className="assess__warning" role="alert">
          {A.wrongVoice}
        </span>
      )}
    </div>
  );
}
