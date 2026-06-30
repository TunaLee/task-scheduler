import type { TaskStatus } from '../constants'
import { TASK_STATUS_LABELS } from '../constants'

const statusClasses: Record<TaskStatus, string> = {
  TODO: 'border-white/35 text-[var(--body)]',
  IN_PROGRESS: 'border-[var(--m-blue-dark)] text-white',
  DONE: 'border-[var(--m-red)] text-white',
}

export function TaskStatusBadge({ status }: { status: TaskStatus }) {
  return (
    <span
      className={`inline-flex border px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.22em] ${statusClasses[status]}`}
    >
      {TASK_STATUS_LABELS[status]}
    </span>
  )
}
