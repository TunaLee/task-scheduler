import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { getCurrentUser } from '@/features/users/queries'

export default async function DashboardPage() {
  const user = await getCurrentUser()
  if (!user) return null

  return (
    <main className="space-y-12 px-6 py-8 md:px-10 md:py-12">
      <section className="m-hero-panel px-6 py-10 md:px-10 md:py-14">
        <div className="relative z-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="space-y-4">
            <p className="m-kicker">Dashboard / active operator</p>
            <h1 className="m-display-lg">Maintain forward pressure.</h1>
            <p className="m-body max-w-2xl">
              Review your account status, jump into the task grid, and keep every execution lane
              moving with discipline.
            </p>
          </div>
          <Link href="/tasks">
            <Button>Open tasks</Button>
          </Link>
        </div>
      </section>

      <section className="m-meta-grid md:grid-cols-3">
        <div className="p-6">
          <p className="m-kicker">Driver</p>
          <p className="mt-5 text-2xl font-semibold uppercase tracking-[-0.03em]">
            {user.name ?? 'Anonymous'}
          </p>
        </div>
        <div className="p-6">
          <p className="m-kicker">Email</p>
          <p className="mt-5 text-lg text-[var(--body-strong)]">{user.email}</p>
        </div>
        <div className="p-6">
          <p className="m-kicker">Joined</p>
          <p className="mt-5 text-lg text-[var(--body-strong)]">
            {user.createdAt.toLocaleDateString('ko-KR')}
          </p>
        </div>
      </section>
    </main>
  )
}
