/** Writes must come from Recall's own pages: the Origin header matches, or the browser says same-origin. */
export function sameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return req.headers.get("sec-fetch-site") === "same-origin";
  return origin === new URL(req.url).origin;
}
