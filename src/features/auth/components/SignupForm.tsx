'use client'

import { useActionState } from 'react'
import { Button } from '@/components/ui/Button'
import { FieldError } from '@/components/ui/FieldError'
import { Input } from '@/components/ui/Input'
import { Label } from '@/components/ui/Label'
import { signup } from '../actions'

export function SignupForm() {
  const [state, formAction, pending] = useActionState(signup, undefined)

  return (
    <form action={formAction} className="space-y-5">
      {state?.error && <p className="text-sm text-[var(--m-red)]">{state.error}</p>}
      <div>
        <Label htmlFor="name">Name / optional</Label>
        <Input id="name" name="name" type="text" autoComplete="name" />
        <FieldError messages={state?.fieldErrors?.name} />
      </div>
      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" autoComplete="email" required />
        <FieldError messages={state?.fieldErrors?.email} />
      </div>
      <div>
        <Label htmlFor="password">Password / 8+ chars</Label>
        <Input id="password" name="password" type="password" autoComplete="new-password" required />
        <FieldError messages={state?.fieldErrors?.password} />
      </div>
      <Button type="submit" disabled={pending} className="w-full">
        {pending ? 'Creating...' : 'Create account'}
      </Button>
    </form>
  )
}
