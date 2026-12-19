# Product Requirements Document — Papan Kanban Tugas Mandiri

## 1. Tujuan

Membangun aplikasi React untuk mencatat tugas praktikum, mengatur prioritas dan
status, mencari tugas, serta menyimpan perubahan di browser.

## 2. Pengguna dan kebutuhan

Mahasiswa praktikan ingin mencatat pekerjaan, menemukan tugas dengan cepat,
menandai pekerjaan yang selesai, dan melihat progres tanpa kehilangan data saat
halaman dimuat ulang.

## 3. Fitur

### Iterasi 1 — Form tugas

- Komponen `src/components/TaskForm.jsx` menerima prop `onAddTask`.
- Judul wajib diisi setelah spasi di awal/akhir dihapus; panjang maksimal 60
  karakter.
- Pilihan prioritas harus salah satu dari `Rendah`, `Sedang`, atau `Tinggi`.
- Tombol Tambah nonaktif jika judul kosong atau melebihi 60 karakter.
- Submit mengirim objek `{ id: Date.now(), title, priority, completed: false }`
  dan mengosongkan judul.

### Iterasi 2 — Daftar dan status tugas

- Komponen `src/components/TaskList.jsx` menerima `tasks`, `onToggleTask`, dan
  `onDeleteTask`.
- Tersedia filter `Semua`, `Aktif`, dan `Selesai`.
- Setiap tugas menampilkan checkbox status, judul, badge prioritas, dan tombol
  hapus.
- Ringkasan jumlah selesai dan pesan kosong selalu sesuai dengan daftar/filter.
- Perubahan data menggunakan pembaruan state immutable.

### Iterasi 3 — Pencarian tugas

- Pencarian mencocokkan judul tanpa membedakan huruf besar/kecil.
- Pencarian dapat dipakai bersamaan dengan filter status.
- Tombol hapus pencarian mengosongkan kata kunci.
- Pesan kosong membedakan daftar yang belum memiliki tugas dari hasil pencarian
  atau filter yang tidak menemukan tugas.

## 4. Kontrak data

Array `tasks` menggunakan objek dengan empat kunci berikut:

```json
{
  "id": 1734230000000,
  "title": "Menyusun dokumen PRD proyek",
  "priority": "Tinggi",
  "completed": false
}
```

Nilai `priority`: `Rendah`, `Sedang`, `Tinggi`. Nilai `completed` bertipe
boolean.

## 5. Persistensi

- Simpan array ke `localStorage` dengan kunci `kanban-mandiri-tasks`.
- Saat dibuka kembali, pulihkan data yang valid dari kunci tersebut.
- Data rusak atau kegagalan penyimpanan harus dilaporkan dengan jelas; jangan
  membuat seolah-olah data telah tersimpan.

## 6. Kriteria penerimaan

1. Tambah, cari, filter, tandai selesai, dan hapus tugas dapat digunakan.
2. Pencarian judul tidak peka huruf besar/kecil dan dapat digabung dengan filter.
3. Tugas tetap tersimpan setelah memuat ulang halaman.
4. Badge prioritas memiliki warna yang berbeda dan antarmuka dapat digunakan
   pada layar ponsel.
5. `npm run build` selesai tanpa error.

## 7. Di luar cakupan

Akun pengguna, sinkronisasi cloud, dan database tidak termasuk. Data berada
secara lokal di browser yang digunakan.
