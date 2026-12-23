'use client'

import { useState } from 'react'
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
      className="mt-6 text-sm font-semibold px-5 py-2.5 rounded-lg border border-[#c5c5d3] text-[#131b2e] bg-white hover:bg-[#f2f3ff] transition-colors disabled:opacity-50"
    >
      {signingOut ? 'Signing out…' : 'Sign out'}
    </button>
  )
}
