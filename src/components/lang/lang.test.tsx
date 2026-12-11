// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { AnchorHTMLAttributes } from "react";
import { buildSyllabus, findModule } from "@/core/languages";
import { clearLanguageProgress, readLanguageProgress, setLanguagesTransport } from "@/lib/languageProgress";
import { ModulePanel } from "./ModulePanel";
import { LangBlocks } from "./LangCard";
import { LocaleProvider } from "@/i18n/client";
import { en } from "@/i18n/en";

vi.mock("next/link", () => ({
  default: ({ href, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => <a href={href} {...rest} />,
}));

const skills = [
  { id: "CO", label: "Compréhension de l'oral" },
  { id: "CE", label: "Compréhension des écrits" },
  { id: "PE", label: "Production écrite" },
  { id: "PO", label: "Production orale" },
];
const mod = (id: string, title: string) => ({ id, title, skills: ["CO"], canDo: "I can do the thing." });
const syllabus = buildSyllabus({
  started: "2026-12-07",
  tracks: [
    { id: "en", title: "English", subtitle: "x", span: "x", exam: { family: "Test exam", skills }, groups: [{ title: "g", items: [mod("EN-C1-01", "one")] }] },
    { id: "de", title: "Deutsch", subtitle: "x", span: "x", exam: { family: "Test exam", skills }, groups: [{ title: "g", items: [mod("DE-A1-01", "one")] }] },
    { id: "es", title: "Español", subtitle: "x", span: "x", exam: { family: "Test exam", skills }, groups: [{ title: "g", items: [mod("ES-A1-01", "one")] }] },
    { id: "pt", title: "Português", subtitle: "x", span: "x", exam: { family: "Test exam", skills }, groups: [{ title: "g", items: [mod("PT-A1-01", "one")] }] },
    {
      id: "fr",
      title: "Français",
      subtitle: "A1 → C1",
      span: "A1 → C1",
      exam: { family: "DELF / DALF", skills },
      groups: [
        {
          title: "DELF A1",
          items: [
            mod("FR-A1-01", "Sounds and spelling"),
            mod("FR-A1-02", "Être and nations"),
            { id: "FR-AUDIT-1", audit: true },
            { id: "FR-EXAM-A1", exam: { title: "DELF A1 Mock Exam", parts: ["CO", "CE", "PE", "PO"], pass: 50, partMin: 5, certifies: "A1" } },
          ],
        },
      ],
    },
  ],
});
const track = syllabus.tracks.find((t) => t.id === "fr")!;
const mod_ = (id: string) => findModule(syllabus, id)!;

beforeEach(() => {
  localStorage.clear();
  setLanguagesTransport(null);
  clearLanguageProgress();
});
afterEach(cleanup);

describe("ModulePanel", () => {
  it("ticks a step and completes the module, which unlocks the next one", async () => {
    render(<ModulePanel module={mod_("FR-A1-01")} track={track} />);
    expect(screen.getByText("Up next")).toBeTruthy();

    await userEvent.click(screen.getByRole("checkbox", { name: /lesson/i }));
    expect(readLanguageProgress()["FR-A1-01"]?.steps).toBe(1);
    expect(screen.getByText("In progress")).toBeTruthy();

    await userEvent.click(screen.getByRole("button", { name: "Mark the module complete" }));
    expect(readLanguageProgress()["FR-A1-01"]?.doneAt).not.toBeNull();
    expect(screen.getByRole("button", { name: "Reopen the module" })).toBeTruthy();

    cleanup();
    render(<ModulePanel module={mod_("FR-A1-02")} track={track} />);
    expect(screen.getByRole("checkbox", { name: /lesson/i }).matches(":disabled")).toBe(false);
  });

  it("keeps a locked module read-only and points at the current one", () => {
    render(<ModulePanel module={mod_("FR-A1-02")} track={track} />);
    expect(screen.getByText("Locked")).toBeTruthy();
    expect(screen.getByRole("checkbox", { name: /lesson/i }).matches(":disabled")).toBe(true);
    expect((screen.getByRole("button", { name: "Mark the module complete" }) as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getByRole("link", { name: "A1·01" }).getAttribute("href")).toBe("/lang/fr/fr-a1-01");
  });

  it("keeps the checkpoint form disabled until its modules are done", () => {
    render(<ModulePanel module={mod_("FR-AUDIT-1")} track={track} />);
    // Locked until both modules are done.
    expect((screen.getByLabelText("Score, %") as HTMLInputElement).disabled).toBe(true);
  });
});

describe("Checkpoint form", () => {
  it("rejects a bad score with an announced error and records a good one", async () => {
    const { completeModule } = await import("@/lib/languageProgress");
    completeModule("FR-A1-01", true);
    completeModule("FR-A1-02", true);
    render(<ModulePanel module={mod_("FR-AUDIT-1")} track={track} />);

    const input = screen.getByLabelText("Score, %");
    await userEvent.type(input, "140");
    await userEvent.click(screen.getByRole("button", { name: "Save the score" }));
    expect(screen.getByRole("alert").textContent).toMatch(/0 to 100/);
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(readLanguageProgress()["FR-AUDIT-1"]).toBeUndefined();

    await userEvent.clear(input);
    await userEvent.type(input, "85");
    await userEvent.click(screen.getByRole("button", { name: "Save the score" }));
    expect(screen.queryByRole("alert")).toBeNull();
    expect(readLanguageProgress()["FR-AUDIT-1"]).toMatchObject({ score: 85 });
    expect(screen.getByText(/strong pass/)).toBeTruthy();
  });
});

describe("Mock exam form", () => {
  it("scores the parts by the DELF rule and keeps the level open only on a pass", async () => {
    const { completeModule, saveAudit } = await import("@/lib/languageProgress");
    completeModule("FR-A1-01", true);
    completeModule("FR-A1-02", true);
    saveAudit("FR-AUDIT-1", 80);
    render(<ModulePanel module={mod_("FR-EXAM-A1")} track={track} />);
    expect(screen.getByText(/50\/100 overall and at least 5\/25 in every part/)).toBeTruthy();

    const fill = async (scores: number[]) => {
      for (const [i, label] of ["Compréhension de l'oral", "Compréhension des écrits", "Production écrite", "Production orale"].entries()) {
        await userEvent.type(screen.getByLabelText(`${label}, out of 25`), String(scores[i]));
      }
      await userEvent.click(screen.getByRole("button", { name: "Save the result" }));
    };

    await fill([25, 25, 20, 3]);
    expect(readLanguageProgress()["FR-EXAM-A1"]).toMatchObject({ score: 73, doneAt: null });
    expect(screen.getByText(/not passed/).textContent).toMatch(/Production orale/);

    await fill([15, 15, 12, 10]);
    expect(readLanguageProgress()["FR-EXAM-A1"]?.doneAt).not.toBeNull();
    expect(screen.getByText(/passed, A1 confirmed/)).toBeTruthy();
  });

  it("asks for every part before saving", async () => {
    const { completeModule, saveAudit } = await import("@/lib/languageProgress");
    completeModule("FR-A1-01", true);
    completeModule("FR-A1-02", true);
    saveAudit("FR-AUDIT-1", 80);
    render(<ModulePanel module={mod_("FR-EXAM-A1")} track={track} />);
    await userEvent.type(screen.getByLabelText("Compréhension de l'oral, out of 25"), "30");
    await userEvent.click(screen.getByRole("button", { name: "Save the result" }));
    expect(screen.getByRole("alert").textContent).toMatch(/0 to 25/);
    expect(readLanguageProgress()["FR-EXAM-A1"]).toBeUndefined();
  });
});

describe("LangBlocks", () => {
  it("renders the B2 → C1+ ladder for an upgrade card", () => {
    render(
      <LangBlocks
        domain="en"
        t={en}
        lang={{ cefrLevel: "C1", moduleId: "EN-C1-01", cardType: "en-upgrade", etymologyBridge: null, phoneticsHint: null, say: null, upgrade: { b2: "I fixed it.", c1: "I traced it to the cache.", context: "Incident review" } }}
      />,
    );
    const steps = screen.getByRole("list", { name: "From B2 to C1+" });
    expect(steps.textContent).toMatch(/I fixed it\..*I traced it to the cache\..*Incident review/);
  });

  it("warns on a false friend and shows only the bridge rows that exist", () => {
    render(
      <LangBlocks
        domain="fr"
        t={en}
        lang={{ cefrLevel: "A2", moduleId: "FR-A1-02", cardType: "false-friend", etymologyBridge: { root: "Latin librarius", es_pt: "librería / livraria" }, phoneticsHint: "[li.bʁɛʁ]", say: null, upgrade: null }}
      />,
    );
    expect(screen.getByRole("note").textContent).toMatch(/False friend/);
    expect(screen.getAllByRole("term")).toHaveLength(2);
    expect(screen.getByText("[li.bʁɛʁ]", { exact: false })).toBeTruthy();
  });
});

describe("in Russian", () => {
  it("labels the exam form and its errors in the interface language", async () => {
    const { completeModule, saveAudit } = await import("@/lib/languageProgress");
    completeModule("FR-A1-01", true);
    completeModule("FR-A1-02", true);
    saveAudit("FR-AUDIT-1", 80);
    render(
      <LocaleProvider locale="ru">
        <ModulePanel module={mod_("FR-EXAM-A1")} track={track} />
      </LocaleProvider>,
    );
    expect(screen.getByRole("heading", { name: "Пробный экзамен" })).toBeTruthy();
    expect(screen.getByText(/не меньше 5\/25 в каждой части/)).toBeTruthy();
    await userEvent.click(screen.getByRole("button", { name: "Сохранить результат" }));
    expect(screen.getByRole("alert").textContent).toMatch(/от 0 до 25/);
  });
});
