import { NextResponse } from "next/server";
import { getWatchlist, setWatchlist, statusWatchlist, validasiFilm } from "@/lib/watchlistStore";

export async function GET() {
  const data = getWatchlist();
  return NextResponse.json({ total: data.length, data });
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ pesan: "Format JSON tidak valid." }, { status: 400 });
  }

  const pesanValidasi = validasiFilm(body);
  if (pesanValidasi) {
    return NextResponse.json({ pesan: pesanValidasi }, { status: 400 });
  }

  const daftar = getWatchlist();
  const filmBaru = {
    id: daftar.reduce((idTerbesar, film) => Math.max(idTerbesar, film.id), 0) + 1,
    judul: body.judul.trim(),
    genre: body.genre.trim(),
    tahun: body.tahun,
    status: body.status || statusWatchlist[0],
  };
  setWatchlist([...daftar, filmBaru]);

  return NextResponse.json({ pesan: "Film berhasil ditambahkan.", data: filmBaru }, { status: 201 });
}
