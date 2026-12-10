// The real root layout is [locale]/layout.tsx, which renders <html lang>. This
// pass-through exists so Next wires up the not-found boundaries under it.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
