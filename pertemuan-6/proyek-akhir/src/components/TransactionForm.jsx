import { useState } from "react";

const categories = [
  "Makanan",
  "Transportasi",
  "Pendidikan",
  "Kebutuhan",
  "Uang saku",
  "Lainnya",
];

function getLocalDate() {
  const date = new Date();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function TransactionForm({ onAddTransaction }) {
  const [type, setType] = useState("Pengeluaran");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Makanan");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(getLocalDate);
  const trimmedTitle = title.trim();
  const numericAmount = Number(amount);
  const titleTooLong = title.length > 60;
  const invalid =
    trimmedTitle.length === 0 ||
    titleTooLong ||
    !Number.isFinite(numericAmount) ||
    numericAmount <= 0 ||
    !date;

  function handleSubmit(event) {
    event.preventDefault();
    if (invalid) return;

    onAddTransaction({
      id: Date.now(),
      type,
      title: trimmedTitle,
      category,
      amount: numericAmount,
      date,
    });
    setTitle("");
    setAmount("");
  }

  return (
    <form className="transaction-form" onSubmit={handleSubmit}>
      <fieldset className="type-toggle">
        <legend>Jenis transaksi</legend>
        {["Pengeluaran", "Pemasukan"].map((option) => (
          <button
            key={option}
            className={type === option ? "type-option selected" : "type-option"}
            type="button"
            aria-pressed={type === option}
            onClick={() => setType(option)}
          >
            <span aria-hidden="true">{option === "Pemasukan" ? "↓" : "↑"}</span>
            {option}
          </button>
        ))}
      </fieldset>

      <label className="field-label">
        Nama transaksi
        <input
          type="text"
          maxLength={61}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Contoh: Makan siang"
          required
        />
      </label>

      <div className="field-row">
        <label className="field-label">
          Nominal (Rp)
          <input
            type="number"
            min="1"
            step="1"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            placeholder="25000"
            required
          />
        </label>
        <label className="field-label">
          Kategori
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            {categories.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </label>
      </div>

      <label className="field-label">
        Tanggal
        <input
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
          required
        />
      </label>

      {titleTooLong && (
        <p className="transaction-validation" role="alert">
          Nama transaksi maksimal 60 karakter.
        </p>
      )}
      {amount !== "" && (!Number.isFinite(numericAmount) || numericAmount <= 0) && (
        <p className="transaction-validation" role="alert">
          Nominal harus lebih besar dari nol.
        </p>
      )}

      <button className="save-transaction" type="submit" disabled={invalid}>
        Simpan transaksi <span aria-hidden="true">↗</span>
      </button>
      <p className="form-privacy">Data tidak dikirim ke server.</p>
    </form>
  );
}

export default TransactionForm;
