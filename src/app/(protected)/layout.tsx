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
      <nav className="border-b border-[var(--hairline)] bg-black/90 px-6 py-4 backdrop-blur-sm md:px-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <div className="w-20">
              <div className="m-stripe" />
            </div>
            <div className="flex flex-wrap gap-4 text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--body)]">
              <Link href="/dashboard" className="hover:text-white">
                Dashboard
              </Link>
              <Link href="/tasks" className="hover:text-white">
                Tasks
              </Link>
              <Link href="/settings" className="hover:text-white">
                Settings
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden text-xs uppercase tracking-[0.18em] text-[var(--muted)] md:inline">
              {user.name ?? user.email}
            </span>
            <form action={logout}>
              <Button className="min-h-10 px-4 py-2">Log out</Button>
            </form>
          </div>
        </div>
      </nav>
      <div className="mx-auto max-w-7xl">{children}</div>
    </div>
  )
}
