import { useMemo, useState } from "react";
import styles from "./TasksScreen.module.css";
import { Modal } from "../../components/Modal/Modal";
import type { Task } from "../../types/task";
import { Header } from "./components/Header/Header";
import { StatsCards } from "./components/StatsCard/StatsCard";
import { SearchFilter } from "./components/SearchFilter/SearchFilter";
import { Board } from "./components/Board/Board";
import { TaskForm } from "./components/TaskForm/TaskForm";

export function TasksScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);

  const filteredTasks = useMemo(() => {
    return tasks.filter((t) =>
      t.title.toLowerCase().includes(search.toLowerCase()),
    );
  }, [tasks, search]);

  return (
    <div className={styles.container}>
      <Header onNewTask={() => setOpen(true)} />
      <StatsCards tasks={tasks} />
      <SearchFilter value={search} onChange={setSearch} />
      <Board tasks={filteredTasks} setTasks={setTasks} />

      <Modal open={open} title="Nueva tarea" onClose={() => setOpen(false)}>
        <TaskForm
          onSubmit={(task) => {
            setTasks((prev) => [...prev, task]);
            setOpen(false);
          }}
        />
      </Modal>
    </div>
  );
}
