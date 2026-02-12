import type { Task } from "../../../../types/task";
import styles from "./StatsCard.module.css";
import { isDueSoon } from "../../../../utils/date";
interface Props {
  tasks: Task[];
}

export function StatsCards({ tasks }: Props) {
  const total = tasks.length;
  const pending = tasks.filter((t) => t.status === "pending").length;
  const inProgress = tasks.filter((t) => t.status === "inProgress").length;
  const completed = tasks.filter((t) => t.status === "completed").length;

  const dueSoon = tasks.filter((t) => t.dueDate && isDueSoon(t.dueDate)).length;

  return (
    <div className={styles.grid}>
      <Stat label="Totales" value={total} color="#9aa4b2" icon={<AllIcon />} />
      <Stat
        label="Pendientes"
        value={pending}
        color="var(--pending)"
        icon={<PendingIcon />}
      />
      <Stat
        label="En progreso"
        value={inProgress}
        color="var(--in-progress)"
        icon={<ProgressIcon />}
      />
      <Stat
        label="Completadas"
        value={completed}
        color="var(--completed)"
        icon={<CompletedIcon />}
      />
      <Stat
        label="Vencen esta semana"
        value={dueSoon}
        color="var(--expire)"
        icon={<DueIcon />}
      />
    </div>
  );
}

function Stat({
  label,
  value,
  color,
  icon,
}: {
  label: string;
  value: number;
  color: string;
  icon: React.ReactNode;
}) {
  return (
    <div className={styles.card}>
      <div className={styles.icon} style={{ color }}>
        {icon}
      </div>

      <div className={styles.info}>
        <strong>{value}</strong>
        <span>{label}</span>
      </div>
    </div>
  );
}

function AllIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
      <rect x="3" y="3" width="7" height="7" rx="2" />
      <rect x="14" y="3" width="7" height="7" rx="2" />
      <rect x="3" y="14" width="7" height="7" rx="2" />
      <rect x="14" y="14" width="7" height="7" rx="2" />
    </svg>
  );
}

function PendingIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
      <circle
        cx="12"
        cy="12"
        r="9"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path d="M12 7v5l3 3" stroke="currentColor" strokeWidth="2" fill="none" />
    </svg>
  );
}

function ProgressIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
      <path d="M3 12a9 9 0 0115.54-6.36l-2.12 2.12A6 6 0 006 12" />
      <path d="M21 12a9 9 0 01-15.54 6.36l2.12-2.12A6 6 0 0018 12" />
    </svg>
  );
}

function CompletedIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
      <circle
        cx="12"
        cy="12"
        r="10"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M7 12l3 3 7-7"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />
    </svg>
  );
}

function DueIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
      <circle
        cx="12"
        cy="12"
        r="9"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path d="M12 7v5l3 3" stroke="currentColor" strokeWidth="2" fill="none" />
    </svg>
  );
}
