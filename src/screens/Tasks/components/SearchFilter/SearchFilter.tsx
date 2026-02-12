import styles from "./SearchFilter.module.css";
import type { TaskPriority } from "../../../../types/task";

export type DueFilter = "all" | "dueSoon" | "overdue";

interface Props {
  value: string;
  priority: TaskPriority | "all";
  dueFilter: DueFilter;
  onChange: (v: string) => void;
  onPriorityChange: (p: TaskPriority | "all") => void;
  onDueFilterChange: (v: DueFilter) => void;
}

export function SearchFilter({
  value,
  priority,
  dueFilter,
  onChange,
  onPriorityChange,
  onDueFilterChange,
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
        <option value="all">Todas las prioridades</option>
        <option value="baja">🟢 Prioridad baja</option>
        <option value="media">🟡 Prioridad media</option>
        <option value="alta">🔴 Prioridad alta</option>
      </select>

      <select
        className={styles.select}
        value={dueFilter}
        onChange={(e) => onDueFilterChange(e.target.value as DueFilter)}
      >
        <option value="all">Todos los vencimientos</option>
        <option value="dueSoon">⏰ Vencen esta semana</option>
        <option value="overdue">❗ Vencidas</option>
      </select>
    </div>
  );
}
