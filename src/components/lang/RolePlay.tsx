"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import type { LangDomain } from "@/core/content";
import type { RoleplayTurn } from "@/core/roleplay";
import { useT } from "@/i18n/client";
import { canPlayAudio, speak, stopSpeaking } from "@/lib/speech";
import { Dictate } from "./Dictate";

const noop = () => () => {};

type State =
  | { kind: "idle" }
  | { kind: "starting" }
  | { kind: "chat"; turns: RoleplayTurn[]; turnsLeft: number; sending: boolean; error: string | null }
  | { kind: "done"; turns: RoleplayTurn[]; debrief: string };

type Reply = { reply: string; done: boolean; debrief: string | null; turnsLeft: number };

async function post(moduleId: string, body: Record<string, unknown>): Promise<Reply> {
  const res = await fetch("/api/languages/roleplay", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ module: moduleId, ...body }) });
  if (!res.ok) throw new Error();
  return res.json() as Promise<Reply>;
}

/** Claude plays the other side of a short spoken-practice dialogue for this module's situation. */
export function RolePlay({ moduleId, lang, claude }: { moduleId: string; lang: LangDomain; claude: boolean }) {
  const [state, setState] = useState<State>({ kind: "idle" });
  const [text, setText] = useState("");
  const log = useRef<HTMLDivElement>(null);
  const R = useT().lang.roleplay;
  const S = useT().lang.speak;
  const canAudio = useSyncExternalStore(noop, canPlayAudio, () => false);
  const [playingAt, setPlayingAt] = useState<number | null>(null);
  const [noVoice, setNoVoice] = useState(false);
  useEffect(() => () => stopSpeaking(), []);

  function playLine(i: number, lineText: string) {
    if (playingAt === i) {
      stopSpeaking();
      setPlayingAt(null);
      return;
    }
    setPlayingAt(i);
    void speak([{ text: lineText }], lang, 0.95, () => setPlayingAt((cur) => (cur === i ? null : cur))).then((hasVoice) => setNoVoice(!hasVoice));
  }

  async function start() {
    stopSpeaking();
    setPlayingAt(null);
    setState({ kind: "starting" });
    try {
      const r = await post(moduleId, { action: "start" });
      setState({ kind: "chat", turns: [{ speaker: "partner", text: r.reply }], turnsLeft: r.turnsLeft, sending: false, error: null });
    } catch {
      setState({ kind: "chat", turns: [], turnsLeft: 0, sending: false, error: R.failed });
    }
  }

  async function send(e: FormEvent) {
    e.preventDefault();
    if (state.kind !== "chat" || !text.trim() || state.sending) return;
    const turns = [...state.turns, { speaker: "learner" as const, text: text.trim() }];
    setState({ ...state, turns, sending: true, error: null });
    setText("");
    try {
      const r = await post(moduleId, { action: "reply", turns: state.turns, text: text.trim() });
      const next = [...turns, { speaker: "partner" as const, text: r.reply }];
      if (r.done && r.debrief) setState({ kind: "done", turns: next, debrief: r.debrief });
      else setState({ kind: "chat", turns: next, turnsLeft: r.turnsLeft, sending: false, error: null });
    } catch {
      setState({ kind: "chat", turns: state.turns, turnsLeft: state.turnsLeft, sending: false, error: R.failed });
    }
  }

  const transcript = (turns: readonly RoleplayTurn[]) => (
    <div ref={log} className="roleplay__log" role="log" aria-live="polite" aria-label={R.title}>
      {turns.map((t, i) => (
        <p key={i} className={t.speaker === "partner" ? "roleplay__line roleplay__line--partner" : "roleplay__line roleplay__line--learner"}>
          <span className="eyebrow">{t.speaker === "partner" ? R.partner : R.youSaid}</span>
          {t.speaker === "partner" && canAudio && (
            <button type="button" className="btn btn--small roleplay__listen" aria-label={S.listen} onClick={() => playLine(i, t.text)}>
              <svg viewBox="0 0 20 20" aria-hidden="true" width="14" height="14">
                {playingAt === i ? <rect x="5" y="5" width="10" height="10" fill="currentColor" /> : <path d="M6 4v12l10-6Z" fill="currentColor" />}
              </svg>
            </button>
          )}
          {t.text}
        </p>
      ))}
      {noVoice && (
        <p className="lesson__meta" role="alert">
          {S.noVoice}
        </p>
      )}
    </div>
  );

  return (
    <section className="section roleplay" aria-labelledby="roleplay-title">
      <div className="section__head">
        <h2 id="roleplay-title">{R.title}</h2>
      </div>
      <p className="lesson__meta">{R.lede}</p>
      {!claude ? (
        <p className="assess__note">{R.claudeOff}</p>
      ) : state.kind === "idle" ? (
        <button type="button" className="btn" onClick={() => void start()}>
          {R.start}
        </button>
      ) : state.kind === "starting" ? (
        <p className="assess__note" role="status">
          {R.starting}
        </p>
      ) : state.kind === "done" ? (
        <>
          {transcript(state.turns)}
          <div className="roleplay__debrief">
            <span className="eyebrow">{R.debriefTitle}</span>
            <p>{state.debrief}</p>
          </div>
          <button type="button" className="btn" onClick={() => void start()}>
            {R.again}
          </button>
        </>
      ) : (
        <>
          {transcript(state.turns)}
          {state.error && (
            <p className="assess__note" role="alert">
              {state.error}{" "}
              <button type="button" className="btn btn--small" onClick={() => void start()}>
                {R.retry}
              </button>
            </p>
          )}
          {state.sending && (
            <p className="assess__note" role="status">
              {R.sending}
            </p>
          )}
          <form className="roleplay__form" onSubmit={send}>
            <label className="sr-only" htmlFor="roleplay-reply">
              {R.placeholder}
            </label>
            <textarea id="roleplay-reply" className="input" rows={2} value={text} disabled={state.sending} placeholder={R.placeholder} onChange={(e) => setText(e.target.value)} />
            <Dictate lang={lang} onText={(t) => setText((cur) => (cur ? `${cur} ${t}` : t))} />
            <p className="lesson__meta">{R.turnsLeft(state.turnsLeft)}</p>
            <button type="submit" className="btn" disabled={state.sending || !text.trim()}>
              {R.send}
            </button>
          </form>
        </>
      )}
    </section>
  );
}
