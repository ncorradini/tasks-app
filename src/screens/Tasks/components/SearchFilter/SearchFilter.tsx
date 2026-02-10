import styles from './SearchFilter.module.css'

interface Props {
  value: string
  onChange: (v: string) => void
}

export function SearchFilter({ value, onChange }: Props) {
  return (
    <input
      className={styles.input}
      placeholder="Buscar tareas..."
      value={value}
      onChange={e => onChange(e.target.value)}
    />
  )
}
