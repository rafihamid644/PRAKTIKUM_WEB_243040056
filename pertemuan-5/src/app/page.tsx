import { createNote, deleteNote, updateNote } from "./actions";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const categories = ["Kuliah", "Pribadi", "Umum"];

export default async function NotesPage() {
  const notes = await prisma.note.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <>
      <section className="hero">
        <p className="eyebrow">PERTEMUAN 05 · LATIHAN IN-LAB</p>
        <h1>Catatan praktikum.</h1>
        <p>
          Kelola catatan persisten dengan Prisma ORM, Server Actions, dan
          Supabase. Pilih kategori untuk melengkapi Latihan 1 dan 2.
        </p>
      </section>

      <section className="panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">CREATE</p>
            <h2>Catatan baru</h2>
          </div>
          <span className="step-number">01</span>
        </div>
        <form action={createNote} className="form-grid">
          <label>
            Judul
            <input name="title" placeholder="Contoh: Ringkasan praktikum" required />
          </label>
          <label>
            Kategori
            <select name="category" defaultValue="Umum">
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>
          <label className="full-width">
            Isi catatan
            <textarea
              name="content"
              placeholder="Tuliskan hal penting yang dipelajari..."
              rows={4}
              required
            />
          </label>
          <button className="button button-primary full-width" type="submit">
            Simpan catatan <span aria-hidden="true">↗</span>
          </button>
        </form>
      </section>

      <section className="list-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">READ · UPDATE · DELETE</p>
            <h2>Semua catatan <span className="count">{notes.length}</span></h2>
          </div>
          <span className="muted">Tersimpan di database</span>
        </div>

        {notes.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">✳</span>
            <h3>Belum ada catatan</h3>
            <p>Catatan baru akan muncul di sini setelah disimpan.</p>
          </div>
        ) : (
          <div className="card-list">
            {notes.map((note) => (
              <article className="note-card" key={note.id}>
                <form action={updateNote} className="form-grid">
                  <input type="hidden" name="id" value={note.id} />
                  <label>
                    Judul
                    <input name="title" defaultValue={note.title} required />
                  </label>
                  <label>
                    Kategori
                    <select name="category" defaultValue={note.category}>
                      {categories.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="full-width">
                    Isi
                    <textarea
                      name="content"
                      defaultValue={note.content}
                      rows={3}
                      required
                    />
                  </label>
                  <div className="card-actions full-width">
                    <span className="badge">{note.category}</span>
                    <button className="button button-secondary" type="submit">
                      Simpan perubahan
                    </button>
                  </div>
                </form>
                <form action={deleteNote} className="delete-form">
                  <input type="hidden" name="id" value={note.id} />
                  <button className="button button-danger" type="submit">
                    Hapus
                  </button>
                </form>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
