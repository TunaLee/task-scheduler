import { type ComponentProps } from 'react'
import { cn } from '@/lib/utils'

export function Button({ className, ...props }: ComponentProps<'button'>) {
  return (
    <button
      className={cn(
        'inline-flex min-h-12 items-center justify-center border border-white bg-transparent px-6 py-3 text-xs font-extrabold uppercase tracking-[0.22em] text-white transition-colors hover:bg-white hover:text-black disabled:border-zinc-700 disabled:text-zinc-500',
        className,
      )}
      {...props}
    />
  )
}
