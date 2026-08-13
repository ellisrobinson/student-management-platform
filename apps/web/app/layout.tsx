import type { Metadata } from "next";
import { PRODUCT } from "@repo/brand";
import "./globals.css";

export const metadata: Metadata = {
  title: PRODUCT.name,
  description: PRODUCT.tagline,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <header className="site-header">
          <p className="brand">{PRODUCT.name}</p>
          <nav aria-label="Primary">
            <a href="/">Overview</a>
            <a href="/architecture">Architecture</a>
            <a href="/domain">Domain</a>
          </nav>
        </header>
        <main id="main">{children}</main>
        <footer className="site-footer">
          <p>Portfolio demonstration — not a live product.</p>
        </footer>
      </body>
    </html>
  );
}
