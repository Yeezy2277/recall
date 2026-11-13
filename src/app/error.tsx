"use client";

import Link from "next/link";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="page page--narrow">
      <div className="empty" role="alert">
        <p className="eyebrow">Something went wrong</p>
        <h1 style={{ fontSize: "1.6rem", marginTop: 6 }}>Couldn&apos;t load the cards</h1>
        <p>
          The card library didn&apos;t load, usually because Contentful is unreachable for a moment. Your progress is
          safe in this browser. Try again in a few seconds.
          {error.digest ? ` Reference: ${error.digest}.` : ""}
        </p>
        <div className="today__actions">
          <button type="button" className="btn btn--primary" onClick={reset}>
            Try again
          </button>
          <Link href="/" className="btn">
            Go to Today
          </Link>
        </div>
      </div>
    </div>
  );
}
