import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { TaskFilters } from '@/features/tasks/components/TaskFilters'
import { TaskList } from '@/features/tasks/components/TaskList'
import { getTaskList } from '@/features/tasks/queries'
import { taskListFilterSchema } from '@/features/tasks/validation'
import { getCurrentUser } from '@/features/users/queries'

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>

function getSingleValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value
}

export default async function TasksPage({ searchParams }: { searchParams: SearchParams }) {
  const user = await getCurrentUser()
  if (!user) return null

  const raw = await searchParams
  const normalized = {
    q: getSingleValue(raw.q),
    status: getSingleValue(raw.status),
    scope: getSingleValue(raw.scope),
    sort: getSingleValue(raw.sort),
  }
  const parsed = taskListFilterSchema.safeParse(normalized)
  const filters = parsed.success ? parsed.data : {}
  const tasks = await getTaskList(user.id, filters)

  return (
    <main className="space-y-10 px-6 py-8 md:px-10 md:py-12">
      <section className="space-y-4">
        <div className="w-28">
          <div className="m-stripe" />
        </div>
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="m-kicker">Task command grid</p>
            <h1 className="m-display-lg mt-3">Every assignment. One dark surface.</h1>
            <p className="m-body mt-4 max-w-3xl">
              Review the full task line, filter the grid, and move work with clean ownership.
            </p>
          </div>
          <Link href="/tasks/new">
            <Button>Create task</Button>
          </Link>
        </div>
      </section>

      <TaskFilters values={normalized} />
      <TaskList tasks={tasks} />
    </main>
  )
}
