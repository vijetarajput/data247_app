'use client'

import { createClient } from '@/lib/supabase/client'
import ResetPasswordForm from '../../../(public)/reset-password/ResetPasswordForm'

export default function AdminResetForm({ tokenHash }: { tokenHash?: string }) {
  async function handleSaved() {
    try {
      // Signs out every device, so the new password is needed everywhere.
      await createClient().auth.signOut()
    } finally {
      // A full page load clears the admin pages from memory.
      window.location.replace('/admin/password-updated')
    }
  }

  return (
    <ResetPasswordForm
      tokenHash={tokenHash}
      forgotHref="/admin/forgot-password"
      onSaved={handleSaved}
    />
  )
}
