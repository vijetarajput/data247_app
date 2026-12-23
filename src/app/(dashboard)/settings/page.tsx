import type { Metadata } from 'next'
import Link from 'next/link'
import SignOutButton from '@/components/SignOutButton'
import { CARD, Page, PageHeader, TEXT_LINK } from '@/components/ui'
import { requireUser } from '@/lib/auth/require-user'
import DeleteAccount from './DeleteAccount'

export const metadata: Metadata = { title: 'Settings' }

export default async function SettingsPage() {
  const { user } = await requireUser()

  return (
    <Page narrow>
      <PageHeader title="Settings" subtitle="Your DATA247 account." />
      <section className={`${CARD} p-6`}>
        <h2 className="font-bold text-xl text-navy">Account</h2>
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
        {user.hasPassword && (
          <p className="pt-3">
            <Link href="/reset-password" className={TEXT_LINK}>
              Change password
            </Link>
          </p>
        )}
        <div className="mt-4">
          <SignOutButton />
        </div>
      </section>
      <DeleteAccount />
    </Page>
  )
}
