import { useMemo, useState } from "react";
import styles from "./TasksScreen.module.css";
import { Modal } from "../../components/Modal/Modal";
import type { Task } from "../../types/task";
import { Header } from "./components/Header/Header";
import { StatsCards } from "./components/StatsCard/StatsCard";
import { SearchFilter } from "./components/SearchFilter/SearchFilter";
import { Board } from "./components/Board/Board";
import { TaskForm } from "./components/TaskForm/TaskForm";
import { MOCK_TASKS } from "../../utils";
import { Toast } from "../../components/Toast/Toast";

export function TasksScreen() {
  const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [priorityFilter, setPriorityFilter] = useState<
    "all" | "baja" | "media" | "alta"
  >("all");

  const filteredTasks = useMemo(() => {
    return tasks.filter((t) => {
      const matchesText = t.title.toLowerCase().includes(search.toLowerCase());

      const matchesPriority =
        priorityFilter === "all" || t.priority === priorityFilter;

      return matchesText && matchesPriority;
    });
  }, [tasks, search, priorityFilter]);

  return (
    <div className={styles.container}>
      <Header onNewTask={() => setOpen(true)} />
      <StatsCards tasks={tasks} />
      <SearchFilter
        value={search}
        priority={priorityFilter}
        onChange={setSearch}
        onPriorityChange={setPriorityFilter}
      />
      <Board tasks={filteredTasks} setTasks={setTasks} />

      <Modal open={open} title="Nueva tarea" onClose={() => setOpen(false)}>
        <TaskForm
          onSubmit={(task) => {
            setTasks((prev) => [...prev, task]);
            setOpen(false);
            setToast("Tarea creada con éxito");
          }}
        />
      </Modal>

      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </div>
  );
}
