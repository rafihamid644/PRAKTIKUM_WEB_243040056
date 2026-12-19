import { useState } from "react";

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Sedang");
  const trimmedTitle = title.trim();
  const tooLong = title.length > 60;
  const isInvalid = trimmedTitle.length === 0 || tooLong;

  function handleSubmit(event) {
    event.preventDefault();
    if (isInvalid) return;

    onAddTask({
      id: Date.now(),
      title: trimmedTitle,
      priority,
      completed: false,
    });
    setTitle("");
    setPriority("Sedang");
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <label className="visually-hidden" htmlFor="task-title">Judul tugas</label>
      <input
        id="task-title"
        className="task-input"
        type="text"
        maxLength={61}
        placeholder="Contoh: Rapikan komponen halaman utama"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        aria-describedby="title-hint title-count"
      />
      <label className="visually-hidden" htmlFor="task-priority">Prioritas</label>
      <select
        id="task-priority"
        className="priority-select"
        value={priority}
        onChange={(event) => setPriority(event.target.value)}
      >
        <option value="Rendah">Rendah</option>
        <option value="Sedang">Sedang</option>
        <option value="Tinggi">Tinggi</option>
      </select>
      <button className="button button-primary add-button" type="submit" disabled={isInvalid}>
        <span aria-hidden="true">＋</span> Tambah tugas
      </button>
      <div className="form-meta">
        <span id="title-hint">Gunakan judul singkat, maksimal 60 karakter.</span>
        <span id="title-count" className={tooLong ? "character-count invalid" : "character-count"}>
          {title.length}/60
        </span>
      </div>
      {tooLong && <p className="form-error" role="alert">Judul tugas maksimal 60 karakter.</p>}
    </form>
  );
}

export default TaskForm;
