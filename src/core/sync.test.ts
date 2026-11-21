import { describe, expect, it } from "vitest";
import { AGAIN_DELAY, DAY, mergeProgress, study } from "./schedule";
import { SyncBody } from "./sync";

const st = (last: number, box = 1) => ({ box, due: last + DAY, last, added: 1, reps: 1, lapses: 0 });

describe("study", () => {
  it("brings a studied card back as a question in ten minutes, a known one in three days", () => {
    expect(study("studied", 1000)).toEqual({ box: 0, due: 1000 + AGAIN_DELAY, last: 1000, added: 1000, reps: 0, lapses: 0 });
    expect(study("knew", 1000)).toMatchObject({ box: 2, due: 1000 + 3 * DAY });
  });
});

describe("mergeProgress", () => {
  it("keeps the newer rating of each card and every card from both sides", () => {
    const merged = mergeProgress({ a: st(10), b: st(50, 3) }, { a: st(20, 2), b: st(40), c: st(5) });
    expect(merged).toEqual({ a: st(20, 2), b: st(50, 3), c: st(5) });
  });
});

describe("SyncBody", () => {
  it("accepts cards and a log, defaulting the log", () => {
    expect(SyncBody.parse({ cards: { "react-hooks": st(10) } }).log).toEqual([]);
  });

  it("rejects odd slugs, impossible boxes and unknown actions", () => {
    expect(SyncBody.safeParse({ cards: { "../etc": st(1) } }).success).toBe(false);
    expect(SyncBody.safeParse({ cards: { a: { ...st(1), box: 9 } } }).success).toBe(false);
    expect(SyncBody.safeParse({ cards: {}, log: [{ slug: "a", action: "cheat", at: 1 }] }).success).toBe(false);
  });
});

