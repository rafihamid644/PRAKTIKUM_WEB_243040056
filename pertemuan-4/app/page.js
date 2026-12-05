import { Suspense } from "react";
import WatchlistClient from "./components/WatchlistClient";
import { getWatchlist } from "@/lib/watchlistStore";
import { connection } from "next/server";

async function Watchlist() {
  await connection();
  return <WatchlistClient initialWatchlist={getWatchlist()} />;
}

export default function HomePage() {
  return (
    <Suspense fallback={<p className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">Memuat watchlist...</p>}>
      <Watchlist />
    </Suspense>
  );
}
