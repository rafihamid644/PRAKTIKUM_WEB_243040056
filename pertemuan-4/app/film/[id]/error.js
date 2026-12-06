"use client";

export default function ErrorDetailSerial({ reset }) {
  return (
    <section className="rounded-2xl border border-red-200 bg-red-50 p-6">
      <h1 className="text-lg font-bold text-red-900">Detail serial TV tidak dapat dimuat</h1>
      <p className="mt-2 text-sm text-red-800">Terjadi kendala saat mengambil data. Silakan coba lagi.</p>
      <button onClick={reset} className="mt-4 rounded-lg bg-red-800 px-4 py-2 text-sm font-semibold text-white">Coba lagi</button>
    </section>
  );
}
