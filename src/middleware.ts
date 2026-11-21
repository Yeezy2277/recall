import { NextResponse, type NextRequest } from "next/server";
import { GATE_COOKIE, computeToken } from "@/lib/gate";

const OPEN = ["/login", "/api/unlock", "/api/health"];

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (OPEN.some((p) => pathname === p || pathname.startsWith(`${p}/`))) return NextResponse.next();

  const secret = process.env.APP_SECRET?.trim();
  if (!secret) {
    // Local dev runs open. A deployed copy without its secret refuses instead
    // of serving private notes to anyone.
    if (process.env.VERCEL) return new NextResponse("Recall is not configured: set APP_PASSWORD and APP_SECRET.", { status: 503 });
    return NextResponse.next();
  }

  const cookie = req.cookies.get(GATE_COOKIE)?.value;
  if (cookie && cookie === (await computeToken(secret))) return NextResponse.next();

  // An API call gets a 401 it can handle, not a redirect to the login page.
  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "unauthorized", message: "Sign in to Recall first." }, { status: 401 });
  }
  const url = req.nextUrl.clone();
  url.pathname = "/login";
  url.search = "";
  if (pathname !== "/") url.searchParams.set("next", pathname);
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.svg).*)"],
};
