"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { LangDomain } from "@/core/content";
import { useT } from "@/i18n/client";

/** The browser's speech recognition, which TypeScript's DOM types don't carry. */
type Recognition = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((e: { resultIndex: number; results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
};
type RecognitionCtor = new () => Recognition;

const LOCALE: Record<LangDomain, string> = { en: "en-GB", fr: "fr-FR", de: "de-DE", es: "es-419", pt: "pt-BR" };

function ctor(): RecognitionCtor | null {
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

const noop = () => () => {};

/**
 * A mic button that appends what you say (recognized in the target language)
 * to an answer. Hidden where the browser has no speech recognition, so typing
 * always works.
 */
export function Dictate({ lang, onText }: { lang: LangDomain; onText: (text: string) => void }) {
  const supported = useSyncExternalStore(noop, () => ctor() !== null, () => false);
  const [on, setOn] = useState(false);
  const [failed, setFailed] = useState<string | null>(null);
  const rec = useRef<Recognition | null>(null);
  const L = useT().lang.lesson;

  useEffect(() => () => rec.current?.stop(), []);

  if (!supported) return null;

  function toggle() {
    if (on) {
      rec.current?.stop();
      return;
    }
    const Ctor = ctor();
    if (!Ctor) return;
    const r = new Ctor();
    r.lang = LOCALE[lang];
    r.continuous = true;
    r.interimResults = false;
    r.onresult = (e) => {
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const res = e.results[i];
        if (res?.isFinal && res[0]) onText(res[0].transcript.trim());
      }
    };
    // "aborted" is our own stop; the rest say why it didn't work.
    r.onerror = (e) => {
      if (e.error !== "aborted") setFailed(e.error === "not-allowed" || e.error === "service-not-allowed" ? L.micDenied : e.error === "no-speech" ? L.noSpeech : e.error === "network" ? L.recognitionOffline : L.dictateFailed);
    };
    r.onend = () => setOn(false);
    rec.current = r;
    setFailed(null);
    try {
      r.start();
      setOn(true);
    } catch {
      setFailed(L.dictateFailed);
    }
  }

  return (
    <div className="dictate">
      <button type="button" className={on ? "btn btn--small dictate__on" : "btn btn--small"} aria-pressed={on} onClick={toggle}>
        <span aria-hidden="true">{on ? "■" : "●"}</span> {on ? L.stop : L.dictate}
      </button>
      <span className="dictate__note" aria-live="polite">
        {on ? L.listening : (failed ?? L.dictateNote)}
      </span>
    </div>
  );
}
