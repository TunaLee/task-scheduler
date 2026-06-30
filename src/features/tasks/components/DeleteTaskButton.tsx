'use client'

import { useFormStatus } from 'react-dom'
import { Button } from '@/components/ui/Button'

function DeleteTaskSubmit() {
  const { pending } = useFormStatus()
  return (
    <Button
      type="submit"
      className="border border-[var(--danger)] bg-transparent text-[var(--danger)] hover:bg-[var(--danger)] hover:text-[var(--on-dark)]"
      disabled={pending}
    >
      {pending ? 'Deleting...' : 'Delete task'}
    </Button>
  )
}

export function DeleteTaskButton({ action }: { action: () => void | Promise<void> }) {
  return (
    <form action={action}>
      <DeleteTaskSubmit />
    </form>
  )
}
