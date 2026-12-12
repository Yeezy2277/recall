"use client";

import { useRef, useState, type FormEvent } from "react";
import type { LangDomain } from "@/core/content";
import type { RoleplayTurn } from "@/core/roleplay";
import { useT } from "@/i18n/client";
import { Dictate } from "./Dictate";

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

  async function start() {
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
          {t.text}
        </p>
      ))}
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
