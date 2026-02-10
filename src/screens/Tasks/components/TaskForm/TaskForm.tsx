import { useState } from "react";
import styles from "./TaskForm.module.css";
import type { Task } from "../../../../types/task";

interface Props {
  onSubmit: (task: Task) => void;
}

export function TaskForm({ onSubmit }: Props) {
  const [title, setTitle] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!title.trim()) return;

    onSubmit({
      id: crypto.randomUUID(),
      title,
      status: "pending",
    });

    setTitle("");
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label>
        Título
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Ej: Llamar cliente"
        />
      </label>

      <button type="submit">Crear tarea</button>
    </form>
  );
}
