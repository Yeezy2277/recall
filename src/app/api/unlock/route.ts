import { createHash, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { GATE_COOKIE, computeToken } from "@/lib/gate";
import { serverEnv } from "@/lib/env";
import { apiError } from "@/lib/api";

const Body = z.object({ password: z.string().min(1).max(512) });

// Hash both sides first so the comparison is constant-time regardless of length.
function same(a: string, b: string): boolean {
  return timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());
}

export async function POST(req: Request) {
  let gate;
  try {
    gate = serverEnv().gate;
  } catch (err) {
    return apiError(503, "misconfigured", err instanceof Error ? err.message : "Invalid environment.");
  }
  if (!gate) return apiError(503, "gate_not_configured", "Set APP_PASSWORD and APP_SECRET to enable sign-in.");

  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return apiError(400, "invalid_body", "Send the password as JSON: { password }.");
  if (!same(parsed.data.password, gate.password)) return apiError(401, "wrong_password", "Wrong password. Try again.");

  const res = NextResponse.json({ ok: true });
  res.cookies.set(GATE_COOKIE, await computeToken(gate.secret), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return res;
}
