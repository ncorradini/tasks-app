import { dropTargetForElements } from "@atlaskit/pragmatic-drag-and-drop/element/adapter";
import { useEffect, useRef } from "react";
import styles from "./Column.module.css";
import type { Task, TaskStatus } from "../../../../types/task";
import { TaskCard } from "../TaskCard/TaskCard";

interface Props {
  title: string;
  status: TaskStatus;
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

export function Column({
  title,
  status,
  tasks,
  setTasks,
  onEdit,
  onDelete,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const columnTasks = tasks.filter((t) => t.status === status);

  useEffect(() => {
    if (!ref.current) return;

    return dropTargetForElements({
      element: ref.current,
      getData: () => ({ status }),
      onDrop: ({ source }) => {
        if (source.data.type !== "task") return;

        const taskId = source.data.taskId as string;

        setTasks((prev) =>
          prev.map((t) => (t.id === taskId ? { ...t, status } : t)),
        );
      },
    });
  }, [setTasks, status]);

  return (
    <div ref={ref} className={`${styles.column} ${styles[status]}`}>
      <h3>{title}</h3>

      {columnTasks.map((task, index) => (
        <TaskCard
          key={task.id}
          task={task}
          index={index}
          status={status}
          setTasks={setTasks}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
