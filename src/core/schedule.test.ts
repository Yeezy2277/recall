import { describe, expect, it } from "vitest";
import {
  AGAIN_DELAY,
  buildQueue,
  DAY,
  formatInterval,
  fromLegacy,
  LEARNED_BOX,
  MAX_BOX,
  MINUTE,
  nextDue,
  preview,
  rate,
  stats,
  statusOf,
  type CardState,
  type Progress,
} from "./schedule";

const T0 = Date.UTC(2026, 10, 12, 9, 0, 0);

function state(partial: Partial<CardState>): CardState {
  return { box: 1, due: T0, last: T0 - DAY, added: T0 - 10 * DAY, reps: 1, lapses: 0, ...partial };
}

describe("rate", () => {
  it("moves a new card into box 1 for tomorrow on good", () => {
    const s = rate(undefined, "good", T0);
    expect(s).toMatchObject({ box: 1, due: T0 + DAY, added: T0, reps: 1, lapses: 0 });
  });

  it("skips a box on easy and caps at the last box", () => {
    expect(rate(undefined, "easy", T0).box).toBe(2);
    expect(rate(state({ box: MAX_BOX - 1 }), "easy", T0).box).toBe(MAX_BOX);
  });

  it("sends a miss back to box 0 for ten minutes and counts a lapse", () => {
    const s = rate(state({ box: 4 }), "again", T0);
    expect(s).toMatchObject({ box: 0, due: T0 + AGAIN_DELAY, lapses: 1 });
  });

  it("doesn't count a lapse for a card seen the first time", () => {
    expect(rate(undefined, "again", T0).lapses).toBe(0);
  });

  it("keeps hard sooner than good at every box", () => {
    for (let box = 0; box < MAX_BOX; box++) {
      const p = preview(state({ box }), T0);
      expect(p.hard).toBeLessThan(p.good);
      expect(p.again).toBeLessThan(p.hard);
    }
  });

  it("keeps the first-seen time across reviews", () => {
    const first = rate(undefined, "good", T0);
    expect(rate(first, "good", T0 + DAY).added).toBe(T0);
  });
});

describe("statusOf", () => {
  it("classifies new, due, learning and learned", () => {
    expect(statusOf(undefined, T0)).toBe("new");
    expect(statusOf(state({ due: T0 }), T0)).toBe("due");
    expect(statusOf(state({ due: T0 + DAY, box: 1 }), T0)).toBe("learning");
    expect(statusOf(state({ due: T0 + DAY, box: LEARNED_BOX }), T0)).toBe("learned");
  });
});

describe("buildQueue", () => {
  const slugs = ["a", "b", "c", "d", "e"];
  const opts = { now: T0, dayStart: T0 - 9 * 60 * 60 * 1000, newPerDay: 2 };

  it("puts due cards first, most overdue on top, then new cards in order", () => {
    const progress: Progress = {
      b: state({ due: T0 - DAY }),
      d: state({ due: T0 - 3 * DAY }),
      c: state({ due: T0 + DAY }),
    };
    expect(buildQueue(slugs, progress, opts)).toEqual(["d", "b", "a", "e"]);
  });

  it("subtracts cards first seen today from the new-card budget", () => {
    const progress: Progress = { a: state({ added: T0 - 60_000, due: T0 + DAY }) };
    expect(buildQueue(slugs, progress, opts)).toEqual(["b"]);
  });

  it("allows every new card in a drill", () => {
    expect(buildQueue(slugs, {}, { ...opts, drill: true })).toEqual(slugs);
  });

  it("returns nothing when everything is scheduled later", () => {
    const progress = Object.fromEntries(slugs.map((s) => [s, state({ due: T0 + DAY })]));
    expect(buildQueue(slugs, progress, opts)).toEqual([]);
    expect(nextDue(slugs, progress, T0)).toBe(T0 + DAY);
  });
});

describe("stats", () => {
  it("counts each status", () => {
    const progress: Progress = { a: state({ due: T0 - 1 }), b: state({ due: T0 + DAY, box: 4 }) };
    expect(stats(["a", "b", "c"], progress, T0)).toEqual({ total: 3, new: 1, due: 1, learning: 0, learned: 1 });
  });
});

describe("formatInterval", () => {
  it("picks a readable unit", () => {
    expect(formatInterval(10 * 60_000)).toBe("10m");
    expect(formatInterval(12 * 60 * 60_000)).toBe("12h");
    expect(formatInterval(3 * DAY)).toBe("3d");
    expect(formatInterval(90 * DAY)).toBe("3mo");
  });
});

describe("fromLegacy", () => {
  it("maps the old 1–5 confidence onto boxes", () => {
    expect(fromLegacy(1, T0)).toMatchObject({ box: 0, due: T0 });
    expect(fromLegacy(5, T0)).toMatchObject({ box: 4, due: T0 + 16 * DAY });
  });

  it("ignores missing or broken values", () => {
    expect(fromLegacy(0, T0)).toBeUndefined();
    expect(fromLegacy(3, Number.NaN)).toBeUndefined();
  });
});

describe("formatInterval near a day (regression)", () => {
  it("shows a day, not 24h, when the interval is a hair under a day", () => {
    expect(formatInterval(DAY - 1)).toBe("1d");
    expect(formatInterval(DAY - 31 * MINUTE)).toBe("23h");
  });
});
