// app/ukm/page.js
import FilterUkm from '@/components/FilterUkm';
import { daftarUkm } from '@/data/ukm';

export default function DirektoriUkmPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Direktori UKM</h1>
      <p className="mb-6 mt-1 text-sm text-slate-600">
        Filter berdasarkan kategori, lalu pilih UKM untuk melihat detailnya.
      </p>
      <FilterUkm daftarUkm={daftarUkm} />
    </div>
  );
}
