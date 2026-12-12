import { describe, expect, it } from "vitest";
import {
  AttemptRequest,
  attemptScore,
  auditBand,
  blankAttempt,
  countWords,
  coverageDigest,
  fitDraft,
  gradeBody,
  normalizeGrade,
  paperBody,
  paperProblems,
  parseGrades,
  parsePaper,
  partBrief,
  publicAttempt,
  sectionResult,
  selfGrades,
  specFor,
  wordStatus,
  type Attempt,
  type SectionResult,
} from "./assess";
import { AUDIT_PAPER, EXAM_PAPER, choice, short, write } from "./assess.fixture";
import type { Exam, LangModule } from "./languages";

const FR_EXAM: Exam = { title: "DELF A1 Mock Exam", parts: ["CO", "CE", "PE", "PO"], partMax: 25, pass: 50, partMin: 5, certifies: "A1", final: false };
const exam: Pick<LangModule, "id" | "track" | "kind" | "level" | "title" | "exam" | "place"> = {
  id: "FR-EXAM-A1",
  track: "fr",
  kind: "exam",
  level: "A1",
  title: "DELF A1 Mock Exam",
  exam: FR_EXAM,
  place: 0,
};
const audit: Pick<LangModule, "id" | "track" | "kind" | "level" | "title" | "exam" | "place"> = {
  id: "FR-AUDIT-1",
  track: "fr",
  kind: "audit",
  level: "A1",
  title: "Checkpoint 1",
  exam: null,
  place: 1,
};
const claudeSays = (json: unknown, stop = "end_turn") => ({ stop_reason: stop, content: [{ type: "text", text: JSON.stringify(json) }] });
const result = (score: number, max: number): SectionResult => ({ items: [], score, max, graded: "claude", at: 1 });

describe("paperProblems", () => {
  it("accepts the fixtures against their specs", () => {
    expect(paperProblems(AUDIT_PAPER, specFor(audit))).toEqual([]);
    expect(paperProblems(EXAM_PAPER, specFor(exam))).toEqual([]);
  });

  it("names every way a paper can miss the format", () => {
    const bad = {
      title: "x",
      sections: [
        { ...EXAM_PAPER.sections[0]!, recordings: [], items: [{ ...choice(1), answer: 5 }, write(10, 5)] },
        { ...EXAM_PAPER.sections[2]!, part: "CE" },
      ],
    };
    const p = paperProblems(bad, specFor(exam));
    expect(p).toContain("expected 4 sections (CO, CE, PE, PO), got 2");
    expect(p).toContain("section 1: a listening part needs recordings");
    expect(p).toContain("section 1 item 1: the right option is out of range");
    expect(p).toContain('section 1 item 2: "write" doesn\'t belong in a listening part');
    expect(p).toContain("section 1 item 2: a writing task needs a word range");
    expect(p).toContain('section 2 item 1: "write" doesn\'t belong in a reading part');
  });

  it("holds a checkpoint to ten one-point tasks", () => {
    const nine = { ...AUDIT_PAPER, sections: [{ ...AUDIT_PAPER.sections[0]!, items: [...AUDIT_PAPER.sections[0]!.items.slice(0, 8), short(9, 2)] }] };
    expect(paperProblems(nine, specFor(audit))).toEqual(["section 1 item 9: checkpoint tasks are worth 1 point", "a checkpoint has 10 tasks, got 9"]);
  });
});

describe("word count", () => {
  it("counts words the way the exams do: elisions and numbers count, dashes and punctuation don't", () => {
    expect(countWords("")).toBe(0);
    expect(countWords("  Bonjour,   je m'appelle Anna - j'ai 25 ans !  ")).toBe(7);
    expect(countWords("Straße über\nÄpfel")).toBe(3);
  });
  it("places a count against the task's range", () => {
    expect([wordStatus(39, 40, 50), wordStatus(40, 40, 50), wordStatus(50, 40, 50), wordStatus(51, 40, 50)]).toEqual(["under", "within", "within", "over"]);
  });
});

describe("marking", () => {
  it("follows the criteria when there are some, in half points inside the item", () => {
    const it = write(40, 50, 10);
    const g = normalizeGrade(it, {
      score: 9,
      feedback: " ok ",
      criteria: [
        { name: "A", score: 3, max: 5, note: "" },
        { name: "B", score: 9, max: 5, note: "" },
      ],
    });
    expect(g.criteria[1]!.score).toBe(5);
    expect(g.score).toBe(8);
    expect(g.feedback).toBe("ok");
    expect(normalizeGrade(short(1), { score: 0.74, feedback: "", criteria: [] }).score).toBe(0.5);
    expect(normalizeGrade(short(1), { score: 4, feedback: "", criteria: [] }).score).toBe(1);
    expect(normalizeGrade(short(1), { score: -1, feedback: "", criteria: [] }).score).toBe(0);
  });

  it("marks choices itself and gives an empty answer 0 whatever Claude said", () => {
    const s = EXAM_PAPER.sections[0]!;
    const r = sectionResult(s, ["0", "1", ""], [{ score: 1, feedback: "fine", criteria: [] }], "claude", 5);
    expect(r.items.map((g) => g.score)).toEqual([1, 0, 0]);
    expect(r).toMatchObject({ score: 1, max: 3, graded: "claude", at: 5 });
    expect(sectionResult(s, ["0", "2", "neuf"], selfGrades([0.5]), "self", 5).score).toBe(2.5);
  });

  it("scores a checkpoint in % and bands it", () => {
    expect(attemptScore(audit, [result(7.5, 10)])).toEqual({ score: 75, verdict: null });
    expect([auditBand(80), auditBand(79), auditBand(60), auditBand(59)]).toEqual(["strong", "repair", "repair", "failed"]);
    expect(attemptScore(audit, [null])).toBeNull();
  });

  it("scores a mock by the exam's own rule: the total and every part's floor", () => {
    const parts = (xs: [number, number][]) => xs.map(([s, m]) => result(s, m));
    expect(
      attemptScore(
        exam,
        parts([
          [3, 3],
          [2, 2],
          [10, 10],
          [1, 10],
        ]),
      ),
    ).toEqual({ score: 78, verdict: { score: 78, passed: false, weak: ["PO"] } });
    expect(
      attemptScore(
        exam,
        parts([
          [2, 3],
          [1, 2],
          [5, 10],
          [5, 10],
        ]),
      )?.verdict,
    ).toEqual({ score: 56, passed: true, weak: [] });
    expect(
      attemptScore(
        exam,
        parts([
          [2, 3],
          [1, 2],
          [5, 10],
        ]),
      ),
    ).toBeNull();
  });
});

describe("attempts", () => {
  const a: Attempt = { id: 1, moduleId: "FR-EXAM-A1", paper: EXAM_PAPER, ...blankAttempt(EXAM_PAPER), status: "open", score: null, createdAt: 1, finishedAt: null };

  it("starts blank in the paper's shape", () => {
    expect(a.answers).toEqual([["", "", ""], ["", ""], [""], [""]]);
    expect(a.plays).toEqual([[0], [], [], []]);
  });

  it("fits a saved draft to the paper and keeps plays inside what the recording allows", () => {
    const d = fitDraft(EXAM_PAPER, [["a", "b", "c", "extra"], ["x"]], [[7], [1]]);
    expect(d.answers).toEqual([["a", "b", "c"], ["x", ""], [""], [""]]);
    expect(d.plays).toEqual([[2], [], [], []]);
  });

  it("sends no key or right option to the browser until a part is marked or revealed", () => {
    const shown = publicAttempt({ ...a, revealed: [false, true, false, false], results: [null, null, result(10, 10), null] });
    const keys = shown.paper.sections.map((s) => s.items.map((i) => i.key));
    expect(keys[0]).toEqual([null, null, null]);
    expect(keys[1]).toEqual(["Option 2", "Key 2"]);
    expect(keys[2]).toEqual(["A model text."]);
    expect(shown.paper.sections[0]!.items[0]!.answer).toBeNull();
    // The recording stays: the browser reads it aloud.
    expect(shown.paper.sections[0]!.recordings[0]!.lines[0]!.text).toContain("neuf heures");
    expect(shown.paper.sections.map((s) => s.open)).toEqual([true, true, false, true]);
  });

  it("accepts only well-formed requests for checkpoints and exams", () => {
    expect(AttemptRequest.safeParse({ action: "start", module: "FR-AUDIT-1" }).success).toBe(true);
    expect(AttemptRequest.safeParse({ action: "start", module: "FR-A1-01" }).success).toBe(false);
    expect(AttemptRequest.safeParse({ action: "submit", module: "DE-EXAM-B1", id: 3, section: 0, answers: ["x"], marks: [1] }).success).toBe(true);
    expect(AttemptRequest.safeParse({ action: "save", module: "EN-EXAM-2", id: 3, answers: [["x"]], plays: [[3]] }).success).toBe(false);
  });
});

describe("what Claude gets", () => {
  it("asks for the exam's parts in order, in the official format, from the covered modules", () => {
    const body = paperBody({ module: exam, family: "DELF / DALF", covered: "### FR-A1-01 · Sounds" });
    const text = body.messages[0]!.content;
    expect(text).toMatch(/1\. part "CO": DELF A1 CO[\s\S]*4\. part "PO": DELF A1 PO/);
    expect(text).toContain("Explanation language for instructions and prompts: Russian.");
    expect(text).toContain("FR-A1-01 · Sounds");
    expect(body.output_config.format.type).toBe("json_schema");
  });

  it("sets a checkpoint as ten tasks, with the B2-stage list for the first English one", () => {
    const fr = paperBody({ module: audit, family: "DELF / DALF", covered: "" }).messages[0]!.content;
    expect(fr).toContain("exactly 10 items");
    expect(fr).toContain("false-friend");
    const en = paperBody({ module: { ...audit, id: "EN-AUDIT-1", track: "en", level: "B2" }, family: "Cambridge", covered: "" }).messages[0]!.content;
    expect(en).toContain("key word transformations");
  });

  it("picks the format by track, level and id", () => {
    expect(partBrief({ id: "DE-EXAM-B1", track: "de", level: "B1", exam: FR_EXAM }, "Schreiben")).toContain("about 80 words");
    expect(partBrief({ id: "EN-EXAM-B2", track: "en", level: "B2", exam: { ...FR_EXAM, certifies: "B2" } }, "Writing")).toContain("140-190");
    expect(partBrief({ id: "EN-EXAM-1", track: "en", level: "C1", exam: { ...FR_EXAM, certifies: null } }, "Writing")).toContain("220-260");
    expect(partBrief({ id: "EN-EXAM-2", track: "en", level: "C1", exam: { ...FR_EXAM, certifies: null } }, "Writing")).toContain("Part 1");
  });

  it("asks for every part at its real official size in full mode, EN only", () => {
    const en = { id: "EN-EXAM-1", track: "en" as const, level: "C1" as const, exam: { ...FR_EXAM, certifies: null } };
    expect(partBrief(en, "Use of English", true)).toContain("30 items in total");
    expect(partBrief(en, "Reading", true)).toContain("26 items in total");
    // A part with no full-length override falls back to the short brief.
    expect(partBrief(en, "Writing", true)).toBe(partBrief(en, "Writing", false));
    // IELTS, by exam id rather than track/level.
    const ielts = { id: "EN-EXAM-5", track: "en" as const, level: "C1" as const, exam: { ...FR_EXAM, certifies: null } };
    expect(partBrief(ielts, "Listening", true)).toContain("40 in total");
    expect(partBrief(ielts, "Listening", true)).not.toContain("shorter in a mock");
    // FR already matches the real DELF paper size, so full mode changes nothing.
    expect(partBrief({ id: "FR-EXAM-A1", track: "fr" as const, level: "A1" as const, exam: FR_EXAM }, "CO", true)).toBe(
      partBrief({ id: "FR-EXAM-A1", track: "fr" as const, level: "A1" as const, exam: FR_EXAM }, "CO", false),
    );
  });

  it("marks a full-length mock's title and raises the token budget, only for exams", () => {
    const full = paperBody({ module: exam, family: "DELF / DALF", covered: "" }, true);
    expect(full.messages[0]!.content).toContain("Full-length mock");
    expect(full.messages[0]!.content).toContain("(full length)");
    expect(full.max_tokens).toBe(64000);
    const short = paperBody({ module: exam, family: "DELF / DALF", covered: "" }, false);
    expect(short.messages[0]!.content).not.toContain("Full-length mock");
    expect(short.max_tokens).toBe(32000);
    // A checkpoint has no exam parts to scale up: full is a no-op.
    expect(paperBody({ module: audit, family: "DELF / DALF", covered: "" }, true).messages[0]!.content).toBe(
      paperBody({ module: audit, family: "DELF / DALF", covered: "" }, false).messages[0]!.content,
    );
  });

  it("sends only the open items to mark, with the word count and the transcript", () => {
    const body = gradeBody(exam, EXAM_PAPER.sections[0]!, ["0", "1", "neuf"]);
    const text = body.messages[0]!.content;
    expect(text).toContain("Mark these 1 items");
    expect(text).toContain("<learner_answer>neuf</learner_answer>");
    expect(text).toContain("Le train part à neuf heures.");
    const pe = gradeBody(exam, EXAM_PAPER.sections[2]!, ["un deux trois"]).messages[0]!.content;
    expect(pe).toContain('words="40-50" written="3"');
  });

  it("marks A1-B1 answers on the cheaper grader model, with no server-side fallback", () => {
    const body = gradeBody(exam, EXAM_PAPER.sections[0]!, ["0", "1", "neuf"]);
    expect(body.model).toBe("claude-haiku-5-5");
    expect(body).not.toHaveProperty("fallbacks");
  });

  it("marks B2 and C1 answers (longer, more subjective) on the stronger model, with its fallback", () => {
    const b2 = gradeBody({ ...exam, level: "B2" }, EXAM_PAPER.sections[0]!, ["0", "1", "neuf"]);
    expect(b2).toMatchObject({ model: "claude-sonnet-5-5", fallbacks: "default" });
    const c1 = gradeBody({ ...exam, level: "C1" }, EXAM_PAPER.sections[0]!, ["0", "1", "neuf"]);
    expect(c1.model).toBe("claude-sonnet-5-5");
    // Paper writing always stays on the strongest model, whatever the level.
    expect(paperBody({ module: exam, family: "DELF / DALF", covered: "" }).model).toBe("claude-opus-5-5");
  });

  it("keeps the covered material inside its budget, aims and cards first", () => {
    const mod = (i: number) => ({
      id: `FR-A1-0${i}`,
      title: `T${i}`,
      canDo: "I can.",
      skills: ["CO"],
      lesson: { goal: `goal ${i}`, body: "x".repeat(400) },
      cards: [{ prompt: `q${i}`, shortAnswer: `a${i}` }],
    });
    const d = coverageDigest([mod(1), mod(2), mod(3)], 1000);
    expect(d).toContain("goal 3");
    expect(d).toContain("q3 → a3");
    expect(d.match(/Lesson:/g)?.length).toBe(1);
  });
});

describe("parsing Claude's answers", () => {
  it("returns a paper that fits, and refuses one that doesn't", () => {
    expect(parsePaper(claudeSays(AUDIT_PAPER), specFor(audit))).toEqual(AUDIT_PAPER);
    expect(() => parsePaper(claudeSays(AUDIT_PAPER), specFor(exam))).toThrow(/didn't fit the format \(expected 4 sections/);
    expect(() => parsePaper(claudeSays(AUDIT_PAPER, "max_tokens"), specFor(audit))).toThrow(/cut off/);
  });

  it("drops a number Claude put in front of a prompt, since the app numbers items", () => {
    const numbered = { ...AUDIT_PAPER, sections: [{ ...AUDIT_PAPER.sections[0]!, items: AUDIT_PAPER.sections[0]!.items.map((it, i) => ({ ...it, prompt: `${i + 1}. ${it.prompt}` })) }] };
    const p = parsePaper(claudeSays(numbered), specFor(audit));
    expect(p.sections[0]!.items.map((it) => it.prompt)).toEqual(AUDIT_PAPER.sections[0]!.items.map((it) => it.prompt));
    expect(parsePaper(claudeSays({ ...EXAM_PAPER }), specFor(exam)).sections[1]!.items[0]!.prompt).toBe("Choose 1");
  });

  it("wants exactly one mark per open item", () => {
    const g = { score: 1, feedback: "ok", criteria: [] };
    expect(parseGrades(claudeSays({ items: [g, g] }), 2)).toHaveLength(2);
    expect(() => parseGrades(claudeSays({ items: [g] }), 2)).toThrow("Claude marked 1 answers instead of 2");
  });
});
