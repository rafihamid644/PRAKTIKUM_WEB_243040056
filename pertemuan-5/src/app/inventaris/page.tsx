import {
  createInventoryItem,
  deleteInventoryItem,
  updateInventoryItem,
} from "../actions";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

type InventoryPageProps = {
  searchParams: Promise<{ q?: string }>;
};

export default async function InventoryPage({
  searchParams,
}: InventoryPageProps) {
  const { q = "" } = await searchParams;
  const query = q.trim();
  const items = await prisma.inventoryItem.findMany({
    where: query
      ? {
          OR: [
            { name: { contains: query, mode: "insensitive" } },
            { category: { contains: query, mode: "insensitive" } },
          ],
        }
      : undefined,
    orderBy: { createdAt: "desc" },
  });

  return (
    <>
      <section className="hero">
        <p className="eyebrow">TUGAS TERSTRUKTUR · INVENTARIS LAB</p>
        <h1>Perlengkapan, tercatat.</h1>
        <p>
          Aplikasi inventaris dengan empat tipe data, pencarian Prisma
          <code> contains</code>, serta siklus CRUD lengkap melalui Server
          Actions.
        </p>
      </section>

      <section className="panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">CREATE</p>
            <h2>Tambah barang</h2>
          </div>
          <span className="step-number">01</span>
        </div>
        <form action={createInventoryItem} className="form-grid">
          <label>
            Nama barang
            <input name="name" placeholder="Contoh: Kabel HDMI" required />
          </label>
          <label>
            Kategori
            <input name="category" placeholder="Contoh: Aksesori" required />
          </label>
          <label>
            Jumlah
            <input name="quantity" type="number" min="0" defaultValue="1" required />
          </label>
          <label className="checkbox-field">
            <input name="isAvailable" type="checkbox" defaultChecked />
            Tersedia untuk dipinjam
          </label>
          <button className="button button-primary full-width" type="submit">
            Tambahkan ke inventaris <span aria-hidden="true">↗</span>
          </button>
        </form>
      </section>

      <section className="list-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">READ · UPDATE · DELETE</p>
            <h2>Daftar barang <span className="count">{items.length}</span></h2>
          </div>
          <span className="muted">Database inventaris</span>
        </div>

        <form action="/inventaris" className="search-form">
          <label className="sr-only" htmlFor="search">
            Cari nama atau kategori barang
          </label>
          <input
            id="search"
            name="q"
            defaultValue={query}
            placeholder="Cari nama atau kategori..."
          />
          <button className="button button-secondary" type="submit">
            Cari
          </button>
          {query && (
            <a className="clear-search" href="/inventaris">
              Hapus pencarian
            </a>
          )}
        </form>

        {items.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">⌕</span>
            <h3>{query ? "Barang tidak ditemukan" : "Inventaris masih kosong"}</h3>
            <p>
              {query
                ? "Coba kata kunci lain atau hapus pencarian."
                : "Barang baru akan tercatat di daftar ini."}
            </p>
          </div>
        ) : (
          <div className="card-list">
            {items.map((item) => (
              <article className="note-card inventory-card" key={item.id}>
                <form action={updateInventoryItem} className="form-grid">
                  <input type="hidden" name="id" value={item.id} />
                  <label>
                    Nama barang
                    <input name="name" defaultValue={item.name} required />
                  </label>
                  <label>
                    Kategori
                    <input name="category" defaultValue={item.category} required />
                  </label>
                  <label>
                    Jumlah
                    <input
                      name="quantity"
                      type="number"
                      min="0"
                      defaultValue={item.quantity}
                      required
                    />
                  </label>
                  <label className="checkbox-field">
                    <input
                      name="isAvailable"
                      type="checkbox"
                      defaultChecked={item.isAvailable}
                    />
                    Tersedia untuk dipinjam
                  </label>
                  <div className="card-actions full-width">
                    <span className={`badge ${item.isAvailable ? "" : "badge-muted"}`}>
                      {item.isAvailable ? "Tersedia" : "Tidak tersedia"}
                    </span>
                    <button className="button button-secondary" type="submit">
                      Simpan perubahan
                    </button>
                  </div>
                </form>
                <form action={deleteInventoryItem} className="delete-form">
                  <input type="hidden" name="id" value={item.id} />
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
