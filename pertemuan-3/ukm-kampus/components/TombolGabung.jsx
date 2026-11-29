// components/TombolGabung.jsx
'use client';

import { useState } from 'react';

export default function TombolGabung({ namaUkm, anggotaAwal }) {
  const [bergabung, setBergabung] = useState(false);
  const [jumlahAnggota, setJumlahAnggota] = useState(anggotaAwal);

  function handleKlik() {
    if (bergabung) {
      setBergabung(false);
      setJumlahAnggota((prev) => prev - 1);
    } else {
      setBergabung(true);
      setJumlahAnggota((prev) => prev + 1);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-4">
      <button
        type="button"
        onClick={handleKlik}
        className={`cursor-pointer rounded-lg px-5 py-2.5 text-sm font-semibold transition ${
          bergabung
            ? 'bg-emerald-600 text-white hover:bg-emerald-700'
            : 'border border-indigo-700 text-indigo-700 hover:bg-indigo-700 hover:text-white'
        }`}
      >
        {bergabung ? '✓ Terdaftar (klik untuk batal)' : '+ Daftar ke UKM Ini'}
      </button>
      <span className="text-sm text-slate-600">
        <strong>{jumlahAnggota}</strong> anggota tergabung di {namaUkm}
      </span>
    </div>
  );
}
