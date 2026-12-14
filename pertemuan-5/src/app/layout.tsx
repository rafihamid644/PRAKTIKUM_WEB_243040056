import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Praktikum Web - Prisma & Supabase",
  description: "Latihan CRUD dan inventaris laboratorium dengan Prisma ORM.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>
        <header className="topbar">
          <nav className="nav container" aria-label="Navigasi utama">
            <Link className="brand" href="/">
              LAB<span>DB</span>
            </Link>
            <div className="nav-links">
              <Link href="/">Latihan Catatan</Link>
              <Link href="/inventaris">Tugas Inventaris</Link>
            </div>
          </nav>
        </header>
        <main className="container main-content">{children}</main>
      </body>
    </html>
  );
}
