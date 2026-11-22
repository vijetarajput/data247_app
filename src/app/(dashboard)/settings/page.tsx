'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { useCurrentUser } from '@/lib/auth/use-current-user'

export default function SettingsPage() {
  const router = useRouter()
  const current = useCurrentUser()
  const [signingOut, setSigningOut] = useState(false)

  const user = current.status === 'signed-in' ? current.user : null

  async function handleSignOut() {
    if (signingOut) return
    setSigningOut(true)
    try {
      await createClient().auth.signOut()
    } finally {
      router.replace('/login')
    }
  }

  return (
    <div className="p-6 md:p-8 max-w-2xl">
      <h1 className="text-[#00236f] font-bold text-[28px]">Settings</h1>
      <p className="text-[#444651] text-sm mt-1">Your account in the DATA247 demo.</p>

      <section className="mt-6 bg-white rounded-xl border border-[#e2e7ff] p-5">
        <h2 className="text-[#131b2e] font-semibold text-sm mb-3">Account</h2>
        <dl className="space-y-3 text-sm">
          <div>
            <dt className="text-xs text-[#757682]">Name</dt>
            <dd className="text-[#131b2e]">{user?.name ?? 'Not set'}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#757682]">Email</dt>
            <dd className="text-[#131b2e] break-all">{user?.email ?? '—'}</dd>
          </div>
        </dl>
        <p className="mt-4 text-xs text-[#757682]">
          Profile editing and notification preferences are coming soon.
        </p>
      </section>

      <button
        type="button"
        onClick={handleSignOut}
        disabled={signingOut}
        className="mt-6 text-sm font-semibold px-5 py-2.5 rounded-lg border border-[#c5c5d3] text-[#131b2e] bg-white hover:bg-[#f2f3ff] transition-colors disabled:opacity-50"
      >
        {signingOut ? 'Signing out…' : 'Sign out'}
      </button>
    </div>
  )
}
