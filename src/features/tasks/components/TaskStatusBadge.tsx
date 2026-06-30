import type { TaskStatus } from '../constants'
import { TASK_STATUS_LABELS } from '../constants'

const statusClasses: Record<TaskStatus, string> = {
  TODO: 'border-[var(--hairline-strong)] bg-[var(--surface-soft)] text-[var(--muted)]',
  IN_PROGRESS: 'border-transparent bg-[var(--accent-teal)]/15 text-[#2f7e70]',
  DONE: 'border-transparent bg-[var(--primary)]/15 text-[var(--primary-active)]',
}

export function TaskStatusBadge({ status }: { status: TaskStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${statusClasses[status]}`}
    >
      {TASK_STATUS_LABELS[status]}
    </span>
  )
}
