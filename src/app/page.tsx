import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { getCurrentUser } from '@/features/users/queries'

export default async function HomePage() {
  const user = await getCurrentUser()

  return (
    <main className="pb-24">
      <header className="px-6 py-5 md:px-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="text-lg text-[var(--primary)]" aria-hidden="true">
              ✳
            </span>
            <span className="font-serif text-xl font-medium text-[var(--foreground)]">Task Tool</span>
          </div>
          <div className="flex items-center gap-3">
            {user ? (
              <Link href="/tasks">
                <Button>Open tasks</Button>
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-sm font-medium text-[var(--body-strong)] transition-colors hover:text-[var(--primary)]"
                >
                  Sign in
                </Link>
                <Link href="/signup">
                  <Button>Try Task Tool</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <section className="px-6 pt-12 md:px-10 md:pt-20">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1.05fr_0.95fr] md:items-center">
          <div className="space-y-6">
            <span className="m-kicker">Thoughtful task management</span>
            <h1 className="m-display-xl max-w-2xl text-pretty">
              Plan, assign, and finish work with a clear head.
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-[var(--body)]">
              A warm, editorial workspace for organizing tasks, sharing ownership, and keeping the
              conversation attached to the work itself.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href={user ? '/tasks' : '/signup'}>
                <Button>{user ? 'Open your tasks' : 'Get started'}</Button>
              </Link>
              {!user && (
                <Link href="/login">
                  <Button className="border border-[var(--hairline-strong)] bg-[var(--background)] text-[var(--foreground)] hover:bg-[var(--surface-soft)]">
                    Sign in
                  </Button>
                </Link>
              )}
            </div>
          </div>

          <div className="m-hero-panel p-8 md:p-10">
            <p className="m-kicker">What you get</p>
            <ul className="mt-6 space-y-5">
              <li className="border-b border-[var(--hairline)] pb-5">
                <p className="font-serif text-xl text-[var(--foreground)]">A calm, focused canvas</p>
                <p className="m-body mt-1.5 text-sm">
                  Warm cream surfaces and editorial type keep attention on the work, not the chrome.
                </p>
              </li>
              <li className="border-b border-[var(--hairline)] pb-5">
                <p className="font-serif text-xl text-[var(--foreground)]">Clear ownership</p>
                <p className="m-body mt-1.5 text-sm">
                  Assign owners, shift status, and always know who is driving each task.
                </p>
              </li>
              <li>
                <p className="font-serif text-xl text-[var(--foreground)]">Conversation in context</p>
                <p className="m-body mt-1.5 text-sm">
                  Every comment stays anchored to the task it belongs to.
                </p>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="px-6 pt-24 md:px-10">
        <div className="mx-auto max-w-7xl space-y-10">
          <div className="max-w-2xl space-y-3">
            <span className="m-kicker">Built for momentum</span>
            <h2 className="m-display-lg text-pretty">Everything you need, nothing you don&apos;t.</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <article className="m-card p-8">
              <p className="m-kicker">Task control</p>
              <h3 className="m-display-sm mt-3">Assign, track, finish</h3>
              <p className="m-body mt-3">
                Move every task through a clear workflow without ornamental noise.
              </p>
            </article>
            <article className="m-card p-8">
              <p className="m-kicker">Editorial clarity</p>
              <h3 className="m-display-sm mt-3">Calm by design</h3>
              <p className="m-body mt-3">
                A warm cream canvas and considered type keep your attention where it matters.
              </p>
            </article>
            <article className="m-card p-8">
              <p className="m-kicker">Team comments</p>
              <h3 className="m-display-sm mt-3">Talk on the task line</h3>
              <p className="m-body mt-3">
                Discussion stays attached to execution, ownership, and progress toward done.
              </p>
            </article>
          </div>
        </div>
      </section>
    </main>
  )
}
