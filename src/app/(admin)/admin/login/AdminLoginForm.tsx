'use client'

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import { TEXT_LINK } from '@/components/ui'
import { createClient } from '@/lib/supabase/client'
import {
  FormError,
  INPUT_CLASS,
  LABEL_CLASS,
  PasswordField,
  SubmitButton,
} from '../../../(public)/_form'

export default function AdminLoginForm({ initialError }: { initialError: string }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(initialError)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const values = new FormData(e.currentTarget)
    setBusy(true)
    setError('')
    const message = await signIn(String(values.get('email')).trim(), String(values.get('password')))
    if (message) {
      setError(message)
      setBusy(false)
      return
    }
    // A full page load, so pages preloaded while signed out are not reused.
    window.location.assign('/admin')
  }

  /** Returns what went wrong, or null. */
  async function signIn(email: string, password: string): Promise<string | null> {
    const supabase = createClient()
    const { data, error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    if (signInError) {
      if (signInError.status === 429) return 'Too many tries. Please wait a few minutes.'
      if (signInError.status === 400) return 'The ID or password is wrong.'
      return 'Could not log in. Please check your internet and try again.'
    }

    const { data: admin } = await supabase
      .from('admins')
      .select('user_id')
      .eq('user_id', data.user.id)
      .maybeSingle()
    if (admin) return null

    await supabase.auth.signOut({ scope: 'local' })
    return 'This is not an admin account. Students log in from the home page.'
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 py-2">
      <div>
        <label htmlFor="email" className={LABEL_CLASS}>
          ID (email)
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="username"
          className={INPUT_CLASS}
        />
      </div>
      <PasswordField name="password" label="Password" autoComplete="current-password" />
      <FormError message={error} />
      <SubmitButton busy={busy}>Login</SubmitButton>
      <p>
        <Link href="/admin/forgot-password" className={TEXT_LINK}>
          Forgot or change password
        </Link>
      </p>
    </form>
  )
}
