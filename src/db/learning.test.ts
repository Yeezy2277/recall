import { describe, expect, it } from "vitest";
import { openPglite } from "./client";
import { readLearning, syncLearning } from "./learning";
import { readAll, resetProgress, syncProgress } from "./progress";

describe("syncLearning", () => {
  it("keeps the first time a lesson was learned and the best test score", async () => {
    const db = await openPglite();
    await syncLearning(db, { lessons: { "a/x": 20 }, nodes: { a: { at: 10, score: 4 } } });
    const merged = await syncLearning(db, { lessons: { "a/x": 30, "a/y": 40 }, nodes: { a: { at: 50, score: 3 } } });
    expect(merged).toEqual({ lessons: { "a/x": 20, "a/y": 40 }, nodes: { a: { at: 10, score: 4 } } });
    expect(await readLearning(db)).toEqual(merged);
  });

  it("is cleared together with review progress", async () => {
    const db = await openPglite();
    await syncProgress(db, { c: { box: 1, due: 2, last: 1, added: 1, reps: 1, lapses: 0 } }, []);
    await syncLearning(db, { lessons: { "a/x": 1 }, nodes: {} });
    await resetProgress(db);
    expect(await readAll(db)).toEqual({});
    expect(await readLearning(db)).toEqual({ lessons: {}, nodes: {} });
  });
});
