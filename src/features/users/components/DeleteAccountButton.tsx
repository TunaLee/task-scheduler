'use client'

import { Button } from '@/components/ui/Button'
import { deleteAccount } from '../actions'

export function DeleteAccountButton() {
  return (
    <form
      action={deleteAccount}
      onSubmit={(event) => {
        if (!confirm('Delete this account permanently? This action cannot be undone.')) {
          event.preventDefault()
        }
      }}
    >
      <Button type="submit" className="w-full border border-[var(--danger)] bg-transparent text-[var(--danger)] hover:bg-[var(--danger)] hover:text-[var(--on-dark)]">
        Delete account
      </Button>
    </form>
  )
}
