import Link from 'next/link'
import { redirect } from 'next/navigation'
import { updateTask } from '@/features/tasks/actions'
import { TaskForm } from '@/features/tasks/components/TaskForm'
import { canEditTask } from '@/features/tasks/permissions'
import { getAssignableUsers, getTaskById } from '@/features/tasks/queries'
import { getCurrentUser } from '@/features/users/queries'

export default async function EditTaskPage({
  params,
}: {
  params: Promise<{ taskId: string }>
}) {
  const user = await getCurrentUser()
  if (!user) return null

  const { taskId } = await params
  const [task, users] = await Promise.all([getTaskById(taskId), getAssignableUsers()])

  if (!task) redirect('/tasks')
  if (!canEditTask(task, user.id)) redirect(`/tasks/${task.id}`)

  const updateTaskAction = updateTask.bind(null, task.id)

  return (
    <main className="space-y-8 px-6 py-8 md:px-10 md:py-12">
      <div className="space-y-3">
        <Link href={`/tasks/${task.id}`} className="m-kicker text-[var(--body)]">
          Back to task
        </Link>
        <h1 className="m-display-lg">Refine task geometry.</h1>
      </div>

      <div className="m-card p-6 md:p-8">
        <TaskForm
          action={updateTaskAction}
          users={users}
          submitLabel="Save task"
          defaultValues={{
            title: task.title,
            description: task.description,
            status: task.status,
            assigneeIds: task.assignees.map((assignee) => assignee.id),
          }}
        />
      </div>
    </main>
  )
}
