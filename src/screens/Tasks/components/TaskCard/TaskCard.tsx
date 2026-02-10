import {
  draggable,
  dropTargetForElements,
} from "@atlaskit/pragmatic-drag-and-drop/element/adapter";
import {
  attachClosestEdge,
  extractClosestEdge,
} from "@atlaskit/pragmatic-drag-and-drop-hitbox/closest-edge";
import type { Edge } from "@atlaskit/pragmatic-drag-and-drop-hitbox/types";
import { DropIndicator } from "@atlaskit/pragmatic-drag-and-drop-react-drop-indicator/box";
import { useEffect, useRef, useState } from "react";
import styles from "./TaskCard.module.css";
import type { Task, TaskStatus } from "../../../../types/task";

interface Props {
  task: Task;
  index: number;
  status: TaskStatus;
}

export function TaskCard({ task, index, status }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [closestEdge, setClosestEdge] = useState<Edge | null>(null);

  useEffect(() => {
    if (!ref.current) return;

    return dropTargetForElements({
      element: ref.current,
      getData: ({ input, element }) =>
        attachClosestEdge(
          {
            type: "task",
            taskId: task.id,
            index,
            status,
          },
          {
            input,
            element,
            allowedEdges: ["top", "bottom"],
          },
        ),
      onDragEnter: (args) => {
        setClosestEdge(extractClosestEdge(args.self.data));
      },
      onDrag: (args) => {
        const edge = extractClosestEdge(args.self.data);
        setClosestEdge((prev) => (prev === edge ? prev : edge));
      },
      onDragLeave: () => setClosestEdge(null),
      onDrop: () => setClosestEdge(null),
    });
  }, [task.id, index, status]);

  useEffect(() => {
    if (!ref.current) return;

    return draggable({
      element: ref.current,
      getInitialData: () => ({
        type: "task",
        taskId: task.id,
        index,
        status,
      }),
    });
  }, [task.id, index, status]);

  return (
    <div ref={ref} className={styles.card}>
      <div className={styles.header}>
        <h4>{task.title}</h4>
        <span className={`${styles.priority} ${styles[task.priority]}`}>
          {task.priority}
        </span>
      </div>

      <p className={styles.description}>{task.description}</p>

      <div className={styles.meta}>
        <span className={styles.client}>👤 {task.client}</span>
        <span className={`${styles.type} ${styles[task.type]}`}>
          {task.type}
        </span>
      </div>

      {closestEdge && <DropIndicator edge={closestEdge} />}
    </div>
  );
}
