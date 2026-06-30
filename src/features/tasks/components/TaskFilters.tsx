import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { TASK_LIST_SCOPES, TASK_LIST_SORTS, TASK_STATUSES } from '../constants'

type TaskFiltersProps = {
  values: {
    q?: string
    status?: string
    scope?: string
    sort?: string
  }
}

export function TaskFilters({ values }: TaskFiltersProps) {
  return (
    <form className="m-card grid gap-3 p-4 md:grid-cols-4 md:p-5">
      <Input name="q" placeholder="Search tasks" defaultValue={values.q ?? ''} />

      <select
        name="status"
        defaultValue={values.status ?? ''}
        className="rounded-lg border border-[var(--hairline-strong)] bg-[var(--background)] px-3.5 py-2.5 text-sm text-[var(--foreground)] focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/15"
      >
        <option value="">All statuses</option>
        {TASK_STATUSES.map((status) => (
          <option key={status} value={status}>
            {status}
          </option>
        ))}
      </select>

      <select
        name="scope"
        defaultValue={values.scope ?? 'all'}
        className="rounded-lg border border-[var(--hairline-strong)] bg-[var(--background)] px-3.5 py-2.5 text-sm text-[var(--foreground)] focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/15"
      >
        {TASK_LIST_SCOPES.map((scope) => (
          <option key={scope} value={scope}>
            {scope}
          </option>
        ))}
      </select>

      <div className="flex gap-2">
        <select
          name="sort"
          defaultValue={values.sort ?? 'updatedAt-desc'}
          className="w-full rounded-lg border border-[var(--hairline-strong)] bg-[var(--background)] px-3.5 py-2.5 text-sm text-[var(--foreground)] focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/15"
        >
          {TASK_LIST_SORTS.map((sort) => (
            <option key={sort} value={sort}>
              {sort}
            </option>
          ))}
        </select>
        <Button type="submit">Apply</Button>
      </div>
    </form>
  )
}
