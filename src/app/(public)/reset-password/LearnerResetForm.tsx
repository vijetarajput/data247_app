'use client'

import ResetPasswordForm from './ResetPasswordForm'

export default function LearnerResetForm({ tokenHash }: { tokenHash?: string }) {
  return (
    <ResetPasswordForm
      tokenHash={tokenHash}
      forgotHref="/forgot-password"
      // A full page load, so pages preloaded while signed out are not reused.
      onSaved={() => window.location.replace('/auth/home')}
    />
  )
}
