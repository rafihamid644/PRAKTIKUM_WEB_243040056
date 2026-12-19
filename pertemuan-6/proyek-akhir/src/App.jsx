import { useEffect, useMemo, useState } from "react";
import TransactionForm from "./components/TransactionForm.jsx";
import TransactionList from "./components/TransactionList.jsx";
import "./App.css";

const STORAGE_KEY = "catatan-keuangan-transactions";
const initialTransactions = [
  {
    id: 1,
    type: "Pemasukan",
    title: "Uang saku bulanan",
    category: "Uang saku",
    amount: 1500000,
    date: "2026-12-01",
  },
  {
    id: 2,
    type: "Pengeluaran",
    title: "Buku dan alat tulis",
    category: "Pendidikan",
    amount: 125000,
    date: "2026-12-04",
  },
  {
    id: 3,
    type: "Pengeluaran",
    title: "Belanja kebutuhan",
    category: "Kebutuhan",
    amount: 220000,
    date: "2026-12-08",
  },
];

function isTransactionList(value) {
  return (
    Array.isArray(value) &&
    value.every(
      (transaction) =>
        transaction !== null &&
        typeof transaction === "object" &&
        (typeof transaction.id === "number" ||
          typeof transaction.id === "string") &&
        ["Pemasukan", "Pengeluaran"].includes(transaction.type) &&
        typeof transaction.title === "string" &&
        typeof transaction.category === "string" &&
        typeof transaction.amount === "number" &&
        Number.isFinite(transaction.amount) &&
        transaction.amount > 0 &&
        typeof transaction.date === "string" &&
        /^\d{4}-\d{2}-\d{2}$/.test(transaction.date),
    )
  );
}

function readTransactions() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === null) return initialTransactions;

    const parsed = JSON.parse(saved);
    if (isTransactionList(parsed)) return parsed;

    console.error("Data transaksi di localStorage tidak sesuai dengan PRD.");
  } catch (error) {
    console.error("Gagal membaca data transaksi dari localStorage.", error);
  }
  return initialTransactions;
}

function formatCurrency(amount) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function getLocalDate() {
  const date = new Date();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function App() {
  const [transactions, setTransactions] = useState(readTransactions);
  const [storageError, setStorageError] = useState("");
  const totalIncome = transactions
    .filter((transaction) => transaction.type === "Pemasukan")
    .reduce((sum, transaction) => sum + transaction.amount, 0);
  const totalExpenses = transactions
    .filter((transaction) => transaction.type === "Pengeluaran")
    .reduce((sum, transaction) => sum + transaction.amount, 0);
  const balance = totalIncome - totalExpenses;
  const [month, setMonth] = useState(() => getLocalDate().slice(0, 7));

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
      setStorageError("");
    } catch (error) {
      console.error("Gagal menyimpan transaksi ke localStorage.", error);
      setStorageError(
        "Perubahan belum tersimpan. Periksa ruang penyimpanan browser Anda.",
      );
    }
  }, [transactions]);

  const monthlyTransactions = useMemo(
    () =>
      transactions.filter((transaction) => transaction.date.startsWith(month)),
    [month, transactions],
  );

  function addTransaction(newTransaction) {
    setTransactions((currentTransactions) => [
      ...currentTransactions,
      newTransaction,
    ]);
  }

  function deleteTransaction(id) {
    setTransactions((currentTransactions) =>
      currentTransactions.filter((transaction) => transaction.id !== id),
    );
  }

  return (
    <main className="finance-shell">
      <header className="finance-topbar">
        <a className="finance-brand" href="/" aria-label="RuangSaldo beranda">
          <span className="finance-logo" aria-hidden="true">R</span>
          <span>ruang<span>saldo</span></span>
        </a>
        <span className="private-label"><i /> CATATAN PRIBADI</span>
      </header>

      <section className="finance-hero">
        <div>
          <p className="finance-eyebrow">KEUANGAN LEBIH TERATUR</p>
          <h1>Kenali alur uangmu.</h1>
          <p className="finance-subtitle">
            Catat seperlunya, pahami kebiasaanmu, dan rencanakan langkah
            selanjutnya.
          </p>
        </div>
        <label className="month-picker">
          <span>Periode</span>
          <input
            type="month"
            value={month}
            onChange={(event) => setMonth(event.target.value)}
            aria-label="Pilih bulan ringkasan transaksi"
          />
        </label>
      </section>

      <section className="money-summary" aria-label="Ringkasan keuangan">
        <article className="balance-card">
          <span className="summary-label">Saldo keseluruhan</span>
          <strong>{formatCurrency(balance)}</strong>
          <span className="balance-caption">Pemasukan dikurangi pengeluaran</span>
          <span className="balance-symbol" aria-hidden="true">↗</span>
        </article>
        <article className="summary-card">
          <span className="summary-icon income-icon" aria-hidden="true">↓</span>
          <span className="summary-label">Total pemasukan</span>
          <strong>{formatCurrency(totalIncome)}</strong>
          <span className="summary-caption">Semua transaksi masuk</span>
        </article>
        <article className="summary-card">
          <span className="summary-icon expense-icon" aria-hidden="true">↑</span>
          <span className="summary-label">Total pengeluaran</span>
          <strong>{formatCurrency(totalExpenses)}</strong>
          <span className="summary-caption">Semua transaksi keluar</span>
        </article>
      </section>

      <section className="finance-content">
        <section className="finance-form-card" aria-labelledby="form-heading">
          <div className="finance-section-heading">
            <span className="section-index">01</span>
            <div>
              <h2 id="form-heading">Catat transaksi</h2>
              <p>Masukkan detail pemasukan atau pengeluaran baru.</p>
            </div>
          </div>
          <TransactionForm onAddTransaction={addTransaction} />
        </section>

        <TransactionList
          transactions={monthlyTransactions}
          onDeleteTransaction={deleteTransaction}
          formatCurrency={formatCurrency}
          month={month}
        />
      </section>

      {storageError && <p className="finance-error" role="alert">{storageError}</p>}

    </main>
  );
}

export default App;
