'use client'

import { useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { FormError, INPUT_CLASS, LABEL_CLASS, SubmitButton } from '../_form'

export default function ResetPasswordForm({ onSaved }: { onSaved?: () => void }) {
  const router = useRouter()
  const [password, setPassword] = useState('')
  const [repeat, setRepeat] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (password !== repeat) {
      setError('The two passwords do not match.')
      return
    }
    setBusy(true)
    setError('')
    const { error: updateError } = await createClient().auth.updateUser({ password })
    if (updateError) {
      setBusy(false)
      setError(updateError.message)
      return
    }
    if (onSaved) onSaved()
    else router.replace('/dashboard')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 py-2">
      <div>
        <label htmlFor="password" className={LABEL_CLASS}>
          New password
        </label>
        <input
          id="password"
          type="password"
          required
          minLength={8}
          autoComplete="new-password"
          placeholder="At least 8 characters"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={INPUT_CLASS}
        />
      </div>
      <div>
        <label htmlFor="repeat" className={LABEL_CLASS}>
          Confirm new password
        </label>
        <input
          id="repeat"
          type="password"
          required
          minLength={8}
          autoComplete="new-password"
          value={repeat}
          onChange={(e) => setRepeat(e.target.value)}
          className={INPUT_CLASS}
        />
      </div>
      <FormError message={error} />
      <SubmitButton busy={busy}>Save new password</SubmitButton>
    </form>
  )
}
