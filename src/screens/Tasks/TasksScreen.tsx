import { useMemo, useState } from "react";
import styles from "./TasksScreen.module.css";
import { Modal } from "../../components/Modal/Modal";
import type { Task } from "../../types/task";
import { Header } from "./components/Header/Header";
import { StatsCards } from "./components/StatsCard/StatsCard";
import {
  SearchFilter,
  type DueFilter,
} from "./components/SearchFilter/SearchFilter";
import { Board } from "./components/Board/Board";
import { TaskForm } from "./components/TaskForm/TaskForm";
import { MOCK_TASKS } from "../../utils";
import { Toast } from "../../components/Toast/Toast";
import { isDueSoon, isOverdue } from "../../utils/date";

export function TasksScreen() {
  const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [editing, setEditing] = useState<Task | null>(null);
  const [deleting, setDeleting] = useState<Task | null>(null);

  const [priorityFilter, setPriorityFilter] = useState<
    "all" | "baja" | "media" | "alta"
  >("all");

  const [dueFilter, setDueFilter] = useState<DueFilter>("all");

  const filteredTasks = useMemo(() => {
    return tasks.filter((t) => {
      const matchesText = t.title.toLowerCase().includes(search.toLowerCase());

      const matchesPriority =
        priorityFilter === "all" || t.priority === priorityFilter;

      const matchesDue =
        dueFilter === "all" ||
        (dueFilter === "dueSoon" && t.dueDate && isDueSoon(t.dueDate)) ||
        (dueFilter === "overdue" && t.dueDate && isOverdue(t.dueDate));

      return matchesText && matchesPriority && matchesDue;
    });
  }, [tasks, search, priorityFilter, dueFilter]);

  return (
    <div className={styles.container}>
      <Header onNewTask={() => setOpen(true)} />

      <StatsCards tasks={tasks} />

      <SearchFilter
        value={search}
        priority={priorityFilter}
        dueFilter={dueFilter}
        onChange={setSearch}
        onPriorityChange={setPriorityFilter}
        onDueFilterChange={setDueFilter}
      />

      <Board
        tasks={filteredTasks}
        setTasks={setTasks}
        onEdit={setEditing}
        onDelete={setDeleting}
      />

      <Modal
        open={open || !!editing}
        title={editing ? "Editar tarea" : "Nueva tarea"}
        onClose={() => {
          setOpen(false);
          setEditing(null);
        }}
      >
        <TaskForm
          initialTask={editing ?? undefined}
          onSubmit={(task) => {
            setTasks((prev) =>
              editing
                ? prev.map((t) => (t.id === task.id ? task : t))
                : [...prev, task],
            );
            setEditing(null);
            setOpen(false);
            setToast("Tarea guardada con éxito");
          }}
        />
      </Modal>

      <Modal
        open={!!deleting}
        title="Eliminar tarea"
        onClose={() => setDeleting(null)}
      >
        <div className={styles.confirmContent}>
          <p className={styles.confirmText}>
            Esta acción eliminará la tarea de forma permanente.
          </p>

          <div className={styles.confirmActions}>
            <button
              className={styles.cancelBtn}
              onClick={() => setDeleting(null)}
            >
              Cancelar
            </button>

            <button
              className={styles.deleteBtn}
              onClick={() => {
                setTasks((prev) => prev.filter((t) => t.id !== deleting?.id));
                setDeleting(null);
                setToast("Tarea eliminada correctamente");
              }}
            >
              Eliminar
            </button>
          </div>
        </div>
      </Modal>

      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </div>
  );
}
