import styles from './Board.module.css'
import type { Task, TaskStatus } from '../../../../types/task'
import { Column } from '../Column/Column'

interface Props {
  tasks: Task[]
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>
}

const COLUMNS: { id: TaskStatus; title: string }[] = [
  { id: 'pending', title: 'Pendiente' },
  { id: 'inProgress', title: 'En Progreso' },
  { id: 'completed', title: 'Completado' }
]

export function Board({ tasks, setTasks }: Props) {
  return (
    <div className={styles.board}>
      {COLUMNS.map(col => (
        <Column
          key={col.id}
          title={col.title}
          status={col.id}
          tasks={tasks}
          setTasks={setTasks}
        />
      ))}
    </div>
  )
}
