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

describe("server sync", () => {
  const st = (last: number, box = 1) => ({ box, due: last + 86_400_000, last, added: 1, reps: 1, lapses: 0 });

  async function fresh() {
    localStorage.clear();
    vi.resetModules();
    return import("./progress");
  }

  it("sends this browser's history on first use and adopts the merged copy", async () => {
    const p = await fresh();
    p.replaceProgress({ old: st(5) });
    const t = vi.fn(async () => ({ enabled: true as const, cards: { old: st(5), phone: st(9) } }));
    p.setTransport(t);
    await p.importProgress({});
    expect(t).toHaveBeenCalledWith("POST", { cards: { old: st(5) }, log: [] });
    expect(p.readProgress()).toEqual({ old: st(5), phone: st(9) });
  });

  it("applies a rating at once, then sends that card with its log entry", async () => {
    const p = await fresh();
    const t = vi.fn(async (_m: string, body?: unknown) => ({ enabled: true as const, cards: (body as { cards: Record<string, never> }).cards }));
    p.setTransport(t);
    p.record("hooks", "good", 1000);
    expect(p.readProgress().hooks).toMatchObject({ box: 1 });
    await vi.waitFor(() => expect(t).toHaveBeenCalled());
    const body = t.mock.calls[0]![1] as { cards: Record<string, unknown>; log: unknown[] };
    expect(Object.keys(body.cards)).toEqual(["hooks"]);
    expect(body.log).toEqual([{ slug: "hooks", action: "good", at: 1000 }]);
    await vi.waitFor(() => expect(localStorage.getItem("recall:log")).toBeNull());
  });

  it("keeps the rating and its log when the server can't be reached", async () => {
    const p = await fresh();
    p.setTransport(async () => {
      throw new Error("offline");
    });
    p.studyCard("hooks", "studied", 1000);
    await vi.waitFor(() => expect(JSON.parse(localStorage.getItem("recall:log") ?? "[]")).toHaveLength(1));
    expect(p.readProgress().hooks).toMatchObject({ box: 0 });
  });

  it("works browser-only when the server has no database", async () => {
    const p = await fresh();
    p.setTransport(async () => ({ enabled: false as const, reason: "none" }));
    p.record("hooks", "easy", 1000);
    expect(p.readProgress().hooks).toMatchObject({ box: 2 });
  });
});

