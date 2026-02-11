import { dropTargetForElements } from "@atlaskit/pragmatic-drag-and-drop/element/adapter";
import { getReorderDestinationIndex } from "@atlaskit/pragmatic-drag-and-drop-hitbox/util/get-reorder-destination-index";
import type { Edge } from "@atlaskit/pragmatic-drag-and-drop-hitbox/types";
import invariant from "tiny-invariant";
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

        const taskId = source.data.taskId as string;
        const startStatus = source.data.status as TaskStatus;
        const startIndex = source.data.index as number;

        const destinationTasks = columnTasks;

        if (startStatus === status) {
          const [, targetRecord] = location.current.dropTargets;
          invariant(targetRecord);

          const indexOfTarget = targetRecord.data.index as number;
          const closestEdge = targetRecord.data.closestEdge as Edge | null;

          const finishIndex = getReorderDestinationIndex({
            startIndex,
            indexOfTarget,
            closestEdgeOfTarget: closestEdge,
            axis: "vertical",
          });

          setTasks((prev) => {
            const next = [...prev.filter((t) => t.status !== status)];
            const reordered = [...destinationTasks];
            const [moved] = reordered.splice(startIndex, 1);
            reordered.splice(finishIndex, 0, moved);
            return [...next, ...reordered];
          });

          return;
        }

        setTasks((prev) =>
          prev.map((t) => (t.id === taskId ? { ...t, status } : t)),
        );
      },
    });
  }, [tasks, columnTasks, setTasks, status]);

  return (
    <div ref={ref} className={`${styles.column} ${styles[status]}`}>
      <h3>{title}</h3>

      {columnTasks.map((task, index) => (
        <TaskCard key={task.id} task={task} index={index} status={status} />
      ))}
    </div>
  );
}
