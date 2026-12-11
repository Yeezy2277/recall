import type { LangDomain } from "@/core/content";

/**
 * The browser's own speech synthesis: no network, no key. Used by the Listen
 * button on cards and to play a mock's listening part.
 */
export const VOICE_LANG: Record<LangDomain, string> = { en: "en-US", fr: "fr-FR", de: "de-DE", es: "es-419", pt: "pt-BR" };

export const canSpeak = () => typeof window !== "undefined" && "speechSynthesis" in window;

export type SpokenLine = { text: string; pitch?: number };

/**
 * Reads the lines one after another (cancelling anything still playing);
 * `onEnd` runs after the last. Returns false when the OS has no voice for
 * `lang` (the browser then falls back to its default voice, often the wrong
 * language entirely), so callers can warn rather than speak silently wrong.
 */
export function speak(lines: readonly SpokenLine[], lang: LangDomain, rate: number, onEnd?: () => void): boolean {
  const synth = window.speechSynthesis;
  synth.cancel();
  const voice = synth.getVoices().find((v) => v.lang.replace("_", "-").startsWith(VOICE_LANG[lang]));
  lines.forEach((l, i) => {
    const u = new SpeechSynthesisUtterance(l.text);
    u.lang = VOICE_LANG[lang];
    if (voice) u.voice = voice;
    u.rate = rate;
    if (l.pitch) u.pitch = l.pitch;
    if (i === lines.length - 1 && onEnd) {
      u.onend = onEnd;
      u.onerror = onEnd;
    }
    synth.speak(u);
  });
  return voice !== undefined;
}

export function stopSpeaking(): void {
  if (canSpeak()) window.speechSynthesis.cancel();
}
