import { useSyncExternalStore } from "react";
import type { LearningState } from "@/core/roadmap";
import { mergeLearning, type LearningResponse } from "@/core/sync";
import { readProgress, studyCard } from "./progress";

/**
 * Roadmap progress (lessons learned, nodes tested out), cached in the browser
 * and synced with /api/learning the same way review progress is: apply
 * locally, then send; the first use merges both copies. Learning a lesson also
 * starts its cards in review, so reading and recall stay one flow.
 */

const KEY = "recall:learning";
const EMPTY: LearningState = { lessons: {}, nodes: {} };

type Transport = (body: LearningState) => Promise<LearningResponse>;

const httpTransport: Transport = async (body) => {
  const res = await fetch("/api/learning", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return (await res.json()) as LearningResponse;
};

let transport: Transport | null = httpTransport;
let memory: LearningState | null = null;
let started = false;
let inFlight: Promise<void> = Promise.resolve();
const listeners = new Set<() => void>();

/** Tests swap the network out (null = browser-only). */
export function setLearningTransport(t: Transport | null): void {
  transport = t;
  started = false;
}

function load(): LearningState {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "null") as Partial<LearningState> | null;
    if (!raw || typeof raw !== "object") return { lessons: {}, nodes: {} };
    return { lessons: { ...(raw.lessons ?? {}) }, nodes: { ...(raw.nodes ?? {}) } };
  } catch {
    return { lessons: {}, nodes: {} };
  }
}

function persist(s: LearningState): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    // Private mode or full storage: still works for this tab.
  }
}

function getSnapshot(): LearningState {
  memory ??= load();
  return memory;
}

function emit(): void {
  for (const l of listeners) l();
}

function set(next: LearningState): void {
  memory = next;
  persist(next);
  emit();
}

function push(body: LearningState): Promise<void> {
  const t = transport;
  if (!t) return Promise.resolve();
  inFlight = inFlight.then(async () => {
    try {
      const res = await t(body);
      if (res.enabled) set(mergeLearning(res, getSnapshot()));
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

export function useLearning(): LearningState {
  return useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
}

export function readLearningState(): LearningState {
  return getSnapshot();
}

/** Marks a lesson learned and sends its cards into review (first question in ten minutes). */
export function learnLesson(lessonId: string, cardSlugs: readonly string[], now = Date.now()): void {
  const cur = getSnapshot();
  if (cur.lessons[lessonId] === undefined) set({ ...cur, lessons: { ...cur.lessons, [lessonId]: now } });
  const progress = readProgress();
  for (const slug of cardSlugs) if (!progress[slug]) studyCard(slug, "studied", now);
  void push({ lessons: { [lessonId]: getSnapshot().lessons[lessonId]! }, nodes: {} });
}

/**
 * Records a passed skip test. The node's cards you haven't studied go
 * straight to box 2 (three days out): known material, light maintenance.
 */
export function testOutNode(nodeId: string, score: number, cardSlugs: readonly string[], now = Date.now()): void {
  const cur = getSnapshot();
  set(mergeLearning(cur, { lessons: {}, nodes: { [nodeId]: { at: now, score } } }));
  const progress = readProgress();
  for (const slug of cardSlugs) if (!progress[slug]) studyCard(slug, "knew", now);
  void push({ lessons: {}, nodes: { [nodeId]: getSnapshot().nodes[nodeId]! } });
}

/** Forget the roadmap progress in this browser (the server side is reset with review progress). */
export function clearLearning(): void {
  set({ lessons: {}, nodes: {} });
}
