/**
 * Spaced repetition as Leitner boxes. Each card sits in a box; a correct
 * answer moves it up and pushes the next review further out, a miss sends it
 * back to box 0. Pure: callers pass `now` (epoch ms) so tests and the UI agree.
 */

export type Rating = "again" | "hard" | "good" | "easy";

export type CardState = {
  box: number;
  /** Epoch ms when the card is due again. */
  due: number;
  /** Epoch ms of the last rating. */
  last: number;
  /** Epoch ms of the first rating, used for the daily new-card budget. */
  added: number;
  reps: number;
  lapses: number;
};

export type Progress = Record<string, CardState>;

export const DAY = 24 * 60 * 60 * 1000;
export const MINUTE = 60 * 1000;

/** Days until the next review for each box. Box 0 is "relearn in this session". */
export const INTERVAL_DAYS = [0, 1, 3, 7, 16, 35, 90] as const;
export const MAX_BOX = INTERVAL_DAYS.length - 1;
/** A miss comes back after a short break, not tomorrow. */
export const AGAIN_DELAY = 10 * MINUTE;
const HARD_MIN = 12 * 60 * MINUTE;
/** From this box on, a card counts as learned (a week or more between reviews). */
export const LEARNED_BOX = 3;

export const RATINGS: readonly Rating[] = ["again", "hard", "good", "easy"];

function intervalMs(box: number): number {
  return (INTERVAL_DAYS[Math.min(Math.max(box, 0), MAX_BOX)] ?? 0) * DAY;
}

export function rate(prev: CardState | undefined, rating: Rating, now: number): CardState {
  const box = prev?.box ?? 0;
  const base = {
    last: now,
    added: prev?.added ?? now,
    reps: (prev?.reps ?? 0) + 1,
    lapses: prev?.lapses ?? 0,
  };
  switch (rating) {
    case "again":
      return { ...base, box: 0, due: now + AGAIN_DELAY, lapses: base.lapses + (prev ? 1 : 0) };
    case "hard": {
      // Stay in the box (at least box 1) and come back in half the box's
      // interval, so "hard" is always sooner than "good".
      const b = Math.max(1, box);
      return { ...base, box: b, due: now + Math.max(HARD_MIN, Math.round(intervalMs(b) / 2)) };
    }
    case "good": {
      const b = Math.min(MAX_BOX, box + 1);
      return { ...base, box: b, due: now + intervalMs(b) };
    }
    case "easy": {
      const b = Math.min(MAX_BOX, box + 2);
      return { ...base, box: b, due: now + intervalMs(b) };
    }
  }
}

/**
 * The first look at a card is study, not a test: the answer is open. "Got it"
 * brings it back as a question in ten minutes (the first recall, same
 * session); "I knew this" skips ahead to box 2, three days out.
 */
export type StudyChoice = "studied" | "knew";

export function study(choice: StudyChoice, now: number): CardState {
  const box = choice === "knew" ? 2 : 0;
  return { box, due: now + (box === 0 ? AGAIN_DELAY : intervalMs(box)), last: now, added: now, reps: 0, lapses: 0 };
}

/**
 * Two copies of the progress (this browser and the server) merge card by card:
 * the more recent rating wins. Ratings are rare and per card, so last-writer
 * wins is enough and never loses a whole device's history.
 */
export function mergeProgress(a: Progress, b: Progress): Progress {
  const out: Progress = { ...a };
  for (const [slug, st] of Object.entries(b)) {
    const cur = out[slug];
    if (!cur || st.last > cur.last) out[slug] = st;
  }
  return out;
}

/** What each button would do, for the "1d / 3d" hints under the rating buttons. */
export function preview(prev: CardState | undefined, now: number): Record<Rating, number> {
  return {
    again: rate(prev, "again", now).due - now,
    hard: rate(prev, "hard", now).due - now,
    good: rate(prev, "good", now).due - now,
    easy: rate(prev, "easy", now).due - now,
  };
}

const UNITS = {
  en: { m: "m", h: "h", d: "d", mo: "mo", sep: "" },
  ru: { m: "мин", h: "ч", d: "дн", mo: "мес", sep: "\u00a0" },
} as const;

/** "10m / 3h / 2d / 1mo", or "10 мин / 3 ч / 2 дн / 1 мес" in Russian. */
export function formatInterval(ms: number, locale: keyof typeof UNITS = "en"): string {
  const u = UNITS[locale];
  const f = (n: number, unit: string) => `${n}${u.sep}${unit}`;
  if (ms < 60 * MINUTE) return f(Math.max(1, Math.round(ms / MINUTE)), u.m);
  // Anything that rounds to 24 hours reads as a day.
  if (ms < DAY - 30 * MINUTE) return f(Math.round(ms / (60 * MINUTE)), u.h);
  const days = Math.round(ms / DAY);
  if (days < 30) return f(days, u.d);
  return f(Math.round(days / 30), u.mo);
}

export type Status = "new" | "due" | "learning" | "learned";

export function statusOf(state: CardState | undefined, now: number): Status {
  if (!state) return "new";
  if (state.due <= now) return "due";
  return state.box >= LEARNED_BOX ? "learned" : "learning";
}

/** Slugs of roadmap lesson cards (see src/core/roadmap lessonCardSlug). */
export const LESSON_CARD_PREFIX = "rm-";

export type QueueOptions = {
  now: number;
  /** Epoch ms of the start of the user's local day (converted at the edge). */
  dayStart: number;
  /** New cards allowed per day; ignored when `drill` is set. */
  newPerDay: number;
  /** Drill mode (one topic before an interview): every new card is allowed. */
  drill?: boolean;
};

/**
 * Due cards first (most overdue on top), then new cards in source order up to
 * what's left of today's budget. `slugs` order is the content order.
 */
export function buildQueue(slugs: readonly string[], progress: Progress, opts: QueueOptions): string[] {
  const due = slugs
    .filter((s) => {
      const st = progress[s];
      return st !== undefined && st.due <= opts.now;
    })
    .sort((a, b) => (progress[a]?.due ?? 0) - (progress[b]?.due ?? 0));

  // Lesson cards start only when their lesson is learned on the roadmap, never as cold new cards.
  const fresh = slugs.filter((s) => progress[s] === undefined && !s.startsWith(LESSON_CARD_PREFIX));
  // The budget counts only this deck's cards, so French cards started today
  // don't eat into interview prep's ten (or the other way round).
  const budget = opts.drill ? fresh.length : Math.max(0, opts.newPerDay - newToday(progress, opts.dayStart, slugs));
  return [...due, ...fresh.slice(0, budget)];
}

/** Cards first studied since `dayStart`, among `among` when given (else all). */
export function newToday(progress: Progress, dayStart: number, among?: readonly string[]): number {
  let n = 0;
  for (const slug of among ?? Object.keys(progress)) {
    const st = progress[slug];
    if (st && st.added >= dayStart) n++;
  }
  return n;
}

export type Stats = { total: number; new: number; due: number; learning: number; learned: number };

export function stats(slugs: readonly string[], progress: Progress, now: number): Stats {
  const out: Stats = { total: slugs.length, new: 0, due: 0, learning: 0, learned: 0 };
  for (const s of slugs) out[statusOf(progress[s], now)]++;
  return out;
}

/** The soonest future review among `slugs`, for the "next card in 3h" message. */
export function nextDue(slugs: readonly string[], progress: Progress, now: number): number | null {
  let min: number | null = null;
  for (const s of slugs) {
    const d = progress[s]?.due;
    if (d !== undefined && d > now && (min === null || d < min)) min = d;
  }
  return min;
}

/**
 * The first version stored a 1–5 confidence and a last-seen time per card.
 * Map it onto boxes so nobody loses their history on upgrade.
 */
export function fromLegacy(confidence: number, seen: number): CardState | undefined {
  if (!Number.isFinite(confidence) || confidence < 1 || !Number.isFinite(seen) || seen <= 0) return undefined;
  const box = Math.min(MAX_BOX, Math.max(0, Math.round(confidence) - 1));
  return { box, due: seen + (box === 0 ? 0 : intervalMs(box)), last: seen, added: seen, reps: 1, lapses: 0 };
}
