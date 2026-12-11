import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Hanken_Grotesk, Martian_Mono, Onest } from "next/font/google";
import { getLibrary } from "@/lib/library";
import { Nav, type Decks } from "@/components/Nav";
import { domainOf } from "@/core/content";
import { ThemeToggle, themeScript } from "@/components/ThemeToggle";
import { LocaleSwitch } from "@/components/LocaleSwitch";
import { LocaleProvider } from "@/i18n/client";
import { dict, i18n, localeParams } from "@/i18n";
import "../globals.css";

// Hanken Grotesk has no basic Cyrillic, so Cyrillic falls through to Onest, a
// grotesque of the same build. Hanken's metric-matched fallback face is off:
// it claims every code point and would catch Cyrillic before Onest; Onest's
// own fallback still holds the layout while the fonts load.
const sans = Hanken_Grotesk({ subsets: ["latin"], variable: "--nf-sans", display: "swap", adjustFontFallback: false });
const cyr = Onest({ subsets: ["cyrillic"], variable: "--nf-cyr", display: "swap" });
const mono = Martian_Mono({ subsets: ["latin", "cyrillic"], variable: "--nf-mono", display: "swap" });

type Props = { children: React.ReactNode; params: Promise<{ locale: string }> };

export const generateStaticParams = localeParams;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { t } = await i18n(params);
  return {
    title: { default: "Recall", template: "%s | Recall" },
    description: t.meta.description,
    robots: { index: false, follow: false },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbf8f2" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1917" },
  ],
};

export default async function RootLayout({ children, params }: Props) {
  const { locale } = await i18n(params);
  const t = dict(locale);
  const lib = await getLibrary();
  const decks: Decks = { interview: [], en: [], fr: [], de: [], es: [], pt: [] };
  for (const q of lib.questions) decks[domainOf(q)].push(q.slug);
  return (
    <html lang={locale} className={`${sans.variable} ${cyr.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <LocaleProvider locale={locale}>
          <a href="#main" className="skip">
            {t.shell.skip}
          </a>
          <header className="masthead">
            <div className="masthead__inner">
              <Link href="/" className="brand">
                <span className="brand__card" aria-hidden="true" />
                Recall
              </Link>
              <Nav decks={decks} />
              <div className="masthead__tools">
                <LocaleSwitch />
                <ThemeToggle />
              </div>
            </div>
          </header>
          <main id="main">{children}</main>
          <footer className="footer">
            <div className="footer__inner">
              <span>{t.shell.footer}</span>
              <span>{t.shell.counts(decks.interview.length, decks.en.length + decks.fr.length + decks.de.length)}</span>
            </div>
          </footer>
        </LocaleProvider>
      </body>
    </html>
  );
}
