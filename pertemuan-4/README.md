# Praktikum Web - Modul 4: Data Fetching & Route Handlers

Project Next.js 16 mandiri bertema **LayarKita**, katalog film dan watchlist.

## Persiapan dan menjalankan

```bash
npm --version
npm install
npm run dev
```

Gunakan Node.js versi 20.9 atau lebih baru. Buka `http://localhost:3000`.

## Fitur tugas terstruktur

- `/`: Client Component untuk membuat, membaca, mengubah, dan menghapus film di `/api/watchlist`.
- `/film`: Server Component mengambil katalog publik TVmaze; tersedia `loading.js` dan `error.js`.
- `/film/[id]`: Detail acara dari TVmaze.
- CRUD Route Handlers:
  - `GET, POST /api/watchlist`
  - `GET, PATCH, DELETE /api/watchlist/[id]`
- Request tidak valid mendapat `400`; ID tidak valid/tidak ditemukan mendapat `404`.
- Data watchlist disimpan di memori proses untuk keperluan praktikum dan akan kembali ke data awal setelah server dimulai ulang.

## Bukti Postman dan laporan

Impor `postman_collection.json` ke Postman, jalankan server lokal, lalu jalankan seluruh request pada collection berurutan. Collection mencakup kasus sukses dan validasi `400`/`404`. Isi tangkapan layar hasil browser dan Postman di `LAPORAN_TUGAS_TERSTRUKTUR.md` setelah pengujian.
