import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

/** Server-side gate for learner pages. Row Level Security protects the data itself. */
export async function requireUser() {
  const supabase = await createClient()
  const { data } = await supabase.auth.getUser()
  if (!data.user) redirect('/login')
  return { supabase, user: data.user }
}
