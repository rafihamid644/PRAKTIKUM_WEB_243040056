# Aturan Teknis Proyek

1. Gunakan React Functional Components berkas `.jsx`, tanpa TypeScript.
2. Jangan memasang library CSS atau ikon eksternal; gunakan CSS proyek dan
   karakter ikon sederhana.
3. Simpan komponen anak di `src/components/`.
4. Ikuti nama prop dan kontrak data pada `PRD.md`; jangan mengubah nama
   `id`, `title`, `priority`, atau `completed`.
5. Perbarui array/objek state secara immutable.
6. Validasi input sebelum menyimpan dan tampilkan umpan balik yang jelas.
7. Jangan menambahkan fitur, dependensi, atau berkas rahasia di luar kebutuhan
   PRD.
8. Uji perubahan di browser dan jalankan `npm run build` sebelum membuat Pull
   Request.
9. Jangan commit `.env`, token, kata sandi, atau data pribadi.
