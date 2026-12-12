// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { blankAttempt, type Paper, type SectionResult } from "@/core/assess";
import { AUDIT_PAPER, EXAM_PAPER } from "@/core/assess.fixture";
import { buildSyllabus } from "@/core/languages";
import { clearLanguageProgress, completeModule, readLanguageProgress, saveAudit, setLanguagesTransport } from "@/lib/languageProgress";
import { AssessPanel, type AttemptView } from "./AssessPanel";

const refresh = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh }) }));

const syllabus = buildSyllabus({
  started: "2026-12-07",
  tracks: ["en", "de", "fr", "es", "pt"].map((id) => {
    const T = id.toUpperCase();
    return {
      id,
      title: id,
      subtitle: "x",
      span: "x",
      exam: { family: "Test exam", skills: ["CO", "CE", "PE", "PO"].map((s) => ({ id: s, label: `${s} label` })) },
      groups: [
        {
          title: "g",
          items: [
            { id: `${T}-A1-01`, title: "Sounds", skills: ["CO"], canDo: "I can do the thing." },
            { id: `${T}-AUDIT-1`, audit: true },
            { id: `${T}-EXAM-A1`, exam: { title: "DELF A1 Mock Exam", parts: ["CO", "CE", "PE", "PO"], pass: 50, partMin: 5, certifies: "A1" } },
          ],
        },
      ],
    };
  }),
});
const track = syllabus.tracks.find((t) => t.id === "fr")!;
const auditModule = track.modules.find((m) => m.id === "FR-AUDIT-1")!;
const examModule = track.modules.find((m) => m.id === "FR-EXAM-A1")!;

/** The page's view of an attempt, with plain text standing in for rendered markdown. */
function view(paper: Paper, over: Partial<AttemptView> = {}): AttemptView {
  const shown = (i: number) => over.results?.[i] != null || over.revealed?.[i] === true;
  return {
    id: 7,
    moduleId: "x",
    ...blankAttempt(paper),
    status: "open",
    score: null,
    createdAt: 1,
    finishedAt: null,
    title: paper.title,
    sections: paper.sections.map((s, i) => ({
      ...s,
      instructions: <p>{s.instructions}</p>,
      texts: s.texts.map((x) => ({ label: x.label, body: <p>{x.body}</p> })),
      items: s.items.map((it) => ({ ...it, prompt: <p>{it.prompt}</p>, key: shown(i) ? <p>{it.key}</p> : null, answer: shown(i) ? it.answer : null })),
    })),
    ...over,
  };
}

const reply = (body: unknown, status = 200) => Promise.resolve(new Response(JSON.stringify(body), { status }));
const ok = (progress: unknown = null) => reply({ attempt: { results: [] }, progress });
const base = { track, claude: true, database: true, failed: false };
const bodyOf = (fetch: ReturnType<typeof vi.fn>, n: number) => JSON.parse(fetch.mock.calls[n]![1].body);

beforeEach(() => {
  localStorage.clear();
  setLanguagesTransport(null);
  clearLanguageProgress();
  refresh.mockClear();
  // The path is sequential: the checkpoint opens after the module, the mock after the checkpoint.
  completeModule("FR-A1-01", true, 1);
  saveAudit("FR-AUDIT-1", 90, 2);
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("AssessPanel", () => {
  it("asks Claude to set the paper and re-renders the page", async () => {
    const fetch = vi.fn().mockReturnValueOnce(ok());
    vi.stubGlobal("fetch", fetch);
    render(<AssessPanel {...base} module={auditModule} attempt={null} />);
    expect(screen.getByText(/Claude sets 10 tasks/)).toBeTruthy();
    await userEvent.click(screen.getByRole("button", { name: "Set the paper" }));
    expect(bodyOf(fetch, 0)).toEqual({ action: "start", module: "FR-AUDIT-1" });
    expect(refresh).toHaveBeenCalled();
  });

  it("offers a full-length checkbox for exams, not checkpoints, and sends it only when checked", async () => {
    const fetch = vi.fn().mockReturnValue(ok());
    vi.stubGlobal("fetch", fetch);
    completeModule("FR-AUDIT-1", true, 2);
    render(<AssessPanel {...base} module={examModule} attempt={null} />);
    expect(screen.queryByLabelText(/Full-length/)).toBeTruthy();
    await userEvent.click(screen.getByRole("button", { name: "Set the paper" }));
    expect(bodyOf(fetch, 0)).toEqual({ action: "start", module: "FR-EXAM-A1" });

    cleanup();
    render(<AssessPanel {...base} module={examModule} attempt={null} />);
    await userEvent.click(screen.getByLabelText(/Full-length/));
    await userEvent.click(screen.getByRole("button", { name: "Set the paper" }));
    expect(bodyOf(fetch, 1)).toEqual({ action: "start", module: "FR-EXAM-A1", full: true });

    cleanup();
    render(<AssessPanel {...base} module={auditModule} attempt={null} />);
    expect(screen.queryByLabelText(/Full-length/)).toBeNull();
  });

  it("says why it can't set one, and shows Claude's own error", async () => {
    render(<AssessPanel {...base} claude={false} module={auditModule} attempt={null} />);
    expect(screen.getByText(/ANTHROPIC_API_KEY/)).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Set the paper" })).toBeNull();
    cleanup();
    render(<AssessPanel {...base} database={false} module={auditModule} attempt={null} />);
    expect(screen.getByText(/No database/)).toBeTruthy();
    cleanup();
    vi.stubGlobal("fetch", vi.fn().mockReturnValueOnce(reply({ message: "Claude is rate-limiting right now." }, 429)));
    render(<AssessPanel {...base} module={auditModule} attempt={null} />);
    await userEvent.click(screen.getByRole("button", { name: "Set the paper" }));
    expect((await screen.findByRole("alert")).textContent).toContain("rate-limiting");
  });

  it("takes a checkpoint: answers are saved as you type, handed in, and the score lands in progress", async () => {
    const fetch = vi.fn().mockImplementation((_url: string, init: { body: string }) => {
      const b = JSON.parse(init.body);
      return b.action === "submit" ? ok({ steps: 0, doneAt: 5, score: 80, at: 9e12 }) : ok();
    });
    vi.stubGlobal("fetch", fetch);
    render(<AssessPanel {...base} module={auditModule} attempt={view(AUDIT_PAPER)} />);

    expect(screen.getByText("The transcript opens after this part is marked.")).toBeTruthy();
    await userEvent.type(screen.getByRole("textbox", { name: "Question 1" }), "être");
    await userEvent.click(screen.getByRole("radio", { name: "deux" }));
    await waitFor(() => expect(fetch.mock.calls.some((c) => JSON.parse(c[1].body).action === "save")).toBe(true), { timeout: 2000 });
    const save = fetch.mock.calls.map((c) => JSON.parse(c[1].body)).find((b) => b.action === "save");
    expect(save.answers[0].slice(0, 7)).toEqual(["être", "", "", "", "", "", "1"]);
    expect(await screen.findByText("Draft saved")).toBeTruthy();

    expect(screen.getByText(/8 answers are still empty/)).toBeTruthy();
    await userEvent.click(screen.getByRole("button", { name: "Hand in the checkpoint" }));
    const submit = fetch.mock.calls.map((c) => JSON.parse(c[1].body)).find((b) => b.action === "submit");
    expect(submit).toMatchObject({ module: "FR-AUDIT-1", id: 7, section: 0 });
    expect(submit.answers[0]).toBe("être");
    await waitFor(() => expect(readLanguageProgress()["FR-AUDIT-1"]?.score).toBe(80));
    expect(refresh).toHaveBeenCalled();
  });

  it("plays a recording at most as often as the exam allows, and counts words against the task", async () => {
    const speak = vi.fn((u: { onend?: () => void }) => u.onend?.());
    vi.stubGlobal("speechSynthesis", { speak, cancel: vi.fn(), getVoices: () => [] });
    vi.stubGlobal(
      "SpeechSynthesisUtterance",
      class {
        onend?: () => void;
        constructor(public text: string) {}
      },
    );
    vi.stubGlobal(
      "fetch",
      // The attempt route is stubbed ok(); text-to-speech 404s, so playback falls back to speechSynthesis.
      vi.fn().mockImplementation((url: string) => (String(url).includes("/tts") ? reply({}, 404) : ok())),
    );
    render(<AssessPanel {...base} module={examModule} attempt={view(EXAM_PAPER)} />);

    const play = screen.getByRole("button", { name: "Play" });
    expect(screen.getByText("2 of 2 plays left")).toBeTruthy();
    await userEvent.click(play);
    await waitFor(() => expect(speak).toHaveBeenCalledTimes(1));
    expect(screen.getByText("1 of 2 plays left")).toBeTruthy();
    await userEvent.click(play);
    await waitFor(() => expect(screen.getByText("Played as often as the exam allows")).toBeTruthy());
    expect((play as HTMLButtonElement).disabled).toBe(true);
    expect(screen.queryByText(/Le train part/)).toBeNull();

    const nav = screen.getByRole("navigation", { name: "Parts of the paper" });
    await userEvent.click(within(nav).getByRole("button", { name: /PE/ }));
    await userEvent.type(screen.getByRole("textbox", { name: "Write 40-50 words" }), "Cher Paul, merci !");
    expect(screen.getByText("3 words").parentElement?.textContent).toBe("3 words · the task asks for 40–50 · under the range");

    await userEvent.click(within(nav).getByRole("button", { name: /PO/ }));
    expect(screen.getByText(/pronunciation itself isn't graded/)).toBeTruthy();
  });

  it("offers self-marking when Claude can't mark, and asks for the key first", async () => {
    const fetch = vi
      .fn()
      .mockReturnValueOnce(reply({ message: "Couldn't reach Claude for the marking." }, 504))
      .mockReturnValue(ok());
    vi.stubGlobal("fetch", fetch);
    render(<AssessPanel {...base} module={examModule} attempt={view(EXAM_PAPER)} />);
    await userEvent.click(screen.getByRole("button", { name: "Hand in this part" }));
    expect((await screen.findByRole("alert")).textContent).toContain("Couldn't reach Claude");
    await userEvent.click(screen.getByRole("button", { name: "Show the key and mark it myself" }));
    expect(bodyOf(fetch, 1)).toMatchObject({ action: "reveal", section: 0 });
  });

  it("marks a revealed part with the learner's own points, checked before sending", async () => {
    const fetch = vi.fn().mockImplementation(() => ok());
    vi.stubGlobal("fetch", fetch);
    const attempt = view(EXAM_PAPER, { revealed: [true, false, false, false], answers: [["0", "1", "neuf"], ["", ""], [""], [""]] });
    render(<AssessPanel {...base} module={examModule} attempt={attempt} />);
    expect(screen.getByText("Key 3")).toBeTruthy();
    const mark = screen.getByRole("textbox", { name: "Your points, out of 1" });
    await userEvent.type(mark, "2");
    await userEvent.click(screen.getByRole("button", { name: "Save my marks" }));
    expect((await screen.findByRole("alert")).textContent).toContain("from 0 to 1");
    await userEvent.clear(mark);
    await userEvent.type(mark, "0.5");
    await userEvent.click(screen.getByRole("button", { name: "Save my marks" }));
    expect(bodyOf(fetch, 0)).toMatchObject({ action: "submit", section: 0, marks: [0.5] });
  });

  it("shows a finished mock's verdict, part by part, with the transcript open", () => {
    const r = (score: number, max: number, items: SectionResult["items"] = []): SectionResult => ({ items, score, max, graded: "claude", at: 1 });
    const results = [
      r(3, 3, [
        { score: 1, feedback: "", criteria: [] },
        { score: 1, feedback: "", criteria: [] },
        { score: 1, feedback: "Bien.", criteria: [] },
      ]),
      r(2, 2),
      r(10, 10),
      r(1, 10),
    ];
    render(<AssessPanel {...base} module={examModule} attempt={view(EXAM_PAPER, { status: "done", score: 78, results, answers: [["0", "2", "neuf"], ["", ""], [""], [""]] })} />);
    const summary = screen.getByRole("region", { name: "Result" });
    expect(summary.textContent).toContain("78/100");
    expect(summary.textContent).toContain("Not passed");
    expect(summary.textContent).toContain("Below the floor in PO label.");
    expect(screen.getByText("Transcript")).toBeTruthy();
    expect(screen.getByText("Bien.")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Take a new paper" })).toBeTruthy();
  });
});
