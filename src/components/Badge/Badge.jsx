import { PRIORITY_LABELS, STATUS_LABELS } from '../../utils/format'
import './Badge.css'

export function StatusBadge({ status }) {
  return <span className={`badge badge--status-${status}`}>{STATUS_LABELS[status] ?? status}</span>
}

export function PriorityBadge({ priority }) {
  return (
    <span className={`badge badge--priority-${priority}`}>
      <span className="visually-hidden">Prioridad </span>
      {PRIORITY_LABELS[priority] ?? priority}
    </span>
  )
}
