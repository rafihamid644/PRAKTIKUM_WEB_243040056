import Link from "next/link";

export default function SerialTidakDitemukan() {
  return (
    <section className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
      <h1 className="text-2xl font-black">Serial TV tidak ditemukan</h1>
      <p className="mt-2 text-sm text-slate-600">ID serial tidak valid atau data tontonan ini tidak tersedia.</p>
      <Link href="/film" className="mt-5 inline-block rounded-lg bg-indigo-700 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-800">
        Kembali ke katalog
      </Link>
    </section>
  );
}
