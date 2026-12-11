import { useSyncExternalStore } from "react";
import {
  LanguagesBody,
  markStep,
  mergeLanguages,
  recordAudit,
  recordExam,
  type ExamVerdict,
  setDone,
  toggleStep,
  type LanguageProgress,
  type LanguagesResponse,
  type ModuleState,
  type StepId,
} from "@/core/languages";

/**
 * Languages progress, cached in the browser and synced with /api/languages
 * like the other stores: apply locally, then send just the changed module;
 * the first use sends everything and merges what comes back. The CLI the
 * skills use writes the same rows, so a page picks those up on its next load.
 */

const KEY = "recall:languages";
const EMPTY: LanguageProgress = {};

type Transport = (body: { modules: LanguageProgress }) => Promise<LanguagesResponse>;

const httpTransport: Transport = async (body) => {
  const res = await fetch("/api/languages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return (await res.json()) as LanguagesResponse;
};

let transport: Transport | null = httpTransport;
let memory: LanguageProgress | null = null;
let started = false;
let inFlight: Promise<void> = Promise.resolve();
const listeners = new Set<() => void>();

/** Tests swap the network out (null = browser-only). */
export function setLanguagesTransport(t: Transport | null): void {
  transport = t;
  started = false;
}

function load(): LanguageProgress {
  try {
    const parsed = LanguagesBody.safeParse({ modules: JSON.parse(localStorage.getItem(KEY) ?? "{}") });
    return parsed.success ? parsed.data.modules : {};
  } catch {
    return {};
  }
}

function persist(p: LanguageProgress): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    // Private mode or full storage: still works for this tab.
  }
}

function getSnapshot(): LanguageProgress {
  memory ??= load();
  return memory;
}

function set(next: LanguageProgress): void {
  memory = next;
  persist(next);
  for (const l of listeners) l();
}

function push(modules: LanguageProgress): Promise<void> {
  const t = transport;
  if (!t) return Promise.resolve();
  inFlight = inFlight.then(async () => {
    try {
      const res = await t({ modules });
      if (res.enabled) set(mergeLanguages(getSnapshot(), res.modules));
    } catch {
      // Kept locally; the next change or page load sends it again.
    }
  });
  return inFlight;
}

function subscribe(cb: () => void): () => void {
  listeners.add(cb);
  if (!started && typeof window !== "undefined") {
    started = true;
    void push(getSnapshot());
  }
  return () => listeners.delete(cb);
}

export function useLanguageProgress(): LanguageProgress {
  return useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
}

export function readLanguageProgress(): LanguageProgress {
  return getSnapshot();
}

/** Waits for pending syncs (tests). */
export function languagesSettled(): Promise<void> {
  return inFlight;
}

function update(id: string, next: (st: ModuleState | undefined) => ModuleState): void {
  const st = next(getSnapshot()[id]);
  set({ ...getSnapshot(), [id]: st });
  void push({ [id]: st });
}

export function tickStep(id: string, step: StepId, now = Date.now()): void {
  update(id, (st) => toggleStep(st, step, now));
}

/** Ticks a step if it isn't yet: the app's own record that it was done. */
export function ensureStep(id: string, step: StepId, now = Date.now()): void {
  const cur = getSnapshot()[id];
  const next = markStep(cur, step, now);
  if (next && next !== cur) update(id, () => next);
}

export function completeModule(id: string, done: boolean, now = Date.now()): void {
  update(id, (st) => setDone(st, done, now));
}

export function saveAudit(id: string, score: number, now = Date.now()): void {
  update(id, (st) => recordAudit(st, score, now));
}

export function saveExam(id: string, verdict: ExamVerdict, now = Date.now()): void {
  update(id, (st) => recordExam(st, verdict, now));
}

/** A module state the server already stored (a marked paper): applied here without sending it back. */
export function applyModuleState(id: string, st: ModuleState): void {
  set(mergeLanguages(getSnapshot(), { [id]: st }));
}

export function clearLanguageProgress(): void {
  set({});
}
