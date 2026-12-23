import { NextResponse, type NextRequest } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  const isReset = searchParams.get('next') === 'reset-password'
  const failed = `${origin}/login?error=${isReset ? 'reset_failed' : 'auth_failed'}`

  if (!code) {
    return NextResponse.redirect(failed)
  }

  const supabase = await createClient()
  const { data, error } = await supabase.auth.exchangeCodeForSession(code)

  if (error || !data.user) {
    return NextResponse.redirect(failed)
  }

  if (isReset) {
    return NextResponse.redirect(`${origin}/reset-password`)
  }

  const { data: profile, error: profileError } = await supabase
    .from('users')
    .select('id')
    .eq('id', data.user.id)
    .maybeSingle()

  if (profileError) {
    return NextResponse.redirect(`${origin}/login?error=profile_failed`)
  }

  return NextResponse.redirect(`${origin}${profile ? '/dashboard' : '/onboarding'}`)
}
