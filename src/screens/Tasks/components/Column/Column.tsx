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
}

export function Column({ title, status, tasks, setTasks }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const columnTasks = tasks.filter((t) => t.status === status);

  useEffect(() => {
    if (!ref.current) return;

    return dropTargetForElements({
      element: ref.current,
      getData: () => ({ status }),
      onDrop: ({ source, location }) => {
        if (source.data.type !== "task") return;

        // 🔥 CLAVE: si el drop fue sobre una TaskCard,
        // NO hacemos nada acá (ya lo resolvió TaskCard)
        if (location.current.dropTargets.length > 1) {
          return;
        }

        const taskId = source.data.taskId as string;
        const startStatus = source.data.status as TaskStatus;

        if (startStatus === status) return;

        // 👉 Drop en espacio vacío de la columna → va al final
        setTasks((prev) => {
          const moving = prev.find((t) => t.id === taskId);
          if (!moving) return prev;

          const without = prev.filter((t) => t.id !== taskId);

          const destination = without.filter((t) => t.status === status);
          const others = without.filter((t) => t.status !== status);

          return [...others, ...destination, { ...moving, status }];
        });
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
        />
      ))}
    </div>
  );
}
