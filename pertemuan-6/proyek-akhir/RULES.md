# Aturan Teknis — Catatan Keuangan Pribadi

1. Gunakan React Functional Components dan JavaScript `.jsx`, tanpa TypeScript.
2. Pertahankan kontrak transaksi pada `PRD.md`; jangan ganti nama field.
3. Simpan komponen UI di `src/components/`, logika aplikasi di `src/App.jsx`.
4. Gunakan state immutable dan turunkan angka ringkasan dari transaksi, bukan
   state duplikat.
5. Validasi judul, tanggal, jenis, dan nominal sebelum menambahkan transaksi.
6. Jangan kirim atau catat data transaksi ke layanan eksternal.
7. Jangan menambah dependensi UI/ikon eksternal.
8. Jalankan lint, uji skenario PRD di browser, dan jalankan build sebelum PR.
9. Jangan commit token, kata sandi, `.env`, atau screenshot berisi informasi
   pribadi.
