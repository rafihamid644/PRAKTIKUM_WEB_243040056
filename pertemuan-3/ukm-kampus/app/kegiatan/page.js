// app/kegiatan/page.js
import { daftarKegiatan } from '@/data/ukm';

export default function KegiatanPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Agenda Kegiatan</h1>
      <p className="mt-1 text-sm text-slate-600">
        Daftar kegiatan UKM yang akan datang.
      </p>

      <ul className="mt-6 space-y-3">
        {daftarKegiatan.map((kegiatan) => (
          <li
            key={kegiatan.judul}
            className="rounded-xl border border-slate-200 bg-white p-5"
          >
            <p className="text-xs font-semibold text-indigo-700">
              {kegiatan.tanggal}
            </p>
            <h2 className="mt-1 font-semibold text-slate-900">
              {kegiatan.judul}
            </h2>
            <p className="mt-0.5 text-sm text-slate-500">{kegiatan.ukm}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
