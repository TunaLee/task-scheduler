'use client'

import { useFormStatus } from 'react-dom'
import { Button } from '@/components/ui/Button'

function DeleteCommentSubmit() {
  const { pending } = useFormStatus()
  return (
    <Button
      type="submit"
      className="min-h-0 bg-transparent px-0 py-0 text-sm font-medium text-[var(--danger)] hover:bg-transparent hover:text-[#a83636] disabled:bg-transparent"
      disabled={pending}
    >
      {pending ? 'Deleting...' : 'Delete'}
    </Button>
  )
}

export function DeleteCommentButton({ action }: { action: () => void | Promise<void> }) {
  return (
    <form action={action}>
      <DeleteCommentSubmit />
    </form>
  )
}
