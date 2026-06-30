import { type ComponentProps } from 'react'
import { cn } from '@/lib/utils'

export function Label({ className, ...props }: ComponentProps<'label'>) {
  return (
    <label
      className={cn(
        'mb-2 block text-[11px] font-extrabold uppercase tracking-[0.24em] text-[var(--body-strong)]',
        className,
      )}
      {...props}
    />
  )
}
