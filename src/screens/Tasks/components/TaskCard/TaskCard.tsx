import { draggable } from '@atlaskit/pragmatic-drag-and-drop/element/adapter'
import { useEffect, useRef } from 'react'
import styles from './TaskCard.module.css'
import type { Task } from '../../../../types/task'

export function TaskCard({ task }: { task: Task }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return

    return draggable({
      element: ref.current,
      getInitialData: () => ({
        taskId: task.id
      })
    })
  }, [task.id])

  return (
    <div ref={ref} className={styles.card}>
      {task.title}
    </div>
  )
}
