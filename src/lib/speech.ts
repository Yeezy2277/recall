import type { LangDomain } from "@/core/content";

/**
 * Reads lines aloud: the server's OpenAI text-to-speech first (more natural,
 * especially for French and German), falling back to the browser's own
 * speech synthesis when the server isn't configured for it or a call fails.
 * Used by the Listen button on cards and to play a mock's listening part.
 */
export const VOICE_LANG: Record<LangDomain, string> = { en: "en-US", fr: "fr-FR", de: "de-DE", es: "es-419", pt: "pt-BR" };

export const canSpeak = () => typeof window !== "undefined" && "speechSynthesis" in window;
/** Audio playback itself (not just the browser's own synthesis voices) is what gates showing a Listen button, since remote text-to-speech doesn't need local voices. */
export const canPlayAudio = () => typeof window !== "undefined";

/** `voice` tells speakers apart for the remote engine; `pitch` does the same for the browser's own. */
export type SpokenLine = { text: string; pitch?: number; voice?: number };

const REMOTE_VOICES = ["alloy", "onyx", "nova"] as const;

async function fetchLine(text: string, voice: number, speed: number): Promise<Blob | null> {
  try {
    const res = await fetch("/api/languages/tts", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ text, voice: REMOTE_VOICES[voice % REMOTE_VOICES.length], speed }),
    });
    return res.ok ? await res.blob() : null;
  } catch {
    return null;
  }
}

let audioEl: HTMLAudioElement | null = null;

function playBlobsInOrder(blobs: readonly Blob[], onEnd?: () => void) {
  audioEl ??= new Audio();
  const player = audioEl;
  let i = 0;
  const next = () => {
    if (i >= blobs.length) {
      onEnd?.();
      return;
    }
    const url = URL.createObjectURL(blobs[i]!);
    i++;
    player.onended = () => {
      URL.revokeObjectURL(url);
      next();
    };
    player.src = url;
    void player.play();
  };
  next();
}

/** The browser's own speech synthesis: the fallback when the server's text-to-speech isn't configured or fails. */
function speakLocal(lines: readonly SpokenLine[], lang: LangDomain, rate: number, onEnd?: () => void): boolean {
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

/**
 * Reads the lines one after another (cancelling anything still playing);
 * `onEnd` runs after the last. Returns false when it fell back to the
 * browser and the OS has no voice for `lang` either (the browser then falls
 * back further, often to the wrong language entirely), so callers can warn
 * rather than speak silently wrong.
 */
export async function speak(lines: readonly SpokenLine[], lang: LangDomain, rate: number, onEnd?: () => void): Promise<boolean> {
  stopSpeaking();
  if (lines.length === 0) {
    onEnd?.();
    return true;
  }
  const blobs: Blob[] = [];
  for (const l of lines) {
    const blob = await fetchLine(l.text, l.voice ?? 0, rate);
    if (!blob) {
      blobs.length = 0;
      break;
    }
    blobs.push(blob);
  }
  if (blobs.length === lines.length) {
    playBlobsInOrder(blobs, onEnd);
    return true;
  }
  return speakLocal(lines, lang, rate, onEnd);
}

export function stopSpeaking(): void {
  if (canSpeak()) window.speechSynthesis.cancel();
  if (audioEl) {
    audioEl.onended = null;
    audioEl.pause();
  }
}
