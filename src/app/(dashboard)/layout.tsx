import type { ReactNode } from 'react'
import { redirect } from 'next/navigation'
import { LoadError } from '@/components/ui'
import { requireUser } from '@/lib/auth/require-user'
import DashboardShell from './DashboardShell'

/** Learner pages need a signed-in user who has completed onboarding. */
export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const { supabase, user } = await requireUser()
  const { data: profile, error } = await supabase
    .from('users')
    .select('id')
    .eq('id', user.id)
    .maybeSingle()

  if (!error && !profile) redirect('/onboarding')

  return (
    <DashboardShell displayName={user.name || user.email?.split('@')[0] || 'Student'}>
      {error ? (
        <div className="p-6 md:p-8 max-w-5xl">
          <LoadError />
        </div>
      ) : (
        children
      )}
    </DashboardShell>
  )
}
