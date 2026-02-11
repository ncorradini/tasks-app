import styles from "./SearchFilter.module.css";
import type { TaskPriority } from "../../../../types/task";

interface Props {
  value: string;
  priority: TaskPriority | "all";
  onChange: (v: string) => void;
  onPriorityChange: (p: TaskPriority | "all") => void;
}

export function SearchFilter({
  value,
  priority,
  onChange,
  onPriorityChange,
}: Props) {
  return (
    <div className={styles.container}>
      <input
        className={styles.input}
        placeholder="Buscar tareas..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />

      <select
        className={styles.select}
        value={priority}
        onChange={(e) =>
          onPriorityChange(e.target.value as TaskPriority | "all")
        }
      >
        <option value="all">Todas</option>
        <option value="baja">🟢 Prioridad baja</option>
        <option value="media">🟡 Prioridad media</option>
        <option value="alta">🔴 Prioridad alta</option>
      </select>
    </div>
  );
}
