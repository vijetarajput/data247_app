'use client'

import { useState } from 'react'
import { BTN_QUIET } from '@/components/ui'
import { createClient } from '@/lib/supabase/client'

export default function SignOutButton() {
  const [signingOut, setSigningOut] = useState(false)

  async function handleSignOut() {
    if (signingOut) return
    setSigningOut(true)
    try {
      await createClient().auth.signOut()
    } finally {
      // A full page load clears this learner's pages from memory.
      window.location.replace('/login')
    }
  }

  return (
    <button
      type="button"
      onClick={handleSignOut}
      disabled={signingOut}
      className={`${BTN_QUIET} mt-4`}
    >
      {signingOut ? 'Signing out…' : 'Sign out'}
    </button>
  )
}
