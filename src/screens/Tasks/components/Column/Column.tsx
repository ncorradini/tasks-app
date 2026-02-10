import { dropTargetForElements } from '@atlaskit/pragmatic-drag-and-drop/element/adapter'
import { useEffect, useRef } from 'react'
import styles from './Column.module.css'
import type { Task, TaskStatus } from '../../../../types/task'
import { TaskCard } from '../TaskCard/TaskCard'

interface Props {
  title: string
  status: TaskStatus
  tasks: Task[]
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>
}

export function Column({ title, status, tasks, setTasks }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return

    return dropTargetForElements({
      element: ref.current,
      onDrop: ({ source }) => {
        const taskId = source.data.taskId as string

        setTasks(prev =>
          prev.map(t =>
            t.id === taskId ? { ...t, status } : t
          )
        )
      }
    })
  }, [setTasks, status])

  return (
    <div ref={ref} className={styles.column}>
      <h3>{title}</h3>
      {tasks
        .filter(t => t.status === status)
        .map(task => (
          <TaskCard key={task.id} task={task} />
        ))}
    </div>
  )
}
