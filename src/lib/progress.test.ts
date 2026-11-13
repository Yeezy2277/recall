// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";

describe("progress storage", () => {
  it("migrates the old per-card confidence keys once", async () => {
    localStorage.clear();
    localStorage.setItem("recall:conf:closures", "4");
    localStorage.setItem("recall:seen:closures", String(Date.UTC(2026, 0, 1)));
    vi.resetModules();
    const { readProgress } = await import("./progress");
    expect(readProgress().closures).toMatchObject({ box: 3 });
    expect(JSON.parse(localStorage.getItem("recall:v2") ?? "{}").cards.closures.box).toBe(3);
  });

  it("survives corrupt storage", async () => {
    localStorage.clear();
    localStorage.setItem("recall:v2", "{not json");
    vi.resetModules();
    const { readProgress } = await import("./progress");
    expect(readProgress()).toEqual({});
  });
});
