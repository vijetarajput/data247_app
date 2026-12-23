import { NextResponse, type NextRequest } from 'next/server'
import { isAdmin, requireUser } from '@/lib/auth/require-user'

/** Every sign-in ends here: admins and learners have different home pages. */
export async function GET(request: NextRequest) {
  const { origin } = new URL(request.url)
  const { supabase, user } = await requireUser()

  if (await isAdmin()) return NextResponse.redirect(`${origin}/admin`)

  const { data: profile, error } = await supabase
    .from('users')
    .select('id')
    .eq('id', user.id)
    .maybeSingle()

  if (error) return NextResponse.redirect(`${origin}/login?error=profile_failed`)
  return NextResponse.redirect(`${origin}${profile ? '/dashboard' : '/onboarding'}`)
}
