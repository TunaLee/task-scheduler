import Link from 'next/link'
import type { getTaskList } from '../queries'
import { TaskStatusBadge } from './TaskStatusBadge'

type TaskListItem = Awaited<ReturnType<typeof getTaskList>>[number]

function formatUser(user: { name: string | null; email: string }) {
  return user.name || user.email
}

export function TaskList({ tasks }: { tasks: TaskListItem[] }) {
  if (!tasks.length) {
    return (
      <div className="m-card p-10 text-center text-sm text-[var(--body)]">
        No tasks found. Create the first one to ignite the grid.
      </div>
    )
  }

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      {tasks.map((task) => (
        <Link
          key={task.id}
          href={`/tasks/${task.id}`}
          className="m-card group block overflow-hidden transition-colors hover:border-[var(--primary)]"
        >
          <div className="h-1 w-full bg-[var(--primary)] opacity-0 transition-opacity group-hover:opacity-100" />
          <div className="m-shell p-6 md:p-7">
            <div className="relative z-10 space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-3">
                  <p className="m-kicker">Operational item</p>
                  <h2 className="m-display-sm max-w-xl">{task.title}</h2>
                </div>
                <TaskStatusBadge status={task.status} />
              </div>

              <p className="m-body line-clamp-3">{task.description}</p>

              <div className="grid gap-3 border-t border-[var(--hairline)] pt-5 text-sm text-[var(--body)] md:grid-cols-2">
                <span>Creator: {formatUser(task.creator)}</span>
                <span>
                  Assignees: {task.assignees.length ? task.assignees.map(formatUser).join(', ') : 'Unassigned'}
                </span>
                <span>Comments: {task._count.comments}</span>
                <span>Updated: {task.updatedAt.toLocaleDateString('ko-KR')}</span>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}
