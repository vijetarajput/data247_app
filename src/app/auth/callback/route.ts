import { NextResponse, type NextRequest } from 'next/server'
import { createClient } from '@/lib/supabase/server'

/** Where each kind of email link leads. `next` can only pick from this list. */
const RESETS: Record<string, { page: string; failed: string }> = {
  'reset-password': { page: '/reset-password', failed: '/login?error=reset_failed' },
  'admin-reset': { page: '/admin/reset-password', failed: '/admin/login?error=reset_failed' },
}

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  const tokenHash = searchParams.get('token_hash')
  const reset = RESETS[searchParams.get('next') ?? '']
  const failed = `${origin}${reset?.failed ?? '/login?error=auth_failed'}`

  // The reset email carries a token that works in any browser. The page uses it only
  // when the new password is saved, so opening the link twice does no harm.
  if (reset && tokenHash) {
    return NextResponse.redirect(
      `${origin}${reset.page}?token_hash=${encodeURIComponent(tokenHash)}`
    )
  }

  if (searchParams.get('next') === 'email-confirmed') {
    // Supabase adds a code only once the email is confirmed. The code signs the student in
    // if this is the browser they signed up with. In any other, the page asks them to log in.
    if (!code) return NextResponse.redirect(`${origin}/email-confirmed?error=old_link`)
    const supabase = await createClient()
    await supabase.auth.exchangeCodeForSession(code)
    return NextResponse.redirect(`${origin}/email-confirmed`)
  }

  if (!code) {
    return NextResponse.redirect(failed)
  }

  const supabase = await createClient()
  const { data, error } = await supabase.auth.exchangeCodeForSession(code)

  if (error || !data.user) {
    return NextResponse.redirect(failed)
  }

  return NextResponse.redirect(`${origin}${reset?.page ?? '/auth/home'}`)
}
