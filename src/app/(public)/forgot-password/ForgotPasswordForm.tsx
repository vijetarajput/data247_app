'use client'

import { useState, type FormEvent } from 'react'
import { createClient } from '@/lib/supabase/client'
import { FormError, INPUT_CLASS, SubmitButton } from '../_form'

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState('')
  const [busy, setBusy] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError('')
    const { error: resetError } = await createClient().auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/auth/callback?next=reset-password`,
    })
    setBusy(false)
    if (resetError) {
      setError(
        resetError.status === 429
          ? 'Too many requests. Please wait a few minutes and try again.'
          : 'We could not send the email. Please try again later.'
      )
      return
    }
    setSent(true)
  }

  if (sent) {
    return (
      <p role="status" className="rounded-lg bg-[#d8f3dc] text-[#004a31] p-4">
        If an account exists for this email, a reset link is on its way. Open it in this same
        browser. Check your spam folder too.
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <label htmlFor="email" className="block text-xs font-medium text-[#131b2e]">
        Email address
      </label>
      <input
        id="email"
        type="email"
        required
        autoComplete="email"
        placeholder="you@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className={INPUT_CLASS}
      />
      <FormError message={error} />
      <SubmitButton busy={busy}>Send reset link</SubmitButton>
    </form>
  )
}
