import { Suspense } from "react";
import Link from "next/link";
import LoadingFilm from "./LoadingFilm";

async function FilmCatalog() {
  const response = await fetch("https://api.tvmaze.com/shows?page=0", {
    cache: "no-store",
  });
  if (!response.ok) {
    throw new Error("Gagal mengambil katalog dari TVmaze API.");
  }

  const shows = (await response.json()).slice(0, 12);
  return (
    <section>
      <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-600">Data dari TVmaze API</p>
        <h1 className="mt-2 text-3xl font-black tracking-tight">Temukan tontonan baru</h1>
        <p className="mt-2 text-sm text-slate-600">Jelajahi serial TV yang diambil langsung dari API publik menggunakan Server Component.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shows.map((show) => (
          <Link key={show.id} href={`/film/${show.id}`} className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md">
            <div className="flex h-32 items-end rounded-xl bg-gradient-to-br from-indigo-950 via-indigo-800 to-slate-700 p-4">
              <span className="text-4xl font-black text-white/20">{String(show.name).slice(0, 1)}</span>
            </div>
            <p className="mt-4 text-xs font-bold uppercase tracking-wide text-indigo-600">{show.genres?.join(" · ") || "Serial TV"}</p>
            <h2 className="mt-1 text-lg font-bold group-hover:text-indigo-800">{show.name}</h2>
            <p className="mt-1 text-sm text-slate-500">{show.premiered?.slice(0, 4) || "Tahun tidak diketahui"} <span className="px-1">·</span> Rating {show.rating?.average ?? "N/A"}</p>
          </Link>
        ))}
      </div>
      <p className="mt-5 text-xs text-slate-500">Sumber: <a className="underline" href="https://www.tvmaze.com/api" target="_blank" rel="noreferrer">TVmaze API</a></p>
    </section>
  );
}

export default function FilmPage() {
  return (
    <Suspense fallback={<LoadingFilm />}>
      <FilmCatalog />
    </Suspense>
  );
}
