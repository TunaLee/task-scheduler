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
      {state?.error && <p className="text-sm text-[var(--m-red)]">{state.error}</p>}
      {state?.success && <p className="text-sm text-[var(--success)]">{state.success}</p>}
      <textarea
        name="content"
        defaultValue={defaultValue}
        rows={4}
        className="w-full border border-[var(--hairline)] bg-[var(--surface-card)] px-4 py-3 text-sm font-light text-white placeholder:text-[var(--muted)] focus:border-white focus:outline-none"
      />
      <FieldError messages={state?.fieldErrors?.content} />
      <Button type="submit" disabled={pending}>
        {pending ? 'Saving...' : submitLabel}
      </Button>
    </form>
  )
}
