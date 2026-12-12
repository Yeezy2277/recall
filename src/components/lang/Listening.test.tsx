// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { PublicSection } from "@/core/assess";
import type { LangModule } from "@/core/languages";
import { Listening } from "./Listening";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const reply = (body: unknown, status = 200) => Promise.resolve(new Response(JSON.stringify(body), { status }));

const m: LangModule = { id: "FR-A1-02", track: "fr", kind: "module", level: "A1", title: "Bon, bonne", place: 2, bridge: null, group: "A1", covers: [], align: { level: "A1", skills: ["CO"], standards: [], canDo: "..." }, exam: null };

const section: PublicSection = {
  part: "listening",
  title: "A short exchange",
  minutes: 10,
  instructions: "Listen, then answer.",
  texts: [],
  open: true,
  recordings: [
    {
      label: "Au marché",
      plays: 2,
      lines: [
        { speaker: "Vendeur", text: "Bonjour ! Vous voulez du pain ?" },
        { speaker: "Client", text: "Oui, une baguette, s'il vous plaît." },
      ],
    },
  ],
  items: [
    { kind: "choice", prompt: "Que veut le client ?", options: ["Du pain", "Du lait", "Du fromage"], answer: null, minWords: null, maxWords: null, points: 1, key: null, criteria: [] },
    { kind: "short", prompt: "Comment le client dit-il s'il vous plaît ?", options: [], answer: null, minWords: null, maxWords: null, points: 1, key: null, criteria: [] },
  ],
};

describe("Listening", () => {
  it("offers to generate the check when none exists yet", async () => {
    const fetch = vi.fn().mockReturnValueOnce(reply({ section }));
    vi.stubGlobal("fetch", fetch);
    render(<Listening moduleId="FR-A1-02" module={m} claude database failed={false} section={null} />);
    expect(screen.getByText(/Claude writes it once/)).toBeTruthy();
    await userEvent.click(screen.getByRole("button", { name: "Generate the check" }));
    expect(await screen.findByText("Que veut le client ?")).toBeTruthy();
    expect(JSON.parse(fetch.mock.calls[0]![1].body)).toEqual({ module: "FR-A1-02", fresh: false });
  });

  it("explains when Claude or the database isn't connected", () => {
    render(<Listening moduleId="FR-A1-02" module={m} claude={false} database failed={false} section={null} />);
    expect(screen.getByText(/Claude isn't connected/)).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Generate the check" })).toBeNull();
  });

  it("grades the answers and shows which item was right", async () => {
    const fetch = vi.fn().mockReturnValueOnce(reply({ result: { items: [{ score: 1, feedback: "", criteria: [] }, { score: 0, feedback: "Pas tout à fait.", criteria: [] }], score: 1, max: 2, graded: "claude", at: 1 } }));
    vi.stubGlobal("fetch", fetch);
    render(<Listening moduleId="FR-A1-02" module={m} claude database failed={false} section={section} />);

    await userEvent.click(screen.getByRole("radio", { name: "Du pain" }));
    await userEvent.type(screen.getByRole("textbox"), "merci");
    await userEvent.click(screen.getByRole("button", { name: "Hand in this part" }));

    expect(await screen.findByText("Pas tout à fait.")).toBeTruthy();
    expect(screen.getByText(/1 of 2/)).toBeTruthy();
    const body = JSON.parse(fetch.mock.calls[0]![1].body);
    expect(body).toMatchObject({ module: "FR-A1-02", answers: ["0", "merci"] });
  });

  it("lets the learner reveal the key and mark it themselves when Claude is off", async () => {
    const full = { ...section, items: section.items.map((it, i) => ({ ...it, key: ["Du pain", "s'il vous plaît"][i]!, answer: it.kind === "choice" ? 0 : null })) };
    const fetch = vi.fn().mockReturnValueOnce(reply({ section: full }));
    vi.stubGlobal("fetch", fetch);
    render(<Listening moduleId="FR-A1-02" module={m} claude={false} database failed={false} section={section} />);

    await userEvent.click(screen.getByRole("button", { name: "Show the key and mark it myself" }));
    expect(await screen.findByText("Du pain", { selector: "p" })).toBeTruthy();
    expect(JSON.parse(fetch.mock.calls[0]![1].body)).toMatchObject({ module: "FR-A1-02", reveal: true });
  });
});
