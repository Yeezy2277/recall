import { NextResponse } from "next/server";
import { GATE_COOKIE, computeToken } from "@/lib/gate";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as { password?: string };
  const expected = process.env.APP_PASSWORD;
  const secret = process.env.APP_SECRET;

  if (!expected || !secret) {
    return NextResponse.json({ ok: false, error: "Gate not configured" }, { status: 500 });
  }
  if (body.password !== expected) {
    return NextResponse.json({ ok: false, error: "Wrong password" }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(GATE_COOKIE, await computeToken(secret), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return res;
}
