'use client'

import { useFormStatus } from 'react-dom'
import { Button } from '@/components/ui/Button'

function DeleteTaskSubmit() {
  const { pending } = useFormStatus()
  return (
    <Button
      type="submit"
      className="border-[var(--m-red)] text-[var(--m-red)] hover:bg-[var(--m-red)] hover:text-white"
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
