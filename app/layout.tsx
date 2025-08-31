import "./globals.css";
import type { ReactNode } from "react";
import { ThemeProvider } from "next-themes";

export const metadata = {
  title: "My Catalog",
  description:
    "Next.js + TypeScript + Tailwind — SOLID-Friendly Catalog Landing",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
