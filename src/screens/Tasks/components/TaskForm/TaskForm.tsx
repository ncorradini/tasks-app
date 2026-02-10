import { useState } from "react";
import type { Task, TaskPriority, TaskType } from "../../../../types/task";
import styles from "./TaskForm.module.css";

interface Props {
  onSubmit: (task: Task) => void;
}

export function TaskForm({ onSubmit }: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [client, setClient] = useState("");
  const [type, setType] = useState<TaskType>("llamada");
  const [priority, setPriority] = useState<TaskPriority>("media");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    onSubmit({
      id: crypto.randomUUID(),
      title,
      description,
      client,
      type,
      priority,
      status: "pending",
    });
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        placeholder="Título"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <textarea
        placeholder="Descripción"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <input
        placeholder="Cliente"
        value={client}
        onChange={(e) => setClient(e.target.value)}
      />

      <select
        value={type}
        onChange={(e) => setType(e.target.value as TaskType)}
      >
        <option value="llamada">Llamada</option>
        <option value="envio">Envío</option>
        <option value="seguimiento">Seguimiento</option>
        <option value="reunion">Reunión</option>
      </select>

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value as TaskPriority)}
      >
        <option value="baja">Baja</option>
        <option value="media">Media</option>
        <option value="alta">Alta</option>
      </select>

      <button type="submit">Crear tarea</button>
    </form>
  );
}
