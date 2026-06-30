import { type ComponentProps } from 'react'
import { cn } from '@/lib/utils'

export function Button({ className, ...props }: ComponentProps<'button'>) {
  return (
    <button
      className={cn(
        'inline-flex min-h-10 items-center justify-center rounded-lg bg-[var(--primary)] px-5 py-2.5 text-sm font-medium text-[var(--on-dark)] transition-colors hover:bg-[var(--primary-active)] disabled:cursor-not-allowed disabled:bg-[var(--surface-elevated)] disabled:text-[var(--muted-soft)]',
        className,
      )}
      {...props}
    />
  )
}
