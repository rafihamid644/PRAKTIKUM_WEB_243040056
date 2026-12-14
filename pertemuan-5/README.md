# Praktikum Web - Modul 5: Prisma ORM & Supabase

Aplikasi ini menyelesaikan eksperimen Modul 5 serta latihan dan tugas terstruktur:

- `/`: latihan catatan; model `Note` memiliki kategori dengan nilai bawaan `Umum`.
- `/inventaris`: tugas terstruktur non-catatan, lengkap CRUD dan pencarian nama/kategori dengan Prisma `contains`.
- Seluruh perubahan data dilakukan melalui Next.js Server Actions dan memanggil `revalidatePath`.

Model `InventoryItem` memakai tipe berbeda: `Int` (jumlah), `String` (nama/kategori),
`Boolean` (ketersediaan), dan `DateTime` (waktu dibuat).

## Persiapan Supabase dan Prisma

1. Buat proyek PostgreSQL di Supabase, lalu buka **Project Settings → Database → Connection string**.
2. Dari folder ini, buat `.env` dengan menyalin `.env.example`. Isi `DATABASE_URL` menggunakan URI Transaction Pooler (port `6543`, sertakan `?pgbouncer=true`), lalu isi `DIRECT_URL` sesuai URI direct/session yang didukung proyek Supabase untuk Prisma CLI (umumnya port `5432`, tanpa `pgbouncer=true`). Ganti placeholder dengan nilai proyek dan password Anda. Jangan commit `.env`.
3. Pasang dependency dan sinkronkan skema:

   ```powershell
   npm install
   npx prisma db push
   npx prisma generate
   ```

4. Jalankan aplikasi:

   ```powershell
   npm run dev
   ```

   Buka `http://localhost:3000`, lalu verifikasi tabel `Note` dan `InventoryItem` melalui **Table Editor** Supabase.

> Jangan unggah kata sandi database atau connection string ke GitHub. Jika penyediaan Supabase memakai format host/port lain, gunakan URI yang ditampilkan dashboard proyek Anda, bukan placeholder contoh.

## Troubleshooting

- **Authentication failed**: periksa password database dan encode karakter khusus dalam password sebagai URL encoding.
- **`prisma db push` timeout**: pastikan `DIRECT_URL` memakai connection string direct/session yang benar dan tidak memakai parameter `pgbouncer=true`.
- **Tipe model belum dikenal**: jalankan kembali `npx prisma db push` dan `npx prisma generate`.
- **Data tidak tampak diperbarui**: setiap Server Action sudah memanggil `revalidatePath`; pastikan koneksi database tidak terputus dan proyek Supabase tidak sedang paused.

## Uji fitur

1. Di `/`, buat catatan dengan kategori Kuliah, Pribadi, atau Umum; edit lalu hapus. Muat ulang halaman untuk memastikan data persisten.
2. Di `/inventaris`, tambah barang, cari berdasarkan nama atau kategori, edit jumlah/status, dan hapus barang.
3. Cocokkan perubahan pada kedua halaman dengan tabel terkait di Supabase.

## Bukti tugas terstruktur

Laporan akhir yang diminta modul berupa `Tugas5_NIM_NamaLengkap.pdf` dengan uraian alur Prisma/Server Actions, tangkapan layar Create/Read/Update/Delete, dan Table Editor Supabase. Ambil screenshot dari proyek serta database Supabase milik Anda setelah mengisi `.env`; kredensial Supabase tidak disertakan dalam repositori ini.

## Validasi lokal

```powershell
npm run lint
npm run typecheck
npm run build
```
