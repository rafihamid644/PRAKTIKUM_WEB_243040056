// app/tentang/page.js
import Link from 'next/link';

export default function TentangPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Tentang UKMKampus</h1>
        <p className="mt-2 text-slate-600">
          UKMKampus adalah direktori sederhana yang membantu mahasiswa baru
          maupun lama menemukan Unit Kegiatan Mahasiswa sesuai minat dan
          bakatnya. Data pada situs ini hanya contoh untuk keperluan praktikum.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">Jam Layanan Sekretariat</h2>
          <ul className="mt-2 space-y-1 text-sm text-slate-600">
            <li>Senin - Jumat: 09.00 - 16.00 WIB</li>
            <li>Sabtu: 09.00 - 12.00 WIB</li>
            <li>Minggu &amp; Hari Libur: Tutup</li>
          </ul>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">Teknologi</h2>
          <p className="mt-2 text-sm text-slate-600">
            Dibangun dengan Next.js 16, App Router, dan Tailwind CSS sebagai
            tugas terstruktur Praktikum Web Modul 3.
          </p>
        </div>
      </div>

      <Link
        href="/ukm"
        className="inline-block rounded-lg bg-indigo-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-800"
      >
        Jelajahi Direktori UKM
      </Link>
    </div>
  );
}
