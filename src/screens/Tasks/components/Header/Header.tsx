import styles from "./Header.module.css";

interface Props {
  onNewTask: () => void;
}

export function Header({ onNewTask }: Props) {
  return (
    <div className={styles.header}>
      <div>
        <h1>Tareas</h1>
        <p>Gestión integral de tareas y seguimiento de clientes</p>
      </div>

      <button className={styles.button} onClick={onNewTask}>
        + Nueva tarea
      </button>
    </div>
  );
}
