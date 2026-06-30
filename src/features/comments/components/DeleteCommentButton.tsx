'use client'

import { useFormStatus } from 'react-dom'
import { Button } from '@/components/ui/Button'

function DeleteCommentSubmit() {
  const { pending } = useFormStatus()
  return (
    <Button
      type="submit"
      className="bg-transparent px-0 py-0 text-red-600 hover:bg-transparent hover:text-red-700"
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
