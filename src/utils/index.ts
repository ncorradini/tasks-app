import type { Task } from "../types/task";

export const MOCK_TASKS: Task[] = [
  {
    id: "1",
    title: "Llamar a cliente ACME",
    description: "Confirmar requerimientos iniciales",
    client: "ACME Corp",
    type: "llamada",
    priority: "alta",
    status: "pending",
  },
  {
    id: "2",
    title: "Enviar propuesta comercial",
    description: "Alcance + presupuesto",
    client: "Globant",
    type: "envio",
    priority: "media",
    status: "inProgress",
  },
  {
    id: "3",
    title: "Seguimiento semanal",
    description: "Revisar avances",
    client: "MercadoLibre",
    type: "seguimiento",
    priority: "baja",
    status: "completed",
  },
  {
    id: "4",
    title: "Reunión kickoff",
    description: "Inicio de proyecto",
    client: "Santander",
    type: "reunion",
    priority: "alta",
    status: "pending",
  },
  {
    id: "5",
    title: "Enviar contrato",
    description: "Documento legal",
    client: "PedidosYa",
    type: "envio",
    priority: "alta",
    status: "pending",
  },
  {
    id: "6",
    title: "Llamada de soporte",
    description: "Resolver dudas técnicas",
    client: "Despegar",
    type: "llamada",
    priority: "media",
    status: "inProgress",
  },
  {
    id: "7",
    title: "Seguimiento post-demo",
    description: "Feedback del cliente",
    client: "Ualá",
    type: "seguimiento",
    priority: "media",
    status: "pending",
  },
  {
    id: "8",
    title: "Reunión roadmap",
    description: "Plan Q2",
    client: "Naranja X",
    type: "reunion",
    priority: "alta",
    status: "inProgress",
  },
  {
    id: "9",
    title: "Enviar resumen",
    description: "Notas de reunión",
    client: "BBVA",
    type: "envio",
    priority: "baja",
    status: "completed",
  },
  {
    id: "10",
    title: "Llamada de cierre",
    description: "Confirmar contrato",
    client: "Rappi",
    type: "llamada",
    priority: "alta",
    status: "pending",
  },
];

export type TaskType = "llamada" | "envio" | "seguimiento" | "reunion";

export const TASK_TYPE_CONFIG: Record<
  TaskType,
  { label: string; icon: string; color: string }
> = {
  llamada: {
    label: "Llamada",
    icon: "📞",
    color: "#3b82f6",
  },
  envio: {
    label: "Envío",
    icon: "📦",
    color: "#8b5cf6",
  },
  seguimiento: {
    label: "Seguimiento",
    icon: "👀",
    color: "#f59e0b",
  },
  reunion: {
    label: "Reunión",
    icon: "📅",
    color: "#10b981",
  },
};
