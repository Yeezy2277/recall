"use client";

import { useState, useSyncExternalStore } from "react";
import type { LangDomain } from "@/core/content";
import { useT } from "@/i18n/client";
import { VOICE_LANG, canSpeak, speak } from "@/lib/speech";

const noop = () => () => {};

/**
 * Reads the card's phrase with the browser's own speech synthesis: no network,
 * no key, good enough to hear stress and liaison before saying it yourself.
 * Hidden where the browser has no voices API.
 */
export function Speak({ text, lang }: { text: string; lang: LangDomain }) {
  const ok = useSyncExternalStore(noop, canSpeak, () => false);
  const [noVoice, setNoVoice] = useState(false);
  const S = useT().lang.speak;
  if (!ok) return null;

  const say = (rate: number) => setNoVoice(!speak([{ text }], lang, rate));

  return (
    <div className="speak" role="group" aria-label={S.group}>
      <button type="button" className="btn speak__btn" onClick={() => say(0.95)}>
        <svg viewBox="0 0 20 20" aria-hidden="true" width="16" height="16">
          <path d="M3 8v4h3l4 3V5L6 8H3Z" fill="currentColor" />
          <path d="M13 7.5a3.5 3.5 0 0 1 0 5M15 5a7 7 0 0 1 0 10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        {S.listen}
      </button>
      <button type="button" className="btn speak__btn" onClick={() => say(0.6)}>
        {S.slowly}
      </button>
      <span className="speak__text" lang={VOICE_LANG[lang]}>
        {text}
      </span>
      {noVoice && (
        <span className="speak__warning" role="alert">
          {S.noVoice}
        </span>
      )}
    </div>
  );
}
