'use client'

import { useState, type FormEvent } from 'react'
import { createClient } from '@/lib/supabase/client'
import { FormError, INPUT_CLASS, LABEL_CLASS, SubmitButton } from '../_form'

/** `next` picks the page that the emailed link opens, from the list in /auth/callback. */
export default function ForgotPasswordForm({
  next = 'reset-password',
}: {
  next?: 'reset-password' | 'admin-reset'
}) {
  const [email, setEmail] = useState('')
  const [busy, setBusy] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError('')
    const { error: resetError } = await createClient().auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/auth/callback?next=${next}`,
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
      <p role="status" className="rounded-lg bg-azure-soft text-navy p-4">
        If an account exists for this email, a reset link is on its way. Use the
        newest email if there is more than one, and check your spam folder too.
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 py-2">
      <div>
        <label htmlFor="email" className={LABEL_CLASS}>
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
      </div>
      <FormError message={error} />
      <SubmitButton busy={busy}>Send reset link</SubmitButton>
    </form>
  )
}
