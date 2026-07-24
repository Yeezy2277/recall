/**
 * Single-password gate. The unlock cookie holds an HMAC of a constant, signed
 * with APP_SECRET — unforgeable without the secret, and verifiable on the edge
 * (Web Crypto). Recall is private; this keeps it out of interviewers' hands.
 */
export const GATE_COOKIE = "recall_unlock";

const MESSAGE = "recall-unlocked-v1";

export async function computeToken(secret: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(MESSAGE));
  return Array.from(new Uint8Array(sig), (b) => b.toString(16).padStart(2, "0")).join("");
}
