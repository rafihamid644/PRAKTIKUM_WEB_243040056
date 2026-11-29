# UKMKampus — Direktori UKM Kampus

Tugas Terstruktur Praktikum Web Modul 3 (Next.js 16 + App Router).

## Fitur sesuai syarat tugas
- Root Layout + Active Link (`usePathname`) — `app/layout.js`, `components/Navbar.jsx`
- 3 halaman statis — `/`, `/kegiatan`, `/tentang`
- Nested Layout — `app/ukm/layout.js`
- Dynamic Route — `app/ukm/[id]/page.js` (`await params` + `notFound()`)
- `app/not-found.js`
- Client Component (`'use client'`) — `Navbar`, `FilterUkm`, `TombolGabung`

## Menjalankan
```bash
npm install
npm run dev
```
Buka http://localhost:3000
