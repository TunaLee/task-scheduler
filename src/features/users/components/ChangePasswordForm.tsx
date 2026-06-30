'use client'

import { useActionState } from 'react'
import { Button } from '@/components/ui/Button'
import { FieldError } from '@/components/ui/FieldError'
import { Input } from '@/components/ui/Input'
import { Label } from '@/components/ui/Label'
import { changePassword } from '../actions'

export function ChangePasswordForm() {
  const [state, formAction, pending] = useActionState(changePassword, undefined)

  return (
    <form action={formAction} className="space-y-4">
      {state?.success && <p className="text-sm text-[var(--success)]">{state.success}</p>}
      <div>
        <Label htmlFor="currentPassword">Current password</Label>
        <Input
          id="currentPassword"
          name="currentPassword"
          type="password"
          autoComplete="current-password"
          required
        />
        <FieldError messages={state?.fieldErrors?.currentPassword} />
      </div>
      <div>
        <Label htmlFor="newPassword">New password / 8+ chars</Label>
        <Input id="newPassword" name="newPassword" type="password" autoComplete="new-password" required />
        <FieldError messages={state?.fieldErrors?.newPassword} />
      </div>
      <Button type="submit" disabled={pending}>
        {pending ? 'Updating...' : 'Change password'}
      </Button>
    </form>
  )
}
