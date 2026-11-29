// app/ukm/[id]/page.js
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { daftarUkm } from '@/data/ukm';
import TombolGabung from '@/components/TombolGabung';

export function generateStaticParams() {
  return daftarUkm.map((ukm) => ({ id: ukm.id }));
}

export default async function DetailUkmPage({ params }) {
  const { id } = await params;
  const ukm = daftarUkm.find((item) => item.id === id);

  if (!ukm) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <Link
        href="/ukm"
        className="inline-block text-sm font-medium text-indigo-700 hover:underline"
      >
        &larr; Kembali ke Direktori UKM
      </Link>

      <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-indigo-50 text-4xl">
            {ukm.ikon}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-800">
                {ukm.kategori}
              </span>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  ukm.status === 'Buka Pendaftaran'
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-amber-100 text-amber-800'
                }`}
              >
                {ukm.status}
              </span>
            </div>
            <h1 className="mt-2 text-2xl font-bold text-slate-900">
              {ukm.nama}
            </h1>
          </div>
        </div>

        <p className="mt-6 leading-relaxed text-slate-700">{ukm.ringkasan}</p>

        <dl className="mt-5 space-y-2 rounded-lg bg-slate-50 p-4 text-sm text-slate-600">
          <div>
            <dt className="inline font-semibold text-slate-800">Jadwal: </dt>
            <dd className="inline">{ukm.jadwal}</dd>
          </div>
          <div>
            <dt className="inline font-semibold text-slate-800">Lokasi: </dt>
            <dd className="inline">{ukm.lokasi}</dd>
          </div>
          <div>
            <dt className="inline font-semibold text-slate-800">Kontak: </dt>
            <dd className="inline">{ukm.kontak}</dd>
          </div>
        </dl>

        <div className="mt-6 border-t border-slate-100 pt-6">
          <TombolGabung namaUkm={ukm.nama} anggotaAwal={ukm.anggota} />
        </div>
      </article>
    </div>
  );
}
