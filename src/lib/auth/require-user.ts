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
 * Server-side gate for learner pages. Row Level Security protects the data itself.
 * getClaims checks the token's signature on this server, so it needs no network
 * call for each page, unlike getUser.
 */
export const requireUser = cache(async () => {
  const supabase = await createClient()
  const { data } = await supabase.auth.getClaims()
  if (!data) redirect('/login')

  const { sub, email, user_metadata: meta, app_metadata: app } = data.claims
  const name = String(meta?.full_name || meta?.name || '').trim() || null
  const hasPassword = !!app?.providers?.includes('email')
  const user: LearnerUser = { id: sub, name, email: email || null, hasPassword }
  return { supabase, user }
})

/** Whether this user may manage content. The database enforces the same rule. */
export const isAdmin = cache(async () => {
  const { supabase, user } = await requireUser()
  const { data } = await supabase.from('admins').select('user_id').eq('user_id', user.id).maybeSingle()
  return !!data
})
