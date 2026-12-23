'use client'

import { useRef, useState, type FormEvent } from 'react'
import Link from 'next/link'
import type { AuthError } from '@supabase/supabase-js'
import { TEXT_LINK } from '@/components/ui'
import { createClient } from '@/lib/supabase/client'
import { FormError, PasswordField, SubmitButton } from '../_form'

const OLD_LINK = 'This link is old or already used. Ask for a new one.'

const MESSAGES: Record<string, string> = {
  otp_expired: OLD_LINK,
  session_not_found: OLD_LINK,
  session_expired: OLD_LINK,
  same_password: 'This is already your password. Log in with it, or choose a different one.',
  reauthentication_needed: 'For safety, use the link from a password reset email instead.',
  current_password_required: 'For safety, use the link from a password reset email instead.',
  over_request_rate_limit: 'Too many tries. Please wait a few minutes.',
}

function explain(error: AuthError): string {
  if (error.name === 'AuthSessionMissingError') return OLD_LINK
  return MESSAGES[error.code ?? ''] ?? `Password not updated. ${error.message}`
}

/**
 * Saves a new password. `tokenHash` comes from a reset email. Without it, the person
 * must already be signed in.
 */
export default function ResetPasswordForm({
  tokenHash,
  forgotHref,
  onSaved,
}: {
  tokenHash?: string
  forgotHref: string
  onSaved: () => void
}) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  // A token works once, so a second try must not send it again.
  const tokenUsed = useRef(false)

  async function savePassword(password: string): Promise<string | null> {
    const { auth } = createClient()
    if (tokenHash && !tokenUsed.current) {
      const { error: linkError } = await auth.verifyOtp({ type: 'recovery', token_hash: tokenHash })
      if (linkError) return explain(linkError)
      tokenUsed.current = true
    }
    const { error: updateError } = await auth.updateUser({ password })
    return updateError ? explain(updateError) : null
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const values = new FormData(e.currentTarget)
    const password = String(values.get('password'))
    if (password !== values.get('repeat')) {
      setError('The two passwords do not match. Press the eye to check them.')
      return
    }
    setBusy(true)
    setError('')
    try {
      const problem = await savePassword(password)
      if (!problem) {
        onSaved()
        return
      }
      setError(problem)
    } catch {
      setError('Password not updated. Please check your internet and try again.')
    }
    setBusy(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 py-2">
      <PasswordField
        name="password"
        label="New password"
        autoComplete="new-password"
        minLength={8}
        placeholder="At least 8 characters"
      />
      <PasswordField
        name="repeat"
        label="Confirm new password"
        autoComplete="new-password"
        minLength={8}
      />
      <FormError message={error} />
      <SubmitButton busy={busy}>Save new password</SubmitButton>
      {error && (
        <p>
          <Link href={forgotHref} className={TEXT_LINK}>
            Ask for a new link
          </Link>
        </p>
      )}
    </form>
  )
}
