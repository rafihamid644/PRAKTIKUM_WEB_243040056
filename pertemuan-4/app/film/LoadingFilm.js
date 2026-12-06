export default function LoadingFilm() {
  return (
    <div className="space-y-5" aria-live="polite">
      <p className="animate-pulse text-sm font-semibold text-indigo-800">Mengambil daftar serial TV dari TVmaze...</p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((item) => <div key={item} className="h-56 animate-pulse rounded-2xl bg-slate-200" />)}
      </div>
    </div>
  );
}
