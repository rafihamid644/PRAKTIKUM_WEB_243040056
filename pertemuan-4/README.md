# Praktikum Web - Modul 4: Data Fetching & Route Handlers

**LayarKita** adalah aplikasi Next.js 16 untuk mengelola watchlist film dan menjelajahi serial TV dari TVmaze.

## Persiapan dan menjalankan

Gunakan Node.js versi 20.9 atau lebih baru. Dari folder proyek, jalankan:

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`. Perintah pemeriksaan:

```bash
npm run lint
npm run build
```

## Halaman aplikasi

- `/`: tambah, lihat, edit, hapus, dan ubah status item watchlist.
- `/film`: katalog serial TV dari TVmaze.
- `/film/[id]`: detail satu serial TV. ID yang tidak valid atau tidak tersedia menampilkan halaman 404.

Data TVmaze diminta langsung setiap kali halaman katalog atau detail diakses. Data watchlist disimpan di memori proses dan kembali ke data awal setelah server dimulai ulang.

## Endpoint watchlist

Semua endpoint mengembalikan JSON. Untuk contoh request, server lokal berjalan di `http://localhost:3000`.

### `GET /api/watchlist`

Mengambil semua item watchlist.

```http
GET http://localhost:3000/api/watchlist
```

Contoh response `200`:

```json
{
  "total": 1,
  "data": [
    {
      "id": 1,
      "judul": "Interstellar",
      "genre": "Sci-Fi",
      "tahun": 2014,
      "status": "Selesai"
    }
  ]
}
```

### `POST /api/watchlist`

Menambahkan item. `judul`, `genre`, dan `tahun` wajib diisi; status boleh berupa `Akan ditonton`, `Sedang ditonton`, atau `Selesai`.

```http
POST http://localhost:3000/api/watchlist
Content-Type: application/json

{
  "judul": "Film Contoh",
  "genre": "Drama",
  "tahun": 2022,
  "status": "Akan ditonton"
}
```

Contoh response `201`:

```json
{
  "pesan": "Film berhasil ditambahkan.",
  "data": {
    "id": 4,
    "judul": "Film Contoh",
    "genre": "Drama",
    "tahun": 2022,
    "status": "Akan ditonton"
  }
}
```

### `GET /api/watchlist/[id]`

Mengambil satu item berdasarkan ID.

```http
GET http://localhost:3000/api/watchlist/1
```

Contoh response `200`:

```json
{
  "data": {
    "id": 1,
    "judul": "Interstellar",
    "genre": "Sci-Fi",
    "tahun": 2014,
    "status": "Selesai"
  }
}
```

### `PATCH /api/watchlist/[id]`

Mengubah satu atau lebih field yang dikirim. Contoh mengubah status:

```http
PATCH http://localhost:3000/api/watchlist/1
Content-Type: application/json

{
  "status": "Sedang ditonton"
}
```

Contoh response `200`:

```json
{
  "pesan": "Film berhasil diperbarui.",
  "data": {
    "id": 1,
    "judul": "Interstellar",
    "genre": "Sci-Fi",
    "tahun": 2014,
    "status": "Sedang ditonton"
  }
}
```

### `DELETE /api/watchlist/[id]`

Menghapus satu item.

```http
DELETE http://localhost:3000/api/watchlist/1
```

Contoh response `200`:

```json
{
  "pesan": "Film \"Interstellar\" berhasil dihapus."
}
```

Input tidak valid menghasilkan status `400` dengan field `pesan`. ID tidak valid atau tidak ditemukan menghasilkan status `404`, juga dengan field `pesan`.

## Mengimpor collection ke Postman

1. Jalankan aplikasi dengan `npm run dev`.
2. Di Postman, pilih **Import**.
3. Pilih file `LayarKita_Postman_Collection.json` di folder proyek ini.
4. Buka collection **LayarKita - CRUD Watchlist**, lalu kirim request secara berurutan. Variable `baseUrl` sudah berisi `http://localhost:3000`; request POST menyimpan ID baru untuk request berikutnya.

Collection berisi contoh sukses serta pemeriksaan validasi `400` dan `404`.
