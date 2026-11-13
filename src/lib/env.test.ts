import { describe, expect, it } from "vitest";
import { parseEnv } from "./env";

describe("parseEnv", () => {
  it("runs on repo data with no config", () => {
    expect(parseEnv({})).toEqual({ contentful: null, gate: null });
  });

  it("treats blank and padded values like missing ones", () => {
    expect(parseEnv({ CONTENTFUL_SPACE_ID: "  ", CONTENTFUL_ACCESS_TOKEN: "" }).contentful).toBeNull();
  });

  it("reads a full configuration", () => {
    const env = parseEnv({
      CONTENTFUL_SPACE_ID: " space ",
      CONTENTFUL_ACCESS_TOKEN: "token",
      APP_PASSWORD: "pw",
      APP_SECRET: "s".repeat(40),
    });
    expect(env.contentful).toEqual({ space: "space", token: "token", environment: "master" });
    expect(env.gate?.password).toBe("pw");
  });

  it("refuses half a pair and names the variables, not the values", () => {
    expect(() => parseEnv({ CONTENTFUL_SPACE_ID: "space" })).toThrow(/CONTENTFUL_ACCESS_TOKEN/);
    expect(() => parseEnv({ APP_PASSWORD: "hunter2" })).toThrow(/APP_SECRET/);
    expect(() => parseEnv({ APP_PASSWORD: "hunter2" })).not.toThrow(/hunter2/);
  });

  it("refuses placeholders copied from .env.example", () => {
    expect(() => parseEnv({ CONTENTFUL_SPACE_ID: "x", CONTENTFUL_ACCESS_TOKEN: "your_cda_token" })).toThrow(/placeholder/);
  });
});
