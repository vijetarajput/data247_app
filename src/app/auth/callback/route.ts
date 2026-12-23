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
  const reset = RESETS[searchParams.get('next') ?? '']
  const failed = `${origin}${reset?.failed ?? '/login?error=auth_failed'}`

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
