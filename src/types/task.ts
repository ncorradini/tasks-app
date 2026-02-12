export type TaskStatus = "pending" | "inProgress" | "completed";
export type TaskType = "llamada" | "envio" | "seguimiento" | "reunion";
export type TaskPriority = "baja" | "media" | "alta";

export interface Task {
  id: string;
  title: string;
  description: string;
  client: string;
  type: TaskType;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate: string | null;
}
