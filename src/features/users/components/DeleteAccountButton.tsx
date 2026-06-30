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
      <Button type="submit" className="w-full border-[var(--m-red)] text-[var(--m-red)] hover:bg-[var(--m-red)] hover:text-white">
        Delete account
      </Button>
    </form>
  )
}
