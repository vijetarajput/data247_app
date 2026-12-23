import { cache } from 'react'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export type LearnerUser = { id: string; name: string | null; email: string | null }

/**
 * Server-side gate for learner pages. Row Level Security protects the data itself.
 * getClaims checks the token's signature on this server, so it needs no network
 * call for each page, unlike getUser.
 */
export const requireUser = cache(async () => {
  const supabase = await createClient()
  const { data } = await supabase.auth.getClaims()
  if (!data) redirect('/login')

  const { sub, email, user_metadata: meta } = data.claims
  const name = String(meta?.full_name || meta?.name || '').trim() || null
  const user: LearnerUser = { id: sub, name, email: email || null }
  return { supabase, user }
})
