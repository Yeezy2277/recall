import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

// Next inlines its hydration bootstrap and the theme script runs before paint,
// so scripts need 'unsafe-inline' without nonces; dev also needs 'unsafe-eval'.
// Fonts are self-hosted by next/font, so everything else stays on this origin.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  // Lesson videos: thumbnails from YouTube's image host, the player from its privacy-enhanced domain.
  "img-src 'self' data: blob: https://i.ytimg.com",
  "frame-src https://www.youtube-nocookie.com",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "same-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  // The microphone is allowed for Recall itself only: the lesson's speak task takes dictation.
  { key: "Permissions-Policy", value: "camera=(), microphone=(self), geolocation=()" },
  // Private notes: keep every page out of search engines.
  { key: "X-Robots-Tag", value: "noindex, nofollow" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // PGlite (the local database) ships WASM and data files that must stay out of the bundle.
  serverExternalPackages: ["@electric-sql/pglite"],
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
