import type { Metadata } from 'next'
import { CARD, Page, PageHeader } from '@/components/ui'
import { requireUser } from '@/lib/auth/require-user'
import SignOutButton from './SignOutButton'

export const metadata: Metadata = { title: 'Settings' }

export default async function SettingsPage() {
  const { user } = await requireUser()

  return (
    <Page narrow>
      <PageHeader title="Settings" subtitle="Your DATA247 account." />
      <section className={`${CARD} p-6`}>
        <h2 className="font-display font-bold text-xl text-navy">Account</h2>
        <dl className="mt-4 divide-y divide-line">
          <div className="py-3 sm:flex">
            <dt className="text-muted sm:w-32">Name</dt>
            <dd className="font-semibold">{user.name ?? 'Not set'}</dd>
          </div>
          <div className="py-3 sm:flex">
            <dt className="text-muted sm:w-32">Email</dt>
            <dd className="font-semibold break-all">{user.email ?? 'Not set'}</dd>
          </div>
        </dl>
        <SignOutButton />
      </section>
    </Page>
  )
}
