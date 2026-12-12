import { describe, expect, it } from "vitest";
import { MAX_TURNS, parseRoleplay, roleplayBody, ROLEPLAY_MODEL, RoleplayError, type RoleplayContext } from "./roleplay";

const ok = (json: unknown) => ({ stop_reason: "end_turn", content: [{ type: "thinking" }, { type: "text", text: JSON.stringify(json) }] });

const ctx = (track: "en" | "fr", level: "A1" | "B2", skills: readonly string[] = []): RoleplayContext => ({
  track: { id: track },
  module: { id: `${track.toUpperCase()}-${level}-01`, track, level, exam: null },
  scenario: "Can introduce themselves and answer simple questions about daily life.",
  skills,
});

describe("roleplayBody", () => {
  it("opens the conversation in character with no debrief yet", () => {
    const body = roleplayBody(ctx("fr", "A1"), [], null, MAX_TURNS);
    expect(body.model).toBe(ROLEPLAY_MODEL);
    expect(body.messages[0]!.content).toContain("Open the conversation");
    expect(body.messages[0]!.content).toContain("debrief stays null");
    expect(body.messages[0]!.content).toContain("Can introduce themselves");
  });

  it("asks only for a reply while turns remain", () => {
    const body = roleplayBody(ctx("fr", "A1"), [{ speaker: "partner", text: "Bonjour !" }], "Bonjour, je m'appelle Ana.", 3);
    expect(body.messages[0]!.content).toContain("2 learner turn(s) left");
    expect(body.messages[0]!.content).toContain("Partner: Bonjour !");
    expect(body.messages[0]!.content).toContain("Learner: Bonjour, je m'appelle Ana.");
  });

  it("asks for the wrap-up and debrief on the last turn", () => {
    const body = roleplayBody(ctx("fr", "A1"), [], "Bonjour !", 1);
    expect(body.messages[0]!.content).toContain("write the debrief now");
  });

  it("explains EN in English and FR in Russian at A1", () => {
    expect(roleplayBody(ctx("en", "B2"), [], null, MAX_TURNS).messages[0]!.content).toContain("English");
    expect(roleplayBody(ctx("fr", "A1"), [], null, MAX_TURNS).messages[0]!.content).toContain("Russian");
  });

  it("switches to the DELF B2 production-orale debate shape when the module trains PO", () => {
    const body = roleplayBody(ctx("fr", "B2", ["PO"]), [], null, MAX_TURNS);
    expect(body.system).toContain("défense d'un point de vue argumenté");
    expect(body.messages[0]!.content).toContain("Open with the stimulus");
    expect(body.messages[0]!.content).toContain("DELF B2 PO");
  });

  it("raises one objection per remaining turn and asks for the wrap-up on the last", () => {
    const mid = roleplayBody(ctx("fr", "B2", ["PO"]), [{ speaker: "partner", text: "..." }], "Je pense que...", 3);
    expect(mid.messages[0]!.content).toContain("2 learner turn(s) left");
    const last = roleplayBody(ctx("fr", "B2", ["PO"]), [], "Je pense que...", 1);
    expect(last.messages[0]!.content).toContain("raise your last objection");
  });

  it("stays a free dialogue at A1, or at B2 without the PO skill", () => {
    expect(roleplayBody(ctx("fr", "A1", ["PO"]), [], null, MAX_TURNS).system).not.toContain("défense d'un point de vue argumenté");
    expect(roleplayBody(ctx("fr", "B2", ["CO"]), [], null, MAX_TURNS).system).not.toContain("défense d'un point de vue argumenté");
  });
});

describe("parseRoleplay", () => {
  it("reads a reply and debrief", () => {
    expect(parseRoleplay(ok({ reply: "Salut !", debrief: null }))).toEqual({ reply: "Salut !", debrief: null });
    expect(parseRoleplay(ok({ reply: "Au revoir !", debrief: "Good use of the subjunctive." }))).toEqual({ reply: "Au revoir !", debrief: "Good use of the subjunctive." });
  });

  it("explains refusals, truncation, non-JSON and bad shapes", () => {
    expect(() => parseRoleplay({ stop_reason: "refusal", content: [] })).toThrow(/declined/);
    expect(() => parseRoleplay({ stop_reason: "max_tokens", content: [] })).toThrow(/cut off/);
    expect(() => parseRoleplay({ stop_reason: "end_turn", content: [{ type: "text", text: "{" }] })).toThrow(/valid JSON/);
    expect(() => parseRoleplay(ok({ reply: "" }))).toThrow(/expected format/);
    expect(() => parseRoleplay({ nope: 1 })).toThrow(/unexpected shape/);
  });

  it("is a RoleplayError, distinguishable from other throws", () => {
    try {
      parseRoleplay({ nope: 1 });
    } catch (e) {
      expect(e).toBeInstanceOf(RoleplayError);
    }
  });
});
