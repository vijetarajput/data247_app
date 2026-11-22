'use client'

import { useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

const ADMIN_EMAIL = process.env.NEXT_PUBLIC_ADMIN_EMAIL?.trim().toLowerCase()

const INPUT_CLASS =
  'w-full bg-[#131b2e] border border-[#283044] rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#0051d5] focus:ring-1 focus:ring-[#0051d5] placeholder-[#444651]'

export default function AdminLoginPage() {
  const router = useRouter()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (isLoading) return

    setError('')

    // Only the configured admin email may use this form.
    if (!ADMIN_EMAIL || email.trim().toLowerCase() !== ADMIN_EMAIL) {
      setError('Access denied. Admin credentials required.')
      return
    }

    setIsLoading(true)
    try {
      const supabase = createClient()
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      })

      if (signInError) {
        setError('Invalid credentials.')
        return
      }

      router.push('/admin/dashboard')
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#131b2e] flex items-center justify-center p-6">
      <div className="bg-[#1e2a3e] rounded-xl p-8 w-full max-w-md border border-[#283044] shadow-xl">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-[#0051d5] flex items-center justify-center mx-auto">
            <span className="text-white font-bold text-xl">D</span>
          </div>
          <h1 className="text-white font-bold text-xl mt-3">DATA247</h1>
          <p className="text-[#90a8ff] text-sm mt-1">Admin Panel</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="admin-email" className="block text-xs font-medium text-[#90a8ff] mb-1">
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              autoComplete="username"
              placeholder="admin@data247.co.in"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className={INPUT_CLASS}
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-medium text-[#90a8ff] mb-1"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className={`${INPUT_CLASS} pr-10`}
              />
              <button
                type="button"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                onClick={() => setShowPassword((show) => !show)}
                className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center cursor-pointer hover:text-[#90a8ff] text-[#444651] transition-colors"
              >
                <span aria-hidden="true" className="material-symbols-outlined text-[18px]">
                  {showPassword ? 'visibility_off' : 'visibility'}
                </span>
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full mt-2 bg-[#0051d5] text-white font-semibold text-sm py-3 rounded-lg hover:bg-[#00236f] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Signing in...' : 'Sign In to Admin Panel'}
          </button>

          {error && (
            <p role="alert" className="text-[#ef4444] text-xs mt-2 text-center">
              {error}
            </p>
          )}
        </form>

        <div className="text-center mt-6">
          <button
            type="button"
            onClick={() => router.push('/')}
            className="text-[#444651] text-xs hover:text-[#90a8ff] cursor-pointer transition-colors"
          >
            ← Back to DATA247
          </button>
        </div>
      </div>
    </div>
  )
}
