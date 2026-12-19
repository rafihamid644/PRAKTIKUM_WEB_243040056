# Pertemuan 6 — Vibe Coding, GitHub Workflow, dan Vercel

Repositori ini memuat aplikasi tutorial **Papan Kanban Tugas Mandiri** dan
proyek akhir **Catatan Keuangan Pribadi**. Keduanya dibuat dengan React + Vite,
tanpa library UI eksternal, dan siap dibangun untuk Vercel.

## Struktur

```text
pertemuan-6/
├── PRD.md
├── RULES.md
├── src/                         # Tutorial Kanban + pencarian
└── proyek-akhir/                # Aplikasi Catatan Keuangan mandiri
    ├── PRD.md
    ├── RULES.md
    └── src/
```

## Tutorial 1 — Menyiapkan proyek dan kontrak spesifikasi

Berkas `PRD.md` dan `RULES.md` di folder ini menjadi sumber kebenaran. Untuk
membangun ulang dari Vite jika dibutuhkan:

```powershell
npm create vite@latest pertemuan-6 -- --template react
cd pertemuan-6
npm install
```

Sebelum meminta AI membuat kode, baca kedua berkas spesifikasi. Pecah pekerjaan
menjadi komponen kecil dan cocokkan nama properti dengan PRD.

## Tutorial 2 — Membuat dan menguji Kanban

1. Buka terminal di folder `pertemuan-6`, lalu jalankan `npm install`.
2. Jalankan `npm run dev`, buka URL lokal yang dicetak Vite.
3. Tambahkan tugas, pilih prioritas, cari judul (pencarian tidak peka kapital),
   gabungkan pencarian dengan filter status, tandai selesai, lalu hapus tugas.
4. Muat ulang halaman untuk memastikan tugas tersimpan pada
   `localStorage["kanban-mandiri-tasks"]`.
5. Jalankan `npm run lint` dan `npm run build` sebelum membuat Pull Request.

Prompt iterasi form:

> Baca `PRD.md` bagian Iterasi 1 dan `RULES.md`. Implementasikan hanya
> `src/components/TaskForm.jsx`. Pertahankan kontrak objek tugas persis seperti
> PRD, validasi judul 1–60 karakter dan jangan menambahkan dependensi.

Prompt iterasi daftar dan pencarian:

> Baca `PRD.md` bagian Iterasi 2–3, `RULES.md`, serta CSS yang ada.
> Implementasikan hanya `src/components/TaskList.jsx` dengan filter Semua/Aktif/
> Selesai, pencarian judul, pesan kosong yang informatif, badge prioritas,
> checkbox, dan tombol hapus. Jangan mengubah kontrak data.

Audit hasil AI: baca `git diff`, jalankan setiap skenario di browser, dan
perbaiki masalah sebelum commit. Jangan mengunggah hasil AI yang belum diperiksa.

## Tutorial 3 — Unggah ke GitHub dan undang Collaborator

Buat repositori GitHub kosong milik sendiri, lalu dari folder `pertemuan-6`:

```powershell
git init
git branch -M main
git add .
git commit -m "chore: siapkan proyek dan spesifikasi modul 6"
git remote add origin https://github.com/USERNAME/papan-kanban-mandiri.git
git push -u origin main
```

Ganti `USERNAME` dengan nama akun Anda. Setelah push, buka **Settings →
Collaborators** di repositori, pilih **Add people**, masukkan username dosen,
asisten, atau rekan peninjau, lalu kirim undangan. Catat status undangan dan
ambil screenshot sebagai bukti. Jangan menuliskan kredensial akun di repositori.

## Tutorial 4 — Tiga Feature Branch, Pull Request, Preview, dan `git pull`

Hubungkan repositori GitHub ke Vercel terlebih dahulu (Tutorial 6). Setiap PR
akan memicu Preview Deployment.

1. Pastikan cabang utama terbaru: `git switch main` lalu
   `git pull origin main`.
2. Untuk setiap fitur, buat cabang berbeda, misalnya:

   ```powershell
   git switch -c feat/task-form
   ```

3. Kerjakan **satu** perubahan kecil. Jalankan lint/build, lalu commit dan push:

   ```powershell
   npm run lint
   npm run build
   git add .
   git commit -m "feat: tambah form tugas tervalidasi"
   git push -u origin feat/task-form
   ```

4. Buat PR ke `main`. Jelaskan masalah, perubahan, langkah uji, dan kriteria
   penerimaan. Tunggu komentar bot Vercel, buka Preview URL, lalu uji fitur.
5. Periksa tab **Files changed**, minta Collaborator meninjau (atau lakukan
   self-review bila belum ada), lalu merge PR.
6. Sinkronkan hasil merge di komputer:

   ```powershell
   git switch main
   git pull origin main
   ```

7. Ulangi untuk `feat/task-filters` dan `feat/search`. Simpan tautan ketiga PR
   dan screenshot Preview sebagai bukti. Jangan mengerjakan semua fitur langsung
   di `main`.

## Tutorial 5 — Simulasi dan resolusi merge conflict dengan aman

Gunakan repositori tugas, bukan repositori penting. Simulasi ini sengaja
mengubah baris yang sama dari dua tempat:

1. Buat dan push cabang latihan: `git switch main`, `git pull origin main`,
   `git switch -c latihan/simulasi-konflik`, lalu push cabang itu.
2. Di GitHub, pilih cabang `latihan/simulasi-konflik`, edit baris judul
   aplikasi pada `src/App.jsx`, lalu commit perubahan remote.
3. Sebelum pull, ubah baris judul yang sama di VS Code lokal, commit perubahan
   lokal, lalu jalankan:

   ```powershell
   git pull --no-rebase origin latihan/simulasi-konflik
   ```

4. Saat Git melaporkan konflik, buka berkas yang disebutkan, tentukan isi akhir,
   dan hapus semua penanda `<<<<<<<`, `=======`, serta `>>>>>>>`.
5. Verifikasi tidak ada penanda tersisa, lalu selesaikan merge:

   ```powershell
   git add src/App.jsx
   git commit -m "chore: selesaikan simulasi merge conflict"
   git push origin latihan/simulasi-konflik
   ```

6. Buka PR cabang latihan ke `main` dan simpan bukti konflik, resolusi, serta
   merge. Pastikan `main` tidak ditinggalkan dalam keadaan konflik.

## Tutorial 6 — Deploy ke Vercel

1. Login ke Vercel menggunakan GitHub, pilih **Add New → Project**, lalu import
   repositori tugas.
2. Untuk aplikasi Kanban, atur **Root Directory** ke `pertemuan-6` bila
   repositori Anda adalah folder kelas. Framework preset: **Vite**; Build
   Command: `npm run build`; Output Directory: `dist`; Install Command:
   `npm install`.
3. Deploy cabang `main`, buka Production URL, lalu uji tambah/cari/ubah/hapus
   tugas. Setiap PR berikutnya seharusnya memunculkan Preview URL.
4. Salin Production URL ke kolom Website/About repositori GitHub dan masukkan
   ke laporan.

### Deploy proyek akhir Catatan Keuangan

Proyek akhir berada di folder terpisah. Buat Vercel project kedua dari
repositori yang sama dan tetapkan **Root Directory** ke
`pertemuan-6/proyek-akhir`; gunakan preset Vite, `npm run build`, dan `dist`.
Data aplikasi ini disimpan lokal di browser, bukan pada database atau akun
pengguna.

## Proyek Mandiri Akhir — Catatan Keuangan Pribadi

Aplikasi lengkap yang dapat dicoba ada di [`proyek-akhir/`](./proyek-akhir/).
Baca [`proyek-akhir/PRD.md`](./proyek-akhir/PRD.md) dan
[`proyek-akhir/RULES.md`](./proyek-akhir/RULES.md) terlebih dahulu. Jalankan
secara terpisah:

```powershell
cd proyek-akhir
npm install
npm run dev
```

Tugas mandiri tetap harus memiliki **tiga PR nyata** di repositori masing-masing.
Gunakan feature branch terpisah, misalnya:

1. `feat/transaction-form` — form pemasukan/pengeluaran dan validasi.
2. `feat/transaction-list` — daftar transaksi dan hapus transaksi.
3. `feat/search-summary` — pencarian, filter jenis, dan ringkasan saldo.

Tinjau dan uji Preview URL pada setiap PR sebelum merge. Aplikasi contoh ini
menjadi titik awal yang bisa diaudit; riwayat PR, undangan, konflik, dan
screenshot harus berasal dari akun/repo mahasiswa sendiri, bukan dibuat-buat.

## Laporan individu dan bukti pengumpulan

Gunakan struktur berikut saat menyiapkan PDF laporan:

1. Sampul: nama, NPM, kelas, judul, dan tanggal.
2. Tujuan proyek, kebutuhan pengguna, dan ringkasan pilihan teknologi.
3. Screenshot PRD/RULES serta implementasi aplikasi.
4. URL repositori, tiga PR, ringkasan review, dan screenshot Preview.
5. Bukti undangan Collaborator dan hasil uji Preview.
6. Bukti `git pull` dan satu simulasi merge conflict berikut penyelesaiannya.
7. Screenshot pengujian fitur dan bukti Production Deployment.
8. **Link Vercel Production** Catatan Keuangan dan kesimpulan individu.

### Checklist pengumpulan

- [ ] Collaborator diundang; status undangan dapat dibuktikan.
- [ ] Preview URL diuji sebelum merge.
- [ ] Tiga PR dari feature branch berbeda sudah di-review dan di-merge.
- [ ] Riwayat mencatat `git pull` dan satu merge conflict yang diselesaikan.
- [ ] Catatan Keuangan aktif di Vercel dan URL publik dapat dibuka.
- [ ] PDF laporan memuat tautan repo, PR, Preview/Production, serta screenshot.

## Validasi lokal

```powershell
npm run lint
npm run build
```

Jalankan perintah yang sama dari folder `proyek-akhir` untuk memvalidasi
aplikasi akhir.
