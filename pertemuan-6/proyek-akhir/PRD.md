# Product Requirements Document — Catatan Keuangan Pribadi

## 1. Tujuan

Membuat aplikasi web sederhana untuk mencatat pemasukan dan pengeluaran
individu, melihat ringkasan saldo, serta menemukan transaksi dengan pencarian
dan filter.

## 2. Pengguna dan kebutuhan

Mahasiswa ingin mencatat arus uang sehari-hari tanpa spreadsheet, memeriksa
saldo dan total pengeluaran, serta memastikan data tetap ada ketika browser
dimuat ulang.

## 3. Fitur dan iterasi Pull Request

### Iterasi 1 — Form transaksi (`feat/transaction-form`)

- Form menerima jenis `Pemasukan` atau `Pengeluaran`, judul, kategori, nominal,
  dan tanggal.
- Judul wajib diisi, maksimal 60 karakter; nominal harus berupa angka positif.
- Submit membuat transaksi dengan `id`, `type`, `title`, `category`, `amount`,
  dan `date`, lalu mereset form.

### Iterasi 2 — Daftar transaksi (`feat/transaction-list`)

- Tampilkan transaksi terbaru lebih dahulu.
- Tampilkan jenis, judul, kategori, tanggal, dan nominal.
- Pengguna dapat menghapus transaksi; aksi memperbarui state secara immutable.
- Tampilkan keadaan kosong bila belum ada transaksi.

### Iterasi 3 — Ringkasan dan pencarian (`feat/search-summary`)

- Tampilkan total pemasukan, total pengeluaran, dan saldo.
- Pencarian judul/kategori tidak peka huruf besar/kecil.
- Saat kolom pencarian berisi kata kunci, sediakan tombol untuk mengosongkannya.
- Filter tersedia untuk `Semua`, `Pemasukan`, dan `Pengeluaran`.
- Pencarian dan filter dapat digunakan bersamaan.

## 4. Kontrak data

```json
{
  "id": 1734230000000,
  "type": "Pengeluaran",
  "title": "Makan siang",
  "category": "Makanan",
  "amount": 25000,
  "date": "2026-12-19"
}
```

`type` hanya `Pemasukan` atau `Pengeluaran`; `amount` angka positif dalam
Rupiah; `date` string `YYYY-MM-DD`.

## 5. Persistensi dan privasi

- Simpan data dengan kunci `catatan-keuangan-transactions` di localStorage.
- Validasi data yang dibaca; sampaikan kegagalan baca/simpan secara terlihat.
- Tidak ada login, backend, sinkronisasi antarperangkat, atau data pengguna di
  server. Jangan masukkan informasi keuangan sensitif.

## 6. Kriteria penerimaan

1. Pengguna dapat menambah dan menghapus transaksi yang valid.
2. Total pemasukan, pengeluaran, dan saldo sesuai dengan transaksi.
3. Filter dan pencarian dapat dikombinasikan dan tidak peka kapital.
4. Data bertahan setelah halaman dimuat ulang di browser yang sama.
5. Tampilan nyaman di ponsel dan `npm run build` selesai tanpa error.
