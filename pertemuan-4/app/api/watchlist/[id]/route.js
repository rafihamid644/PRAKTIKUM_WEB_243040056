import { NextResponse } from "next/server";
import { getWatchlist, setWatchlist, validasiFilm } from "@/lib/watchlistStore";

function cariFilm(id) {
  if (!/^[1-9]\d*$/.test(id)) return null;
  return getWatchlist().find((film) => film.id === Number(id)) || null;
}

export async function GET(_request, { params }) {
  const { id } = await params;
  const film = cariFilm(id);
  if (!film) {
    return NextResponse.json({ pesan: `Film dengan ID ${id} tidak ditemukan.` }, { status: 404 });
  }
  return NextResponse.json({ data: film });
}

export async function PATCH(request, { params }) {
  const { id } = await params;
  const film = cariFilm(id);
  if (!film) {
    return NextResponse.json({ pesan: `Film dengan ID ${id} tidak ditemukan.` }, { status: 404 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ pesan: "Format JSON tidak valid." }, { status: 400 });
  }

  const pesanValidasi = validasiFilm(body, true);
  if (pesanValidasi) {
    return NextResponse.json({ pesan: pesanValidasi }, { status: 400 });
  }

  const filmDiperbarui = {
    ...film,
    ...body,
    ...(typeof body.judul === "string" ? { judul: body.judul.trim() } : {}),
    ...(typeof body.genre === "string" ? { genre: body.genre.trim() } : {}),
  };
  setWatchlist(getWatchlist().map((item) => item.id === film.id ? filmDiperbarui : item));

  return NextResponse.json({ pesan: "Film berhasil diperbarui.", data: filmDiperbarui });
}

export async function DELETE(_request, { params }) {
  const { id } = await params;
  const film = cariFilm(id);
  if (!film) {
    return NextResponse.json({ pesan: `Film dengan ID ${id} tidak ditemukan.` }, { status: 404 });
  }

  setWatchlist(getWatchlist().filter((item) => item.id !== film.id));
  return NextResponse.json({ pesan: `Film "${film.judul}" berhasil dihapus.` });
}
