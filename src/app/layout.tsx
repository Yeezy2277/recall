import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Hanken_Grotesk, Martian_Mono } from "next/font/google";
import { getLibrary } from "@/lib/library";
import { Nav, type Decks } from "@/components/Nav";
import { domainOf } from "@/core/content";
import { ThemeToggle, themeScript } from "@/components/ThemeToggle";
import "./globals.css";

const sans = Hanken_Grotesk({ subsets: ["latin"], variable: "--nf-sans", display: "swap" });
const mono = Martian_Mono({ subsets: ["latin"], variable: "--nf-mono", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Recall", template: "%s | Recall" },
  description: "Private interview-prep cards with spaced repetition.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbf8f2" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1917" },
  ],
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lib = await getLibrary();
  const decks: Decks = { interview: [], en: [], fr: [], de: [] };
  for (const q of lib.questions) decks[domainOf(q)].push(q.slug);
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <header className="masthead">
          <div className="masthead__inner">
            <Link href="/" className="brand">
              <span className="brand__card" aria-hidden="true" />
              Recall
            </Link>
            <Nav decks={decks} />
            <ThemeToggle />
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="footer">
          <div className="footer__inner">
            <span>Private interview prep. Not indexed.</span>
            <span>
              {decks.interview.length} interview cards · {decks.en.length + decks.fr.length + decks.de.length} language cards
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
