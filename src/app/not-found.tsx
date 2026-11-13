import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page page--narrow">
      <div className="empty">
        <p className="eyebrow">404</p>
        <h1 style={{ fontSize: "1.6rem", marginTop: 6 }}>No card at this address</h1>
        <p>It may have been renamed or removed from the deck. Search for it from Today.</p>
        <div className="today__actions">
          <Link href="/" className="btn btn--primary">
            Go to Today
          </Link>
        </div>
      </div>
    </div>
  );
}
