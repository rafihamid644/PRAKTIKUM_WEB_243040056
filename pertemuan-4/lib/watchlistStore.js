const dataAwal = [
  { id: 1, judul: "Interstellar", genre: "Sci-Fi", tahun: 2014, status: "Selesai" },
  { id: 2, judul: "Spirited Away", genre: "Animasi", tahun: 2001, status: "Akan ditonton" },
  { id: 3, judul: "The Grand Budapest Hotel", genre: "Komedi", tahun: 2014, status: "Sedang ditonton" },
];

if (!globalThis.watchlistStore) {
  globalThis.watchlistStore = [...dataAwal];
}

export function getWatchlist() {
  return globalThis.watchlistStore;
}

export function setWatchlist(watchlist) {
  globalThis.watchlistStore = watchlist;
}

export const statusWatchlist = ["Akan ditonton", "Sedang ditonton", "Selesai"];

export function validasiFilm(film, partial = false) {
  if (!film || typeof film !== "object" || Array.isArray(film)) {
    return "Body harus berupa objek JSON.";
  }

  const fieldDiizinkan = ["judul", "genre", "tahun", "status"];
  const fieldTidakDiizinkan = Object.keys(film).find((field) => !fieldDiizinkan.includes(field));
  if (fieldTidakDiizinkan) return `Field "${fieldTidakDiizinkan}" tidak dikenali.`;
  if (Object.keys(film).length === 0) return "Body tidak boleh kosong.";
  if (!partial && (!("judul" in film) || !("genre" in film) || !("tahun" in film))) {
    return "Judul, genre, dan tahun wajib diisi.";
  }

  if ("judul" in film && (typeof film.judul !== "string" || !film.judul.trim())) {
    return "Judul wajib berupa teks dan tidak boleh kosong.";
  }
  if ("genre" in film && (typeof film.genre !== "string" || !film.genre.trim())) {
    return "Genre wajib berupa teks dan tidak boleh kosong.";
  }
  if ("tahun" in film &&
    (!Number.isInteger(film.tahun) || film.tahun < 1888 || film.tahun > new Date().getFullYear() + 5)) {
    return "Tahun harus berupa bilangan bulat yang valid.";
  }
  if ("status" in film && !statusWatchlist.includes(film.status)) {
    return `Status harus salah satu dari: ${statusWatchlist.join(", ")}.`;
  }
  return "";
}
