'use client'

import { useActionState } from 'react'
import { Button } from '@/components/ui/Button'
import { FieldError } from '@/components/ui/FieldError'
import type { FormState } from '@/lib/forms'

export function CommentForm({
  action,
  submitLabel,
  defaultValue = '',
}: {
  action: (prev: FormState, formData: FormData) => Promise<FormState>
  submitLabel: string
  defaultValue?: string
}) {
  const [state, formAction, pending] = useActionState(action, undefined)

  return (
    <form action={formAction} className="space-y-3">
      {state?.error && <p className="text-sm text-[var(--danger)]">{state.error}</p>}
      {state?.success && <p className="text-sm text-[var(--success)]">{state.success}</p>}
      <textarea
        name="content"
        defaultValue={defaultValue}
        rows={4}
        className="w-full rounded-lg border border-[var(--hairline-strong)] bg-[var(--background)] px-3.5 py-2.5 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-soft)] focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/15"
      />
      <FieldError messages={state?.fieldErrors?.content} />
      <Button type="submit" disabled={pending}>
        {pending ? 'Saving...' : submitLabel}
      </Button>
    </form>
  )
}
