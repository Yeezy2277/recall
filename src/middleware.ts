import { NextResponse, type NextRequest } from "next/server";
import { GATE_COOKIE, computeToken } from "@/lib/gate";

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname.startsWith("/login") || pathname.startsWith("/api/unlock")) {
    return NextResponse.next();
  }

  const secret = process.env.APP_SECRET;
  // If the gate isn't configured (local dev), don't lock. In production set
  // both APP_PASSWORD and APP_SECRET so the app is private.
  if (!secret) return NextResponse.next();

  const cookie = req.cookies.get(GATE_COOKIE)?.value;
  if (cookie && cookie === (await computeToken(secret))) {
    return NextResponse.next();
  }

  const url = req.nextUrl.clone();
  url.pathname = "/login";
  url.searchParams.set("next", pathname);
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
