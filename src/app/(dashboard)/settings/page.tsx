import type { Metadata } from 'next'
import { requireUser } from '@/lib/auth/require-user'
import SignOutButton from './SignOutButton'

export const metadata: Metadata = { title: 'Settings' }

export default async function SettingsPage() {
  const { user } = await requireUser()

  return (
    <div className="p-6 md:p-8 max-w-2xl">
      <h1 className="text-[#00236f] font-bold text-[28px]">Settings</h1>
      <p className="text-[#444651] text-sm mt-1">Your DATA247 account.</p>

      <section className="mt-6 bg-white rounded-xl border border-[#e2e7ff] p-5">
        <h2 className="text-[#131b2e] font-semibold text-sm mb-3">Account</h2>
        <dl className="space-y-3 text-sm">
          <div>
            <dt className="text-xs text-[#757682]">Name</dt>
            <dd className="text-[#131b2e]">{user.name ?? 'Not set'}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#757682]">Email</dt>
            <dd className="text-[#131b2e] break-all">{user.email ?? '—'}</dd>
          </div>
        </dl>
      </section>

      <SignOutButton />
    </div>
  )
}
