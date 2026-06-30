import Link from 'next/link'
import { LoginForm } from '@/features/auth/components/LoginForm'

export default function LoginPage() {
  return (
    <main className="px-6 py-12 md:px-10 md:py-20">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="w-28">
          <div className="m-stripe" />
        </div>
        <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
          <section className="m-hero-panel px-6 py-10 md:px-10 md:py-14">
            <div className="relative z-10 max-w-2xl space-y-6">
              <p className="m-kicker">Restricted access</p>
              <h1 className="m-display-lg">Enter the command grid.</h1>
              <p className="m-body max-w-xl">
                Sign in to manage assignments, move work through the pipeline, and review the
                latest task commentary.
              </p>
            </div>
          </section>

          <section className="m-card p-6 md:p-8">
            <p className="m-kicker">Authentication</p>
            <h2 className="m-display-sm mt-4">Log in</h2>
            <div className="mt-6">
              <LoginForm />
            </div>
            <p className="mt-6 text-sm text-[var(--body)]">
              No account yet?{' '}
              <Link href="/signup" className="font-medium text-[var(--primary)] hover:underline">
                Create one
              </Link>
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}
