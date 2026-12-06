import { describe, expect, it } from "vitest";
import { syllabus as rawSyllabus, media as rawMedia } from "../../scripts/data/languages/index.mjs";
import {
  ALL_STEPS,
  buildMedia,
  buildSyllabus,
  findModule,
  hasStep,
  mediaFor,
  mergeLanguages,
  nextDeload,
  recordAudit,
  setDone,
  siblings,
  toggleStep,
  trackStatuses,
  trackSummary,
  weekOf,
  type LanguageProgress,
} from "./languages";

const syllabus = buildSyllabus(rawSyllabus);
const track = (id: "en" | "fr" | "de") => syllabus.tracks.find((t) => t.id === id)!;
const done = (at = 1): LanguageProgress[string] => ({ steps: ALL_STEPS, doneAt: at, score: null, at });

describe("syllabus", () => {
  it("has the three tracks with their modules and a checkpoint after every four", () => {
    const counts = syllabus.tracks.map((t) => [t.id, t.modules.filter((m) => m.kind === "module").length, t.modules.filter((m) => m.kind === "audit").length]);
    expect(counts).toEqual([
      ["en", 24, 6],
      ["fr", 40, 10],
      ["de", 40, 10],
    ]);
    for (const t of syllabus.tracks) for (const m of t.modules) if (m.kind === "audit") expect(m.covers).toHaveLength(4);
  });

  it("gives a checkpoint the level of what it covers", () => {
    expect(findModule(syllabus, "FR-AUDIT-3")).toMatchObject({ level: "A2", covers: ["FR-A2-09", "FR-A2-10", "FR-A2-11", "FR-A2-12"] });
    expect(siblings(track("de"), "DE-A1-04").next?.id).toBe("DE-AUDIT-1");
  });

  it("refuses duplicates, modules on the wrong track and empty checkpoints", () => {
    const base = { title: "x", subtitle: "x", span: "x" };
    const make = (fr: unknown[]) => ({
      started: "2026-12-07",
      tracks: [
        { id: "en", ...base, groups: [{ title: "g", items: [{ id: "EN-C1-01", title: "one" }] }] },
        { id: "fr", ...base, groups: [{ title: "g", items: fr }] },
        { id: "de", ...base, groups: [{ title: "g", items: [{ id: "DE-A1-01", title: "one" }] }] },
      ],
    });
    expect(() => buildSyllabus(make([{ id: "FR-AUDIT-1", audit: true }]))).toThrow(/no modules before it/);
    expect(() => buildSyllabus(make([{ id: "DE-A1-02", title: "stray" }]))).toThrow(/sits on the fr track/);
    expect(() => buildSyllabus(make([{ id: "FR-A1-01", title: "alpha" }, { id: "FR-A1-01", title: "beta" }]))).toThrow(/listed twice/);
  });
});

describe("progress", () => {
  it("toggles steps and completes a module without losing ticks on reopen", () => {
    let st = toggleStep(undefined, "lesson", 10);
    st = toggleStep(st, "ears", 11);
    expect(hasStep(st, "lesson") && hasStep(st, "ears") && !hasStep(st, "practice")).toBe(true);
    st = toggleStep(st, "lesson", 12);
    expect(hasStep(st, "lesson")).toBe(false);
    st = setDone(st, true, 13);
    expect(st).toMatchObject({ steps: ALL_STEPS, doneAt: 13, at: 13 });
    st = setDone(st, false, 14);
    expect(st).toMatchObject({ steps: ALL_STEPS, doneAt: null, at: 14 });
  });

  it("passes a checkpoint from 60 and keeps a failed score for the retake", () => {
    expect(recordAudit(undefined, 55, 5)).toMatchObject({ score: 55, doneAt: null });
    expect(recordAudit(undefined, 85, 5)).toMatchObject({ score: 85, doneAt: 5 });
    expect(recordAudit(undefined, 140, 5).score).toBe(100);
  });

  it("merges by the later change, so reopening a module survives a sync", () => {
    const a = { "FR-A1-01": done(10) };
    const b = { "FR-A1-01": setDone(done(10), false, 20), "FR-A1-02": toggleStep(undefined, "lesson", 5) };
    expect(mergeLanguages(a, b)["FR-A1-01"]?.doneAt).toBeNull();
    expect(mergeLanguages(b, a)["FR-A1-01"]?.doneAt).toBeNull();
    expect(Object.keys(mergeLanguages(a, b))).toEqual(["FR-A1-01", "FR-A1-02"]);
  });

  it("locks everything after the first unfinished item", () => {
    const fr = track("fr");
    const p: LanguageProgress = { "FR-A1-01": done(), "FR-A1-02": toggleStep(undefined, "lesson", 1), "FR-A1-05": done() };
    const s = trackStatuses(fr, p);
    expect([s.get("FR-A1-01"), s.get("FR-A1-02"), s.get("FR-A1-03"), s.get("FR-A1-05")]).toEqual(["completed", "in-progress", "locked", "completed"]);
    expect(trackStatuses(fr, {}).get("FR-A1-01")).toBe("available");
  });

  it("summarises a track: counts, current item, bars, and the band reached", () => {
    const fr = track("fr");
    const p: LanguageProgress = {};
    for (const m of fr.modules) if (m.level === "A1") p[m.id] = m.kind === "audit" ? recordAudit(undefined, 90, 2) : done(1);
    let s = trackSummary(fr, p);
    expect(s).toMatchObject({ done: 8, total: 40, reached: "A1", lastAudit: { id: "FR-AUDIT-2", score: 90 } });
    expect(s.current?.id).toBe("FR-A2-09");
    expect(s.bars[0]).toEqual({ label: "A1", done: 8, total: 8 });

    // A checkpoint that only just passed doesn't close the band.
    p["FR-AUDIT-2"] = recordAudit(undefined, 70, 3);
    s = trackSummary(fr, p);
    expect(s.reached).toBeNull();
  });

  it("bars English by block, since all its modules are C1", () => {
    const s = trackSummary(track("en"), {});
    expect(s.bars.map((b) => b.label)).toEqual(["Block 1", "Block 2", "Block 3", "Block 4", "Block 5", "Block 6"]);
  });
});

describe("media and schedule", () => {
  const media = buildMedia(rawMedia);

  it("picks rungs that fit the module's level", () => {
    const fr = track("fr");
    const picks = mediaFor(findModule(syllabus, "FR-A1-03")!, media, fr);
    expect(picks.length).toBe(2);
    for (const p of picks) expect(p.levels).toContain("A1");
    const en = mediaFor(findModule(syllabus, "EN-C1-01")!, media, track("en"));
    expect(en.some((x) => x.levels.includes("B2"))).toBe(true);
  });

  it("counts weeks from the start date and plans a deload every eighth week", () => {
    const start = Date.parse("2026-12-07T00:00:00Z");
    expect(weekOf("2026-12-07", start - 1)).toBe(0);
    expect(weekOf("2026-12-07", start)).toBe(1);
    expect(weekOf("2026-12-07", start + 7 * 86_400_000)).toBe(2);
    expect([nextDeload(0), nextDeload(3), nextDeload(8), nextDeload(9)]).toEqual([8, 8, 8, 16]);
  });
});
