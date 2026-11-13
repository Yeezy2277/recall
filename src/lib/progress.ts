import { useSyncExternalStore } from "react";
import { DAY, fromLegacy, rate, type CardState, type Progress, type Rating } from "@/core/schedule";

export type { Progress };

/**
 * Review progress lives in this browser's localStorage: Recall stays read-only
 * against the CMS, so there is no write path to secure. Export/import moves it
 * between devices. Components read it through useSyncExternalStore, so the
 * server render and hydration see an empty store and the real one arrives
 * right after, without effects copying it into state.
 */

const KEY = "recall:v2";
const LEGACY_CONF = "recall:conf:";
const LEGACY_SEEN = "recall:seen:";
const EMPTY: Progress = {};

let memory: Progress | null = null;
const listeners = new Set<() => void>();

function isState(v: unknown): v is CardState {
  if (typeof v !== "object" || v === null) return false;
  const s = v as Record<string, unknown>;
  return ["box", "due", "last", "added", "reps", "lapses"].every((k) => typeof s[k] === "number" && Number.isFinite(s[k]));
}

/** Keeps only well-formed entries: storage can hold anything a past version or a bad import wrote. */
export function sanitize(raw: unknown): Progress {
  const cards = typeof raw === "object" && raw !== null && "cards" in raw ? (raw as { cards: unknown }).cards : raw;
  const out: Progress = {};
  if (typeof cards !== "object" || cards === null) return out;
  for (const [slug, st] of Object.entries(cards)) if (isState(st)) out[slug] = st;
  return out;
}

function readLegacy(): Progress {
  const out: Progress = {};
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (!key?.startsWith(LEGACY_CONF)) continue;
    const slug = key.slice(LEGACY_CONF.length);
    const st = fromLegacy(Number(localStorage.getItem(key)), Number(localStorage.getItem(LEGACY_SEEN + slug)));
    if (st) out[slug] = st;
  }
  return out;
}

function load(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return sanitize(JSON.parse(raw));
    const legacy = readLegacy();
    if (Object.keys(legacy).length) persist(legacy);
    return legacy;
  } catch {
    return {};
  }
}

function persist(p: Progress): void {
  try {
    localStorage.setItem(KEY, JSON.stringify({ v: 2, cards: p }));
  } catch {
    // Private mode or full storage: progress still works for this tab.
  }
}

function emit(): void {
  for (const l of listeners) l();
}

function getSnapshot(): Progress {
  memory ??= load();
  return memory;
}

function subscribe(cb: () => void): () => void {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      memory = null;
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
}

export function record(slug: string, rating: Rating, now = Date.now()): CardState {
  const current = getSnapshot();
  const next = rate(current[slug], rating, now);
  memory = { ...current, [slug]: next };
  persist(memory);
  emit();
  return next;
}

export function replaceProgress(p: Progress): void {
  memory = p;
  persist(p);
  emit();
}

export function exportProgress(): string {
  return JSON.stringify({ v: 2, exportedAt: new Date().toISOString(), cards: getSnapshot() }, null, 2);
}

// ---- time ----------------------------------------------------------------

let nowValue = 0;
const nowListeners = new Set<() => void>();
let timer: ReturnType<typeof setInterval> | null = null;

function subscribeNow(cb: () => void): () => void {
  nowListeners.add(cb);
  if (!timer) {
    nowValue = Date.now();
    timer = setInterval(() => {
      nowValue = Date.now();
      for (const l of nowListeners) l();
    }, 60_000);
  }
  return () => {
    nowListeners.delete(cb);
    if (nowListeners.size === 0 && timer) {
      clearInterval(timer);
      timer = null;
    }
  };
}

/** Current time, refreshed each minute; 0 during the server render and hydration. */
export function useNow(): number {
  return useSyncExternalStore(
    subscribeNow,
    () => (nowValue ||= Date.now()),
    () => 0,
  );
}

/** Start of the local day: the one place local time is used (the daily new-card budget). */
export function localDayStart(now: number): number {
  const d = new Date(now);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

export const NEW_PER_DAY = 10;
export { DAY };

/** Current progress outside React (event handlers that run right after `record`). */
export function readProgress(): Progress {
  return getSnapshot();
}
