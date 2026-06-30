'use client'

import { useActionState } from 'react'
import { Button } from '@/components/ui/Button'
import { FieldError } from '@/components/ui/FieldError'
import { Input } from '@/components/ui/Input'
import { Label } from '@/components/ui/Label'
import { updateProfile } from '../actions'

export function ProfileForm({ defaultName }: { defaultName: string }) {
  const [state, formAction, pending] = useActionState(updateProfile, undefined)

  return (
    <form action={formAction} className="space-y-4">
      {state?.success && <p className="text-sm text-[var(--success)]">{state.success}</p>}
      <div>
        <Label htmlFor="name">Display name</Label>
        <Input id="name" name="name" type="text" defaultValue={defaultName} />
        <FieldError messages={state?.fieldErrors?.name} />
      </div>
      <Button type="submit" disabled={pending}>
        {pending ? 'Saving...' : 'Update profile'}
      </Button>
    </form>
  )
}
