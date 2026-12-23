'use client'

import { useEffect, useState, type FormEvent } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { BTN_PRIMARY, BTN_QUIET, Icon, Logo } from '@/components/ui'
import { createClient } from '@/lib/supabase/client'

/* ---------- Types & constants ---------- */

type Tab = 'signin' | 'signup'

type FieldErrors = {
  name?: string
  email?: string
  password?: string
}

const URL_ERRORS: Record<string, string> = {
  auth_failed: 'Sign in failed. Please try again.',
  reset_failed:
    'This reset link did not work. Request a new one, and open it in the same browser.',
  profile_failed: 'We could not load your profile. Please try again.',
}

const FEATURES = [
  { icon: 'menu_book', title: 'Notes', body: 'Topic by topic, for all four modules' },
  { icon: 'quiz', title: 'MCQ practice', body: 'Questions with explanations' },
  { icon: 'play_circle', title: 'Video lectures', body: 'Coming soon, free during launch' },
]

/* ---------- Small components ---------- */

function Spinner({ className = 'border-white' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`animate-spin border-2 ${className} border-t-transparent rounded-full w-4 h-4`}
    />
  )
}

function GoogleLogo() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 48 48">
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  )
}

function inputClass(hasError: boolean) {
  return `w-full border ${
    hasError ? 'border-bad' : 'border-line-strong'
  } rounded-lg px-3.5 min-h-11 text-base bg-white placeholder-faint`
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null
  return (
    <p role="alert" className="text-bad text-sm mt-1.5">
      {message}
    </p>
  )
}

/* ---------- Page ---------- */

export default function LoginPage() {
  const router = useRouter()

  const [activeTab, setActiveTab] = useState<Tab>('signin')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isGoogleLoading, setIsGoogleLoading] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const isSignUp = activeTab === 'signup'
  const busy = isLoading || isGoogleLoading

  // Surface errors passed back from the OAuth callback (?error=...)
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get('error')
    if (code) setError(URL_ERRORS[code] ?? URL_ERRORS.auth_failed)
  }, [])

  function switchTab(tab: Tab) {
    if (tab === activeTab || busy) return
    setActiveTab(tab)
    setError('')
    setNotice('')
    setFieldErrors({})
    setShowPassword(false)
  }

  function validate(): boolean {
    const errors: FieldErrors = {}
    if (isSignUp && name.trim().length < 2) {
      errors.name = 'Name must be at least 2 characters.'
    }
    if (!email.includes('@')) {
      errors.email = 'Enter a valid email address.'
    }
    if (password.length < 8) {
      errors.password = 'Password must be at least 8 characters.'
    }
    setFieldErrors(errors)
    return Object.keys(errors).length === 0
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (busy) return

    setError('')
    setNotice('')
    if (!validate()) return

    setIsLoading(true)
    try {
      const supabase = createClient()
      const cleanEmail = email.trim()

      if (isSignUp) {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email: cleanEmail,
          password,
          options: { data: { full_name: name.trim() } },
        })
        if (signUpError) {
          setError(signUpError.message)
          return
        }
        if (!data.session) {
          // Email confirmation is enabled — no session until the user confirms.
          setNotice('Account created. Check your email to confirm it, then sign in.')
          return
        }
        router.push('/onboarding')
        return
      }

      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password,
      })
      if (signInError || !data.user) {
        setError(signInError?.message ?? 'Unable to sign in. Please try again.')
        return
      }

      const { data: profile, error: profileError } = await supabase
        .from('users')
        .select('id')
        .eq('id', data.user.id)
        .maybeSingle()

      if (profileError) {
        setError('We could not load your profile. Please try again.')
        return
      }

      // A full page load, so pages preloaded while signed out are not reused.
      window.location.assign(profile ? '/dashboard' : '/onboarding')
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  async function handleGoogle() {
    if (busy) return
    setError('')
    setNotice('')
    setIsGoogleLoading(true)
    try {
      const supabase = createClient()
      const { error: oauthError } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: window.location.origin + '/auth/callback' },
      })
      if (oauthError) {
        setError(oauthError.message)
        setIsGoogleLoading(false)
      }
      // On success the browser is redirected to Google, so keep the loading state.
    } catch {
      setError('Something went wrong. Please try again.')
      setIsGoogleLoading(false)
    }
  }

  function clearField(field: keyof FieldErrors) {
    if (fieldErrors[field]) setFieldErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-2 bg-white">
      <aside className="hidden lg:flex bg-navy text-white flex-col p-10 xl:p-14">
        <Link href="/" className="self-start">
          <Logo onDark className="text-2xl" />
        </Link>
        <div className="flex-1 flex flex-col justify-center w-full max-w-md">
          <h2 className="font-bold text-[36px] leading-[1.15] tracking-tight">
            Prepare for a data analyst career
          </h2>
          <p className="mt-4 text-lg text-haze">
            SQL and Python in Hinglish. Excel and Power BI in English.
          </p>
          <ul className="mt-10 border-t border-navy-soft">
            {FEATURES.map((f) => (
              <li key={f.title} className="flex gap-4 py-4 border-b border-navy-soft">
                <Icon name={f.icon} className="text-haze" />
                <div>
                  <p className="font-semibold">{f.title}</p>
                  <p className="text-[15px] text-haze">{f.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <p className="text-sm text-haze">© 2026 DATA247</p>
      </aside>

      <div className="min-h-dvh flex flex-col">
        <header className="lg:hidden border-b border-line h-16 px-4 sm:px-6 flex items-center">
          <Link href="/">
            <Logo />
          </Link>
        </header>
        <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-8">
          <div className="w-full max-w-md">
            <h1 className="font-bold text-[30px] leading-tight tracking-tight text-navy">
              {isSignUp ? 'Create your free account' : 'Welcome back'}
            </h1>
            <p className="text-muted mt-1.5">
              {isSignUp ? 'Notes and MCQs are free.' : 'Log in and continue where you stopped.'}
            </p>

            <button
              type="button"
              onClick={handleGoogle}
              disabled={busy}
              className={`${BTN_QUIET} w-full mt-6`}
            >
              {isGoogleLoading ? <Spinner className="border-navy" /> : <GoogleLogo />}
              Continue with Google
            </button>

            <div className="flex items-center gap-3 my-5">
              <div className="flex-1 h-px bg-line" />
              <span className="text-sm text-faint">or use email</span>
              <div className="flex-1 h-px bg-line" />
            </div>

            <div
              role="tablist"
              aria-label="Account"
              className="grid grid-cols-2 p-1 rounded-xl bg-line"
            >
              {(
                [
                  ['signin', 'Sign In'],
                  ['signup', 'Sign Up'],
                ] as const
              ).map(([tab, label]) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab}
                  onClick={() => switchTab(tab)}
                  className={`min-h-11 rounded-lg font-bold text-[15px] transition-colors ${
                    activeTab === tab
                      ? 'bg-white text-navy border border-line'
                      : 'text-muted hover:text-navy'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4 mt-6">
              {isSignUp && (
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-ink mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your full name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value)
                      clearField('name')
                    }}
                    aria-invalid={!!fieldErrors.name}
                    className={inputClass(!!fieldErrors.name)}
                  />
                  <FieldError message={fieldErrors.name} />
                </div>
              )}

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-ink mb-1.5">
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    clearField('email')
                  }}
                  aria-invalid={!!fieldErrors.email}
                  className={inputClass(!!fieldErrors.email)}
                />
                <FieldError message={fieldErrors.email} />
              </div>

              <div>
                <div className="flex justify-between mb-1.5">
                  <label htmlFor="password" className="text-sm font-semibold text-ink">
                    Password
                  </label>
                  {!isSignUp && (
                    <Link
                      href="/forgot-password"
                      className="text-sm font-semibold text-azure hover:underline"
                    >
                      Forgot password?
                    </Link>
                  )}
                </div>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete={isSignUp ? 'new-password' : 'current-password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value)
                      clearField('password')
                    }}
                    aria-invalid={!!fieldErrors.password}
                    className={`${inputClass(!!fieldErrors.password)} pr-12`}
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPassword((show) => !show)}
                    className="absolute right-1 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-faint hover:text-ink transition-colors"
                  >
                    <Icon
                      name={showPassword ? 'visibility_off' : 'visibility'}
                      className="text-[18px]"
                    />
                  </button>
                </div>
                {isSignUp && !fieldErrors.password && (
                  <p className="text-sm text-faint mt-1.5">Minimum 8 characters</p>
                )}
                <FieldError message={fieldErrors.password} />
              </div>

              <div>
                <button type="submit" disabled={busy} className={`${BTN_PRIMARY} w-full mt-1`}>
                  {isLoading && <Spinner />}
                  {isSignUp ? 'Create Account' : 'Sign In'}
                </button>
                {error && (
                  <p role="alert" className="text-bad text-sm mt-1.5">
                    {error}
                  </p>
                )}
                {notice && (
                  <p role="status" className="text-azure text-sm mt-1.5">
                    {notice}
                  </p>
                )}
              </div>
            </form>

            <p className="mt-6 text-center text-sm text-muted">
              By continuing, you agree to our{' '}
              <Link href="/privacy" className="text-azure hover:underline">
                Privacy Policy
              </Link>{' '}
              and{' '}
              <Link href="/terms" className="text-azure hover:underline">
                Terms of Service
              </Link>
            </p>
          </div>
        </main>
      </div>
    </div>
  )
}
