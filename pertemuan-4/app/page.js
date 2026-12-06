import WatchlistClient from "./components/WatchlistClient";
import { getWatchlist } from "@/lib/watchlistStore";

export const dynamic = "force-dynamic";

export default function HomePage() {
  return <WatchlistClient initialWatchlist={getWatchlist()} />;
}
