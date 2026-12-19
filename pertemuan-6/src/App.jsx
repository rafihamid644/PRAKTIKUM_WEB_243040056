import { useEffect, useMemo, useState } from "react";
import TaskForm from "./components/TaskForm.jsx";
import TaskList from "./components/TaskList.jsx";
import "./App.css";

const STORAGE_KEY = "kanban-mandiri-tasks";
const initialTasks = [
  {
    id: 1,
    title: "Menyusun PRD dan aturan proyek",
    priority: "Tinggi",
    completed: false,
  },
  {
    id: 2,
    title: "Mencoba filter dan pencarian tugas",
    priority: "Sedang",
    completed: true,
  },
  {
    id: 3,
    title: "Menyiapkan Preview Deployment",
    priority: "Rendah",
    completed: false,
  },
];

function isTaskList(value) {
  return (
    Array.isArray(value) &&
    value.every(
      (task) =>
        task !== null &&
        typeof task === "object" &&
        (typeof task.id === "number" || typeof task.id === "string") &&
        typeof task.title === "string" &&
        ["Rendah", "Sedang", "Tinggi"].includes(task.priority) &&
        typeof task.completed === "boolean",
    )
  );
}

function readTasks() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === null) return initialTasks;

    const parsed = JSON.parse(saved);
    if (isTaskList(parsed)) return parsed;

    console.error("Data Kanban di localStorage tidak sesuai dengan PRD.");
  } catch (error) {
    console.error("Gagal membaca data Kanban dari localStorage.", error);
  }
  return initialTasks;
}

function App() {
  const [tasks, setTasks] = useState(readTasks);
  const [storageError, setStorageError] = useState("");
  const completedCount = tasks.filter((task) => task.completed).length;
  const activeCount = tasks.length - completedCount;
  const completion = tasks.length
    ? Math.round((completedCount / tasks.length) * 100)
    : 0;

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
      setStorageError("");
    } catch (error) {
      console.error("Gagal menyimpan data Kanban ke localStorage.", error);
      setStorageError(
        "Perubahan belum tersimpan. Periksa ruang penyimpanan browser Anda.",
      );
    }
  }, [tasks]);

  function addTask(newTask) {
    setTasks((currentTasks) => [...currentTasks, newTask]);
  }

  function toggleTask(id) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  }

  function deleteTask(id) {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== id),
    );
  }

  const progressLabel = useMemo(
    () => `${completedCount} dari ${tasks.length} tugas selesai`,
    [completedCount, tasks.length],
  );

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Papan Kanban Praktikum Web">
          <span className="brand-mark" aria-hidden="true">
            K
          </span>
          <span>ruang<span className="brand-accent">kerja</span></span>
        </a>
        <span className="module-label">PRAKTIKUM WEB <i /> MODUL 06</span>
      </header>

      <section className="intro">
        <div>
          <p className="eyebrow"><span className="live-dot" /> WORKSPACE PRAKTIKUM</p>
          <h1>Rencana yang jelas.<br /><span>Progres yang terasa.</span></h1>
          <p className="intro-copy">
            Papan Kanban sederhana untuk mengatur prioritas dan menuntaskan tugas
            praktikum—satu langkah kecil setiap hari.
          </p>
        </div>
        <div className="progress-card" aria-label={progressLabel}>
          <div className="progress-ring" style={{ "--progress": `${completion}%` }}>
            <span>{completion}<small>%</small></span>
          </div>
          <div>
            <p className="progress-title">Progres keseluruhan</p>
            <p className="progress-caption">{progressLabel}</p>
          </div>
        </div>
      </section>

      <section className="stats-grid" aria-label="Ringkasan tugas">
        <article className="stat-card">
          <span className="stat-icon stat-icon-green" aria-hidden="true">▤</span>
          <span><span className="stat-label">Total tugas</span><strong>{tasks.length}</strong></span>
          <span className="stat-note">di papan</span>
        </article>
        <article className="stat-card">
          <span className="stat-icon stat-icon-amber" aria-hidden="true">◷</span>
          <span><span className="stat-label">Sedang dikerjakan</span><strong>{activeCount}</strong></span>
          <span className="stat-note">perlu fokus</span>
        </article>
        <article className="stat-card">
          <span className="stat-icon stat-icon-blue" aria-hidden="true">✓</span>
          <span><span className="stat-label">Selesai</span><strong>{completedCount}</strong></span>
          <span className="stat-note">good job!</span>
        </article>
      </section>

      <section className="workspace">
        <div className="workspace-heading">
          <div>
            <p className="eyebrow">RUANG KERJA</p>
            <h2>Daftar tugas</h2>
          </div>
          <span className="saved-indicator"><span /> Tersimpan otomatis</span>
        </div>

        <section className="form-panel" aria-labelledby="add-task-title">
          <div className="panel-heading">
            <div className="panel-icon" aria-hidden="true">＋</div>
            <div>
              <h3 id="add-task-title">Tambahkan tugas baru</h3>
              <p>Uraikan satu hal yang ingin kamu selesaikan.</p>
            </div>
          </div>
          <TaskForm onAddTask={addTask} />
        </section>

        <TaskList
          tasks={tasks}
          onToggleTask={toggleTask}
          onDeleteTask={deleteTask}
        />
      </section>

      {storageError && <p className="storage-error" role="alert">{storageError}</p>}

      <footer className="footer">
        <span>Belajar sedikit, berkembang banyak.</span>
        <span>Data tersimpan di browser ini</span>
      </footer>
    </main>
  );
}

export default App;
