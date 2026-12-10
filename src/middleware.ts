import { NextResponse, type NextRequest } from "next/server";
import { GATE_COOKIE, computeToken } from "@/lib/gate";
import { LOCALE_COOKIE, LOCALES, pickLocale } from "@/core/locale";

const OPEN = ["/login", "/api/unlock", "/api/health"];

/**
 * Pages are prerendered once per language under /en and /ru; the address bar
 * never shows that. A page request is rewritten to the language from the
 * locale cookie (set by the switch in the header), else the browser's
 * Accept-Language, else English. API routes aren't localized.
 */
function localized(req: NextRequest): NextResponse {
  const { pathname } = req.nextUrl;
  if (pathname.startsWith("/api/")) return NextResponse.next();
  const first = pathname.split("/")[1] ?? "";
  if ((LOCALES as readonly string[]).includes(first)) return NextResponse.next();
  const locale = pickLocale(req.cookies.get(LOCALE_COOKIE)?.value, req.headers.get("accept-language"));
  const url = req.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (OPEN.some((p) => pathname === p || pathname.startsWith(`${p}/`))) return localized(req);

  const secret = process.env.APP_SECRET?.trim();
  if (!secret) {
    // Local dev runs open. A deployed copy without its secret refuses instead
    // of serving private notes to anyone.
    if (process.env.VERCEL) return new NextResponse("Recall is not configured: set APP_PASSWORD and APP_SECRET.", { status: 503 });
    return localized(req);
  }

  const cookie = req.cookies.get(GATE_COOKIE)?.value;
  if (cookie && cookie === (await computeToken(secret))) return localized(req);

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
