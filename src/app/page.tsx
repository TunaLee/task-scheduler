import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { getCurrentUser } from '@/features/users/queries'

export default async function HomePage() {
  const user = await getCurrentUser()

  return (
    <main className="space-y-24 pb-24">
      <section className="m-shell border-b border-[var(--hairline)] px-6 pb-16 pt-6 md:px-10 md:pb-24 md:pt-8">
        <div className="mx-auto max-w-7xl space-y-6">
          <div className="flex items-center justify-between gap-4 border-b border-[var(--hairline)] pb-4">
            <div className="flex items-center gap-4">
              <div className="w-20">
                <div className="m-stripe" />
              </div>
              <p className="m-kicker">Task Tool / M Series</p>
            </div>
            <div className="text-[11px] font-medium uppercase tracking-[0.24em] text-[var(--muted)]">
              Collaborative Surface
            </div>
          </div>

          <div className="m-hero-panel px-6 py-12 md:px-12 md:py-20">
            <div className="relative z-10 grid gap-12 md:grid-cols-[1.15fr_0.85fr] md:items-end">
              <div className="space-y-6">
                <p className="m-kicker">High precision / dark editorial / track-inspired</p>
                <h1 className="m-display-xl max-w-4xl">Drive every task like race day.</h1>
                <p className="max-w-2xl text-lg font-light text-[var(--body-strong)]">
                  A near-black command surface for planning, assigning, and finishing work with
                  disciplined focus.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link href={user ? '/tasks' : '/login'}>
                    <Button>{user ? 'Open task grid' : 'Enter command center'}</Button>
                  </Link>
                  {!user && (
                    <Link href="/signup">
                      <Button className="border-[var(--hairline)] text-[var(--body)] hover:border-white hover:text-black">
                        Create account
                      </Button>
                    </Link>
                  )}
                </div>
              </div>

              <div className="space-y-4 border border-[var(--hairline)] bg-black/60 p-6 backdrop-blur-sm">
                <div className="m-kicker">System signature</div>
                <ul className="space-y-4 text-sm text-[var(--body)]">
                  <li className="border-b border-[var(--hairline)] pb-4">
                    Full-black canvas with editorial contrast and disciplined chrome.
                  </li>
                  <li className="border-b border-[var(--hairline)] pb-4">
                    Heavy uppercase display paired with light body copy.
                  </li>
                  <li className="pb-1">M tricolor reserved for stripes, markers, and active edges.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 md:px-10">
        <div className="mx-auto max-w-7xl space-y-10">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="m-kicker">Core bands</p>
              <h2 className="m-display-lg mt-3">Built for velocity, not clutter.</h2>
            </div>
            <div className="hidden w-28 md:block">
              <div className="m-stripe" />
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <article className="m-card p-6">
              <p className="m-kicker">01 / Task control</p>
              <h3 className="m-display-sm mt-4">Assign owners. Shift status. Finish clean.</h3>
              <p className="m-body mt-4">
                Run every task through a sharp, high-contrast workflow without ornamental noise.
              </p>
            </article>
            <article className="m-card p-6">
              <p className="m-kicker">02 / Dark editorial</p>
              <h3 className="m-display-sm mt-4">Minimal chrome, aggressive hierarchy.</h3>
              <p className="m-body mt-4">
                White type, zero-radius geometry, and hairline structure keep attention on the
                work.
              </p>
            </article>
            <article className="m-card p-6">
              <p className="m-kicker">03 / Team comments</p>
              <h3 className="m-display-sm mt-4">Conversation stays on the task line.</h3>
              <p className="m-body mt-4">
                Every comment stays anchored to execution, ownership, and movement toward done.
              </p>
            </article>
          </div>
        </div>
      </section>
    </main>
  )
}
