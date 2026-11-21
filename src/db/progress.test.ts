import { describe, expect, it } from "vitest";
import { DAY } from "@/core/schedule";
import { openPglite } from "./client";
import { readAll, resetProgress, syncProgress } from "./progress";
import { reviewLog } from "./schema";

const st = (last: number, box = 1) => ({ box, due: last + DAY, last, added: 1, reps: 1, lapses: 0 });

describe("syncProgress", () => {
  it("moves a browser's history in, then merges card by card with the newer rating winning", async () => {
    const db = await openPglite();
    expect(await syncProgress(db, { a: st(10), b: st(10) }, [])).toEqual({ a: st(10), b: st(10) });
    // Another device: newer on a, older on b, and a new card c.
    const merged = await syncProgress(db, { a: st(20, 3), b: st(5, 0), c: st(7) }, []);
    expect(merged).toEqual({ a: st(20, 3), b: st(10), c: st(7) });
    expect(await readAll(db)).toEqual(merged);
  });

  it("appends the log and resets on request", async () => {
    const db = await openPglite();
    await syncProgress(db, { a: st(10) }, [
      { slug: "a", action: "studied", at: 5 },
      { slug: "a", action: "good", at: 10 },
    ]);
    expect((await db.select().from(reviewLog)).map((r) => r.action)).toEqual(["studied", "good"]);
    await resetProgress(db);
    expect(await readAll(db)).toEqual({});
  });

  it("stores epoch milliseconds beyond 32 bits exactly", async () => {
    const db = await openPglite();
    const now = Date.UTC(2026, 10, 21, 12);
    await syncProgress(db, { a: st(now) }, []);
    expect((await readAll(db)).a!.last).toBe(now);
  });
});
