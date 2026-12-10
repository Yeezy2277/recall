"use client";

import Link from "next/link";
import { useT } from "@/i18n/client";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useT();
  return (
    <div className="page page--narrow">
      <div className="empty" role="alert">
        <p className="eyebrow">{t.errors.eyebrow}</p>
        <h1 style={{ fontSize: "1.6rem", marginTop: 6 }}>{t.errors.title}</h1>
        <p>
          {t.errors.body}
          {error.digest ? t.errors.reference(error.digest) : ""}
        </p>
        <div className="today__actions">
          <button type="button" className="btn btn--primary" onClick={reset}>
            {t.errors.retry}
          </button>
          <Link href="/" className="btn">
            {t.errors.toToday}
          </Link>
        </div>
      </div>
    </div>
  );
}
