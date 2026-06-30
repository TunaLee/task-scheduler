import Link from 'next/link'
import { redirect } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import { logout } from '@/features/auth/actions'
import { getCurrentUser } from '@/features/users/queries'

export default async function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser()
  if (!user) redirect('/login')

  return (
    <div>
      <nav className="sticky top-0 z-20 border-b border-[var(--hairline)] bg-[var(--background)]/85 px-6 py-4 backdrop-blur-md md:px-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6">
          <div className="flex items-center gap-8">
            <Link href="/dashboard" className="flex items-center gap-2.5">
              <span className="text-lg text-[var(--primary)]" aria-hidden="true">
                ✳
              </span>
              <span className="font-serif text-xl font-medium text-[var(--foreground)]">Task Tool</span>
            </Link>
            <div className="flex flex-wrap gap-5 text-sm font-medium text-[var(--muted)]">
              <Link href="/dashboard" className="transition-colors hover:text-[var(--foreground)]">
                Dashboard
              </Link>
              <Link href="/tasks" className="transition-colors hover:text-[var(--foreground)]">
                Tasks
              </Link>
              <Link href="/settings" className="transition-colors hover:text-[var(--foreground)]">
                Settings
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden text-sm text-[var(--muted)] md:inline">
              {user.name ?? user.email}
            </span>
            <form action={logout}>
              <Button className="min-h-9 px-4 py-2">Log out</Button>
            </form>
          </div>
        </div>
      </nav>
      <div className="mx-auto max-w-7xl">{children}</div>
    </div>
  )
}
