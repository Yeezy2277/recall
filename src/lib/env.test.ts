import { describe, expect, it } from "vitest";
import { parseEnv } from "./env";

describe("parseEnv", () => {
  it("runs on repo data with no config", () => {
    expect(parseEnv({})).toEqual({ contentful: null, gate: null, databaseUrl: null, anthropicKey: null, groqKey: null, ttsKey: null, pronunciation: null, docket: null });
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

  it("reads the Docket drills pair, requires both halves and an https origin", () => {
    const token = "d".repeat(40);
    expect(parseEnv({ DOCKET_URL: "https://docket.example.dev/", DOCKET_DRILLS_TOKEN: token }).docket).toEqual({ url: "https://docket.example.dev", token });
    expect(parseEnv({ DOCKET_URL: "http://localhost:3600", DOCKET_DRILLS_TOKEN: token }).docket?.url).toBe("http://localhost:3600");
    expect(() => parseEnv({ DOCKET_URL: "https://docket.example.dev" })).toThrow(/DOCKET_DRILLS_TOKEN/);
    expect(() => parseEnv({ DOCKET_URL: "http://docket.example.dev", DOCKET_DRILLS_TOKEN: token })).toThrow(/https origin/);
    expect(() => parseEnv({ DOCKET_URL: "https://docket.example.dev/api", DOCKET_DRILLS_TOKEN: token })).toThrow(/https origin/);
  });

  it("reads the Azure pronunciation pair and requires both halves", () => {
    expect(parseEnv({ AZURE_SPEECH_KEY: "key", AZURE_SPEECH_REGION: "eastus" }).pronunciation).toEqual({ key: "key", region: "eastus" });
    expect(() => parseEnv({ AZURE_SPEECH_KEY: "key" })).toThrow(/AZURE_SPEECH_REGION/);
  });

  it("accepts only a postgres connection string as DATABASE_URL", () => {
    expect(parseEnv({ DATABASE_URL: "postgresql://u:p@host/db" }).databaseUrl).toBe("postgresql://u:p@host/db");
    expect(() => parseEnv({ DATABASE_URL: "mysql://host/db" })).toThrow(/postgres/);
  });

  it("finds the Neon connection under the names the Vercel integration uses (regression)", () => {
    const url = "postgresql://u:p@host/db";
    expect(parseEnv({ POSTGRES_URL: url }).databaseUrl).toBe(url);
    expect(parseEnv({ STORAGE_DATABASE_URL: url }).databaseUrl).toBe(url);
    expect(parseEnv({ DATABASE_URL: url, STORAGE_DATABASE_URL: "postgresql://other/db" }).databaseUrl).toBe(url);
  });
});
