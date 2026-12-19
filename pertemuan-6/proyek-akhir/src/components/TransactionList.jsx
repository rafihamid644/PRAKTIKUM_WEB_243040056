import { useMemo, useState } from "react";

const filters = ["Semua", "Pemasukan", "Pengeluaran"];

function formatDate(date) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

function formatMonth(month) {
  return new Intl.DateTimeFormat("id-ID", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${month}-01T00:00:00Z`));
}

function TransactionList({
  transactions,
  onDeleteTransaction,
  formatCurrency,
  month,
}) {
  const [filter, setFilter] = useState("Semua");
  const [query, setQuery] = useState("");
  const visibleTransactions = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("id");
    return [...transactions]
      .filter((transaction) => {
        const matchesType =
          filter === "Semua" || transaction.type === filter;
        const matchesSearch = `${transaction.title} ${transaction.category}`
          .toLocaleLowerCase("id")
          .includes(normalizedQuery);
        return matchesType && matchesSearch;
      })
      .sort((first, second) => second.date.localeCompare(first.date));
  }, [filter, query, transactions]);

  return (
    <section className="transactions-card" aria-labelledby="transactions-heading">
      <div className="finance-section-heading transactions-heading">
        <span className="section-index">02</span>
        <div>
          <h2 id="transactions-heading">Riwayat transaksi</h2>
          <p>Catatan untuk {formatMonth(month)}</p>
        </div>
        <span className="transaction-count">{transactions.length}</span>
      </div>

      <label className="transaction-search">
        <span aria-hidden="true">⌕</span>
        <span className="visually-hidden">Cari transaksi berdasarkan nama atau kategori</span>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Cari transaksi atau kategori..."
        />
        {query && (
          <button
            className="clear-transaction-search"
            type="button"
            onClick={() => setQuery("")}
            aria-label="Hapus pencarian"
          >
            ×
          </button>
        )}
      </label>

      <div className="transaction-filters" aria-label="Filter jenis transaksi">
        {filters.map((option) => (
          <button
            key={option}
            type="button"
            className={filter === option ? "transaction-filter active" : "transaction-filter"}
            aria-pressed={filter === option}
            onClick={() => setFilter(option)}
          >
            {option}
          </button>
        ))}
      </div>

      {visibleTransactions.length === 0 ? (
        <div className="transaction-empty">
          <span aria-hidden="true">◌</span>
          <p>
            {transactions.length === 0
              ? "Belum ada transaksi pada bulan ini."
              : "Tidak ada transaksi yang cocok dengan pencarian."}
          </p>
        </div>
      ) : (
        <ul className="transaction-items">
          {visibleTransactions.map((transaction) => (
            <li className="transaction-row" key={transaction.id}>
              <span
                className={
                  transaction.type === "Pemasukan"
                    ? "transaction-mark mark-income"
                    : "transaction-mark mark-expense"
                }
                aria-hidden="true"
              >
                {transaction.type === "Pemasukan" ? "↓" : "↑"}
              </span>
              <span className="transaction-description">
                <strong>{transaction.title}</strong>
                <span>{transaction.category} <i /> {formatDate(transaction.date)}</span>
              </span>
              <span
                className={
                  transaction.type === "Pemasukan"
                    ? "transaction-amount amount-income"
                    : "transaction-amount"
                }
              >
                {transaction.type === "Pemasukan" ? "+" : "−"}
                {formatCurrency(transaction.amount)}
              </span>
              <button
                className="remove-transaction"
                type="button"
                onClick={() => onDeleteTransaction(transaction.id)}
                aria-label={`Hapus transaksi ${transaction.title}`}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="transactions-footer">
        Menampilkan {visibleTransactions.length} dari {transactions.length} transaksi
      </div>
    </section>
  );
}

export default TransactionList;
