"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/unlock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        // Only same-origin paths: `next` comes from the URL and must not become an open redirect.
        const next = new URLSearchParams(window.location.search).get("next") ?? "/";
        router.replace(next.startsWith("/") && !next.startsWith("//") ? next : "/");
        router.refresh();
        return;
      }
      const body = (await res.json().catch(() => null)) as { message?: string } | null;
      setError(body?.message ?? "Couldn't unlock. Try again.");
    } catch {
      setError("Network error. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="login">
      <div className="login__card">
        <p className="eyebrow" style={{ position: "absolute", top: 6, left: 26, margin: 0 }}>
          Private
        </p>
        <h1 style={{ fontSize: "2rem" }}>Recall</h1>
        <p className="lede" style={{ marginTop: 6 }}>
          Interview prep cards. Enter the password to continue.
        </p>
        <form onSubmit={submit} noValidate>
          {/* A fixed username lets password managers keep separate entries for Recall and Docket,
              which share a parent domain and would otherwise offer one app's password to the other. */}
          <input
            type="text"
            name="username"
            autoComplete="username"
            value="recall"
            readOnly
            tabIndex={-1}
            aria-hidden="true"
            className="sr-only"
          />
          <label htmlFor="password">Password</label>
          <input
            id="password"
            className="input"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? "password-error" : undefined}
            autoFocus
            required
          />
          {error && (
            <p id="password-error" className="error" role="alert">
              {error}
            </p>
          )}
          <button className="btn btn--primary" disabled={busy || password.length === 0}>
            {busy ? "Checking…" : "Unlock"}
          </button>
        </form>
      </div>
    </div>
  );
}
