import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import { createComment } from '@/features/comments/actions'
import { CommentForm } from '@/features/comments/components/CommentForm'
import { CommentList } from '@/features/comments/components/CommentList'
import { changeTaskStatus, deleteTask } from '@/features/tasks/actions'
import { DeleteTaskButton } from '@/features/tasks/components/DeleteTaskButton'
import { TaskStatusBadge } from '@/features/tasks/components/TaskStatusBadge'
import { TASK_STATUSES } from '@/features/tasks/constants'
import { canChangeTaskStatus, canDeleteTask, canEditTask } from '@/features/tasks/permissions'
import { getTaskById } from '@/features/tasks/queries'
import { getCurrentUser } from '@/features/users/queries'

export default async function TaskDetailPage({
  params,
}: {
  params: Promise<{ taskId: string }>
}) {
  const user = await getCurrentUser()
  if (!user) return null

  const { taskId } = await params
  const task = await getTaskById(taskId)
  if (!task) notFound()

  const canEdit = canEditTask(task, user.id)
  const canDelete = canDeleteTask(task, user.id)
  const canChangeStatus = canChangeTaskStatus(task, user.id)
  const createCommentAction = createComment.bind(null, task.id)
  const deleteTaskAction = deleteTask.bind(null, task.id)
  const changeStatusAction = changeTaskStatus.bind(null, task.id)

  return (
    <main className="space-y-8 px-6 py-8 md:px-10 md:py-12">
      <section className="m-hero-panel px-6 py-8 md:px-10 md:py-12">
        <div className="relative z-10 space-y-6">
          <Link href="/tasks" className="m-kicker text-[var(--body)]">
            Back to tasks
          </Link>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <TaskStatusBadge status={task.status} />
                <p className="m-kicker text-[var(--muted)]">Operational item</p>
              </div>
              <h1 className="m-display-lg max-w-4xl">{task.title}</h1>
              <p className="m-body max-w-3xl whitespace-pre-wrap">{task.description}</p>
            </div>

            <div className="flex gap-2">
              {canEdit && (
                <Link href={`/tasks/${task.id}/edit`}>
                  <Button className="border border-[var(--hairline-strong)] bg-[var(--background)] text-[var(--foreground)] hover:bg-[var(--surface-soft)]">
                    Edit task
                  </Button>
                </Link>
              )}
              {canDelete && <DeleteTaskButton action={deleteTaskAction} />}
            </div>
          </div>
        </div>
      </section>

      <section className="m-meta-grid md:grid-cols-2 xl:grid-cols-4">
        <div className="p-5">
          <p className="m-kicker">Creator</p>
          <p className="mt-4 text-sm text-[var(--body-strong)]">{task.creator.name || task.creator.email}</p>
        </div>
        <div className="p-5">
          <p className="m-kicker">Assignees</p>
          <p className="mt-4 text-sm text-[var(--body-strong)]">
            {task.assignees.length
              ? task.assignees.map((assignee) => assignee.name || assignee.email).join(', ')
              : 'Unassigned'}
          </p>
        </div>
        <div className="p-5">
          <p className="m-kicker">Created</p>
          <p className="mt-4 text-sm text-[var(--body-strong)]">{task.createdAt.toLocaleString('ko-KR')}</p>
        </div>
        <div className="p-5">
          <p className="m-kicker">Updated</p>
          <p className="mt-4 text-sm text-[var(--body-strong)]">{task.updatedAt.toLocaleString('ko-KR')}</p>
        </div>
      </section>

      {canChangeStatus && (
        <section className="m-card p-6">
          <p className="m-kicker">Status control</p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <form action={changeStatusAction} className="flex flex-wrap items-center gap-3">
              <select
                name="status"
                defaultValue={task.status}
                className="rounded-lg border border-[var(--hairline-strong)] bg-[var(--background)] px-3.5 py-2.5 text-sm text-[var(--foreground)] focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/15"
              >
                {TASK_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
              <Button type="submit">Update status</Button>
            </form>
          </div>
        </section>
      )}

      <section className="space-y-4">
        <div>
          <p className="m-kicker">Comment lane</p>
          <h2 className="m-display-sm mt-3">Discussion stays attached to execution.</h2>
        </div>
        <div className="m-card p-6">
          <CommentForm action={createCommentAction} submitLabel="Add comment" />
        </div>
        <CommentList comments={task.comments} currentUserId={user.id} />
      </section>
    </main>
  )
}
