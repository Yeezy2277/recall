import Link from "next/link";

// Reached only by a path the middleware didn't route to a language; it has no
// [locale] layout around it, so it brings its own document.
export default function NotFound() {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", padding: 32 }}>
        <h1>Not found</h1>
        <p>
          <Link href="/">Go to Recall</Link>
        </p>
      </body>
    </html>
  );
}
