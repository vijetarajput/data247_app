'use client'

import { useState } from 'react'
import { BTN_QUIET } from '@/components/ui'
import { createClient } from '@/lib/supabase/client'

export default function SignOutButton({ to = '/login' }: { to?: string }) {
  const [signingOut, setSigningOut] = useState(false)

  async function handleSignOut() {
    if (signingOut) return
    setSigningOut(true)
    try {
      await createClient().auth.signOut()
    } finally {
      // A full page load clears this person's pages from memory.
      window.location.replace(to)
    }
  }

  return (
    <button
      type="button"
      onClick={handleSignOut}
      disabled={signingOut}
      className={BTN_QUIET}
    >
      {signingOut ? 'Signing out…' : 'Sign out'}
    </button>
  )
}
