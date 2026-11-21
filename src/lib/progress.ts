import { useSyncExternalStore } from "react";
import { DAY, fromLegacy, mergeProgress, rate, study, type CardState, type Progress, type Rating, type StudyChoice } from "@/core/schedule";
import type { LogEntry, SyncResponse } from "@/core/sync";

export type { Progress };

/**
 * Review progress: the server (/api/progress, Postgres) is the shared copy,
 * localStorage is this browser's cache. Every change applies locally first,
 * so the UI never waits, then goes to the server with a log entry; the first
 * load merges both copies card by card (newer rating wins), which also moves
 * an old browser-only history to the server. Without a database the app
 * keeps working in browser-only mode.
 *
 * Components read the store through useSyncExternalStore, so the server
 * render and hydration see an empty store and the real one arrives right
 * after, without effects copying it into state.
 */

const KEY = "recall:v2";
const LOG_KEY = "recall:log";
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
  // Subscribing only happens in the browser after mount: the right moment for the first sync.
  startSync();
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

// ---- server sync -----------------------------------------------------------

export type SyncStatus = "idle" | "syncing" | "synced" | "local" | "offline";
type Transport = (method: "POST" | "DELETE", body?: unknown) => Promise<SyncResponse>;

const httpTransport: Transport = async (method, body) => {
  const res = await fetch("/api/progress", {
    method,
    headers: { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return (await res.json()) as SyncResponse;
};

let transport: Transport | null = httpTransport;
let status: SyncStatus = "idle";
let started = false;
let inFlight: Promise<void> = Promise.resolve();
const statusListeners = new Set<() => void>();

/** Tests swap the network out (null = browser-only, nothing sent). */
export function setTransport(t: Transport | null): void {
  transport = t;
  started = false;
  setStatus("idle");
}

function setStatus(s: SyncStatus): void {
  if (s === status) return;
  status = s;
  for (const l of statusListeners) l();
}

export function useSyncStatus(): SyncStatus {
  return useSyncExternalStore(
    (cb) => {
      statusListeners.add(cb);
      return () => statusListeners.delete(cb);
    },
    () => status,
    () => "idle" as SyncStatus,
  );
}

function readLog(): LogEntry[] {
  try {
    const raw = JSON.parse(localStorage.getItem(LOG_KEY) ?? "[]");
    return Array.isArray(raw) ? (raw as LogEntry[]).slice(-500) : [];
  } catch {
    return [];
  }
}

function writeLog(log: LogEntry[]): void {
  try {
    if (log.length) localStorage.setItem(LOG_KEY, JSON.stringify(log.slice(-500)));
    else localStorage.removeItem(LOG_KEY);
  } catch {
    // The log is for stats; losing it never loses progress.
  }
}

/**
 * Sends `cards` (all of them on the first sync, one card after a rating) and
 * the pending log; adopts the server's merged copy. Calls run one after
 * another so an older response can never overwrite a newer rating.
 */
function push(cards: Progress): Promise<void> {
  const t = transport;
  if (!t) {
    setStatus("local");
    return Promise.resolve();
  }
  inFlight = inFlight.then(async () => {
    const log = readLog();
    setStatus("syncing");
    try {
      const res = await t("POST", { cards, log });
      if (!res.enabled) {
        setStatus("local");
        return;
      }
      // Entries added while this request was out stay queued for the next one.
      writeLog(readLog().slice(log.length));
      memory = mergeProgress(res.cards, getSnapshot());
      persist(memory);
      emit();
      setStatus("synced");
    } catch {
      // Kept locally; the next change or page load sends everything again.
      setStatus("offline");
    }
  });
  return inFlight;
}

/** First use in this page: send this browser's whole cache and adopt the merged result. */
function startSync(): void {
  if (started || typeof window === "undefined") return;
  started = true;
  void push(getSnapshot());
}

function apply(slug: string, next: CardState, entry: LogEntry): CardState {
  memory = { ...getSnapshot(), [slug]: next };
  persist(memory);
  writeLog([...readLog(), entry]);
  emit();
  void push({ [slug]: next });
  return next;
}

export function record(slug: string, rating: Rating, now = Date.now()): CardState {
  return apply(slug, rate(getSnapshot()[slug], rating, now), { slug, action: rating, at: now });
}

/** The first look at a card: studied with the answer open, or already known. */
export function studyCard(slug: string, choice: StudyChoice, now = Date.now()): CardState {
  return apply(slug, study(choice, now), { slug, action: choice, at: now });
}

/** Import from a file: merged with what's here and on the server (newer rating per card wins). */
export function importProgress(p: Progress): Promise<void> {
  memory = mergeProgress(getSnapshot(), p);
  persist(memory);
  emit();
  return push(memory);
}

/** Forget everything, here and on the server. */
export async function resetAll(): Promise<void> {
  memory = {};
  persist(memory);
  writeLog([]);
  emit();
  const t = transport;
  if (!t) return;
  try {
    await t("DELETE");
    setStatus("synced");
  } catch {
    setStatus("offline");
  }
}

/** Replaces this browser's cache without syncing (tests and fixtures). */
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
