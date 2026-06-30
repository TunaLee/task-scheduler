import { ChangePasswordForm } from '@/features/users/components/ChangePasswordForm'
import { DeleteAccountButton } from '@/features/users/components/DeleteAccountButton'
import { ProfileForm } from '@/features/users/components/ProfileForm'
import { getCurrentUser } from '@/features/users/queries'

export default async function SettingsPage() {
  const user = await getCurrentUser()

  return (
    <main className="space-y-10 px-6 py-8 md:px-10 md:py-12">
      <section className="space-y-4">
        <p className="m-kicker">System settings</p>
        <h1 className="m-display-lg">Tune the cockpit.</h1>
        <p className="m-body max-w-2xl">
          Update your profile, rotate credentials, and manage the account that controls your task
          surface.
        </p>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_1fr_0.8fr]">
        <div className="m-card p-6 md:p-8">
          <p className="m-kicker">Profile</p>
          <h2 className="m-display-sm mt-4">Driver identity</h2>
          <div className="mt-6">
            <ProfileForm defaultName={user?.name ?? ''} />
          </div>
        </div>

        <div className="m-card p-6 md:p-8">
          <p className="m-kicker">Security</p>
          <h2 className="m-display-sm mt-4">Credentials</h2>
          <div className="mt-6">
            <ChangePasswordForm />
          </div>
        </div>

        <div className="border border-[var(--hairline)] bg-[var(--surface-soft)] p-6 md:p-8">
          <div className="w-24">
            <div className="m-stripe" />
          </div>
          <p className="m-kicker mt-6">Danger zone</p>
          <h2 className="m-display-sm mt-4">Exit the grid.</h2>
          <p className="m-body mt-4">
            Delete the account and remove your access to the task management surface.
          </p>
          <div className="mt-8">
            <DeleteAccountButton />
          </div>
        </div>
      </section>
    </main>
  )
}
