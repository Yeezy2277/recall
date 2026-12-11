import { describe, expect, it } from "vitest";
import { syllabus as rawSyllabus, media as rawMedia } from "../../scripts/data/languages/index.mjs";
import { scoreExam as cliScoreExam } from "../../scripts/languages.mjs";
import {
  moduleCode,
  ALL_STEPS,
  buildMedia,
  buildSyllabus,
  findModule,
  hasStep,
  mediaFor,
  mergeLanguages,
  nextDeload,
  commandFor,
  recordAudit,
  recordExam,
  scoreExam,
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
  it("aligns each track to its exam family, with a mock closing every level", () => {
    const shape = syllabus.tracks.map((t) => [t.id, t.family, ...(["module", "audit", "exam"] as const).map((k) => t.modules.filter((m) => m.kind === k).length)]);
    expect(shape).toEqual([
      ["en", "Cambridge English (B2 First → C1 Advanced)", 79, 3, 8],
      ["fr", "DELF / DALF", 142, 13, 5],
      ["de", "Goethe-Zertifikat / TestDaF", 145, 13, 5],
      ["es", "Repaso personal (sin examen oficial)", 52, 4, 0],
      ["pt", "Repasso pessoal (sem exame oficial)", 52, 4, 0],
    ]);
    const certified = (id: "en" | "fr" | "de") => track(id).modules.filter((m) => m.exam?.certifies).map((m) => [m.id, m.title]);
    expect(certified("fr")).toEqual([
      ["FR-EXAM-A1", "DELF A1 Mock Exam"],
      ["FR-EXAM-A2", "DELF A2 Mock Exam"],
      ["FR-EXAM-B1", "DELF B1 Mock Exam"],
      ["FR-EXAM-B2", "DELF B2 Mock Exam"],
      ["FR-EXAM-C1", "DALF C1 Mock Exam"],
    ]);
    expect(certified("de").map(([, t]) => t)).toEqual(["Goethe A1 Mock Exam", "Goethe A2 Mock Exam", "Goethe B1 Mock Exam", "Goethe B2 Mock Exam", "Goethe C1 / TestDaF Mock Exam"]);
    expect(certified("en")).toEqual([
      ["EN-EXAM-B2", "Cambridge B2 First mock"],
      ["EN-EXAM-C1", "Cambridge C1 Advanced (CAE) & Executive Mock"],
    ]);
    // Every level's last item is its exam (for tracks that have one — es/pt are a self-check-only
    // review track), and every module says what it trains and what it unlocks.
    for (const t of syllabus.tracks) {
      const hasExams = t.modules.some((m) => m.kind === "exam");
      for (const g of t.groups) expect(t.modules.filter((m) => m.group === g).at(-1)?.kind).toBe(hasExams ? "exam" : "audit");
      for (const m of t.modules.filter((x) => x.kind === "module")) expect(m.align?.skills.length && m.align.canDo.length).toBeTruthy();
    }
  });

  it("gives checkpoints and exams the level and the modules they cover", () => {
    expect(findModule(syllabus, "FR-AUDIT-2")).toMatchObject({ level: "A2", place: 3, covers: ["FR-A2-09", "FR-A2-55", "FR-A2-10", "FR-A2-53", "FR-A2-11", "FR-A2-12"] });
    const a1 = findModule(syllabus, "FR-EXAM-A1")!;
    expect(a1).toMatchObject({ kind: "exam", level: "A1", exam: { parts: ["CO", "CE", "PE", "PO"], partMax: 25, pass: 50, partMin: 5, certifies: "A1" } });
    expect(a1.covers).toHaveLength(20);
    expect(findModule(syllabus, "DE-EXAM-A2")?.exam).toMatchObject({ pass: 60, partMin: 0 });
    expect(findModule(syllabus, "DE-EXAM-B1")?.exam).toMatchObject({ pass: 60, partMin: 15 });
    expect(findModule(syllabus, "EN-EXAM-1")).toMatchObject({ covers: expect.arrayContaining(["EN-C1-01", "EN-C1-06"]), exam: { partMax: 50, certifies: null } });
    expect(findModule(syllabus, "EN-AUDIT-1")).toMatchObject({ level: "B2", covers: ["EN-B2-01", "EN-B2-28", "EN-B2-02", "EN-B2-27", "EN-B2-03", "EN-B2-04", "EN-B2-26", "EN-B2-05", "EN-B2-06"] });
    expect(findModule(syllabus, "EN-EXAM-B2")).toMatchObject({ covers: expect.arrayContaining(["EN-B2-01", "EN-B2-12"]), exam: { partMax: 20, certifies: "B2" } });
    expect(findModule(syllabus, "EN-EXAM-B2")?.covers).toHaveLength(24);
    expect(findModule(syllabus, "EN-EXAM-C1")?.covers).toHaveLength(79);
    expect(findModule(syllabus, "EN-EXAM-6")).toMatchObject({ level: "B1", covers: ["EN-A1-90", "EN-A1-91", "EN-A1-92", "EN-A2-90", "EN-A2-91", "EN-A2-92", "EN-B1-90", "EN-B1-91"], exam: { partMax: 50, certifies: null } });
    expect(siblings(track("de"), "DE-A1-43").next?.id).toBe("DE-AUDIT-1");
  });

  it("names the command that runs each item", () => {
    const cmd = (id: string) => commandFor(findModule(syllabus, id)!);
    expect([cmd("FR-A1-03"), cmd("FR-AUDIT-1"), cmd("FR-EXAM-B2"), cmd("DE-EXAM-C1")]).toEqual(["/next FR", "/audit FR", "/delf-mock B2 FULL", "/goethe-mock C1 FULL"]);
    expect([cmd("EN-AUDIT-1"), cmd("EN-EXAM-B2"), cmd("EN-EXAM-1"), cmd("EN-EXAM-4"), cmd("EN-EXAM-5"), cmd("EN-EXAM-C1")]).toEqual([
      "/audit EN",
      "/cae-mock B2 FULL",
      "/cae-mock UseOfEnglish",
      "/cae-mock Listening+Speaking",
      "/ielts-mock FULL",
      "/cae-mock FULL",
    ]);
  });

  it("refuses duplicates, unknown skills, empty checkpoints and exams that don't add up", () => {
    const exam = { family: "Test exam", skills: [{ id: "AA", label: "aa" }, { id: "BB", label: "bb" }, { id: "CC", label: "cc" }] };
    const base = { title: "x", subtitle: "x", span: "x", exam };
    const mod = (id: string, skills = ["AA"]) => ({ id, title: "alpha", skills, canDo: "I can do the thing." });
    const make = (fr: unknown[]) => ({
      started: "2026-12-07",
      tracks: [
        { id: "en", ...base, groups: [{ title: "g", items: [mod("EN-C1-01")] }] },
        { id: "fr", ...base, groups: [{ title: "g", items: fr }] },
        { id: "de", ...base, groups: [{ title: "g", items: [mod("DE-A1-01")] }] },
      ],
    });
    expect(() => buildSyllabus(make([{ id: "FR-AUDIT-1", audit: true }]))).toThrow(/no modules before it/);
    expect(() => buildSyllabus(make([mod("DE-A1-02")]))).toThrow(/sits on the fr track/);
    expect(() => buildSyllabus(make([mod("FR-A1-01"), mod("FR-A1-01")]))).toThrow(/listed twice/);
    expect(() => buildSyllabus(make([mod("FR-A1-01", ["ZZ"])]))).toThrow(/skill "ZZ" isn't a fr skill/);
    expect(() => buildSyllabus(make([mod("FR-A1-01"), { id: "FR-EXAM-A1", exam: { title: "mock", parts: ["AA", "BB", "CC"], pass: 50, certifies: "A1" } }]))).toThrow(/don't split 100 points evenly/);
    expect(() => buildSyllabus(make([mod("FR-A1-01"), { id: "FR-EXAM-A2", exam: { title: "mock", parts: ["AA"], pass: 50, certifies: "A1" } }]))).toThrow(/id should end with it/);
  });
});

describe("exams", () => {
  const delf = findModule(syllabus, "FR-EXAM-B1")!.exam!;
  const goetheA2 = findModule(syllabus, "DE-EXAM-A2")!.exam!;
  const goetheB2 = findModule(syllabus, "DE-EXAM-B2")!.exam!;

  it("passes DELF at 50/100 only when no part is under 5/25", () => {
    expect(scoreExam(delf, [15, 15, 15, 5])).toEqual({ score: 50, passed: true, weak: [] });
    expect(scoreExam(delf, [25, 25, 20, 4])).toEqual({ score: 74, passed: false, weak: ["PO"] });
    expect(scoreExam(delf, [12, 12, 12, 13]).passed).toBe(false);
  });

  it("counts the Goethe total at A1–A2 and every module at 60% from B1", () => {
    expect(scoreExam(goetheA2, [25, 25, 10, 0])).toMatchObject({ score: 60, passed: true });
    expect(scoreExam(goetheB2, [25, 25, 14, 20])).toMatchObject({ score: 84, passed: false, weak: ["Schreiben"] });
    expect(scoreExam(goetheB2, [15, 15, 15, 15]).passed).toBe(true);
  });

  it("keeps a failed mock as a score, so the next level stays locked", () => {
    const fail = recordExam(undefined, scoreExam(delf, [25, 25, 25, 2]), 9);
    expect(fail).toMatchObject({ score: 77, doneAt: null });
    const fr = track("fr");
    const p: LanguageProgress = Object.fromEntries(fr.modules.filter((m) => m.level === "A1" && m.kind !== "exam").map((m) => [m.id, done()]));
    p["FR-EXAM-A1"] = recordExam(undefined, scoreExam(findModule(syllabus, "FR-EXAM-A1")!.exam!, [25, 25, 25, 2]), 9);
    expect(trackStatuses(fr, p).get("FR-A2-09")).toBe("locked");
    expect(trackSummary(fr, p).reached).toBeNull();
  });

  it("scores the same way in the CLI the skills use", () => {
    for (const parts of [[15, 15, 15, 5], [25, 25, 20, 4], [10, 10, 10, 10]]) expect(cliScoreExam(delf, parts)).toEqual(scoreExam(delf, parts));
    for (const parts of [[25, 25, 14, 20], [15, 15, 15, 15]]) expect(cliScoreExam(goetheB2, parts)).toEqual(scoreExam(goetheB2, parts));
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
    // FR-A1-41 was added between 01 and 02: it is next, and the started 02 stays open.
    expect([s.get("FR-A1-01"), s.get("FR-A1-41"), s.get("FR-A1-02"), s.get("FR-A1-03"), s.get("FR-A1-05")]).toEqual(["completed", "available", "in-progress", "locked", "completed"]);
    expect(trackStatuses(fr, {}).get("FR-A1-01")).toBe("available");
  });

  it("summarises a track: counts, current item, bars, and the level its exam confirmed", () => {
    const fr = track("fr");
    const p: LanguageProgress = {};
    for (const m of fr.modules) if (m.level === "A1" && m.kind !== "exam") p[m.id] = m.kind === "audit" ? recordAudit(undefined, 90, 2) : done(1);
    let s = trackSummary(fr, p);
    // Every A1 module done, but A1 isn't confirmed until the mock passes.
    expect(s).toMatchObject({ done: 20, total: 142, reached: null, lastScore: { id: "FR-AUDIT-6", score: 90, passed: true } });
    expect(s.current?.id).toBe("FR-EXAM-A1");
    expect(s.bars[0]).toEqual({ label: "A1", done: 20, total: 20 });

    p["FR-EXAM-A1"] = recordExam(undefined, scoreExam(s.current!.exam!, [20, 18, 15, 16]), 3);
    s = trackSummary(fr, p);
    expect(s).toMatchObject({ reached: "A1", lastScore: { id: "FR-EXAM-A1", score: 69, passed: true } });
    expect(s.current?.id).toBe("FR-A2-09");
  });

  it("bars English by level, starting at the Foundation Check", () => {
    const s = trackSummary(track("en"), {});
    expect(s.bars.map((b) => b.label)).toEqual(["A1", "A2", "B1", "B2", "C1"]);
    expect(s.current?.id).toBe("EN-A1-90");
  });
});

describe("media and schedule", () => {
  const media = buildMedia(rawMedia);

  it("picks rungs that fit the module's level", () => {
    const picks = mediaFor(findModule(syllabus, "FR-A1-03")!, media);
    expect(picks.length).toBe(2);
    for (const p of picks) expect(p.levels).toContain("A1");
    expect(mediaFor(findModule(syllabus, "EN-B2-01")!, media).every((x) => x.levels.includes("B2"))).toBe(true);
    expect(mediaFor(findModule(syllabus, "EN-C1-01")!, media).every((x) => x.levels.includes("C1"))).toBe(true);
  });

  it("counts weeks from the start date and plans a deload every eighth week", () => {
    const start = Date.parse("2026-12-07T00:00:00Z");
    expect(weekOf("2026-12-07", start - 1)).toBe(0);
    expect(weekOf("2026-12-07", start)).toBe(1);
    expect(weekOf("2026-12-07", start + 7 * 86_400_000)).toBe(2);
    expect([nextDeload(0), nextDeload(3), nextDeload(8), nextDeload(9)]).toEqual([8, 8, 8, 16]);
  });
});

describe("module places", () => {
  const raw = (items: unknown[]) => ({
    started: "2026-12-07",
    tracks: ["en", "fr", "de", "es", "pt"].map((id) => ({
      id,
      title: id,
      subtitle: "x",
      span: "x",
      exam: { family: "xx", skills: [{ id: "CO", label: "CO" }, { id: "PO", label: "PO" }] },
      groups: [{ title: "g", items: id === "fr" ? items : [{ id: `${id.toUpperCase()}-A1-01`, title: "One", skills: ["CO"], canDo: "I can do one thing." }] }],
    })),
  });
  const mod = (id: string) => ({ id, title: "Title", skills: ["CO"], canDo: "I can do the thing." });

  it("numbers modules by position within the level, so a later id can sit early", () => {
    const fr = buildSyllabus(raw([mod("FR-A1-01"), mod("FR-A1-41"), mod("FR-A1-02"), { id: "FR-AUDIT-6", audit: true }, mod("FR-A2-09")])).tracks.find((t) => t.id === "fr")!;
    expect(fr.modules.map(moduleCode)).toEqual(["A1·01", "A1·02", "A1·03", "✓1", "A2·01"]);
    expect(fr.modules.find((m) => m.id === "FR-A1-41")!.place).toBe(2);
  });

  it("refuses a module whose level goes backwards", () => {
    expect(() => buildSyllabus(raw([mod("FR-A2-09"), mod("FR-A1-41")]))).toThrow(/FR-A1-41 \(A1\) comes after FR-A2-09/);
  });
});
