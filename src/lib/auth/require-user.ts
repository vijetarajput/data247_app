import { cache } from 'react'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export type LearnerUser = {
  id: string
  name: string | null
  email: string | null
  /** False for learners who only sign in with Google. */
  hasPassword: boolean
}

/**
 * The signed-in user, or null. getClaims checks the token's signature on
 * this server, so it needs no network call for each page, unlike supabase.auth.getUser.
 */
export const getUser = cache(async () => {
  const supabase = await createClient()
  const { data } = await supabase.auth.getClaims()
  if (!data) return { supabase, user: null }

  const { sub, email, user_metadata: meta, app_metadata: app } = data.claims
  const name = String(meta?.full_name || meta?.name || '').trim() || null
  const hasPassword = !!app?.providers?.includes('email')
  const user: LearnerUser = { id: sub, name, email: email || null, hasPassword }
  return { supabase, user }
})

/** Server-side gate for learner pages. Row Level Security protects the data itself. */
export async function requireUser() {
  const { supabase, user } = await getUser()
  if (!user) redirect('/login')
  return { supabase, user }
}

/** Whether this user may manage content. The database enforces the same rule. */
export const isAdmin = cache(async () => {
  const { supabase, user } = await getUser()
  if (!user) return false
  const { data } = await supabase.from('admins').select('user_id').eq('user_id', user.id).maybeSingle()
  return !!data
})

/** Server-side gate for admin pages, which have their own sign-in page. */
export async function requireAdmin() {
  const { supabase, user } = await getUser()
  if (!user || !(await isAdmin())) redirect('/admin/login')
  return { supabase, user }
}
