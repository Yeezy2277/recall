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

function recognitionCtor(): RecognitionCtor | null {
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

function canRecord(): boolean {
  return typeof window !== "undefined" && "MediaRecorder" in window && Boolean(navigator.mediaDevices?.getUserMedia);
}

const noop = () => () => {};

/**
 * A mic button that turns what you say into text in the answer. Where the
 * browser can record audio, that recording is sent to the server for a
 * transcript (far more accurate than any browser's built-in recognizer, and
 * works the same in every browser); the browser's own live recognizer, where
 * it has one, only drives the caption shown while recording. Falls back to
 * that recognizer's own result when the server call is unavailable or fails,
 * and is hidden only where the browser has neither.
 */
export function Dictate({ lang, onText, onAudio }: { lang: LangDomain; onText: (text: string) => void; onAudio?: (blob: Blob) => void }) {
  const supported = useSyncExternalStore(noop, () => canRecord() || recognitionCtor() !== null, () => false);
  const [on, setOn] = useState(false);
  const [interim, setInterim] = useState("");
  const [transcribing, setTranscribing] = useState(false);
  const [failed, setFailed] = useState<string | null>(null);
  const recognition = useRef<Recognition | null>(null);
  const recognitionText = useRef("");
  const recorder = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);
  // True once the user (not the browser's own silence timeout) asked to stop.
  const stoppedByUser = useRef(false);
  const L = useT().lang.lesson;

  useEffect(
    () => () => {
      stoppedByUser.current = true;
      recognition.current?.stop();
      recorder.current?.stop();
    },
    [],
  );

  if (!supported) return null;

  /** Live captions only: never the text that reaches `onText` once a recording is sent for transcription. */
  function startCaptions() {
    const Ctor = recognitionCtor();
    if (!Ctor) return;
    const r = new Ctor();
    r.lang = LOCALE[lang];
    r.continuous = true;
    r.interimResults = true;
    r.onresult = (e) => {
      let live = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const res = e.results[i];
        if (!res?.[0]) continue;
        if (res.isFinal) recognitionText.current = recognitionText.current ? `${recognitionText.current} ${res[0].transcript.trim()}` : res[0].transcript.trim();
        else live += res[0].transcript;
      }
      setInterim(live);
    };
    r.onerror = () => {}; // cosmetic only; the recording (or its absence) carries the real error
    r.onend = () => {
      if (stoppedByUser.current) return;
      try {
        r.start();
      } catch {
        /* recording continues regardless */
      }
    };
    recognition.current = r;
    try {
      r.start();
    } catch {
      /* captions are a bonus; recording still works without them */
    }
  }

  async function startRecording() {
    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      setFailed(L.micDenied);
      return;
    }
    const rec = new MediaRecorder(stream);
    chunks.current = [];
    recognitionText.current = "";
    rec.ondataavailable = (e) => {
      if (e.data.size > 0) chunks.current.push(e.data);
    };
    rec.onstop = async () => {
      stream.getTracks().forEach((t) => t.stop());
      const blob = new Blob(chunks.current, { type: rec.mimeType || "audio/webm" });
      setOn(false);
      setInterim("");
      if (blob.size === 0) return;
      onAudio?.(blob);
      setTranscribing(true);
      try {
        const form = new FormData();
        form.set("audio", blob, "answer.webm");
        form.set("lang", lang);
        const res = await fetch("/api/languages/transcribe", { method: "POST", body: form });
        if (!res.ok) throw new Error();
        const data = (await res.json()) as { text: string };
        if (data.text) onText(data.text);
        else if (recognitionText.current) onText(recognitionText.current);
        else setFailed(L.noSpeech);
      } catch {
        // The server transcript didn't come through: fall back to whatever the browser's own recognizer heard.
        if (recognitionText.current) onText(recognitionText.current);
        else setFailed(L.dictateFailed);
      } finally {
        setTranscribing(false);
      }
    };
    recorder.current = rec;
    rec.start();
    startCaptions();
    setFailed(null);
    stoppedByUser.current = false;
    setOn(true);
  }

  /** No MediaRecorder: the legacy path, where the recognizer's own result is the answer. */
  function startRecognitionOnly() {
    const Ctor = recognitionCtor();
    if (!Ctor) return;
    const r = new Ctor();
    r.lang = LOCALE[lang];
    r.continuous = true;
    r.interimResults = true;
    r.onresult = (e) => {
      let live = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const res = e.results[i];
        if (!res?.[0]) continue;
        if (res.isFinal) onText(res[0].transcript.trim());
        else live += res[0].transcript;
      }
      setInterim(live);
    };
    r.onerror = (e) => {
      if (e.error !== "aborted") setFailed(e.error === "not-allowed" || e.error === "service-not-allowed" ? L.micDenied : e.error === "no-speech" ? L.noSpeech : e.error === "network" ? L.recognitionOffline : L.dictateFailed);
    };
    r.onend = () => {
      setInterim("");
      if (stoppedByUser.current) {
        setOn(false);
        return;
      }
      try {
        r.start();
      } catch {
        setOn(false);
      }
    };
    recognition.current = r;
    setFailed(null);
    stoppedByUser.current = false;
    try {
      r.start();
      setOn(true);
    } catch {
      setFailed(L.dictateFailed);
    }
  }

  function toggle() {
    if (on) {
      stoppedByUser.current = true;
      recognition.current?.stop();
      recorder.current?.stop();
      return;
    }
    if (canRecord()) void startRecording();
    else startRecognitionOnly();
  }

  return (
    <div className="dictate">
      <button type="button" className={on ? "btn btn--small dictate__on" : "btn btn--small"} aria-pressed={on} disabled={transcribing} onClick={toggle}>
        <span aria-hidden="true">{on ? "■" : "●"}</span> {on ? L.stop : L.dictate}
      </button>
      <span className="dictate__note" aria-live="polite">
        {transcribing ? L.transcribing : on ? (interim ? `${L.listening} "${interim}"` : L.listening) : (failed ?? L.dictateNote)}
      </span>
    </div>
  );
}
