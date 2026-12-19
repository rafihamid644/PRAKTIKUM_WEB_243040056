# Proyek Akhir — Catatan Keuangan Pribadi

Aplikasi React + Vite untuk mencatat pemasukan dan pengeluaran, melihat
ringkasan saldo, memfilter transaksi per bulan dan jenis, serta mencari nama
atau kategori. Baca [`PRD.md`](./PRD.md) dan [`RULES.md`](./RULES.md) sebelum
mengubah kode.

## Jalankan lokal

```powershell
npm install
npm run dev
```

Uji tambah transaksi valid/tidak valid, ringkasan saldo, pencarian, filter,
hapus, pilihan periode, dan persistensi setelah refresh.

## Rencana tiga Pull Request

1. `feat/transaction-form` — form dan validasi.
2. `feat/transaction-list` — daftar, hapus, dan empty state.
3. `feat/search-summary` — pencarian, filter, ringkasan transaksi.

Setiap fitur dikerjakan pada feature branch, dibangun dan diuji sebelum PR.
Cantumkan skenario uji dan ambil screenshot Preview Vercel sebelum merge.

## Deploy Vercel

Import repositori ke Vercel. Tetapkan **Root Directory** ke
`pertemuan-6/proyek-akhir` (atau folder aplikasi akhir jika repo proyek dibuat
terpisah), Framework **Vite**, Build Command `npm run build`, Output Directory
`dist`, Install Command `npm install`. Deploy `main` untuk Production dan uji
Preview pada setiap PR.

## Batasan penyimpanan

Data menggunakan `localStorage` browser dengan kunci
`catatan-keuangan-transactions`. Data hanya tersedia pada browser/perangkat
tersebut. Aplikasi ini tidak terhubung ke backend dan bukan pengganti layanan
keuangan atau pencatatan akuntansi.
