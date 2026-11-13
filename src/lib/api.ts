import { NextResponse } from "next/server";

/** One error shape for every route: { error, message, requestId }, plus the x-request-id header. */
export function apiError(status: number, error: string, message: string): NextResponse {
  const requestId = crypto.randomUUID();
  if (status >= 500) console.error(`[recall] ${requestId} ${error}: ${message}`);
  return NextResponse.json({ error, message, requestId }, { status, headers: { "x-request-id": requestId } });
}
