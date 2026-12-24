'use client'

import { useState, type ReactNode } from 'react'
import { BTN_QUIET } from '@/components/ui'
import { createClient } from '@/lib/supabase/client'

export default function SignOutButton({
  to = '/login',
  className = BTN_QUIET,
  icon,
}: {
  to?: string
  className?: string
  icon?: ReactNode
}) {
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
      className={className}
    >
      {icon}
      {signingOut ? 'Logging out…' : 'Log out'}
    </button>
  )
}
