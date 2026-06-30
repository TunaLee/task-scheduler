'use client'

import { useActionState } from 'react'
import { Button } from '@/components/ui/Button'
import { FieldError } from '@/components/ui/FieldError'
import { Input } from '@/components/ui/Input'
import { Label } from '@/components/ui/Label'
import type { FormState } from '@/lib/forms'
import { TASK_STATUSES, type TaskStatus } from '../constants'

type UserOption = {
  id: string
  email: string
  name: string | null
}

type TaskFormProps = {
  action: (prev: FormState, formData: FormData) => Promise<FormState>
  defaultValues?: {
    title?: string
    description?: string
    status?: TaskStatus
    assigneeIds?: string[]
  }
  users: UserOption[]
  submitLabel: string
}

export function TaskForm({ action, defaultValues, users, submitLabel }: TaskFormProps) {
  const [state, formAction, pending] = useActionState(action, undefined)
  const selectedAssigneeIds = new Set(defaultValues?.assigneeIds ?? [])

  return (
    <form action={formAction} className="space-y-6">
      {state?.error && <p className="text-sm text-[var(--danger)]">{state.error}</p>}

      <div>
        <Label htmlFor="title">Task title</Label>
        <Input id="title" name="title" type="text" defaultValue={defaultValues?.title ?? ''} />
        <FieldError messages={state?.fieldErrors?.title} />
      </div>

      <div>
        <Label htmlFor="description">Description</Label>
        <textarea
          id="description"
          name="description"
          defaultValue={defaultValues?.description ?? ''}
          rows={6}
          className="w-full rounded-lg border border-[var(--hairline-strong)] bg-[var(--background)] px-3.5 py-2.5 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-soft)] focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/15"
        />
        <FieldError messages={state?.fieldErrors?.description} />
      </div>

      <div className="grid gap-6 md:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Label htmlFor="status">Status</Label>
          <select
            id="status"
            name="status"
            defaultValue={defaultValues?.status ?? 'TODO'}
            className="w-full rounded-lg border border-[var(--hairline-strong)] bg-[var(--background)] px-3.5 py-2.5 text-sm text-[var(--foreground)] focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/15"
          >
            {TASK_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
          <FieldError messages={state?.fieldErrors?.status} />
        </div>

        <div className="space-y-2">
          <Label>Assignees</Label>
          <div className="grid gap-1 rounded-lg border border-[var(--hairline-strong)] bg-[var(--background)] p-2">
            {users.map((user) => (
              <label
                key={user.id}
                className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-[var(--body)] transition-colors hover:bg-[var(--surface-soft)] hover:text-[var(--foreground)]"
              >
                <input
                  type="checkbox"
                  name="assigneeIds"
                  value={user.id}
                  defaultChecked={selectedAssigneeIds.has(user.id)}
                  className="h-4 w-4 accent-[var(--primary)]"
                />
                <span>{user.name || user.email}</span>
              </label>
            ))}
          </div>
          <FieldError messages={state?.fieldErrors?.assigneeIds} />
        </div>
      </div>

      <Button type="submit" disabled={pending}>
        {pending ? 'Saving...' : submitLabel}
      </Button>
    </form>
  )
}
