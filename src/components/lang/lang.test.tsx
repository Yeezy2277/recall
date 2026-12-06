// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { AnchorHTMLAttributes } from "react";
import { buildSyllabus, findModule } from "@/core/languages";
import { clearLanguageProgress, readLanguageProgress, setLanguagesTransport } from "@/lib/languageProgress";
import { ModulePanel } from "./ModulePanel";
import { LangBlocks } from "./LangCard";

vi.mock("next/link", () => ({
  default: ({ href, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => <a href={href} {...rest} />,
}));

const syllabus = buildSyllabus({
  started: "2026-12-07",
  tracks: [
    { id: "en", title: "English", subtitle: "x", span: "x", groups: [{ title: "g", items: [{ id: "EN-C1-01", title: "one" }] }] },
    { id: "de", title: "Deutsch", subtitle: "x", span: "x", groups: [{ title: "g", items: [{ id: "DE-A1-01", title: "one" }] }] },
    {
      id: "fr",
      title: "Français",
      subtitle: "A1 → C1",
      span: "A1 → C1",
      groups: [{ title: "A1", items: [{ id: "FR-A1-01", title: "Sounds and spelling" }, { id: "FR-A1-02", title: "Être and nations" }, { id: "FR-AUDIT-1", audit: true }] }],
    },
  ],
});
const track = syllabus.tracks.find((t) => t.id === "fr")!;
const mod = (id: string) => findModule(syllabus, id)!;

beforeEach(() => {
  localStorage.clear();
  setLanguagesTransport(null);
  clearLanguageProgress();
});
afterEach(cleanup);

describe("ModulePanel", () => {
  it("ticks a step and completes the module, which unlocks the next one", async () => {
    render(<ModulePanel module={mod("FR-A1-01")} track={track} />);
    expect(screen.getByText("Up next")).toBeTruthy();

    await userEvent.click(screen.getByRole("checkbox", { name: /lesson/i }));
    expect(readLanguageProgress()["FR-A1-01"]?.steps).toBe(1);
    expect(screen.getByText("In progress")).toBeTruthy();

    await userEvent.click(screen.getByRole("button", { name: "Mark the module complete" }));
    expect(readLanguageProgress()["FR-A1-01"]?.doneAt).not.toBeNull();
    expect(screen.getByRole("button", { name: "Reopen the module" })).toBeTruthy();

    cleanup();
    render(<ModulePanel module={mod("FR-A1-02")} track={track} />);
    expect(screen.getByRole("checkbox", { name: /lesson/i }).matches(":disabled")).toBe(false);
  });

  it("keeps a locked module read-only and points at the current one", () => {
    render(<ModulePanel module={mod("FR-A1-02")} track={track} />);
    expect(screen.getByText("Locked")).toBeTruthy();
    expect(screen.getByRole("checkbox", { name: /lesson/i }).matches(":disabled")).toBe(true);
    expect((screen.getByRole("button", { name: "Mark the module complete" }) as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getByRole("link", { name: "FR-A1-01" }).getAttribute("href")).toBe("/lang/fr/fr-a1-01");
  });

  it("keeps the checkpoint form disabled until its modules are done", () => {
    render(<ModulePanel module={mod("FR-AUDIT-1")} track={track} />);
    // Locked until both modules are done.
    expect((screen.getByLabelText("Score, %") as HTMLInputElement).disabled).toBe(true);
  });
});

describe("Checkpoint form", () => {
  it("rejects a bad score with an announced error and records a good one", async () => {
    const { completeModule } = await import("@/lib/languageProgress");
    completeModule("FR-A1-01", true);
    completeModule("FR-A1-02", true);
    render(<ModulePanel module={mod("FR-AUDIT-1")} track={track} />);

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
    expect(screen.getByText(/level-up pass/)).toBeTruthy();
  });
});

describe("LangBlocks", () => {
  it("renders the B2 → C1+ ladder for an upgrade card", () => {
    render(
      <LangBlocks
        domain="en"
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
        lang={{ cefrLevel: "A2", moduleId: "FR-A1-02", cardType: "false-friend", etymologyBridge: { root: "Latin librarius", es_pt: "librería / livraria" }, phoneticsHint: "[li.bʁɛʁ]", say: null, upgrade: null }}
      />,
    );
    expect(screen.getByRole("note").textContent).toMatch(/False friend/);
    expect(screen.getAllByRole("term")).toHaveLength(2);
    expect(screen.getByText("[li.bʁɛʁ]", { exact: false })).toBeTruthy();
  });
});
