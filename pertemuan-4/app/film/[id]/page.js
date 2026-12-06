import { cache } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";

const getSerial = cache(async (id) => {
  const response = await fetch(`https://api.tvmaze.com/shows/${id}`, {
    cache: "no-store",
  });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("Gagal mengambil detail dari TVmaze API.");
  return response.json();
});

export async function generateMetadata({ params }) {
  const { id } = await params;
  if (!/^[1-9]\d*$/.test(id)) notFound();

  const show = await getSerial(id);
  if (!show) notFound();

  return {
    title: `${show.name} - LayarKita`,
    description: `Informasi dan ringkasan serial TV ${show.name}.`,
  };
}

export default async function DetailFilmPage({ params }) {
  const { id } = await params;
  if (!/^[1-9]\d*$/.test(id)) notFound();

  const show = await getSerial(id);
  if (!show) notFound();
  const ringkasan = (show.summary || "Belum ada ringkasan untuk serial ini.")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return (
    <article className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <Link href="/film" className="text-sm font-semibold text-indigo-700 hover:underline">&larr; Kembali ke katalog</Link>
      <p className="mt-7 text-xs font-bold uppercase tracking-wide text-indigo-600">{show.genres?.join(" · ") || "Serial TV"}</p>
      <h1 className="mt-2 text-3xl font-black">{show.name}</h1>
      <p className="mt-2 text-sm text-slate-500">Tayang perdana: {show.premiered || "Tidak diketahui"} · Rating: {show.rating?.average ?? "N/A"}</p>
      <p className="mt-6 leading-7 text-slate-700">{ringkasan}</p>
      {show.officialSite && <a className="mt-6 inline-block text-sm font-bold text-indigo-700 underline" href={show.officialSite} target="_blank" rel="noreferrer">Situs resmi</a>}
    </article>
  );
}
