"use client";

import Link from "next/link";
import { useT } from "@/i18n/client";

export default function NotFound() {
  const t = useT();
  return (
    <div className="page page--narrow">
      <div className="empty">
        <p className="eyebrow">404</p>
        <h1 style={{ fontSize: "1.6rem", marginTop: 6 }}>{t.errors.notFoundTitle}</h1>
        <p>{t.errors.notFoundBody}</p>
        <div className="today__actions">
          <Link href="/" className="btn btn--primary">
            {t.errors.toToday}
          </Link>
        </div>
      </div>
    </div>
  );
}
