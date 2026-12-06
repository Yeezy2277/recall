import { describe, expect, it } from "vitest";
import { openPglite } from "./client";
import { readLanguages, syncLanguages } from "./languages";

describe("syncLanguages", () => {
  it("stores module states and keeps the later change to each", async () => {
    const db = await openPglite();
    await syncLanguages(db, { "FR-A1-01": { steps: 31, doneAt: 10, score: null, at: 10 } });
    const merged = await syncLanguages(db, {
      "FR-A1-01": { steps: 31, doneAt: null, score: null, at: 20 },
      "FR-AUDIT-1": { steps: 0, doneAt: null, score: 55, at: 5 },
    });
    expect(merged).toEqual({
      "FR-A1-01": { steps: 31, doneAt: null, score: null, at: 20 },
      "FR-AUDIT-1": { steps: 0, doneAt: null, score: 55, at: 5 },
    });
    // An older copy from another device doesn't win.
    await syncLanguages(db, { "FR-A1-01": { steps: 31, doneAt: 10, score: null, at: 10 } });
    expect((await readLanguages(db))["FR-A1-01"]?.doneAt).toBeNull();
  });
});
