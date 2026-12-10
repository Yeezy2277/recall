import { describe, expect, it } from "vitest";
import nextConfig from "../../next.config";
import { lessonContext, lessonModule } from "./tutor";

describe("lessonContext", () => {
  it("lists only the earlier regular modules as studied, and none for the first module", () => {
    expect(lessonContext(lessonModule("FR-A1-01")!).studied).toEqual([]);
    const second = lessonContext(lessonModule("FR-A1-41")!).studied;
    expect(second).toHaveLength(1);
    expect(second[0]).toMatch(/^FR-A1-01 · /);
    expect(lessonContext(lessonModule("FR-A2-09")!).studied).toHaveLength(20);
  });
});

describe("security headers", () => {
  // Regression: microphone=() blocked dictation without a permission prompt.
  it("allow the microphone for Recall itself and nothing else", async () => {
    const rules = await nextConfig.headers!();
    const policy = rules.flatMap((r) => r.headers).find((h) => h.key === "Permissions-Policy")?.value;
    expect(policy).toContain("microphone=(self)");
    expect(policy).toContain("camera=()");
  });
});
