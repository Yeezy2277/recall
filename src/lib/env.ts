import { z } from "zod";

/**
 * Server env, validated once. Contentful and the password gate each come as a
 * pair: half a pair is a misconfiguration and fails loudly (listing the
 * variable names, never their values) instead of silently changing mode.
 */

const opt = z.preprocess((v) => (typeof v === "string" && v.trim() === "" ? undefined : v), z.string().trim().optional());

const Env = z
  .object({
    CONTENTFUL_SPACE_ID: opt,
    CONTENTFUL_ACCESS_TOKEN: opt,
    CONTENTFUL_ENVIRONMENT: opt,
    APP_PASSWORD: opt,
    APP_SECRET: opt,
    DATABASE_URL: opt,
    ANTHROPIC_API_KEY: opt,
    GROQ_API_KEY: opt,
    OPENAI_API_KEY: opt,
    AZURE_SPEECH_KEY: opt,
    AZURE_SPEECH_REGION: opt,
    DOCKET_URL: opt,
    DOCKET_DRILLS_TOKEN: opt,
  })
  .superRefine((e, ctx) => {
    if (Boolean(e.CONTENTFUL_SPACE_ID) !== Boolean(e.CONTENTFUL_ACCESS_TOKEN)) {
      ctx.addIssue({ code: "custom", message: "CONTENTFUL_SPACE_ID and CONTENTFUL_ACCESS_TOKEN must be set together" });
    }
    if (Boolean(e.APP_PASSWORD) !== Boolean(e.APP_SECRET)) {
      ctx.addIssue({ code: "custom", message: "APP_PASSWORD and APP_SECRET must be set together" });
    }
    if (Boolean(e.AZURE_SPEECH_KEY) !== Boolean(e.AZURE_SPEECH_REGION)) {
      ctx.addIssue({ code: "custom", message: "AZURE_SPEECH_KEY and AZURE_SPEECH_REGION must be set together" });
    }
    if (e.DATABASE_URL && !/^postgres(ql)?:\/\//.test(e.DATABASE_URL)) {
      ctx.addIssue({ code: "custom", message: "DATABASE_URL must be a postgres:// connection string" });
    }
    if (Boolean(e.DOCKET_URL) !== Boolean(e.DOCKET_DRILLS_TOKEN)) {
      ctx.addIssue({ code: "custom", message: "DOCKET_URL and DOCKET_DRILLS_TOKEN must be set together" });
    }
    if (e.DOCKET_URL && !/^(https:\/\/[^/\s]+|http:\/\/localhost(:\d+)?)\/?$/.test(e.DOCKET_URL)) {
      ctx.addIssue({ code: "custom", message: "DOCKET_URL must be an https origin (or http://localhost in development)" });
    }
    if (e.APP_SECRET && e.APP_SECRET.length < 16) {
      ctx.addIssue({ code: "custom", message: "APP_SECRET is too short; generate one with: openssl rand -base64 32" });
    }
    // Values copied from .env.example would otherwise fail later as a 401.
    for (const [key, value] of Object.entries(e)) {
      if (value && /^(your_|replace-with|choose-a)/.test(value)) {
        ctx.addIssue({ code: "custom", message: `${key} still has the .env.example placeholder; set it or remove the line` });
      }
    }
  });

export type ServerEnv = {
  contentful: { space: string; token: string; environment: string } | null;
  gate: { password: string; secret: string } | null;
  /** Neon connection string; null means PGlite locally, browser-only progress on a deploy. */
  databaseUrl: string | null;
  /** Claude grades roadmap tests; null means you check your own answers against the reference. */
  anthropicKey: string | null;
  /** Transcribes dictated speech; null means dictation falls back to the browser's own (less accurate) recognizer. */
  groqKey: string | null;
  /** Reads listening material aloud; null means playback falls back to the browser's own (more robotic) speech synthesis. */
  ttsKey: string | null;
  /** Phoneme-level pronunciation scoring for read-aloud speak tasks; null means no in-app scoring. */
  pronunciation: { key: string; region: string } | null;
  /** Docket's drill feed; null means no Drills topic. */
  docket: { url: string; token: string } | null;
};

/**
 * The Neon integration names the connection string DATABASE_URL, or
 * POSTGRES_URL, or either with a custom prefix ("STORAGE_DATABASE_URL").
 * Accept all of them so connecting the database is enough.
 */
export function databaseUrlFrom(source: Record<string, string | undefined>): string | undefined {
  const exact = source.DATABASE_URL?.trim() || source.POSTGRES_URL?.trim();
  if (exact) return exact;
  const key = Object.keys(source)
    .filter((k) => /_(DATABASE_URL|POSTGRES_URL)$/.test(k) && source[k]?.trim())
    .sort()[0];
  return key ? source[key]?.trim() : undefined;
}

export function parseEnv(source: Record<string, string | undefined>): ServerEnv {
  const parsed = Env.safeParse({ ...source, DATABASE_URL: databaseUrlFrom(source) });
  if (!parsed.success) {
    throw new Error(`Invalid environment:\n  - ${parsed.error.issues.map((i) => i.message).join("\n  - ")}`);
  }
  const e = parsed.data;
  return {
    contentful:
      e.CONTENTFUL_SPACE_ID && e.CONTENTFUL_ACCESS_TOKEN
        ? { space: e.CONTENTFUL_SPACE_ID, token: e.CONTENTFUL_ACCESS_TOKEN, environment: e.CONTENTFUL_ENVIRONMENT ?? "master" }
        : null,
    gate: e.APP_PASSWORD && e.APP_SECRET ? { password: e.APP_PASSWORD, secret: e.APP_SECRET } : null,
    databaseUrl: e.DATABASE_URL ?? null,
    anthropicKey: e.ANTHROPIC_API_KEY ?? null,
    groqKey: e.GROQ_API_KEY ?? null,
    ttsKey: e.OPENAI_API_KEY ?? null,
    pronunciation: e.AZURE_SPEECH_KEY && e.AZURE_SPEECH_REGION ? { key: e.AZURE_SPEECH_KEY, region: e.AZURE_SPEECH_REGION } : null,
    docket: e.DOCKET_URL && e.DOCKET_DRILLS_TOKEN ? { url: e.DOCKET_URL.replace(/\/$/, ""), token: e.DOCKET_DRILLS_TOKEN } : null,
  };
}

let cached: ServerEnv | null = null;
export function serverEnv(): ServerEnv {
  cached ??= parseEnv(process.env);
  return cached;
}
