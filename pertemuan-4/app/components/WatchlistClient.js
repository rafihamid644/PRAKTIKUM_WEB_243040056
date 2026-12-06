"use client";

import { useEffect, useState } from "react";

const STATUS = ["Akan ditonton", "Sedang ditonton", "Selesai"];
const STATUS_CLASS = {
  "Akan ditonton": "bg-amber-100 text-amber-800",
  "Sedang ditonton": "bg-sky-100 text-sky-800",
  Selesai: "bg-emerald-100 text-emerald-800",
};
const inputClass = "w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

export default function WatchlistClient({ initialWatchlist }) {
  const [film, setFilm] = useState(initialWatchlist);
  const [judul, setJudul] = useState("");
  const [genre, setGenre] = useState("");
  const [tahun, setTahun] = useState("");
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState(false);
  const [pesan, setPesan] = useState("");
  const [jenisPesan, setJenisPesan] = useState("error");

  useEffect(() => {
    if (jenisPesan !== "success" || !pesan) return undefined;
    const timer = window.setTimeout(() => setPesan(""), 3000);
    return () => window.clearTimeout(timer);
  }, [jenisPesan, pesan]);

  async function muatWatchlist({ keepMessage = false } = {}) {
    setLoading(true);
    try {
      const response = await fetch("/api/watchlist");
      const hasil = await response.json();
      if (!response.ok) throw new Error(hasil.pesan || "Gagal memuat watchlist.");
      setFilm(hasil.data);
      if (!keepMessage) setPesan("");
    } catch (error) {
      setPesan(error.message);
      setJenisPesan("error");
    } finally {
      setLoading(false);
    }
  }

  function resetForm() {
    setJudul("");
    setGenre("");
    setTahun("");
    setEditId(null);
  }

  async function simpanFilm(event) {
    event.preventDefault();
    setBusy(true);
    setPesan("");
    try {
      const response = await fetch(editId ? `/api/watchlist/${editId}` : "/api/watchlist", {
        method: editId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ judul, genre, tahun: Number(tahun) }),
      });
      const hasil = await response.json();
      if (!response.ok) throw new Error(hasil.pesan || "Gagal menyimpan film.");
      setJenisPesan("success");
      setPesan(hasil.pesan);
      resetForm();
      await muatWatchlist({ keepMessage: true });
    } catch (error) {
      setJenisPesan("error");
      setPesan(error.message);
    } finally {
      setBusy(false);
    }
  }

  function mulaiEdit(item) {
    setEditId(item.id);
    setJudul(item.judul);
    setGenre(item.genre);
    setTahun(String(item.tahun));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function ubahStatus(item, status) {
    setPesan("");
    try {
      const response = await fetch(`/api/watchlist/${item.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const hasil = await response.json();
      if (!response.ok) throw new Error(hasil.pesan || "Gagal mengubah status.");
      setJenisPesan("success");
      setPesan(hasil.pesan);
      await muatWatchlist({ keepMessage: true });
    } catch (error) {
      setJenisPesan("error");
      setPesan(error.message);
    }
  }

  async function hapusFilm(item) {
    if (!window.confirm(`Hapus "${item.judul}" dari watchlist?`)) return;
    setPesan("");
    try {
      const response = await fetch(`/api/watchlist/${item.id}`, { method: "DELETE" });
      const hasil = await response.json();
      if (!response.ok) throw new Error(hasil.pesan || "Gagal menghapus film.");
      setJenisPesan("success");
      setPesan(hasil.pesan);
      await muatWatchlist({ keepMessage: true });
    } catch (error) {
      setJenisPesan("error");
      setPesan(error.message);
    }
  }

  return (
    <div className="space-y-7">
      <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-800 px-6 py-9 text-white sm:px-10">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-indigo-300">Ruang menontonmu</p>
        <h1 className="mt-3 max-w-2xl text-3xl font-black tracking-tight sm:text-4xl">Simpan film yang ingin kamu tonton.</h1>
        <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300">Kelola watchlist pribadi dan pantau progres menonton dengan API Next.js.</p>
        <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold">
          <span className="rounded-full bg-white/10 px-3 py-1.5">{film.length} film tersimpan</span>
          <span className="rounded-full bg-white/10 px-3 py-1.5">CRUD · Route Handlers</span>
        </div>
      </section>

      <form onSubmit={simpanFilm} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-4">
          <h2 className="text-lg font-bold">{editId ? "Edit data film" : "Tambah ke watchlist"}</h2>
          <p className="mt-1 text-sm text-slate-500">{editId ? `Mengubah film ID ${editId} melalui PATCH.` : "Tambahkan film baru melalui POST."}</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <label className="space-y-1.5 text-xs font-semibold text-slate-600">
            Judul film
            <input required maxLength={100} value={judul} onChange={(event) => setJudul(event.target.value)} placeholder="Contoh: The Martian" className={inputClass} />
          </label>
          <label className="space-y-1.5 text-xs font-semibold text-slate-600">
            Genre
            <input required maxLength={50} value={genre} onChange={(event) => setGenre(event.target.value)} placeholder="Contoh: Sci-Fi" className={inputClass} />
          </label>
          <label className="space-y-1.5 text-xs font-semibold text-slate-600">
            Tahun rilis
            <input required type="number" min="1888" max={new Date().getFullYear() + 5} value={tahun} onChange={(event) => setTahun(event.target.value)} placeholder="2024" className={inputClass} />
          </label>
        </div>
        <div className="mt-4 flex gap-2">
          <button disabled={busy} className="rounded-xl bg-indigo-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-indigo-800 disabled:opacity-60">
            {busy ? "Menyimpan..." : editId ? "Simpan perubahan" : "Tambah film"}
          </button>
          {editId && <button type="button" onClick={resetForm} className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold">Batal</button>}
        </div>
      </form>

      {pesan && (
        <p role="status" className={`rounded-xl border px-4 py-3 text-sm ${jenisPesan === "success" ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-red-200 bg-red-50 text-red-700"}`}>
          {pesan}
        </p>
      )}

      <section>
        <div className="mb-4 flex items-end justify-between">
          <div>
            <h2 className="text-xl font-extrabold">Watchlist saya</h2>
            <p className="mt-1 text-sm text-slate-500">GET /api/watchlist · Kelola progres dan detail film.</p>
          </div>
          <button onClick={() => muatWatchlist()} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold hover:bg-slate-50">Muat ulang</button>
        </div>
        {loading ? (
          <p className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">Memuat watchlist...</p>
        ) : film.length === 0 ? (
          <p className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">Watchlist kosong. Tambahkan film pertamamu.</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {film.map((item) => (
              <article key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-indigo-600">{item.genre} <span className="text-slate-400">·</span> {item.tahun}</p>
                    <h3 className="mt-1 text-lg font-bold">{item.judul}</h3>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-bold text-indigo-800">ID {item.id}</span>
                    <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${STATUS_CLASS[item.status]}`}>
                      {item.status}
                    </span>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4">
                  <select aria-label={`Status ${item.judul}`} value={item.status} onChange={(event) => ubahStatus(item, event.target.value)} className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold">
                    {STATUS.map((status) => <option key={status}>{status}</option>)}
                  </select>
                  <div className="flex gap-2">
                    <button onClick={() => mulaiEdit(item)} className="rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs font-bold text-indigo-700 hover:bg-indigo-100">Edit</button>
                    <button onClick={() => hapusFilm(item)} className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-700 hover:bg-red-100">Hapus</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
