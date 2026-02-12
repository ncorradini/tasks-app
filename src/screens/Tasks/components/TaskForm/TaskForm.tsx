import { useState, useEffect } from "react";
import type { Task, TaskPriority, TaskType } from "../../../../types/task";
import styles from "./TaskForm.module.css";

interface Props {
  onSubmit: (task: Task) => void;
  initialTask?: Task;
}

export function TaskForm({ onSubmit, initialTask }: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [client, setClient] = useState("");
  const [type, setType] = useState<TaskType>("llamada");
  const [priority, setPriority] = useState<TaskPriority>("media");
  const [dueDate, setDueDate] = useState<string>("");

  useEffect(() => {
    if (!initialTask) return;

    setTitle(initialTask.title);
    setDescription(initialTask.description);
    setClient(initialTask.client);
    setType(initialTask.type);
    setPriority(initialTask.priority);
    setDueDate(initialTask.dueDate ?? "");
  }, [initialTask]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    onSubmit({
      id: initialTask?.id ?? crypto.randomUUID(),
      title,
      description,
      client,
      type,
      priority,
      status: initialTask?.status ?? "pending",
      dueDate: dueDate || null,
    });
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <label>Título</label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} />
      </div>

      <div className={styles.field}>
        <label>Descripción</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div className={styles.field}>
        <label>Cliente</label>
        <input value={client} onChange={(e) => setClient(e.target.value)} />
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label>Tipo</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value as TaskType)}
          >
            <option value="llamada">Llamada</option>
            <option value="envio">Envío</option>
            <option value="seguimiento">Seguimiento</option>
            <option value="reunion">Reunión</option>
          </select>
        </div>

        <div className={styles.field}>
          <label>Prioridad</label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as TaskPriority)}
          >
            <option value="baja">Baja</option>
            <option value="media">Media</option>
            <option value="alta">Alta</option>
          </select>
        </div>
      </div>

      <div className={styles.field}>
        <label>Fecha de vencimiento</label>
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
      </div>

      <button className={styles.submit} type="submit">
        Guardar
      </button>
    </form>
  );
}
