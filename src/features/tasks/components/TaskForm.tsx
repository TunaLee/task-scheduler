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
      {state?.error && <p className="text-sm text-[var(--m-red)]">{state.error}</p>}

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
          className="w-full border border-[var(--hairline)] bg-[var(--surface-card)] px-4 py-3 text-sm font-light text-white placeholder:text-[var(--muted)] focus:border-white focus:outline-none"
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
            className="w-full border border-[var(--hairline)] bg-[var(--surface-card)] px-4 py-3 text-sm text-white focus:border-white focus:outline-none"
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
          <div className="grid gap-2 border border-[var(--hairline)] bg-[var(--surface-card)] p-4">
            {users.map((user) => (
              <label
                key={user.id}
                className="flex items-center gap-3 border border-transparent px-3 py-2 text-sm text-[var(--body)] hover:border-[var(--hairline)] hover:text-white"
              >
                <input
                  type="checkbox"
                  name="assigneeIds"
                  value={user.id}
                  defaultChecked={selectedAssigneeIds.has(user.id)}
                  className="h-4 w-4 accent-white"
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
