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
import { TASK_TYPE_CONFIG } from "../../../../utils";
import { isDueSoon, isOverdue, formatDate } from "../../../../utils/date";

interface Props {
  task: Task;
  index: number;
  status: TaskStatus;
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

export function TaskCard({
  task,
  index,
  status,
  setTasks,
  onEdit,
  onDelete,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [closestEdge, setClosestEdge] = useState<Edge | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    if (!ref.current) return;

    return dropTargetForElements({
      element: ref.current,
      getData: ({ input, element }) =>
        attachClosestEdge(
          { type: "task", taskId: task.id, index, status },
          { input, element, allowedEdges: ["top", "bottom"] },
        ),
      onDragEnter: (args) => {
        setClosestEdge(extractClosestEdge(args.self.data));
      },
      onDrag: (args) => {
        const edge = extractClosestEdge(args.self.data);
        setClosestEdge((prev) => (prev === edge ? prev : edge));
      },
      onDragLeave: () => setClosestEdge(null),
      onDrop: ({ source }) => {
        setClosestEdge(null);
        if (source.data.type !== "task") return;

        const taskId = source.data.taskId as string;
        const startIndex = source.data.index as number;
        const startStatus = source.data.status as TaskStatus;

        setTasks((prev) => {
          const movingTask = prev.find((t) => t.id === taskId);
          if (!movingTask) return prev;

          const without = prev.filter((t) => t.id !== taskId);
          const targetColumnTasks = without.filter((t) => t.status === status);
          const otherTasks = without.filter((t) => t.status !== status);

          let insertIndex = closestEdge === "bottom" ? index + 1 : index;
          if (startStatus === status && startIndex < insertIndex) {
            insertIndex -= 1;
          }

          const updatedTask = { ...movingTask, status };
          const newColumnTasks = [...targetColumnTasks];
          newColumnTasks.splice(insertIndex, 0, updatedTask);

          return [...otherTasks, ...newColumnTasks];
        });
      },
    });
  }, [task.id, index, status, closestEdge, setTasks]);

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
      onDragStart: () => setIsDragging(true),
      onDrop: () => setIsDragging(false),
    });
  }, [task.id, index, status]);

  const dueClass =
    task.dueDate && isOverdue(task.dueDate)
      ? styles.overdue
      : task.dueDate && isDueSoon(task.dueDate)
        ? styles.dueSoon
        : "";

  return (
    <article
      ref={ref}
      data-dragging={isDragging}
      className={`${styles.card} ${dueClass}`}
    >
      <div className={styles.topRow}>
        <div className={styles.titleGroup}>
          <span className={styles.icon}>
            {TASK_TYPE_CONFIG[task.type].icon}
          </span>
          <h4>{task.title}</h4>
        </div>

        <div className={styles.rightGroup}>
          <span className={`${styles.priority} ${styles[task.priority]}`}>
            {task.priority}
          </span>

          <button
            className={styles.menuBtn}
            onClick={() => setMenuOpen((v) => !v)}
          >
            ⋮
          </button>

          {menuOpen && (
            <div className={styles.menu}>
              <button
                onClick={() => {
                  setMenuOpen(false);
                  onEdit(task);
                }}
              >
                Editar
              </button>
              <button
                className={styles.danger}
                onClick={() => {
                  setMenuOpen(false);
                  onDelete(task);
                }}
              >
                Eliminar
              </button>
            </div>
          )}
        </div>
      </div>

      {task.description && (
        <p className={styles.description}>{task.description}</p>
      )}

      <div className={styles.bottomRow}>
        <div className={styles.leftMeta}>
          <span className={styles.client}>👤 {task.client}</span>
          <span className={styles.type}>{task.type}</span>
        </div>

        {task.dueDate && (
          <span className={styles.dueDate}>⏰ {formatDate(task.dueDate)}</span>
        )}
      </div>

      {closestEdge && <DropIndicator edge={closestEdge} />}
    </article>
  );
}
