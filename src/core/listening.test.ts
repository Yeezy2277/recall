import { describe, expect, it } from "vitest";
import { LISTENING_RAW } from "./listening.fixture";
import { listeningBody, parseListening, type ListeningContext } from "./listening";

const ok = (json: unknown) => ({ stop_reason: "end_turn", content: [{ type: "thinking" }, { type: "text", text: JSON.stringify(json) }] });

const ctx: ListeningContext = {
  module: { id: "FR-A1-02", track: "fr", level: "A1", title: "Bon, bonne" },
  family: "DELF / DALF",
  covered: "### FR-A1-02 · Bon, bonne\nSkills: CO, PO. Can do: ...",
};

describe("listeningBody", () => {
  it("scopes the request to this module alone, in the explanation language", () => {
    const body = listeningBody(ctx);
    expect(body.messages[0]!.content).toContain("FR-A1-02");
    expect(body.messages[0]!.content).toContain(ctx.covered);
    expect(body.system).toContain("only from this module's own material");
  });
});

describe("parseListening", () => {
  it("fits Claude's check into a PaperSection: one recording, choice and short items with points", () => {
    const section = parseListening(ok(LISTENING_RAW));
    expect(section.part).toBe("listening");
    expect(section.recordings).toEqual([LISTENING_RAW.recording]);
    expect(section.items).toEqual([
      { kind: "choice", prompt: "Que veut le client ?", options: ["Du pain", "Du lait", "Du fromage"], answer: 0, minWords: null, maxWords: null, points: 1, key: "Du pain", criteria: [] },
      { kind: "short", prompt: "Comment le client dit-il merci ou s'il vous plaît ?", options: [], answer: null, minWords: null, maxWords: null, points: 1, key: "s'il vous plaît", criteria: [] },
    ]);
  });

  it("rejects a shape Claude didn't actually send", () => {
    expect(() => parseListening(ok({ ...LISTENING_RAW, items: [LISTENING_RAW.items[0]] }))).toThrow(/expected format/);
  });

  it("explains refusals, truncation and non-JSON", () => {
    expect(() => parseListening({ stop_reason: "refusal", content: [] })).toThrow(/declined/);
    expect(() => parseListening({ stop_reason: "max_tokens", content: [] })).toThrow(/cut off/);
    expect(() => parseListening({ stop_reason: "end_turn", content: [{ type: "text", text: "{" }] })).toThrow(/valid JSON/);
  });
});
