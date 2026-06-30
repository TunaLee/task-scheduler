import { type ComponentProps } from 'react'
import { cn } from '@/lib/utils'

export function Input({ className, ...props }: ComponentProps<'input'>) {
  return (
    <input
      className={cn(
        'w-full border border-[var(--hairline)] bg-[var(--surface-card)] px-4 py-3 text-sm font-light text-white placeholder:text-[var(--muted)] focus:border-white focus:outline-none',
        className,
      )}
      {...props}
    />
  )
}
