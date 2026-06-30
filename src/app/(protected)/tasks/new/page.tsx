import Link from 'next/link'
import { createTask } from '@/features/tasks/actions'
import { TaskForm } from '@/features/tasks/components/TaskForm'
import { getAssignableUsers } from '@/features/tasks/queries'

export default async function NewTaskPage() {
  const users = await getAssignableUsers()

  return (
    <main className="space-y-8 px-6 py-8 md:px-10 md:py-12">
      <div className="space-y-3">
        <Link href="/tasks" className="m-kicker text-[var(--body)]">
          Back to tasks
        </Link>
        <h1 className="m-display-lg">Create a new task.</h1>
      </div>

      <div className="m-card p-6 md:p-8">
        <TaskForm action={createTask} users={users} submitLabel="Create task" />
      </div>
    </main>
  )
}
