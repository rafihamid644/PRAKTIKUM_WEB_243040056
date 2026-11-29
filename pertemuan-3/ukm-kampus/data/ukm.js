// data/ukm.js
// Data contoh (fiktif) untuk keperluan praktikum.
export const daftarUkm = [
  {
    id: 'robotik',
    nama: 'UKM Robotik',
    kategori: 'Teknologi',
    ikon: '🤖',
    anggota: 45,
    status: 'Buka Pendaftaran',
    ringkasan:
      'Wadah mahasiswa untuk merancang, merakit, dan memprogram robot serta mengikuti kontes robot tingkat nasional.',
    jadwal: 'Selasa & Kamis, 16.00 - 18.00 WIB',
    lokasi: 'Lab Mekatronika, Gedung B Lantai 2',
    kontak: '@robotik.kampus',
  },
  {
    id: 'fotografi',
    nama: 'UKM Fotografi',
    kategori: 'Seni',
    ikon: '📷',
    anggota: 60,
    status: 'Buka Pendaftaran',
    ringkasan:
      'Belajar teknik memotret, editing foto, dan hunting bersama. Cocok untuk pemula maupun yang sudah mahir.',
    jadwal: 'Sabtu, 09.00 - 12.00 WIB',
    lokasi: 'Sekretariat UKM, Gedung Mahasiswa',
    kontak: '@foto.kampus',
  },
  {
    id: 'paduan-suara',
    nama: 'Paduan Suara Mahasiswa',
    kategori: 'Seni',
    ikon: '🎤',
    anggota: 38,
    status: 'Penuh',
    ringkasan:
      'Latihan vokal dan harmonisasi untuk tampil di wisuda, dies natalis, dan berbagai lomba paduan suara.',
    jadwal: 'Rabu, 15.30 - 17.30 WIB',
    lokasi: 'Aula Utama Kampus',
    kontak: '@pasma.kampus',
  },
  {
    id: 'basket',
    nama: 'UKM Basket',
    kategori: 'Olahraga',
    ikon: '🏀',
    anggota: 52,
    status: 'Buka Pendaftaran',
    ringkasan:
      'Latihan rutin dan turnamen antar kampus. Terbuka untuk putra dan putri dengan seleksi ringan.',
    jadwal: 'Senin & Jumat, 16.00 - 18.00 WIB',
    lokasi: 'Lapangan Basket Kampus',
    kontak: '@basket.kampus',
  },
  {
    id: 'pecinta-alam',
    nama: 'Pecinta Alam',
    kategori: 'Olahraga',
    ikon: '⛰️',
    anggota: 41,
    status: 'Penuh',
    ringkasan:
      'Pendakian, susur gua, dan kegiatan konservasi lingkungan dengan pelatihan keselamatan yang terstruktur.',
    jadwal: 'Jumat, 18.30 - 20.30 WIB',
    lokasi: 'Sekretariat UKM, Gedung Mahasiswa',
    kontak: '@mapala.kampus',
  },
  {
    id: 'debat',
    nama: 'Komunitas Debat',
    kategori: 'Akademik',
    ikon: '🗣️',
    anggota: 29,
    status: 'Buka Pendaftaran',
    ringkasan:
      'Mengasah kemampuan berpikir kritis, berargumen, dan public speaking lewat latihan mosi dan kompetisi debat.',
    jadwal: 'Kamis, 15.00 - 17.00 WIB',
    lokasi: 'Ruang Seminar, Gedung A',
    kontak: '@debat.kampus',
  },
];

export const daftarKegiatan = [
  { tanggal: '12 Januari 2027', judul: 'Open Recruitment UKM Semester Genap', ukm: 'Semua UKM' },
  { tanggal: '25 Januari 2027', judul: 'Workshop Dasar Mikrokontroler', ukm: 'UKM Robotik' },
  { tanggal: '8 Februari 2027', judul: 'Photo Walk Kota Tua', ukm: 'UKM Fotografi' },
  { tanggal: '20 Februari 2027', judul: 'Turnamen Basket Antar Fakultas', ukm: 'UKM Basket' },
  { tanggal: '6 Maret 2027', judul: 'Konser Musik Kampus', ukm: 'Paduan Suara Mahasiswa' },
];
