import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "LayarKita - Katalog Tontonan",
  description: "Watchlist, katalog serial TV, data fetching, dan Route Handlers CRUD dengan Next.js 16",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="min-h-screen text-slate-900">
        <nav className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-3.5">
            <Link href="/" className="font-black tracking-tight text-indigo-800">LAYARKITA</Link>
            <div className="flex gap-5 text-sm font-semibold text-slate-700">
              <Link href="/">Watchlist</Link>
              <Link href="/film">Jelajahi serial TV</Link>
              <Link href="/api/watchlist" target="_blank">JSON API</Link>
            </div>
          </div>
        </nav>
        <main className="mx-auto max-w-5xl px-5 py-7 sm:px-6">{children}</main>
      </body>
    </html>
  );
}
