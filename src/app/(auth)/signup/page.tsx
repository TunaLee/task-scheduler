import Link from 'next/link'
import { SignupForm } from '@/features/auth/components/SignupForm'

export default function SignupPage() {
  return (
    <main className="px-6 py-12 md:px-10 md:py-20">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="w-28">
          <div className="m-stripe" />
        </div>
        <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
          <section className="m-hero-panel px-6 py-10 md:px-10 md:py-14">
            <div className="relative z-10 max-w-2xl space-y-6">
              <p className="m-kicker">New driver onboarding</p>
              <h1 className="m-display-lg">Claim a seat in the workflow.</h1>
              <p className="m-body max-w-xl">
                Create an account to own tasks, collaborate in comments, and operate inside the
                dark editorial command surface.
              </p>
            </div>
          </section>

          <section className="m-card p-6 md:p-8">
            <p className="m-kicker">Registration</p>
            <h2 className="m-display-sm mt-4">Create account</h2>
            <div className="mt-6">
              <SignupForm />
            </div>
            <p className="mt-6 text-sm text-[var(--body)]">
              Already have an account?{' '}
              <Link href="/login" className="font-medium text-[var(--primary)] hover:underline">
                Log in
              </Link>
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}
