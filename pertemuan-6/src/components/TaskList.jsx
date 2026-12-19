import { useMemo, useState } from "react";

const filters = ["Semua", "Aktif", "Selesai"];

function TaskList({ tasks, onToggleTask, onDeleteTask }) {
  const [filter, setFilter] = useState("Semua");
  const [query, setQuery] = useState("");
  const completedCount = tasks.filter((task) => task.completed).length;
  const visibleTasks = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("id");
    return tasks.filter((task) => {
      const matchesStatus =
        filter === "Semua" ||
        (filter === "Aktif" && !task.completed) ||
        (filter === "Selesai" && task.completed);
      const matchesQuery = task.title
        .toLocaleLowerCase("id")
        .includes(normalizedQuery);
      return matchesStatus && matchesQuery;
    });
  }, [filter, query, tasks]);

  return (
    <section className="task-list-panel" aria-labelledby="task-list-title">
      <div className="list-toolbar">
        <div className="list-title">
          <div>
            <h3 id="task-list-title">Semua pekerjaan</h3>
            <p>{completedCount} dari {tasks.length} tugas sudah selesai</p>
          </div>
          <span className="task-total">{tasks.length}</span>
        </div>

        <label className="search-field">
          <span className="search-icon" aria-hidden="true">⌕</span>
          <span className="visually-hidden">Cari tugas berdasarkan judul</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari tugas..."
          />
          {query && (
            <button
              className="clear-search"
              type="button"
              onClick={() => setQuery("")}
              aria-label="Hapus pencarian"
            >
              ×
            </button>
          )}
        </label>

        <div className="filter-group" aria-label="Filter status tugas">
          {filters.map((status) => (
            <button
              key={status}
              type="button"
              className={`filter-button${filter === status ? " is-active" : ""}`}
              aria-pressed={filter === status}
              onClick={() => setFilter(status)}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {visibleTasks.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon" aria-hidden="true">{query ? "⌕" : "✳"}</span>
          <h4>{tasks.length === 0 ? "Mulai dari satu tugas kecil" : "Belum ada yang cocok"}</h4>
          <p>
            {tasks.length === 0
              ? "Tambahkan tugas pertamamu menggunakan form di atas."
              : query
                ? "Coba kata kunci lain atau ubah filter status."
                : "Belum ada tugas pada kategori ini."}
          </p>
        </div>
      ) : (
        <ul className="task-items">
          {visibleTasks.map((task) => (
            <li className={`task-row${task.completed ? " task-row-completed" : ""}`} key={task.id}>
              <label className="task-check">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => onToggleTask(task.id)}
                  aria-label={`${task.completed ? "Tandai aktif" : "Tandai selesai"}: ${task.title}`}
                />
                <span aria-hidden="true" />
              </label>
              <span className={`task-name${task.completed ? " is-completed" : ""}`}>
                {task.title}
              </span>
              <span className={`priority-badge priority-${task.priority.toLowerCase()}`}>
                <i aria-hidden="true" /> {task.priority}
              </span>
              <button
                className="delete-button"
                type="button"
                onClick={() => onDeleteTask(task.id)}
                aria-label={`Hapus tugas: ${task.title}`}
              >
                <span aria-hidden="true">×</span>
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="list-footer">
        <span>Menampilkan {visibleTasks.length} dari {tasks.length} tugas</span>
        <span className="keyboard-hint">Progres tersimpan otomatis</span>
      </div>
    </section>
  );
}

export default TaskList;
