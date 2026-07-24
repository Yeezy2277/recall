import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Recall — interview prep",
  description: "Private interview-prep knowledge base.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
