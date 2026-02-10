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
    title: "Enviar propuesta",
    description: "Documento con alcance y presupuesto",
    client: "Globant",
    type: "envio",
    priority: "media",
    status: "inProgress",
  },
  {
    id: "3",
    title: "Seguimiento comercial",
    description: "Revisar feedback del cliente",
    client: "MercadoLibre",
    type: "seguimiento",
    priority: "baja",
    status: "completed",
  },
];
